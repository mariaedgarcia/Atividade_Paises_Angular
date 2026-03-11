import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PaisService } from '../../services/pais.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pais-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pais-detail.html',
  styleUrl: './pais-detail.css',
})
export class PaisDetail implements OnInit {
  pais: any;

  constructor(
    private route: ActivatedRoute, // Pega os parâmetros da URL, o ID
    private paisService: PaisService, 
    private cdr: ChangeDetectorRef){
  }

  ngOnInit(){
    this.route.paramMap.subscribe(params => { // Pega os parâmetros da URL
      const id = Number(params.get('id')); // Procura pelo ID e transforma em número

      this.paisService.listarPaises().subscribe(dados => {
        this.pais = dados[id]; // Pega o país pelo valor no array
        this.cdr.detectChanges();
        console.log(id, this.pais);
      });
    });
  }
}