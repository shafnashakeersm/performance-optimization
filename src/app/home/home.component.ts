import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterModule],
  template: `
    <h2>Home</h2>
    <p>Signal Count: {{ count() }}</p>
    <button (click)="increment()">Increment</button>
    <br /><br />
    <a routerLink="/dashboard">Go to Dashboard</a>
  `
})
export class HomeComponent {
  count = signal(0);

  increment() {
    this.count.update(v => v + 1);
  }
}
