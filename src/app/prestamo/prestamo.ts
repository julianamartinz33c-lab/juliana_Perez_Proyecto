import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Implemento {
  id: number;
  nombre: string;
  categoria: string;
  disponibles: number;
}

interface Prestamos {
  id: number;
  aprendiz: string;
  implemento: string;
  cantidad: number;
  estado: 'Prestado' | 'Devuelto';
}

@Component({
  imports: [FormsModule],
  selector: 'app-prestamo',
  styleUrl: './prestamo.css',
  templateUrl: './prestamo.html',
})


export class Prestamo {
   // Catálogo de implementos deportivos
  implementos: Implemento[] = [
    {
      id: 1,
      nombre: 'Balón de fútbol',
      categoria: 'Deportes de equipo',
      disponibles: 3
    },
    {
      id: 2,
      nombre: 'Balón de baloncesto',
      categoria: 'Deportes de equipo',
      disponibles: 2
    },
    {
      id: 3,
      nombre: 'Raqueta de tenis',
      categoria: 'Deportes individuales',
      disponibles: 4
    },
    {
      id: 4,
      nombre: 'Cuerda de salto',
      categoria: 'Acondicionamiento físico',
      disponibles: 5
    }
  ];

  // Datos del formulario
  nombreAprendiz: string = '';
  implementoSeleccionado: number | null = null;
  cantidadSolicitada: number = 1;

  // Arreglo de préstamos registrados
  prestamos: Prestamos[] = [];

  // Mensaje para las validaciones
  mensajeError: string = '';

  // Identificador único
  siguienteId: number = 1;

  // Método para registrar un préstamo
  registrarPrestamo(): void {

    this.mensajeError = '';

    // Validar nombre
    if (!this.nombreAprendiz.trim()) {
      this.mensajeError = 'Debe ingresar el nombre del aprendiz.';
      return;
    }

    // Validar implemento seleccionado
    if (this.implementoSeleccionado === null) {
      this.mensajeError = 'Debe seleccionar un implemento.';
      return;
    }

    // Validar cantidad
    if (
      !Number.isInteger(this.cantidadSolicitada) ||
      this.cantidadSolicitada < 1 ||
      this.cantidadSolicitada > 2
    ) {
      this.mensajeError = 'La cantidad debe ser un número entero entre 1 y 2.';
      return;
    }

    // Buscar implemento en el catálogo
    const implemento = this.implementos.find(
      item => item.id === this.implementoSeleccionado
    );

    if (!implemento) {
      this.mensajeError = 'El implemento seleccionado no existe.';
      return;
    }

    // Comprobar disponibilidad
    if (this.cantidadSolicitada > implemento.disponibles) {
      this.mensajeError = 'No hay suficientes unidades disponibles.';
      return;
    }

    // Crear el nuevo préstamo
    const nuevoPrestamo: Prestamos = {
      id: this.siguienteId++,
      aprendiz: this.nombreAprendiz.trim(),
      implemento: implemento.nombre,
      cantidad: this.cantidadSolicitada,
      estado: 'Prestado'
    };

    // Guardar el préstamo
    this.prestamos.push(nuevoPrestamo);

    // Descontar unidades del inventario
    implemento.disponibles -= this.cantidadSolicitada;

    // Limpiar formulario
    this.nombreAprendiz = '';
    this.implementoSeleccionado = null;
    this.cantidadSolicitada = 1;

    this.mensajeError = '';

  }

  // Método para registrar una devolución
  registrarDevolucion(prestamo: Prestamos): void {

    // Evitar devoluciones repetidas
    if (prestamo.estado === 'Devuelto') {
      return;
    }

    // Buscar el implemento correspondiente
    const implemento = this.implementos.find(
      item => item.nombre === prestamo.implemento
    );

    if (!implemento) {
      return;
    }

    // Devolver las unidades al inventario
    implemento.disponibles += prestamo.cantidad;

    // Cambiar el estado del préstamo
    prestamo.estado = 'Devuelto';

  }

  // Total de préstamos registrados
  get totalPrestamos(): number {
    return this.prestamos.length;
  }

  // Total de préstamos pendientes
  get prestamosPendientes(): number {
    return this.prestamos.filter(
      prestamo => prestamo.estado === 'Prestado'
    ).length;
  }

  // Total de préstamos devueltos
  get prestamosDevueltos(): number {
    return this.prestamos.filter(
      prestamo => prestamo.estado === 'Devuelto'
    ).length;
  }
}