import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const validationInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 400 && err.error) {
        return throwError(() => ({ type: 'validation', payload: err.error }));
      }
      return throwError(() => err);
    })
  );
};


