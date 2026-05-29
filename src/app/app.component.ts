import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavComponent } from './components/nav/nav.component';
import { RequisicionMaterialesComponent } from './components/requisicion-materiales/requisicion-materiales.component';
import { TarjetaTiempoComponent } from './components/tarjeta-tiempo/tarjeta-tiempo.component';
import { TasaGifComponent } from './components/tasa-gif/tasa-gif.component';
import { HojaCostosComponent } from './components/hoja-costos/hoja-costos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NavComponent, RequisicionMaterialesComponent, TarjetaTiempoComponent, TasaGifComponent, HojaCostosComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  seccionActiva = 'requisicion';
  navegarA(seccion: string) { this.seccionActiva = seccion; }
}