import { Component, inject, OnInit } from '@angular/core';
import { KorisnikService } from '../services/korisnik.service';
import { Korisnik } from '../models/korisnik';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-admin-korisnici',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './admin-korisnici.component.html',
  styleUrl: './admin-korisnici.component.css'
})
export class AdminKorisniciComponent implements OnInit {
  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
      if(this.korisnik.tip != "admin") this.ruter.navigate(["/"])
    } else {
      this.ruter.navigate(["/"])
    }

    this.getKorisnike()
  }

  private ruter = inject(Router)
  private korService = inject(KorisnikService)
  private adminService = inject(AdminService)

  korisnik: Korisnik = new Korisnik()
  korisnici: Korisnik[] = []

  logout() {
    this.korService.logout()
  }

  getKorisnike() {
    this.korService.getKorisnike().subscribe(data => {
      if(data) {
        for(let k of data) {
         if(k.tip != "admin") this.korisnici.push(k)
        }
      }
    })
  }

  deaktivirajKor(idk: Number) {
    this.adminService.deaktivirajKorisnika(idk).subscribe(data => {
      if(data) {

      }
    })
  }

  updateKorIme(idk: Number, korIme: String) {
    this.korService.updateKorIme(idk, korIme).subscribe(data => {
      if(data) {

      }
    })
  }

  updateIme(idk: Number, ime: string) {
    this.korService.updateIme(idk, ime).subscribe(data => {
      if(data) {

      }
    })
  }

  updatePrezime(idk: Number, prezime: string) {
    this.korService.updatePrezime(idk, prezime).subscribe(data => {
      if(data) {
        
      }
    })
  }

  updateMejl(idk: Number, mejl: string) {
    this.korService.updateMejl(idk, mejl).subscribe(data => {
      if(data) {
        
      }
    })
  }

  updateAdresa(idk: Number, adresa: string) {
    this.korService.updateAdresa(idk, adresa).subscribe(data => {
      if(data) {
        
      }
    })
  }

  updateTelefon(idk: Number, telefon: string) {
    this.korService.updateTelefon(idk, telefon).subscribe(data => {
      if(data) {
        
      }
    })
  }

  updateBrKartice(idk: Number, brKartice: string) {
    this.korService.updateBrKartice(idk, brKartice).subscribe(data => {
      if(data) {
        
      }
    })
  }

}
