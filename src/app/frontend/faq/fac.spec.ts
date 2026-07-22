import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fac } from './fac';

describe('Fac', () => {
  let component: Fac;
  let fixture: ComponentFixture<Fac>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fac],
    }).compileComponents();

    fixture = TestBed.createComponent(Fac);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
