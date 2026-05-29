import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaTiempo } from './tarjeta-tiempo';

describe('TarjetaTiempo', () => {
  let component: TarjetaTiempo;
  let fixture: ComponentFixture<TarjetaTiempo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TarjetaTiempo],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaTiempo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
