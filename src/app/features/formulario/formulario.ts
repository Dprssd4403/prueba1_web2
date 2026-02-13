import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common'; // Importante para usar *ngIf
import { ProductoService } from '../../services/producto-services';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private productoService = inject(ProductoService);

  productoForm = new FormGroup({
    codigo: new FormControl('', [
      Validators.required, 
      Validators.minLength(3), 
      Validators.pattern('^[a-zA-Z0-9]+$')
    ]),
    nombre: new FormControl('', [
      Validators.required, 
      Validators.minLength(3), 
      Validators.maxLength(50)
    ]),
    precio: new FormControl(0, [Validators.required, Validators.min(0.01)]),
    stock: new FormControl(0, [Validators.required, Validators.min(0)]),
    categoria: new FormControl('', [
      Validators.required, 
      Validators.pattern('.*\\S.*') 
    ])
  });

  registrar() {
    if (this.productoForm.valid) {
      const nuevoProducto = this.productoForm.getRawValue() as Producto;

      this.productoService.postProducto(nuevoProducto).subscribe({
        next: (res) => {
          console.log('Producto registrado con éxito', res);
          alert('Producto guardado correctamente');
          this.productoForm.reset({ precio: 0, stock: 0 });
        },
        error: (err) => {
          console.error('Error al registrar', err);
          alert('Hubo un error al guardar el producto.');
        }
      });
    } else {
      this.productoForm.markAllAsTouched();
      alert('Por favor, revisa los errores en el formulario.');
    }
  }
}