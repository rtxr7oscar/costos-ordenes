import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
})
export class NavComponent {
  @Input() seccionActiva = '';
  @Output() navegarA = new EventEmitter<string>();
  secciones = [
    { id: 'requisicion', label: '01 · Requisición', icon: '📦' },
    { id: 'tiempo',      label: '02 · Tarjeta Tiempo', icon: '⏱' },
    { id: 'gif',         label: '03 · Tasa GIF', icon: '⚙️' },
    { id: 'hoja',        label: '04 · Hoja de Costos', icon: '📊' },
  ];
}