import { Component, inject, OnInit } from '@angular/core';
import { KorisnikService } from '../services/korisnik.service';
import { Router, RouterLink } from '@angular/router';
import { Korisnik } from '../models/korisnik';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {

  ngOnInit(): void {
    let k = localStorage.getItem("loggedUser")
    if(k) 
      this.ruter.navigate(["/profil"])
  }

  private ruter = inject(Router)
  private korService = inject(KorisnikService)

  korisnik: Korisnik = new Korisnik()
  poruka = ""

  // tip kartice
  getCardType(): string | null {
    const num = this.korisnik.brKartice;
    if (!num) return null;

    if (/^(300|301|302|303|36|38)\d{12}$/.test(num)) return 'diners';
    if (/^(51|52|53|54|55)\d{14}$/.test(num)) return 'master';
    if (/^(4539|4556|4916|4532|4929|4485|4716)\d{12}$/.test(num)) return 'visa';

    return null;
  }

  selectedFile: File | null = null;

  onFileSelected(event: any) {
    const file = event.target.files[0]
    this.korisnik.slika = file
  }

  register() {
    if (!this.korisnik.slika) {
      this.korisnik.slika = ""
    }

    const formData = new FormData();
    formData.append('korIme', this.korisnik.korIme)
    formData.append('lozinka', this.korisnik.lozinka)
    formData.append('ime', this.korisnik.ime)
    formData.append('prezime', this.korisnik.prezime)
    formData.append('pol', this.korisnik.pol)
    formData.append('adresa', this.korisnik.adresa)
    formData.append('mejl', this.korisnik.mejl)
    formData.append('telefon', this.korisnik.telefon)
    formData.append('brKartice', this.korisnik.brKartice)
    formData.append('tip', this.korisnik.tip)
    formData.append('slika', this.korisnik.slika)

    this.korService.register(formData).subscribe((data: any) => {
      this.poruka = data.poruka
    })

  }

}
