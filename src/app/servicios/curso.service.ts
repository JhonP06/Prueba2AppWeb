import { Injectable } from '@angular/core';
import { Usuario } from '../interfaz/user';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private registros: Usuario[] = [];

  constructor( private http : HttpClient ) { }
  private API_USER = 'http://localhost:3000/usuarios';

  agregarRegistro(value: any): Observable<any>{
    return this.http.get(`${this.API_USER}/usuarios.json`);
  }
}
