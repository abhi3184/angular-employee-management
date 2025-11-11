import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  stagger,
} from '@angular/animations';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  animations: [
    // Top 4 cards: slide in from left, staggered
    trigger('slideFromLeft', [
      transition(':enter', [
        query('.summary-card', [
          style({ opacity: 0, transform: 'translateX(-50px)' }),
          stagger(150, [
            animate(
              '600ms cubic-bezier(0.25, 0.8, 0.25, 1)',
              style({ opacity: 1, transform: 'translateX(0)' })
            ),
          ]),
        ]),
      ]),
    ]),

    // Other sections: simple fade-in + slight rise
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('700ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class DashboardComponent {}
