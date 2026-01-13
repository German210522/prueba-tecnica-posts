import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ErrorMapperService {
  handle(error: any): string {
    // Si no hay internet o el server está caído
    if (error.status === 0) return 'No hay conexión con el servicio.';
    
    // Errores de Cliente (4xx)
    if (error.status === 400) return 'Datos inválidos. Verifique la información.';
    if (error.status === 401) return 'Credenciales incorrectas.';
    if (error.status === 403) return 'Acceso denegado.';
    if (error.status === 404) return 'Recurso no encontrado.';

    // Errores de Servidor (5xx) - AQUÍ OCULTAMOS "Internal Server Error"
    if (error.status >= 500) {
      return 'Ocurrió un error inesperado. Por favor intente más tarde.';
    }

    // Fallback genérico
    return 'Error en la operación.';
  }
}