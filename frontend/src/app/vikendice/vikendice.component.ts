import { Component, inject, OnInit } from '@angular/core';
import { KorisnikService } from '../services/korisnik.service';
import { Korisnik } from '../models/korisnik';
import { CommonModule } from '@angular/common';
import { Vikendica } from '../models/vikendica';
import { VikendiceService } from '../services/vikendice.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RezervacijeService } from '../services/rezervacije.service';

@Component({
  selector: 'app-vikendice',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './vikendice.component.html',
  styleUrl: './vikendice.component.css'
})
export class VikendiceComponent implements OnInit {
  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
    } else {
      this.ruter.navigate(["/"])
    }

    this.getVikendice()
  }

  private ruter = inject(Router)
  private korService = inject(KorisnikService)
  private vikendService = inject(VikendiceService)
  private rezService = inject(RezervacijeService)

  poruka = ""
  korisnik: Korisnik = new Korisnik()
  vikendice: Vikendica[] = []
  mojeVikendice: Vikendica[] = []
  ocene: any = []
  vikendica: Vikendica = new Vikendica()

  sortVrsta = ""
  sortKolona = ""

  searchNaziv = ""
  searchMesto = ""

  logout() {
    this.korService.logout()
  }

  getVikendice() {
    this.vikendService.getVikendice().subscribe(data => {
      if(data) {
        if(this.korisnik.tip == "turista") {
          this.vikendice = data

          this.rezService.getRezervacije().subscribe(data => {
            if(data) {
              for(let r of data) {
                for(let v of this.vikendice) {
                  if(r.vikendica == v.idV) {
                    this.ocene.push({'idV': v.idV, 'ocena': r.ocena})
                  }
                }
              }
            }
          })
        } else if(this.korisnik.tip == "vlasnik") {
          for(let v of data) {
            if(v.vlasnik == this.korisnik.idK) this.mojeVikendice.push(v)
          }
        }
      }
    })
  }

  prosecnaOcena(idv: number) : number {
    let prosek = 0
    let br = 0

    for(let o of this.ocene) {
      if(o.idV == idv) {
        prosek += o.ocena
        br++
      }
    }
    if(prosek != 0 && br != 0) prosek = prosek/br

    return prosek
  }

  // turista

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

        if(this.searchMesto != "" || this.searchNaziv != "") this.vikendice = pretragaVikendice
      }
    })
  }

  // vlasnik

  updateNaziv(idv: Number, naziv: String) {
    this.vikendService.updateNaziv(idv, naziv).subscribe(data => {
      if(data) {

      }
    })
  }

  updateMesto(idv: Number, mesto: String) {
    this.vikendService.updateMesto(idv, mesto).subscribe(data => {
      if(data) {

      }
    })
  }

  updateUsluge(idv: Number, usluge: String) {
    this.vikendService.updateUsluge(idv, usluge).subscribe(data => {
      if(data) {

      }
    })
  }

  updateLetnjaCena(idv: Number, cena: Number) {
    this.vikendService.updateLetnjaCena(idv, cena).subscribe(data => {
      if(data) {

      }
    })
  }

  updateZimskaCena(idv: Number, cena: Number) {
    this.vikendService.updateZimskaCena(idv, cena).subscribe(data => {
      if(data) {

      }
    })
  }

  updateTelefon(idv: Number, telefon: String) {
    this.vikendService.updateTelefon(idv, telefon).subscribe(data => {
      if(data) {

      }
    })
  }

  updateSirina(idv: Number, sirina: Number) {
    this.vikendService.updateSirina(idv, sirina).subscribe(data => {
      if(data) {

      }
    })
  }

  updateDuzina(idv: Number, duzina: Number) {
    this.vikendService.updateDuzina(idv, duzina).subscribe(data => {
      if(data) {

      }
    })
  }

  obrisiVikendicu(idv: Number) {
    this.vikendService.obrisiVikendicu(idv).subscribe(data => {
      if(data) {

      }
    })
  }

  dodajVikendicu() {
    this.vikendica.vlasnik = this.korisnik.idK

    const formData = new FormData();
    formData.append('naziv', this.vikendica.naziv)
    formData.append('mesto', this.vikendica.mesto)
    formData.append('vlasnik', this.vikendica.vlasnik.toString())
    formData.append('usluge', this.vikendica.usluge)
    formData.append('letnjaCena', this.vikendica.letnjaCena.toString())
    formData.append('zimskaCena', this.vikendica.zimskaCena.toString())
    formData.append('telefon', this.vikendica.telefon)
    formData.append('koordSirina', this.vikendica.koordSirina.toString())
    formData.append('koordDuzina', this.vikendica.koordDuzina.toString())

    for (let i = 0; i < this.vikendica.slike.length; i++) {
      formData.append('slike', this.vikendica.slike[i])
    }

    this.vikendService.dodajVikendicu(formData).subscribe(data => {
      this.poruka = data.poruka
    })
  }

  onFileSelected(event: any) {
    this.vikendica.slike = Array.from(event.target.files)
  }

  onJsonSelected(event: any) {
    const file = event.target.files[0]
    if (!file) return;

    const reader = new FileReader()
    reader.onload = (e: any) => {
      try {
        const jsonData = JSON.parse(e.target.result)

        this.vikendica.naziv = jsonData.naziv || ''
        this.vikendica.mesto = jsonData.mesto || ''
        this.vikendica.usluge = jsonData.usluge || ''
        this.vikendica.letnjaCena = jsonData.letnjaCena || 0
        this.vikendica.zimskaCena = jsonData.zimskaCena || 0
        this.vikendica.telefon = jsonData.telefon || ''
        this.vikendica.koordSirina = jsonData.koordSirina || 0
        this.vikendica.koordDuzina = jsonData.koordDuzina || 0

        this.vikendica.slike = [];

        this.poruka = "Podaci uspešno učitani iz JSON fajla!"
      } catch (err) {
        console.error("Greška pri čitanju JSON fajla:", err)
        this.poruka = "Nevažeći JSON fajl."
      }
    }

    reader.readAsText(file)
  }


}
