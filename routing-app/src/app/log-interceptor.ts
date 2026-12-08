import { HttpInterceptorFn } from '@angular/common/http';

export const logInterceptor: HttpInterceptorFn = (req, next) => {

  console.log("logInterceptor",req.url);


  return next(req);
};
