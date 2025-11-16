import { Component, OnInit } from '@angular/core';
import { ServiceEmpleado } from '../../services/service-empleados';
import { Empleado } from '../../models/empleado';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  imports: [],
  standalone: true,
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {
  public empleado!: Empleado;
  constructor(private _service: ServiceEmpleado, private _router: Router) {}

  ngOnInit(): void {
    if (this._service.token == '') {
      this._router.navigate(['/login']);
    } else {
      this._service.getPerfil().subscribe((response) => {
        this.empleado = response;
      });
    }
  }
}
