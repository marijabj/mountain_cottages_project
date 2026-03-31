import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Korisnik } from '../models/korisnik';
import { Poruka } from '../models/poruka';

@Injectable({
  providedIn: 'root'
})
export class KorisnikService {

  constructor() { }

  private httpClient = inject(HttpClient)
  private ruter = inject(Router)

  login(u: string, p:string) {
    const data = {
      korIme: u,
      lozinka: p
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/login`, data)
  }

  logout() {
    let kor = localStorage.getItem("loggedUser")
    if(kor) {
      localStorage.removeItem("loggedUser")
      this.ruter.navigate([''])
    }
  }

  dohvatiKorisnika() {
    let k = localStorage.getItem("loggedUser")
    if(k) {
      return JSON.parse(k)
    }
  }

  register(data: FormData) {
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/register`, data)
  }

  changePassword(idk: Number, oldp: String, newp: String) {
    const data = {
      idK: idk,
      staraLozinka: oldp,
      novaLozinka: newp
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/change-password`, data)
  }

  updateKorIme(idk: Number, korime: String) {
    const data = {
      idK: idk,
      korIme: korime
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-korisnicko-ime`, data)
  }

  updateIme(idk: Number, i: String) {
    const data = {
      idK: idk,
      ime: i
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-ime`, data)
  }

  updatePrezime(idk: Number, p: String) {
    const data = {
      idk: idk,
      prezime: p
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-prezime`, data)
  }

  updateMejl(idk: Number, m: String) {
    const data = {
      idK: idk,
      mejl: m
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-mejl`, data)
  }

  updateAdresa(idk: Number, a: String) {
    const data = {
      idK: idk,
      adresa: a
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-adresa`, data)
  }

  updateTelefon(idk: Number, tel: String) {
    const data = {
      idK: idk,
      telefon: tel
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-telefon`, data)
  }

  updateBrKartice(idk: Number, kartica: String) {
    const data = {
      idK: idk,
      brKartice: kartica
    }
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-brKartice`, data)
  }

  updateSliku(data: FormData) {
    return this.httpClient.post<Korisnik>(`http://localhost:4000/users/update-sliku`, data)
  }

  getKorisnike() {
    const data = { }
    return this.httpClient.post<Korisnik[]>(`http://localhost:4000/users/get-korisnike`, data)
  }

}
