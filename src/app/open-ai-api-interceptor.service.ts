import { Injectable } from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OpenAIAPIInterceptorService implements HttpInterceptor {

  constructor() { }
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let tokenizedRequest = req.clone({
      setHeaders : { Authorization : 'Bearer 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'}
    })

    return next.handle(tokenizedRequest);
  }
}
