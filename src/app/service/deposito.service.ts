import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DepositoModel } from '../model/deposito-model';

@Injectable({
  providedIn: 'root'
})
export class DepositoService {

  private urlApi = "http://localhost:8080/api/depositos"

  constructor(private http: HttpClient) { }

  getDepositos() {
      return this.http.get<DepositoModel[]>(this.urlApi);
  }

  saveDeposito(deposito: DepositoModel) {
      return this.http.post<DepositoModel>(this.urlApi, deposito);
  }

  updateDeposito(deposito: DepositoModel) {
      return this.http.put<DepositoModel>(`${this.urlApi}/${deposito.cod_dep}`, deposito);
  }

  deleteDeposito(id: number) {
      return this.http.delete<void>(`${this.urlApi}/${id}`);
  }


  
}
