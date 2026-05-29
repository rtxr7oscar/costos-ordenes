import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequisicionMateriales } from './requisicion-materiales';

describe('RequisicionMateriales', () => {
  let component: RequisicionMateriales;
  let fixture: ComponentFixture<RequisicionMateriales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RequisicionMateriales],
    }).compileComponents();

    fixture = TestBed.createComponent(RequisicionMateriales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
