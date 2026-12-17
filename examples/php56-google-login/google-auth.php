<?php
/*
 * Local learning example only. It creates a separate demo session, not an app login.
 * Configure the four GOOGLE_DEMO_* / GOOGLE_CLIENT_* variables in the PHP web server.
 */
$clientId = getenv('GOOGLE_CLIENT_ID');
$clientSecret = getenv('GOOGLE_CLIENT_SECRET');
$callbackUrl = getenv('GOOGLE_DEMO_CALLBACK_URL');
$frontendOrigin = getenv('GOOGLE_DEMO_FRONTEND_ORIGIN');

if (!$frontendOrigin) {
    $frontendOrigin = 'http://localhost:4200';
}

$isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_name('GOOGLE_DEMO_SID');
ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
session_set_cookie_params(0, '/', '', $isHttps, true);
if (!session_start()) {
    http_response_code(500);
    error_log('Google demo: failed to start PHP session.');
    exit('Unable to start demo session.');
}
header('Cache-Control: no-store');
header('Referrer-Policy: no-referrer');
header('X-Content-Type-Options: nosniff');

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if ($origin === $frontendOrigin) {
    header('Access-Control-Allow-Origin: ' . $frontendOrigin);
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
}

function demo_redirect($status)
{
    global $frontendOrigin;
    header('Location: ' . $frontendOrigin . '/auth/login?google=' . $status, true, 302);
    exit;
}

function demo_json($status, $value)
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($value);
    exit;
}

function demo_random()
{
    $strong = false;
    $bytes = openssl_random_pseudo_bytes(32, $strong);
    if ($bytes === false || !$strong) {
        throw new RuntimeException('Secure random generator unavailable');
    }
    return rtrim(strtr(base64_encode($bytes), '+/', '-_'), '=');
}

function demo_google_request($url, $postFields, $headers)
{
    $curl = curl_init($url);
    if ($curl === false) {
        throw new RuntimeException('Could not initialize cURL');
    }
    curl_setopt_array($curl, array(
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_HTTPHEADER => $headers
    ));
    if ($postFields !== null) {
        curl_setopt($curl, CURLOPT_POST, true);
        curl_setopt($curl, CURLOPT_POSTFIELDS, http_build_query($postFields, '', '&'));
    }
    $body = curl_exec($curl);
    $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);
    if ($body === false || $status !== 200) {
        throw new RuntimeException('Google request failed');
    }
    $data = json_decode($body, true);
    if (!is_array($data)) {
        throw new RuntimeException('Invalid Google response');
    }
    return $data;
}

$action = isset($_GET['action']) && is_string($_GET['action']) ? $_GET['action'] : 'callback';
$method = $_SERVER['REQUEST_METHOD'];

if ($action === 'profile' && $method === 'GET') {
    if ($origin !== $frontendOrigin) {
        demo_json(403, array('error' => 'Origin not allowed'));
    }
    $profile = null;
    if (isset($_SESSION['google_demo_profile'], $_SESSION['google_demo_expires'])
        && $_SESSION['google_demo_expires'] > time()) {
        $profile = $_SESSION['google_demo_profile'];
    } else {
        unset($_SESSION['google_demo_profile'], $_SESSION['google_demo_expires']);
    }
    demo_json(200, array('profile' => $profile));
}

if ($action === 'logout' && $method === 'POST') {
    if ($origin !== $frontendOrigin) {
        demo_json(403, array('error' => 'Origin not allowed'));
    }
    unset($_SESSION['google_demo_profile'], $_SESSION['google_demo_expires'], $_SESSION['google_demo_attempt']);
    if (!session_regenerate_id(true)) {
        error_log('Google demo: failed to rotate session on logout.');
        demo_json(500, array('error' => 'Unable to end demo session'));
    }
    demo_json(200, array('ok' => true));
}

if ($method !== 'GET' || ($action !== 'start' && $action !== 'callback')) {
    demo_json(404, array('error' => 'Not found'));
}
if (!$clientId || !$clientSecret || !$callbackUrl) {
    demo_redirect('unconfigured');
}
if (!function_exists('curl_init') || !function_exists('openssl_random_pseudo_bytes')) {
    error_log('Google demo: PHP cURL and OpenSSL extensions are required.');
    demo_redirect('failed');
}

if ($action === 'start') {
    try {
        $state = demo_random();
        $verifier = demo_random();
        $_SESSION['google_demo_attempt'] = array(
            'state' => $state,
            'verifier' => $verifier,
            'expires' => time() + 300
        );
        $challenge = rtrim(strtr(base64_encode(hash('sha256', $verifier, true)), '+/', '-_'), '=');
        $query = http_build_query(array(
            'client_id' => $clientId,
            'redirect_uri' => $callbackUrl,
            'response_type' => 'code',
            'scope' => 'openid profile email',
            'state' => $state,
            'code_challenge' => $challenge,
            'code_challenge_method' => 'S256'
        ), '', '&');
        header('Location: https://accounts.google.com/o/oauth2/v2/auth?' . $query, true, 302);
        exit;
    } catch (Exception $exception) {
        error_log('Google demo: failed to start authorization.');
        demo_redirect('failed');
    }
}

$attempt = isset($_SESSION['google_demo_attempt']) ? $_SESSION['google_demo_attempt'] : null;
unset($_SESSION['google_demo_attempt']);
$state = isset($_GET['state']) && is_string($_GET['state']) ? $_GET['state'] : '';
if (!$attempt || $attempt['expires'] <= time() || !$state || !hash_equals($attempt['state'], $state)) {
    demo_redirect('invalid');
}
if (isset($_GET['error'])) {
    demo_redirect('cancelled');
}
$code = isset($_GET['code']) && is_string($_GET['code']) ? $_GET['code'] : '';
if (!$code) {
    demo_redirect('invalid');
}

try {
    $tokens = demo_google_request('https://oauth2.googleapis.com/token', array(
        'code' => $code,
        'client_id' => $clientId,
        'client_secret' => $clientSecret,
        'redirect_uri' => $callbackUrl,
        'grant_type' => 'authorization_code',
        'code_verifier' => $attempt['verifier']
    ), array('Content-Type: application/x-www-form-urlencoded'));
    if (empty($tokens['access_token']) || !is_string($tokens['access_token'])) {
        throw new RuntimeException('Missing access token');
    }
    $user = demo_google_request('https://openidconnect.googleapis.com/v1/userinfo', null, array(
        'Authorization: Bearer ' . $tokens['access_token']
    ));
    if (empty($user['sub']) || !is_string($user['sub'])) {
        throw new RuntimeException('Missing Google subject');
    }
    if (!session_regenerate_id(true)) {
        throw new RuntimeException('Unable to rotate session');
    }
    $_SESSION['google_demo_profile'] = array(
        'subject' => $user['sub'],
        'name' => isset($user['name']) && is_string($user['name']) ? $user['name'] : null,
        'email' => isset($user['email']) && is_string($user['email']) ? $user['email'] : null
    );
    $_SESSION['google_demo_expires'] = time() + 3600;
    demo_redirect('success');
} catch (Exception $exception) {
    error_log('Google demo: authorization or profile request failed.');
    demo_redirect('failed');
}
