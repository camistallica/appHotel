import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { OrcamentoService } from '../services/orcamento.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-salvos',
  templateUrl: './lista-salvos.page.html',
  styleUrls: ['./lista-salvos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})

export class ListaSalvosPage{

orcamentos: any[] = [];

constructor(
    private orcamentoService: OrcamentoService,
    private router: Router
  ) {}

  async ionViewWillEnter() {
    this.orcamentos = await this.orcamentoService.getOrcamentos();
  }

  async excluir(index: number) {
    await this.orcamentoService.removeOrcamento(index);
    this.orcamentos = await this.orcamentoService.getOrcamentos();
  }

  voltar() {
    this.router.navigate(['/confirmacao-reserva']);
  }
}
