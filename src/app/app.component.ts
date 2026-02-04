import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <h1>Angular Performance Optimization</h1>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
