import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  // Kita import RouterOutlet supaya bisa gonta-ganti halaman (Login <-> Dashboard)
  imports: [RouterOutlet], 
  template: `
    <router-outlet></router-outlet>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      width: 100vw;
    }
  `]
})
export class AppComponent {
  title = 'gp-mining-web';
}