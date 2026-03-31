import { Component, inject, OnInit } from '@angular/core';
import { VikendiceService } from '../services/vikendice.service';
import { Vikendica } from '../models/vikendica';
import { KorisnikService } from '../services/korisnik.service';
import { CommonModule, NgStyle } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Korisnik } from '../models/korisnik';
import { RezervacijeService } from '../services/rezervacije.service';

@Component({
  selector: 'app-admin-vikendice',
  standalone: true,
  imports: [CommonModule, RouterLink, NgStyle],
  templateUrl: './admin-vikendice.component.html',
  styleUrl: './admin-vikendice.component.css'
})
export class AdminVikendiceComponent implements OnInit {
  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
      if(this.korisnik.tip != "admin") this.ruter.navigate(["/"])
    } else {
      this.ruter.navigate(["/"])
    }

    this.getVikendice()
  }

  private ruter = inject(Router)
  private vikendService = inject(VikendiceService)
  private korService = inject(KorisnikService)
  private rezService = inject(RezervacijeService)

  korisnik: Korisnik = new Korisnik()
  korisnici: Korisnik[] = []
  vikendice: Vikendica[] = []
  ocene: any = []
  vikendiceBlok: Vikendica[] = []
  blokiraneVikendice: Vikendica[] = []

  logout() {
    this.korService.logout()
  }

  getVikendice() {
    this.vikendService.getVikendice().subscribe(data => {
      if(data) {
        this.vikendice = data

        this.korService.getKorisnike().subscribe(data => {
          if(data) {
            this.korisnici = data
          }
        })

        this.rezService.getRezervacije().subscribe(data => {
          if(data) {
            this.vikendice.forEach(v => {
              const oceneVikendice = data
                .filter(r => r.vikendica === v.idV && r.ocena > 0)
                .sort((a, b) => new Date(b.datumOcene).getTime() - new Date(a.datumOcene).getTime()) 
                .slice(0, 3) 
                .map(r => r.ocena);

                if(oceneVikendice.length === 3 && oceneVikendice.every(o => o < 2)) this.vikendiceBlok.push(v)

                if (v.datBlokiranja) {
                  const sada = new Date()
                  const datumBlokiranja = new Date(v.datBlokiranja)
                  const razlikaMS = sada.getTime() - datumBlokiranja.getTime()
                  const razlikaSati = razlikaMS / (1000 * 60 * 60)

                  if (razlikaSati <= 48) {
                    this.blokiraneVikendice.push(v)
                  }
                }
            })
          }
        })
      }
    })
  }

  blokirajVikendicu(idv: Number) {
    let dat = (new Date()).toString()
    this.vikendService.blokirajVikendicu(idv, dat).subscribe(data => {
      if(data) {

      }
    })
  }

}
