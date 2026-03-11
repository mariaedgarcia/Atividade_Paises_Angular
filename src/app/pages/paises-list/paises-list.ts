import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PaisService } from '../../services/pais.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paises-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule],
  templateUrl: './paises-list.html',
  styleUrl: './paises-list.css',
})
export class PaisesList implements OnInit {
  paises: any[] = []; // paises que vai recever os dados da API

  constructor(
    private paisService: PaisService, // P/ acessar a API
    private cdr: ChangeDetectorRef // Força atualizar a tela
    ) {}

  // Quando carregado o componente
  ngOnInit() {
    this.paisService.listarPaises().subscribe(dados => { // Recebimento da lista de paises em dados
      console.log(dados);
      this.paises = dados; // Salva os dados em paises
      this.cdr.detectChanges();
    });
  }
}