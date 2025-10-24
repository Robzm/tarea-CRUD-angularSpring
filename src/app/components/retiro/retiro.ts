import { Component, OnInit } from '@angular/core';
import { RetiroModel } from '../../model/retiro-model';
import { RetiroService } from '../../service/retiro.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-retiro',
  imports: [ReactiveFormsModule],
  templateUrl: './retiro.html',
  styleUrl: './retiro.css'
})
export class Retiro{

  // VARIABLES
  listRetiros: RetiroModel[] = [];
  formRetiros: FormGroup = new FormGroup({});
  isUpdate: boolean = false;

  constructor(private retiroServ: RetiroService) { }

  ngOnInit(): void {
    this.listar();
    this.formRetiros = new FormGroup({
      cod_ret: new FormControl(''),
      fecha: new FormControl(''),
      monto: new FormControl(''),
      cliente: new FormControl(''),
    });
  }

  listar() {
    this.retiroServ.getRetiros().subscribe((listRetiros: RetiroModel[]) => {
      this.listRetiros = listRetiros;
    });
  }

  guardarRetiro() {
    if (this.isUpdate) {
      // Modo edición
      this.retiroServ.updateRetiro(this.formRetiros.value).subscribe(() => {
        this.listar();
        this.formRetiros.reset();
      });
    } else {
      // Modo nuevo
      this.retiroServ.saveRetiro(this.formRetiros.value).subscribe(() => {
        this.listar();
        this.formRetiros.reset();
      });
    }
  }

  eliminar(id: any) {
    this.retiroServ.deleteRetiro(id).subscribe(() => {
      this.listar();
    });
  }

  newRetiro() {
    this.isUpdate = false;
    this.formRetiros.reset();
  }

  selectItem(item: any) {
    this.isUpdate = true;
    this.formRetiros.controls['cod_ret'].setValue(item.cod_ret);
    this.formRetiros.controls['fecha'].setValue(item.fecha);
    this.formRetiros.controls['monto'].setValue(item.monto);
    this.formRetiros.controls['cliente'].setValue(item.cliente);
  }

}