import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppDados } from './app-dados';

describe('AppDados', () => {
  let component: AppDados;
  let fixture: ComponentFixture<AppDados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppDados],
    }).compileComponents();

    fixture = TestBed.createComponent(AppDados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
