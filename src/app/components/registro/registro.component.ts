import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../validators/password-match.validator';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  standalone: false,
  styleUrl: './registro.component.scss'
})
export class RegistroComponent {

  registroForm: FormGroup;

  usuarioRegistrado: any = null;
  mensajeExito = '';

  
  mostrarPassword = false;

 
  fortaleza = '';

  constructor(private fb: FormBuilder) {

    this.registroForm = this.fb.group({

      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      correo: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      usuario: [
        '',
        [
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9_]+$')
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8)
        ]
      ],

      confirmarPassword: [
        '',
        [
          Validators.required
        ]
      ],

      edad: [
        '',
        [
          Validators.required,
          Validators.min(15),
          Validators.max(90)
        ]
      ],

      terminos: [
        false,
        [
          Validators.requiredTrue
        ]
      ]

    },
    {
      validators: passwordMatchValidator
    });

    
    this.registroForm.get('password')?.valueChanges.subscribe(() => {
      this.evaluarPassword();
    });

  }

  
  togglePassword() {
    this.mostrarPassword = !this.mostrarPassword;
  }

  
  evaluarPassword() {

    const password = this.registroForm.get('password')?.value || '';

    if (password.length === 0) {
      this.fortaleza = '';
    }
    else if (password.length < 8) {
      this.fortaleza = '🔴 Débil';
    }
    else if (
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password)
    ) {
      this.fortaleza = '🟢 Fuerte';
    }
    else {
      this.fortaleza = '🟡 Media';
    }

  }

  registrar() {

    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.usuarioRegistrado = {
      nombre: this.registroForm.value.nombre,
      correo: this.registroForm.value.correo,
      usuario: this.registroForm.value.usuario,
      edad: this.registroForm.value.edad,
      terminos: this.registroForm.value.terminos
    };

    this.mensajeExito = '✅ ¡Usuario registrado correctamente!';

    this.registroForm.reset();

    this.fortaleza = '';
    this.mostrarPassword = false;

  }

}