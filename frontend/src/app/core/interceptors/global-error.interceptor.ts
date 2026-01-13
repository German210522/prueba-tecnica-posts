import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ErrorMapperService } from '../services/error-mapper.service';

export const globalErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorService = inject(ErrorMapperService);
  return next(req).pipe(
    catchError((err) => {
      const msg = errorService.handle(err);
      alert(msg); 
      return throwError(() => err);
    })
  );
};