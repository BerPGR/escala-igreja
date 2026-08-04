import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AppHome } from '../app-home/app-home';
import { AppDados } from '../app-dados/app-dados';
import { AppCalendar } from '../app-calendar/app-calendar'
@Component({
  selector: 'layout',
  imports: [ButtonModule, CommonModule, RouterOutlet, AppHome, AppDados, AppCalendar],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})


export class Layout {
  activeComponent: activeComponent = 'home'
  rotas: Rota[] = [
    { name: 'Home', componente: 'home' },
    { name: 'Dados', componente: 'dados' },
    { name: 'Calendário', componente: 'calendario' },
  ] as const
  
  changeComponent(component: activeComponent) {
    this.activeComponent = component
  }
}

type activeComponent = 'home' | 'dados' | 'calendario'

interface Rota {
  name: string,
  componente: activeComponent
}