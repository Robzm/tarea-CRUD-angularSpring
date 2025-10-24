import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ClienteModel } from '../model/cliente-model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private urlApi = "http://localhost:8080/api/clientes"


  constructor(private http: HttpClient) { }

  getClientes() {
    return this.http.get<ClienteModel[]>(this.urlApi);
  }

  saveCliente(cliente: ClienteModel) {
    return this.http.post<ClienteModel>(this.urlApi, cliente);
  }

  // Actualizar un cliente
actualizarCliente(cliente: ClienteModel) {
  return this.http.put<ClienteModel>(`${this.urlApi}/${cliente.n_cuenta}`, cliente);
}

// Eliminar un cliente
eliminarCliente(id: number) {
  return this.http.delete<void>(`${this.urlApi}/${id}`);
}
}
