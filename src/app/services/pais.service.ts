import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pais } from '../models/pais';

@Injectable({
  providedIn: 'root',
})
export class PaisService {
  private API = 'https://servicodados.ibge.gov.br/api/v1/paises';

  // Permite fazer as requisições http
  constructor(private http: HttpClient){
  }

  // Pega as info da URL p/ API e os dados chegam quando a API responder, colocando dentro de Pais[]
  listarPaises(): Observable<Pais[]> {
    return this.http.get<Pais[]>(this.API);
  }

  buscarPaisPorId(id: number): Observable<Pais> {
    return this.http.get<Pais>(`${this.API}/${id}`)
  }
  
}
