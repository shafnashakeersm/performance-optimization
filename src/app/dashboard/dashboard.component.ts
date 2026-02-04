import {
  Component,
  ChangeDetectionStrategy,
  signal,
  effect,
  OnDestroy
} from '@angular/core';
import { TimerComponent } from '../shared/timer.component';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [TimerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>Dashboard</h2>
    <p>Value: {{ value() }}</p>
    <button (click)="update()">Update</button>

    <app-timer></app-timer>
  `
})
export class DashboardComponent implements OnDestroy {
  value = signal(0);

  private logEffect = effect(() => {
    console.log('Dashboard value:', this.value());
  });

  update() {
    this.value.update(v => v + 1);
  }

  ngOnDestroy() {
    this.logEffect.destroy(); // memory cleanup
  }
}
