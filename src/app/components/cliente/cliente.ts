import { Component, OnInit } from '@angular/core';
import { ClienteModel } from '../../model/cliente-model';
import { ClienteService } from '../../service/cliente.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-cliente',
  imports: [ReactiveFormsModule],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css'
})
export class Cliente implements OnInit {

  //variables
  listClientes: ClienteModel[] = [];
  formClientes: FormGroup = new FormGroup({});
  isUpdate: boolean = false;




  constructor(private cliServ: ClienteService) {

  }

  ngOnInit(): void {
    this.list();
    this.formClientes = new FormGroup({
      n_cuenta: new FormControl(''),
      nombre: new FormControl(''),
      apellido: new FormControl(''),
      dni: new FormControl(''),

    })
  }

  list() {
    this.cliServ.getClientes().subscribe((listClientes: ClienteModel[]) => {
      this.listClientes = listClientes;
    })
  }

  guardarCliente() {
    if (this.isUpdate) {
      // Modo edición
        this.cliServ.actualizarCliente(this.formClientes.value).subscribe(() => {
        this.list();
        this.formClientes.reset();

      });
    } else {
      // Modo nuevo
      this.cliServ.saveCliente(this.formClientes.value).subscribe(() => {
        this.list();
        this.formClientes.reset();

      });
    }
  }


  delete(id: any){
    this.cliServ.eliminarCliente(id).subscribe(() => {
        this.list();
       

      });
  }



  newClient() {
    this.isUpdate = false;
    this.formClientes.reset();
  }

  selectItem(item: any) {
    this.isUpdate = true;
    this.formClientes.controls['n_cuenta'].setValue(item.n_cuenta);
    this.formClientes.controls['nombre'].setValue(item.nombre);
    this.formClientes.controls['apellido'].setValue(item.apellido);
    this.formClientes.controls['dni'].setValue(item.dni);
  }
}





