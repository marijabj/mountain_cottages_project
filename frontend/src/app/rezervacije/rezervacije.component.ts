import { Component, inject, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { KorisnikService } from '../services/korisnik.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { RezervacijeService } from '../services/rezervacije.service';
import { Rezervacija } from '../models/rezervacija';
import { VikendiceService } from '../services/vikendice.service';
import { Vikendica } from '../models/vikendica';
import { FormsModule } from '@angular/forms';
import { CalendarOptions, EventClickArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { FullCalendarModule } from '@fullcalendar/angular';
import { MatDialog } from '@angular/material/dialog';
import { RezervacijaDialogComponent } from '../rezervacija-dialog/rezervacija-dialog.component';

@Component({
  selector: 'app-rezervacije',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, FullCalendarModule],
  templateUrl: './rezervacije.component.html',
  styleUrl: './rezervacije.component.css'
})
export class RezervacijeComponent implements OnInit {
  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
    } else {
      this.ruter.navigate(["/"])
    }

    this.getRezervacije()

    this.danas = (new Date()).toISOString().slice(0,16)
  }

  private dialog = inject(MatDialog)
  private ruter = inject(Router)
  private korService = inject(KorisnikService)
  private rezService = inject(RezervacijeService)
  private vikendService = inject(VikendiceService)

  korisnik: Korisnik = new Korisnik()
  rezervacije: any = []
  mojeRezervacije: Rezervacija[] = []
  vikendice: Vikendica[] = []
  mojeVikendice: Vikendica[] = []
  danas = ""

  logout() {
    this.korService.logout()
  }

  getRezervacije() {
    this.vikendService.getVikendice().subscribe(data => {
      if(data) {
        this.vikendice = data
        for(let v of data) {
          if(v.vlasnik == this.korisnik.idK) this.mojeVikendice.push(v)
        }

        this.rezService.getRezervacije().subscribe(data => {
        if(data) {
          if(this.korisnik.tip == "vlasnik") {
            for(let r of data) {
              for(let v of this.mojeVikendice) {
                if(r.vikendica == v.idV) {
                  this.rezervacije.push({ 
                    idR: r.idRez,
                    vikendica: v.naziv,
                    datOd: r.datumPocetka,
                    datDo: r.datumKraja
                  })
                }
              }
            }
          } else if(this.korisnik.tip == "turista") {
            for(let r of data) {
              if(r.turista == this.korisnik.idK) this.mojeRezervacije.push(r)
            }
          }

          const events = this.rezervacije.map((r: any) => {
            let color = ''
            if (new Date(r.datDo) < new Date()) {
              color = 'gray' // prosle rezervacije
            } else if (r.status === 0) {
              color = 'yellow' // cekanje
            } else if (r.status === 1) {
              color = 'green' // potvrdjeno
            } else {
              color = 'red' // odbijeno
            }

            return {
              id: r.idR,
              title: r.vikendica,
              start: new Date(r.datOd),
              end: new Date(r.datDo),
              color
            }
          })

          this.calendarOptions = {
            ...this.calendarOptions,
            events: events
          }

        }
      })
        }
      })
  }

  // turista

  mozeOtkazati(r: any): boolean {
    const sada = new Date(); 
    const pocetak = new Date(r.datumPocetka)

    const diff = pocetak.getTime() - sada.getTime()

    // razlika u danima
    const diffDani = diff / (1000 * 60 * 60 * 24)

    return diffDani >= 1 // moze otkazati ako je barem 1 dan ranije
  }

  prikaziFormu: boolean = false
  trenutnaRezervacija: Rezervacija = new Rezervacija()

  otvoriFormu(r: any) {
    this.trenutnaRezervacija = r
    this.prikaziFormu = true
  }

  zatvoriFormu() {
    this.prikaziFormu = false
  }

  dodajKomentarOcenu() {
    if(this.korisnik.tip == "turista") {
      if (this.trenutnaRezervacija) {
        this.rezService.dodajKomentarOcenu(this.trenutnaRezervacija.idRez, this.trenutnaRezervacija.komentar, this.trenutnaRezervacija.ocena).subscribe(data => {
          if(data) {

          }
        })
      }
    } else if(this.korisnik.tip == "vlasnik") {
      if (this.trenutnaRezervacija) {
        this.rezService.dodajKomentar(this.trenutnaRezervacija.idRez, this.trenutnaRezervacija.komentar).subscribe(data => {
          if(data) {

          }
        })
      }
    }
    this.zatvoriFormu();
    this.trenutnaRezervacija.komentar = ""
    this.trenutnaRezervacija.ocena = 0
  }

  // vlasnik

  potvrdiRezervaciju(rez: Rezervacija) {
    this.rezService.potvrdiRezervaciju(rez.idRez).subscribe(data => {
      if(data) {

      }
    })
  }

  odbijRezervaciju(rez: Rezervacija) {
    this.rezService.odbijRezervaciju(rez.idRez).subscribe(data => {
      if(data) {
        this.trenutnaRezervacija = rez
        this.prikaziFormu = true
      }
    })
  }

  // kalendar
  prikaziDialog = false
  izabranaRezervacija: any = null
  events: any[] = []

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    aspectRatio: 1.8,
    events: [],
    eventClick: this.handleEventClick.bind(this)
  }

  handleEventClick(info: any) {
    const dialogRef = this.dialog.open(RezervacijaDialogComponent, {
      width: '400px',
      disableClose: true,
      data: { rezervacija: info.event }
    })

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'potvrdi') {
        this.rezService.potvrdiRezervaciju(info.event.idRez).subscribe(data => {
          if(data) {

          }
        })
        console.log("Rezervacija je potvrdjena:", info.event.idRez)
      } else if (result === 'odbij') {
        this.rezService.odbijRezervaciju(info.event.idRez).subscribe(data => {
          if(data) {
            
          }
        })
        console.log("Rezervacija je odbijena:", info.event.idRez)
      }
    })
  }

}
