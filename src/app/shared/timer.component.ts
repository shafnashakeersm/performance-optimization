import {
  Component,
  ChangeDetectionStrategy,
  OnDestroy
} from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-timer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p>Timer: {{ seconds }}</p>
  `
})
export class TimerComponent implements OnDestroy {
  seconds = 0;
  private sub: Subscription;

  constructor() {
    this.sub = interval(1000).subscribe(() => {
      this.seconds++;
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe(); // prevents memory leak
  }
}
