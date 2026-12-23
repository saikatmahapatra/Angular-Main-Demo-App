import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EMPTY, finalize, NEVER, Observable } from 'rxjs';

@Injectable()
export class RequestThrottleInterceptor implements HttpInterceptor {
  private readonly inFlightRequests = new Set<string>();
  private readonly cooldownUntil = new Map<string, number>();
  private readonly cooldownMilliseconds = 1000;

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method)) {
      return next.handle(request);
    }

    const key = this.createRequestKey(request);
    const now = Date.now();

    if (this.inFlightRequests.has(key)) {
      return NEVER;
    }

    if ((this.cooldownUntil.get(key) ?? 0) > now) {
      return EMPTY;
    }

    this.inFlightRequests.add(key);
    this.cooldownUntil.set(key, now + this.cooldownMilliseconds);

    return next.handle(request).pipe(
      finalize(() => {
        this.inFlightRequests.delete(key);
        this.cooldownUntil.set(key, Date.now() + this.cooldownMilliseconds);
      })
    );
  }

  private createRequestKey(request: HttpRequest<unknown>): string {
    let body = '';

    try {
      body = JSON.stringify(request.body ?? null);
    } catch {
      body = String(request.body ?? '');
    }

    return `${request.method}:${request.urlWithParams}:${body}`;
  }
}
