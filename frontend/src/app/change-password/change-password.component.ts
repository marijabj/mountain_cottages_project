import { Component, inject, OnInit } from '@angular/core';
import { KorisnikService } from '../services/korisnik.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Korisnik } from '../models/korisnik';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent implements OnInit {

  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
    } else {
      this.ruter.navigate(["/"])
    }

    this.trenLozinka = "";
    this.novaLozinka = "";
    this.ponovljenaNova = "";
  }

  private korService = inject(KorisnikService)
  private ruter = inject(Router)

  trenLozinka = ""
  novaLozinka = ""
  ponovljenaNova = ""
  poruka = ""
  korisnik: Korisnik = new Korisnik()

  logout() {
    this.korService.logout()
  }

  changePassword() {
    if(this.novaLozinka != this.ponovljenaNova)
      this.poruka = "Nova lozinka i ponovljena nova lozinka se ne poklapaju!"
    else { 
      this.korService.changePassword(this.korisnik.idK, this.trenLozinka, this.novaLozinka).subscribe(data => {
        if(data) {
          this.poruka = data.poruka

          if(this.poruka == "Lozinka je uspesno promenjena!") {
            this.korService.logout()
            this.ruter.navigate(["login"])
          }
        }
      })
    }
  }

}
