import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Penting buat router-outlet
import { HeaderComponent } from '../header/header.component';
import { MapComponent } from '../../features/map/map.component'; // 👈 WAJIB ADA INI

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    HeaderComponent, 
    MapComponent // 👈 WAJIB MASUK SINI BIAR <app-map> BISA DIBACA
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent { }