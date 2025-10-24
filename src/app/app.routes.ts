import { Routes } from '@angular/router';
import { Cliente } from './components/cliente/cliente';
import { Deposito } from './components/deposito/deposito';
import { Retiro } from './components/retiro/retiro';

export const routes: Routes = [
    {
    path: 'clientes',
    component: Cliente
  },
  {
    path: 'depositos',
    component: Deposito
  },
  {
    path: 'retiros',
    component: Retiro
  }
];
