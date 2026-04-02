import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-reservas',
  imports: [FormsModule],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css',
})
export class Reservas {
   reservas: any[] = []; // 🔥 array donde se guardan

  guardarReserva(form: any) {

    const nuevaReserva = {
      nombre: form.value.nombre,
      fecha: form.value.fecha,
      hora: form.value.hora,
      personas: form.value.personas
    };

    this.reservas.push(nuevaReserva); // 🔥 guardar en array

    console.log("Reservas:", this.reservas); // 🔥 imprimir

    form.reset(); // limpiar formulario
  }
}
