import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 👈 1. Import ini

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule], // 👈 2. Masukkan ke dalam array imports
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

}