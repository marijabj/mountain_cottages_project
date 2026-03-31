import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { KorisnikService } from '../services/korisnik.service';
import { CommonModule } from '@angular/common';
import { VikendiceService } from '../services/vikendice.service';
import { RezervacijeService } from '../services/rezervacije.service';
import { Vikendica } from '../models/vikendica';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pocetna',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './pocetna.component.html',
  styleUrl: './pocetna.component.css'
})
export class PocetnaComponent implements OnInit {

  ngOnInit(): void {
    const counters = document.querySelectorAll<HTMLElement>('.number');

    counters.forEach(counter => {
      const updateCount = () => {
        const target = Number(counter.getAttribute('data-target'));
        const count = Number(counter.innerText);

        const increment = 1;

        if (count < target) {
          counter.innerText = String(Math.min(count + increment, target));
          setTimeout(updateCount, 500);
        } else {
          counter.innerText = String(target);
        }
      };

      updateCount();
    })

    this.getVikendice()
    this.getKorisnike()
    this.getRezervacije()
  }

  private ruter = inject(Router)
  private vikendService = inject(VikendiceService)
  private korService = inject(KorisnikService)
  private rezService = inject(RezervacijeService)

  menuOpen = false;

  ukBrVikendica = 0
  ukBrVlasnika = 0
  ukBrTurista = 0
  rez24h = 0
  rez7d = 0
  rez30d = 0

  vikendice: Vikendica[] = []

  sortVrsta = ""
  sortKolona = ""

  searchNaziv = ""
  searchMesto = ""

  getVikendice() {
    this.vikendService.getVikendice().subscribe(data => {
      if(data) {
        this.ukBrVikendica = data.length

        this.vikendice = data
      }
    })
  }

  getKorisnike() {
    this.korService.getKorisnike().subscribe(data => {
      if(data) {
        for(let k of data) {
          if(k.tip == "turista") this.ukBrTurista++
          else if(k.tip == "vlasnik") this.ukBrVlasnika++
        }
      }
    })
  }

  getRezervacije() {
    this.rezService.getRezervacije().subscribe(data => {
      if(data) {
        this.rez24h = 0
        this.rez7d = 0
        this.rez30d = 0
        const danas = new Date()
        const danMS = 24 * 60 * 60 * 1000

        for(let r of data) {
          let datumRez = new Date(r.datumRez)

          const razlika = danas.getTime() - datumRez.getTime()

          if (razlika <= danMS) this.rez24h++
          if (razlika <= 7 * danMS) this.rez7d++
          if (razlika <= 30 * danMS) this.rez30d++
        }
      }
    })
  }


  sortiraj() {
    let sortiraneVikendice = []

    if(this.sortKolona == "naziv") {

        for(let v of this.vikendice) {
          if(sortiraneVikendice.length == 0) sortiraneVikendice.push(v)
          else {
            let flag = false;

            for (let i = 0; i < sortiraneVikendice.length; i++) {
              if(this.sortVrsta == "neopadajuce") {
                if(v.naziv <= sortiraneVikendice[i].naziv) {
                  sortiraneVikendice.splice(i, 0, v);
                  flag = true;
                  break;
                }
              } else if(this.sortVrsta == "nerastuce") {
                if(v.naziv >= sortiraneVikendice[i].naziv) {
                  sortiraneVikendice.splice(i, 0, v);
                  flag = true;
                  break;
                }
              }
            }
            
            if(!flag) sortiraneVikendice.push(v)
          }
        }

    } else if(this.sortKolona == "mesto") {

      for(let v of this.vikendice) {
        if(sortiraneVikendice.length == 0) sortiraneVikendice.push(v)
        else {
          let flag = false;

          for (let i = 0; i < sortiraneVikendice.length; i++) {
            if(this.sortVrsta == "neopadajuce") {
              if(v.mesto <= sortiraneVikendice[i].mesto) {
                sortiraneVikendice.splice(i, 0, v);
                flag = true;
                break;
              }
            } else if(this.sortVrsta == "nerastuce") {
              if(v.mesto >= sortiraneVikendice[i].mesto) {
                sortiraneVikendice.splice(i, 0, v);
                flag = true;
                break;
              }
            }
          }
          
          if(!flag) sortiraneVikendice.push(v)
        }
      }

    } else if(this.sortKolona == "letnjaCena") {

      for(let v of this.vikendice) {
        if(sortiraneVikendice.length == 0) sortiraneVikendice.push(v)
        else {
          let flag = false;

          for (let i = 0; i < sortiraneVikendice.length; i++) {
            if(this.sortVrsta == "neopadajuce") {
              if(v.letnjaCena <= sortiraneVikendice[i].letnjaCena) {
                sortiraneVikendice.splice(i, 0, v);
                flag = true;
                break;
              }
            } else if(this.sortVrsta == "nerastuce") {
              if(v.letnjaCena >= sortiraneVikendice[i].letnjaCena) {
                sortiraneVikendice.splice(i, 0, v);
                flag = true;
                break;
              }
            }
          }
          
          if(!flag) sortiraneVikendice.push(v)
        }
      }

    } else if(this.sortKolona == "zimskaCena") {
        for(let v of this.vikendice) {
          if(sortiraneVikendice.length == 0) sortiraneVikendice.push(v)
          else {
            let flag = false;

            for (let i = 0; i < sortiraneVikendice.length; i++) {
              if(this.sortVrsta == "neopadajuce") {
                if(v.zimskaCena <= sortiraneVikendice[i].zimskaCena) {
                  sortiraneVikendice.splice(i, 0, v);
                  flag = true;
                  break;
                }
              } else if(this.sortVrsta == "nerastuce") {
                if(v.zimskaCena >= sortiraneVikendice[i].zimskaCena) {
                  sortiraneVikendice.splice(i, 0, v);
                  flag = true;
                  break;
                }
              }
            }
            
            if(!flag) sortiraneVikendice.push(v)
          }
        }
    }

    this.vikendice = sortiraneVikendice
  }

  pretrazi() {
    this.vikendService.getVikendice().subscribe(data => {
      if(data) {
        this.vikendice = data
        let pretragaVikendice: Vikendica[] = []

        if(this.searchMesto != "") {
          for(let v of this.vikendice) {
            if(v.mesto.toLowerCase().includes(this.searchMesto.toLowerCase())) pretragaVikendice.push(v)
          }
        }

        if(this.searchNaziv != "") {
          for(let v of this.vikendice) {
            if(v.naziv.toLowerCase().includes(this.searchNaziv.toLowerCase())) pretragaVikendice.push(v)
          }
        }

        this.vikendice = pretragaVikendice
      }
    })
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

}
