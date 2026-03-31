import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KorisnikService } from '../services/korisnik.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent implements OnInit {

  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.ruter.navigate(["/profil"])
    }
  }

  private korService = inject(KorisnikService)
  private ruter = inject(Router)

  korIme = ""
  lozinka = ""
  poruka = ""

  login() {
    this.korService.login(this.korIme, this.lozinka).subscribe(data=>{
      if(data) {
        if(data.tip == "admin") {
          localStorage.setItem("loggedUser", JSON.stringify(data))
          this.ruter.navigate(["admin"])
        } else
          this.poruka = "Neispravni kredencijali"
      }
      else 
        this.poruka = "Neispravni kredencijali"
    })
  }
}
