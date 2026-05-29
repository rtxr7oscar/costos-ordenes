import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CostosService } from '../../services/costos.service';

@Component({
  selector: 'app-hoja-costos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hoja-costos.component.html',
  styleUrls: ['./hoja-costos.component.scss'],
})
export class HojaCostosComponent {
  constructor(public costos: CostosService) {}

  get orden() { return this.costos.getOrden(); }
  get totalMD() { return this.costos.getTotalMateriales(); }
  get totalMOD() { return this.costos.getTotalMOD(); }
  get tasaGIF() { return this.costos.getTasaGIF(); }
  get horasReales() { return this.costos.getHorasReales(); }
  get gifAplicado() { return this.costos.getGIFAplicado(); }
  get costoTotal() { return this.costos.getCostoTotal(); }
  get costoUnitario() { return this.costos.getCostoUnitario(); }
  get pctMD() { return this.costoTotal > 0 ? (this.totalMD / this.costoTotal) * 100 : 0; }
  get pctMOD() { return this.costoTotal > 0 ? (this.totalMOD / this.costoTotal) * 100 : 0; }
  get pctGIF() { return this.costoTotal > 0 ? (this.gifAplicado / this.costoTotal) * 100 : 0; }
}