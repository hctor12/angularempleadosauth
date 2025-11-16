import { Component, OnInit } from '@angular/core';
import { Empleado } from '../../models/empleado';
import { ServiceEmpleado } from '../../services/service-empleados';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subordinados',
  imports: [],
  standalone: true,
  templateUrl: './subordinados.html',
  styleUrl: './subordinados.css',
})
export class Subordinados implements OnInit {
  public empleados!: Array<Empleado>;

  constructor(private _service: ServiceEmpleado, private _router: Router) {}

  ngOnInit(): void {
    if (this._service.token == '') {
      this._router.navigate(['/login']);
    } else {
      this._service.getSubordinados().subscribe((response) => (this.empleados = response));
    }
  }
}
