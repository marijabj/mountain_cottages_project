import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Rezervacija } from '../models/rezervacija';
import { Poruka } from '../models/poruka';

@Injectable({
  providedIn: 'root'
})
export class RezervacijeService {

  constructor() { }

  private httpClient = inject(HttpClient)
  
  getRezervacije() {
    const data = { }
    return this.httpClient.post<Rezervacija[]>(`http://localhost:4000/users/get-rezervacije`, data)
  }

  napraviRezervaciju(r: Rezervacija) {
    const data = {
      rez: r
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/napravi-rezervaciju`, data)
  }

  potvrdiRezervaciju(id: Number) {
    const data = { 
      idR: id
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/potvrdi-rezervaciju`, data)
  }

  odbijRezervaciju(id: Number) {
    const data = { 
      idR: id
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/odbij-rezervaciju`, data)
  }

  dodajKomentarOcenu(idr: Number, kom: String, o: Number) {
    const data = { 
      idRez: idr,
      komentar: kom,
      ocena: o
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/dodaj-komentar-i-ocenu`, data)
  }

  dodajKomentar(idr: Number, kom: String) {
    const data = { 
      idRez: idr,
      komentar: kom
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/dodaj-komentar`, data)
  }

}
