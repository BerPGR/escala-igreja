import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppCalendar } from './app-calendar';

describe('AppCalendar', () => {
  let component: AppCalendar;
  let fixture: ComponentFixture<AppCalendar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppCalendar],
    }).compileComponents();

    fixture = TestBed.createComponent(AppCalendar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
