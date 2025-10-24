import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RetiroModel } from '../model/retiro-model';

@Injectable({
  providedIn: 'root'
})
export class RetiroService {

  private urlApi = "http://localhost:8080/api/retiros";

  constructor(private http: HttpClient) { }

  getRetiros() {
    return this.http.get<RetiroModel[]>(this.urlApi);
  }

  saveRetiro(retiro: RetiroModel) {
    return this.http.post<RetiroModel>(this.urlApi, retiro);
  }

  updateRetiro(retiro: RetiroModel) {
    return this.http.put<RetiroModel>(`${this.urlApi}/${retiro.cod_ret}`, retiro);
  }

  deleteRetiro(id: number) {
    return this.http.delete<void>(`${this.urlApi}/${id}`);
  }
}
