import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CostosService } from '../../services/costos.service';

@Component({
  selector: 'app-tasa-gif',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasa-gif.component.html',
  styleUrls: ['./tasa-gif.component.scss'],
})
export class TasaGifComponent implements OnInit {
  gifPresupuestado = 0; horasPresupuestadas = 0;
  partidas = [
    { concepto: 'Renta del local / depreciación maquinaria', monto: 0 },
    { concepto: 'Energía eléctrica', monto: 0 },
    { concepto: 'Mantenimiento de equipo', monto: 0 },
    { concepto: 'Supervisión (MOI)', monto: 0 },
    { concepto: 'Seguros y fianzas', monto: 0 },
    { concepto: 'Otros gastos indirectos', monto: 0 },
  ];

  constructor(public costos: CostosService) {}

  ngOnInit() {
    const o = this.costos.getOrden();
    this.gifPresupuestado = o.gifPresupuestado;
    this.horasPresupuestadas = o.horasPresupuestadas;
  }

  get totalPartidas() { return this.partidas.reduce((s, p) => s + p.monto, 0); }

  sincronizarTotal() { this.gifPresupuestado = this.totalPartidas; this.guardar(); }

  get tasaGIF() { return this.horasPresupuestadas > 0 ? this.gifPresupuestado / this.horasPresupuestadas : 0; }

  guardar() {
    this.costos.updateOrden({ gifPresupuestado: this.gifPresupuestado, horasPresupuestadas: this.horasPresupuestadas });
    alert('✅ Tasa GIF guardada');
  }
}