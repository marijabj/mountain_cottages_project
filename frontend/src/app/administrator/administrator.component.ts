import { Component, inject, OnInit } from '@angular/core';
import { KorisnikService } from '../services/korisnik.service';
import { Korisnik } from '../models/korisnik';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-administrator',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './administrator.component.html',
  styleUrl: './administrator.component.css'
})
export class AdministratorComponent implements OnInit {
  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
      if(this.korisnik.tip != "admin") this.ruter.navigate(["/"])
    } else {
      this.ruter.navigate(["/"])
    }

    this.getNeodobreneKorisnike()
  }

  private korService = inject(KorisnikService)
  private adminService = inject(AdminService)
  private ruter = inject(Router)

  korisnik: Korisnik = new Korisnik()
  neodobreni: Korisnik[] = []

  logout() {
    this.korService.logout()
  }

  getNeodobreneKorisnike() {
    this.adminService.getNeodobreneKorisnike().subscribe(data => {
      if(data) {
        this.neodobreni = data
      }
    })
  }

  prihvatiKorisnika(idk: Number) {
    this.adminService.prihvatiKorisnika(idk).subscribe(data => {
      if(data) {

      }
    })
  }

  odbaciKorisnika(idk: Number) {
    this.adminService.odbaciKorisnika(idk).subscribe(data => {
      if(data) {
        
      }
    })
  }

}
