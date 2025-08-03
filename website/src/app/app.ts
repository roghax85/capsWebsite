import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <div style="text-align:center; margin-top:2rem;">
      <h1 style="margin-bottom: 1rem;">CAPS Unah VS | Pronto </h1>
      <img src="assets/a4e421e3-234b-47ab-8024-9809182b6ca9.jpg" alt="Home Banner" class="home-banner-img" />
    </div>
    <router-outlet />
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('website');
}
