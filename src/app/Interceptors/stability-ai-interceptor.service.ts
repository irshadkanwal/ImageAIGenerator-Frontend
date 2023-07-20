import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StabilityAIInterceptorService implements HttpInterceptor {

  constructor() { }
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    var incomingRequest = req.clone({
      setHeaders:{ 'Authorization' : "Bearer sk-PBERdWF0NqFwHopdupMTRcobixUnZj1IADvBTfZ02pSg8Ia5",
    'Content-Type':"application/json",
    'Accept':"application/json"}
    })

    return next.handle(incomingRequest);
  }
}
