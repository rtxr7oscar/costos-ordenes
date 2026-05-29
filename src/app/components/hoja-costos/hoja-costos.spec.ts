import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HojaCostos } from './hoja-costos';

describe('HojaCostos', () => {
  let component: HojaCostos;
  let fixture: ComponentFixture<HojaCostos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HojaCostos],
    }).compileComponents();

    fixture = TestBed.createComponent(HojaCostos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
