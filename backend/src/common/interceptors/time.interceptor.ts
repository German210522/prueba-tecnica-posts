import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class TimeInterceptor implements NestInterceptor {
  private readonly logger = new Logger(TimeInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;

    return next.handle().pipe(
      tap(() => {
        const delay = Date.now() - now;
        // 1. Log en consola del servidor (útil para debug)
        this.logger.log(`${method} ${url} - ${delay}ms`);
        
        // 2. Inyectar header con el tiempo de respuesta (útil para el cliente)
        const response = context.switchToHttp().getResponse();
        response.header('X-Execution-Time', `${delay}ms`);
      }),
    );
  }
}