import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServiceEmpleado } from '../../services/service-empleados';
import { Router } from '@angular/router';
import { Login } from '../../models/login';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  public respuesta!: string;
  @ViewChild('cajausuario') cajausuario!: ElementRef;
  @ViewChild('cajapassword') cajapassword!: ElementRef;

  constructor(private _service: ServiceEmpleado, private _router: Router) {}

  loginUsuario(): void {
    let user = new Login(
      this.cajausuario.nativeElement.value,
      this.cajapassword.nativeElement.value
    );
    this._service.login(user).subscribe((response) => {
      this._service.token = response.response;
      localStorage.setItem('token', response.response); // Guardar en localStorage
      this.respuesta = response.response;
      console.log(response.response);
      this._router.navigate(['/']); // Navegar al home después del login
    });
  }
}
