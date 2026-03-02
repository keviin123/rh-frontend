import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Empleado } from '../empleado';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmpleadoService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/v1/empleados';

  //FUNCION PARA OBTENER LA LISTA DE EMPLEADOS
  listar(): Observable<Empleado[]> { return this.http.get<Empleado[]>(this.url); } 

  //FUNCION PARA REALIZAR EL REGISTRO DE UN NUEVO EMPLEADO
  agregar(empleado: Empleado): Observable<Empleado> { return this.http.post<Empleado>(this.url, empleado); }

  //FUNCION PARA ACTUALIZAR ALGUN DATO DEL EMPLEADO
  actualizar(id: number, empleado: Empleado): Observable<Empleado> { return this.http.put<Empleado>(`${this.url}/${id}`, empleado); }
  
  //FUNCION PARA DAR DE BAJA UN EMPLEADO (BORRADO LOGICO)
  eliminar(id: number): Observable<any> { return this.http.delete(`${this.url}/${id}`); }

  //FUNCIÓN PARA EL BOTON DE CALCULAR
  obtenerPrestaciones(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}/${id}/prestaciones`);
  }
}