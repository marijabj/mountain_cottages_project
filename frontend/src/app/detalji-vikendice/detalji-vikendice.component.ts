import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VikendiceService } from '../services/vikendice.service';
import { Vikendica } from '../models/vikendica';
import { RezervacijeService } from '../services/rezervacije.service';
import { Rezervacija } from '../models/rezervacija';
import { FormsModule } from '@angular/forms';
import { Korisnik } from '../models/korisnik';
import { KorisnikService } from '../services/korisnik.service';
import { CommonModule } from '@angular/common';
import L from 'leaflet';

@Component({
  selector: 'app-detalji-vikendice',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './detalji-vikendice.component.html',
  styleUrl: './detalji-vikendice.component.css'
})
export class DetaljiVikendiceComponent implements OnInit {

  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
    } else {
      this.ruter.navigate(["/"])
    }

    let n = this.ruta.snapshot.paramMap.get("naziv")
    if(n) 
      this.vikendNaziv = n

    this.getVikendicu()
  }

  private ruter = inject(Router)
  private ruta = inject(ActivatedRoute)
  private korService = inject(KorisnikService)
  private vikendService = inject(VikendiceService)
  private rezService = inject(RezervacijeService)

  selectedImage: string = ""
  vikendNaziv = ""
  korisnik: Korisnik = new Korisnik()
  korisnici: Korisnik[] = []
  vikendica: Vikendica = new Vikendica()
  usluge: String[] = []
  komentari: any = []
  rezVikendice: Rezervacija[] = []
  ocena = 0.0
  brRez = 0
  idR = 0

  private map!: L.Map

  logout() {
    this.korService.logout()
  }

  getVikendicu() {
    this.vikendService.getVikendice().subscribe(data => {
      if(data) {
        for(let v of data) {
          if(v.naziv == this.vikendNaziv) this.vikendica = v
        }

        if (this.vikendica && this.vikendica.slike && this.vikendica.slike.length > 0) {
          this.selectedImage = this.vikendica.slike[0]
        }

        this.usluge = this.vikendica.usluge.split(',').map(u => u.trim())

        if(this.vikendica?.koordSirina && this.vikendica?.koordDuzina) {
          setTimeout(() => { 
            this.initMap()
          }, 0)
        }

        this.korService.getKorisnike().subscribe(data => {
          if(data) {
            this.korisnici = data
          }
        })

        // dohvati komentare
        this.rezService.getRezervacije().subscribe(data => {
          if(data) {
            let cnt = 0
            for(let r of data) {
              if(r.vikendica == this.vikendica.idV) {
                cnt++
                for(let k of this.korisnici) {
                  if(k.idK == r.turista) {
                    this.komentari.push({
                      korisnik: k.korIme,
                      komentar: r.komentar
                    })
                  }
                }
                this.ocena += r.ocena
                this.rezVikendice.push(r)
              }
            }
            this.ocena = this.ocena/cnt
          }
        })
      }
    })
  }

  selectImage(img: string) {
    this.selectedImage = img
  }

  step = 1
  rez: Rezervacija = new Rezervacija()
  brojKartice: string = this.korisnik.brKartice
  ukupnaCena: number = 0

  nextStep() {
    if (!this.rez.datumPocetka || !this.rez.datumKraja || this.rez.brojOdraslih <= 0) {
      alert("Molimo unesite sve potrebne podatke.")
      return;
    }

    // provera datuma
    let start = this.rez.datumPocetka.toString()
    let end = this.rez.datumKraja.toString()

    if (end <= start) {
      alert("Datum kraja mora biti posle datuma pocetka.")
      return;
    }

    if ((new Date(start)).getHours() < 14) {
      alert("Vreme ulaska mora biti posle 14h!")
      return;
    }
    if ((new Date(end)).getHours() > 10) {
      alert("Vreme izlaska mora biti do 10h!")
      return;
    }

    let diffTime = Math.abs(new Date(end).getTime() - new Date(start).getTime())
    let brojNocenja = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    // ukupna cena
    const mesec = (new Date(start)).getMonth()  // 0 = jan

    const cenaPoOsobi = (mesec >= 4 && mesec <= 7) ? this.vikendica.letnjaCena : this.vikendica.zimskaCena

    this.ukupnaCena += cenaPoOsobi * (this.rez.brojOdraslih + this.rez.brojDece) * brojNocenja

    this.step = 2
  }

  potvrdiRezervaciju() {
    if (!/^(300|301|302|303|36|38)\d{12}$/.test(this.brojKartice) &&
        !/^(51|52|53|54|55)\d{14}$/.test(this.brojKartice) &&
        !/^(4539|4556|4916|4532|4929|4485|4716)\d{12}$/.test(this.brojKartice)) {
          
      alert("Unesite validan broj kartice (16 cifara).")
      return
    }

    if (this.rez.dodatniZahtevi.length > 500) {
      alert("Dodatni zahtevi mogu imati najvise 500 karaktera.")
      return
    }

    const formData = new FormData()

    let poruka = ""
    this.rez.datumRez = (new Date()).toString()
    this.rez.turista = this.korisnik.idK
    this.rez.vikendica = this.vikendica.idV

    // provera da li je vec rezervisana u izabranom periodu
    for(let r of this.rezVikendice) {
      if(r.datumPocetka < this.rez.datumKraja && r.datumPocetka > r.datumPocetka && r.status == 1) {
        alert("Vikendica je vec rezervisana za uneti period. Izaberite druge datume.")
        return
      }
    }

    // provera da li je vikendica blokirana
    if (this.vikendica.datBlokiranja != "") {
      let blokOd = new Date(this.vikendica.datBlokiranja);
      let danas = new Date();

      let razlikaMs = danas.getTime() - blokOd.getTime();
      let razlikaSati = razlikaMs / (1000 * 60 * 60);

      if (razlikaSati < 48) {
        alert("Vikendica je blokirana i privremeno nedostupna za rezervisanje.");
        return;
      }
    }

    // rezervisi
    this.rezService.napraviRezervaciju(this.rez).subscribe(data => {
      if(data) {
        poruka = data.poruka
        alert(poruka + ` ${this.rez.vikendica} od ${this.rez.datumPocetka} do ${this.rez.datumKraja}.
              Ukupna cena: ${this.ukupnaCena} RSD. Hvala na poverenju!`)
      }
    })

    // reset
    this.rez = new Rezervacija()
    this.step = 1
  }

  private initMap(): void {
    this.map = L.map('map', {
      center: [this.vikendica.koordSirina, this.vikendica.koordDuzina],
      zoom: 13
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(this.map)

    L.marker([this.vikendica.koordSirina, this.vikendica.koordDuzina])
      .addTo(this.map)
      .bindPopup(`<b>${this.vikendica.naziv}</b><br>${this.vikendica.mesto}`)
      .openPopup()
  }

}
