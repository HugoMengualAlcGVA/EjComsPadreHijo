import { Component } from '@angular/core';
import { Trabajador } from "../trabajador/trabajador";
import { trabajadoresData } from '../../models/trabajadoresData';
import { TrabajadorClass } from '../../models/trabajadorClass';

@Component({
  selector: 'app-trabajadores',
  imports: [Trabajador],
  templateUrl: './trabajadores.html',
  styleUrl: './trabajadores.scss'
})
export class Trabajadores {

  trabajadores: TrabajadorClass[] = trabajadoresData
  titulo: string = "Listado de Trabajadores";

  sumaVoto(id:number){
    this.trabajadores.find(t => t.id === id)!.votos++;
    console.log(this.trabajadores.find(t => t.id === id)?.votos);
  }

  restaVoto(id:number){
    this.trabajadores.find(t => t.id === id)!.votos--;
    console.log(this.trabajadores.find(t => t.id === id)?.votos);

  }

  borrar(id:number){
    this.trabajadores = this.trabajadores.filter(t => t.id !== id);
  }
}
