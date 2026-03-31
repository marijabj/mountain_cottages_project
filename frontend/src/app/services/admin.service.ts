import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Poruka } from '../models/poruka';
import { Korisnik } from '../models/korisnik';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor() { }

  private httpClient = inject(HttpClient)

  getNeodobreneKorisnike() {
    const data = { }
    return this.httpClient.post<Korisnik[]>(`http://localhost:4000/users/get-neodobreneKorisnike`, data)
  }

  prihvatiKorisnika(idk: Number) {
    const data = { 
      idK: idk
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/prihvati-korisnika`, data)
  }
  
  odbaciKorisnika(idk: Number) {
    const data = { 
      idK: idk
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/odbaci-korisnika`, data)
  }

  deaktivirajKorisnika(idk: Number) {
    const data = { 
      idK: idk
    }
    return this.httpClient.post<Poruka>(`http://localhost:4000/users/deaktiviraj-korisnika`, data)
  }

}
