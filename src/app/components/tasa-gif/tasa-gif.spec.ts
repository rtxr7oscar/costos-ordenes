import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasaGif } from './tasa-gif';

describe('TasaGif', () => {
  let component: TasaGif;
  let fixture: ComponentFixture<TasaGif>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TasaGif],
    }).compileComponents();

    fixture = TestBed.createComponent(TasaGif);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
