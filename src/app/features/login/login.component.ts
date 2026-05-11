import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html'
})
export class LoginComponent {
  
  constructor(private router: Router) {}

  // Sekarang fungsinya menerima teks dari HTML
  masukDashboard(password: string) {
    
    // Setel password rahasia lu di sini
    const passwordBenar = 'geomac2026'; 

    if (password === passwordBenar) {
      // Kalau password benar, buka pintu!
      console.log("Akses Diterima!");
      this.router.navigate(['/dashboard']); 
    } else {
      // Kalau salah, kasih peringatan!
      alert('⚠️ PASSWORD SALAH! AKSES DITOLAK.');
    }
    
  }
}