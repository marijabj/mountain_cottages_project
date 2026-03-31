import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Vikendica } from '../models/vikendica';
import { Poruka } from '../models/poruka';

@Injectable({
  providedIn: 'root'
})
export class VikendiceService {

  constructor() { }

  private httpClient = inject(HttpClient)

  getVikendice() {
    const data = { }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/get-vikendice`, data)
  }

  dodajVikendicu(data: FormData) {
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/dodaj-vikendicu`, data)
  }

  updateNaziv(idv: Number, naziv: String) {
    const data = { 
      idV: idv,
      naziv: naziv
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-naziv`, data)
  }

  updateMesto(idv: Number, mesto: String) {
    const data = { 
      idV: idv,
      mesto: mesto
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-mesto`, data)
  }

  updateUsluge(idv: Number, usluge: String) {
    const data = { 
      idV: idv,
      usluge: usluge
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-usluge`, data)
  }

  updateLetnjaCena(idv: Number, cena: Number) {
    const data = { 
      idV: idv,
      letnjaCena: cena
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-letnjaCena`, data)
  }

  updateZimskaCena(idv: Number, cena: Number) {
    const data = { 
      idV: idv,
      zimskaCena: cena
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-zimskaCena`, data)
  }

  updateTelefon(idv: Number, telefon: String) {
    const data = { 
      idV: idv,
      telefon: telefon
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-telefonV`, data)
  }

  updateSirina(idv: Number, sirina: Number) {
    const data = { 
      idV: idv,
      sirina: sirina
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-sirina`, data)
  }

  updateDuzina(idv: Number, duzina: Number) {
    const data = { 
      idV: idv,
      duzina: duzina
    }
    return this.httpClient.post<Vikendica[]>(`http://localhost:4000/users/update-duzina`, data)
  }

  obrisiVikendicu(idv: Number) {
    const data = { 
      idV: idv
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/obrisi-vikendicu`, data)
  }

  blokirajVikendicu(idv: Number, datum: String) {
    const data = { 
      idV: idv,
      datBlokiranja: datum
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/blokiraj-vikendicu`, data)
  }

}
