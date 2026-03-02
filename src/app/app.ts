import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { EmpleadoService } from './services/empleado.service';
import { Empleado } from './empleado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {

  // DEPENDENCIAS
  private empleadoService = inject(EmpleadoService);

  // ESTADO REACTIVO (Signals)
  listaEmpleados = signal<Empleado[]>([]);
  terminoBusqueda = signal('');
  idEditando = signal<number | null>(null);
  resumenPrestaciones = signal<any>(null);
  
  // BANDERA PARA VALIDACIÓN VISUAL DEL FORMULARIO
  formularioEnviado = signal(false);

  // ESTADO NO REACTIVO
  empleadoTemp: Empleado | null = null;

  nuevoEmpleado: Empleado = {
    nombre: '',
    fechaIngreso: '',
    salarioMensual: null as any, // Inicia vacío para mostrar el placeholder
    activo: true
  };

  // COMPUTED
  listaFiltrada = computed(() => {
    const termino = this.terminoBusqueda().toLowerCase();
    return this.listaEmpleados().filter(emp =>
      emp.nombre.toLowerCase().includes(termino)
    );
  });

  // OBTENER LA LISTA INICIAL
  ngOnInit(): void {
    this.obtenerEmpleados();
  }

  // READ (GET)
  obtenerEmpleados(): void {
    this.empleadoService.listar().subscribe({
      next: (datos) => this.listaEmpleados.set(datos),
      error: (err) => console.error('Error al cargar empleados:', err)
    });
  }

  // CREATE (POST)
  guardarNuevo(form: NgForm): void {
    this.formularioEnviado.set(true); // Encendemos la bandera roja

    if (form.invalid) {
      return; // Detiene el guardado si faltan datos o el salario es 0/inválido
    }

    this.empleadoService.agregar(this.nuevoEmpleado).subscribe({
      next: () => {
        this.obtenerEmpleados();
        this.limpiarForm(form);
      },
      error: (err) => console.error('Error al guardar empleado:', err)
    });
  }

  // UPDATE (PUT)
  activarEdicionFila(emp: Empleado): void {
    if (emp.id) {
      this.idEditando.set(emp.id);
      this.empleadoTemp = { ...emp };
    }
  }

  guardarCambiosFila(): void {
    if (!this.empleadoTemp?.id) return;

    this.empleadoService
      .actualizar(this.empleadoTemp.id, this.empleadoTemp)
      .subscribe({
        next: () => {
          this.obtenerEmpleados();
          this.cancelarEdicionFila();
        },
        error: (err) => {
          console.error('Error al actualizar empleado:', err);
          alert('No se pudo guardar. Revisa el backend.');
        }
      });
  }

  // DELETE
  eliminarEmpleado(id: number | undefined): void {
    if (!id) return;

    const confirmar = confirm('¿Desea dar de baja a este empleado?');
    if (!confirmar) return;

    this.empleadoService.eliminar(id).subscribe({
      next: () => this.obtenerEmpleados(),
      error: (err) => console.error('Error al eliminar empleado:', err)
    });
  }

  // LÓGICA DE PRESTACIONES
  calcularPrestaciones(id: number | undefined): void {
    if (!id) return;

    this.empleadoService.obtenerPrestaciones(id).subscribe({
      next: (datos) => this.resumenPrestaciones.set(datos),
      error: (err) => console.error('Error al calcular prestaciones:', err)
    });
  }

  // MÉTODOS AUXILIARES
  cancelarEdicionFila() {
    this.idEditando.set(null);
    this.empleadoTemp = null;
  }

  limpiarForm(form?: NgForm) {
    this.nuevoEmpleado = {
      nombre: '',
      fechaIngreso: '',
      salarioMensual: null as any, // Se resetea a vacío
      activo: true
    };
    
    this.formularioEnviado.set(false); // Apagamos la bandera roja

    if (form) {
      form.resetForm(this.nuevoEmpleado); // Resetea el estado visual del formulario
    }
  }
}