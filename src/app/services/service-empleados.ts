import { Injectable } from '@angular/core';
import { Login } from '../models/login';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Empleado } from '../models/empleado';

@Injectable({
  providedIn: 'root',
})
export class ServiceEmpleado {
  public token: string;
  constructor(private _http: HttpClient) {
    //Sin localStorage
    //this.token = '';

    //Con localStorage
    this.token = localStorage.getItem('token') || '';
  }

  login(datos: Login): Observable<any> {
    let request = 'auth/login';
    let url = environment.urlApi + request;
    let json = JSON.stringify(datos);
    let header = new HttpHeaders().set('Content-type', 'application/json');
    return this._http.post(url, json, { headers: header });
  }

  getPerfil(): Observable<Empleado> {
    let request = 'api/empleados/perfilempleado';
    let url = environment.urlApi + request;
    let header = new HttpHeaders().set('Authorization', 'bearer ' + this.token);
    return this._http.get<Empleado>(url, { headers: header });
  }

  getSubordinados(): Observable<Array<Empleado>> {
    let request = 'api/empleados/subordinados';
    let url = environment.urlApi + request;
    let header = new HttpHeaders().set('Authorization', 'bearer ' + this.token);
    return this._http.get<Array<Empleado>>(url, { headers: header });
  }
}
