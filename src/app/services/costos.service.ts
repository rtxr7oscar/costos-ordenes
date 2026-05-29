import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Material {
  id: number;
  descripcion: string;
  unidad: string;
  cantidad: number;
  costoUnitario: number;
  total: number;
}

export interface Trabajador {
  id: number;
  nombre: string;
  puesto: string;
  horasTrabajadas: number;
  tarifaHora: number;
  total: number;
}

export interface OrdenData {
  numeroOrden: string;
  cliente: string;
  producto: string;
  cantidad: number;
  fechaInicio: string;
  fechaEntrega: string;
  materiales: Material[];
  trabajadores: Trabajador[];
  gifPresupuestado: number;
  horasPresupuestadas: number;
}

@Injectable({ providedIn: 'root' })
export class CostosService {
  private ordenData = new BehaviorSubject<OrdenData>({
    numeroOrden: 'ORD-001',
    cliente: '',
    producto: '',
    cantidad: 1,
    fechaInicio: '',
    fechaEntrega: '',
    materiales: [
      { id: 1, descripcion: '', unidad: '', cantidad: 0, costoUnitario: 0, total: 0 },
      { id: 2, descripcion: '', unidad: '', cantidad: 0, costoUnitario: 0, total: 0 },
      { id: 3, descripcion: '', unidad: '', cantidad: 0, costoUnitario: 0, total: 0 },
    ],
    trabajadores: [
      { id: 1, nombre: '', puesto: '', horasTrabajadas: 0, tarifaHora: 0, total: 0 },
      { id: 2, nombre: '', puesto: '', horasTrabajadas: 0, tarifaHora: 0, total: 0 },
    ],
    gifPresupuestado: 0,
    horasPresupuestadas: 0,
  });

  orden$ = this.ordenData.asObservable();

  getOrden(): OrdenData {
    return this.ordenData.getValue();
  }

  updateOrden(data: Partial<OrdenData>) {
    this.ordenData.next({ ...this.ordenData.getValue(), ...data });
  }

  getTotalMateriales(): number {
    return this.getOrden().materiales.reduce((s, m) => s + m.total, 0);
  }

  getTotalMOD(): number {
    return this.getOrden().trabajadores.reduce((s, t) => s + t.total, 0);
  }

  getTasaGIF(): number {
    const { gifPresupuestado, horasPresupuestadas } = this.getOrden();
    return horasPresupuestadas > 0 ? gifPresupuestado / horasPresupuestadas : 0;
  }

  getHorasReales(): number {
    return this.getOrden().trabajadores.reduce((s, t) => s + t.horasTrabajadas, 0);
  }

  getGIFAplicado(): number {
    return this.getTasaGIF() * this.getHorasReales();
  }

  getCostoTotal(): number {
    return this.getTotalMateriales() + this.getTotalMOD() + this.getGIFAplicado();
  }

  getCostoUnitario(): number {
    const { cantidad } = this.getOrden();
    return cantidad > 0 ? this.getCostoTotal() / cantidad : 0;
  }
}