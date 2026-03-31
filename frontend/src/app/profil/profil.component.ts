import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { KorisnikService } from '../services/korisnik.service';
import { Router, RouterLink } from '@angular/router';
import { Korisnik } from '../models/korisnik';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.css'
})
export class ProfilComponent implements OnInit {

  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      this.korisnik = JSON.parse(k)
      if(this.korisnik.tip == "admin") this.ruter.navigate(["/admin"])
    } else {
      this.ruter.navigate(["/"])
    }

    this.setDefaultSlika()
    console.log(this.korisnik)

  }

  private korService = inject(KorisnikService)
  private ruter = inject(Router)

  korisnik: Korisnik = new Korisnik()
  slikaUrl: string = ""

  logout() {
    this.korService.logout()
  }

  setDefaultSlika() {
    if (!this.korisnik.slika || this.korisnik.slika.trim() === '') {
      this.korisnik.slika = this.korisnik.pol === 'zenski' ? 'woman.png' : 'man.png'
      this.slikaUrl = 'assets/images/' + this.korisnik.slika
    } else {
      this.slikaUrl = 'http://localhost:4000/uploads/' + this.korisnik.slika + '?t=' + new Date().getTime()
    }
  }

  updateIme() {
    this.korService.updateIme(this.korisnik.idK, this.korisnik.ime).subscribe(data => {
      if(data) {
        this.korisnik = data

        localStorage.setItem("loggedUser", JSON.stringify(this.korisnik))
      }
    })
  }

  updatePrezime() {
    this.korService.updatePrezime(this.korisnik.idK, this.korisnik.prezime).subscribe(data => {
      if(data) {
        this.korisnik = data

        localStorage.setItem("loggedUser", JSON.stringify(this.korisnik))
      }
    })
  }

  updateMejl() {
    this.korService.updateMejl(this.korisnik.idK, this.korisnik.mejl).subscribe(data => {
      if(data) {
        this.korisnik = data

        localStorage.setItem("loggedUser", JSON.stringify(this.korisnik))
      }
    })
  }

  updateAdresa() {
    this.korService.updateAdresa(this.korisnik.idK, this.korisnik.adresa).subscribe(data => {
      if(data) {
        console.log(data)
        this.korisnik = data

        localStorage.setItem("loggedUser", JSON.stringify(this.korisnik))
      }
    })
  }

  updateTelefon() {
    this.korService.updateTelefon(this.korisnik.idK, this.korisnik.telefon).subscribe(data => {
      if(data) {
        this.korisnik = data

        localStorage.setItem("loggedUser", JSON.stringify(this.korisnik))
      }
    })
  }

  updateBrKartice() {
    this.korService.updateBrKartice(this.korisnik.idK, this.korisnik.brKartice).subscribe(data => {
      if(data) {
        this.korisnik = data

        localStorage.setItem("loggedUser", JSON.stringify(this.korisnik))
      }
    })
  }

  @ViewChild('fileInput') fileInput!: ElementRef;

  triggerImageUpload(): void {
    this.fileInput.nativeElement.click();
  }

  handleImageUpload(event: any): void {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.match('image.*')) {
      alert('Izaberite iskljucivo slike')
      return
    }

    const img = new Image();
    img.onload = () => {
      const width = img.width
      const height = img.height

      if (width < 100 || height < 100 || width > 300 || height > 300) {
        alert('Dimenzije slike moraju biti između 100x100 i 300x300 piksela')
        return
      }

      const formData = new FormData()
      formData.append('slika', file) 
      formData.append('idK', this.korisnik.idK.toString())

      this.korService.updateSliku(formData).subscribe(data => {
        if(data) {
          this.korisnik = data

          localStorage.setItem("loggedUser", JSON.stringify(this.korisnik))
        }
      })
    }

    const reader = new FileReader();
    reader.onload = (e: any) => (img.src = e.target.result);
    reader.readAsDataURL(file);
  }

}
