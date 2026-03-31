import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { KorisnikService } from '../services/korisnik.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k)
      this.ruter.navigate(["/profil"])
  }

  private korService = inject(KorisnikService)
  private ruter = inject(Router)

  korIme = ""
  lozinka = ""
  poruka = ""

  login() {
    this.korService.login(this.korIme, this.lozinka).subscribe(data => {
      if(data) {
        if(data.status == 0) {
          this.poruka = "Postoji zahtev za registraciju koji je u obradi!"
        } else if(data.status == 2) {
          this.poruka = "Korisnik sa unetim kredencijalima je deaktiviran!"
        } else {
          localStorage.setItem("loggedUser", JSON.stringify(data))
          this.ruter.navigate(["profil"])
        }
      } else {
        this.poruka = "Neispravni kredencijali"
      }
    })
  }

}
