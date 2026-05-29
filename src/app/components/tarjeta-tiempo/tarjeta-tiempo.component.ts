import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CostosService, Trabajador } from '../../services/costos.service';

@Component({
  selector: 'app-tarjeta-tiempo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarjeta-tiempo.component.html',
  styleUrls: ['./tarjeta-tiempo.component.scss'],
})
export class TarjetaTiempoComponent implements OnInit {
  trabajadores: Trabajador[] = [];
  numeroOrden = ''; fechaInicio = ''; fechaEntrega = '';

  constructor(private costos: CostosService) {}

  ngOnInit() {
    const o = this.costos.getOrden();
    this.numeroOrden = o.numeroOrden; this.fechaInicio = o.fechaInicio;
    this.fechaEntrega = o.fechaEntrega;
    this.trabajadores = JSON.parse(JSON.stringify(o.trabajadores));
  }

  calcularTotal(t: Trabajador) { t.total = t.horasTrabajadas * t.tarifaHora; }

  agregarTrabajador() {
    const id = this.trabajadores.length + 1;
    this.trabajadores.push({ id, nombre: '', puesto: '', horasTrabajadas: 0, tarifaHora: 0, total: 0 });
  }

  eliminarTrabajador(i: number) { if (this.trabajadores.length > 2) this.trabajadores.splice(i, 1); }

  get totalMOD() { return this.trabajadores.reduce((s, t) => s + t.total, 0); }
  get totalHoras() { return this.trabajadores.reduce((s, t) => s + t.horasTrabajadas, 0); }

  guardar() {
    this.costos.updateOrden({ trabajadores: JSON.parse(JSON.stringify(this.trabajadores)) });
    alert('✅ Tarjeta de tiempo guardada');
  }
}