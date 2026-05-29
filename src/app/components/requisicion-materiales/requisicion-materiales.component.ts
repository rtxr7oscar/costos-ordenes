import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CostosService, Material } from '../../services/costos.service';

@Component({
  selector: 'app-requisicion-materiales',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './requisicion-materiales.component.html',
  styleUrls: ['./requisicion-materiales.component.scss'],
})
export class RequisicionMaterialesComponent implements OnInit {
  numeroOrden = ''; cliente = ''; producto = ''; cantidad = 1;
  fechaInicio = ''; fechaEntrega = ''; materiales: Material[] = [];

  constructor(private costos: CostosService) {}

  ngOnInit() {
    const o = this.costos.getOrden();
    this.numeroOrden = o.numeroOrden; this.cliente = o.cliente;
    this.producto = o.producto; this.cantidad = o.cantidad;
    this.fechaInicio = o.fechaInicio; this.fechaEntrega = o.fechaEntrega;
    this.materiales = JSON.parse(JSON.stringify(o.materiales));
  }

  calcularTotal(m: Material) { m.total = m.cantidad * m.costoUnitario; }

  agregarMaterial() {
    const id = this.materiales.length + 1;
    this.materiales.push({ id, descripcion: '', unidad: '', cantidad: 0, costoUnitario: 0, total: 0 });
  }

  eliminarMaterial(i: number) { if (this.materiales.length > 3) this.materiales.splice(i, 1); }

  get totalMateriales() { return this.materiales.reduce((s, m) => s + m.total, 0); }

  guardar() {
    this.costos.updateOrden({ numeroOrden: this.numeroOrden, cliente: this.cliente,
      producto: this.producto, cantidad: this.cantidad, fechaInicio: this.fechaInicio,
      fechaEntrega: this.fechaEntrega, materiales: JSON.parse(JSON.stringify(this.materiales)) });
    alert('✅ Requisición guardada');
  }
}