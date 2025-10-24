import { Component, OnInit } from '@angular/core';
import { DepositoModel } from '../../model/deposito-model';
import { DepositoService } from '../../service/deposito.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-deposito',
  imports: [ReactiveFormsModule],
  templateUrl: './deposito.html',
  styleUrl: './deposito.css'
})
export class Deposito{

  //VARIABLES
  listDepositos: DepositoModel[] = [];
  formDepositos: FormGroup = new FormGroup({});
  isUpdate: boolean = false;

  constructor(private depoServ: DepositoService){}

  ngOnInit(): void{
    this.listar();
    this.formDepositos = new FormGroup({
      cod_dep: new FormControl(''),
      fecha: new FormControl(''),
      monto: new FormControl(''),
      cliente: new FormControl(''),

    })
  }


  listar(){
    this.depoServ.getDepositos().subscribe((listDepositos: DepositoModel[])=>{
      this.listDepositos=listDepositos;
    })
  }

  guardarDeposito() {
    if (this.isUpdate) {
      // Modo edición
        this.depoServ.updateDeposito(this.formDepositos.value).subscribe(() => {
        this.listar();
        this.formDepositos.reset();

      });
    } else {
      // Modo nuevo
      this.depoServ.saveDeposito(this.formDepositos.value).subscribe(() => {
        this.listar();
        this.formDepositos.reset();

      });
    }
  }

  eliminar(id: any){
    this.depoServ.deleteDeposito(id).subscribe(() => {
        this.listar();
       

      });
  }






  newDeposito() {
    this.isUpdate = false;
    this.formDepositos.reset();
  }

  selectItem(item: any) {
    this.isUpdate = true;
    this.formDepositos.controls['cod_dep'].setValue(item.cod_dep);
    this.formDepositos.controls['fecha'].setValue(item.fecha);
    this.formDepositos.controls['monto'].setValue(item.monto);
    this.formDepositos.controls['cliente'].setValue(item.cliente);
  }

}
