import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TrabajadorClass } from '../../models/trabajadorClass';

@Component({
  selector: 'app-trabajador',
  imports: [],
  host: { 'class': 'col mb-5' },
  templateUrl: './trabajador.html',
  styleUrl: './trabajador.scss'
})
export class Trabajador implements OnInit {
  @Input() trabajador!: TrabajadorClass;

  @Output() likeTrabajador = new EventEmitter<number>();
  @Output() unlikeTrabajador = new EventEmitter<number>();
  @Output() borrarTrabajador = new EventEmitter<number>();

  nombreTrabajador: string = "";
  cargoTrabajador: string = "";
  imgTrbajador: string = "";
  votosTrabajador: number = 0;

  ngOnInit(){
    if(this.trabajador != null && this.trabajador != undefined){
      this.nombreTrabajador = this.trabajador.nombre;
      this.cargoTrabajador = this.trabajador.cargo;
      this.imgTrbajador = this.trabajador.foto;
      this.votosTrabajador = this.trabajador.votos;
    }
  }
  
  like() {
    this.likeTrabajador.emit(this.trabajador.id);
    this.votosTrabajador = this.trabajador.votos;
  }
  unlike() {
    this.unlikeTrabajador.emit(this.trabajador.id);
    this.votosTrabajador = this.trabajador.votos;
  }
  borrar() {
    this.borrarTrabajador.emit(this.trabajador.id);
  }

}
