import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrcamentoService } from '../services/orcamento.service';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-detalhes-orcamento',
  templateUrl: './detalhes-orcamento.page.html',
  styleUrls: ['./detalhes-orcamento.page.scss'],
  standalone: true,
  imports: [IonicModule]
})
export class DetalhesOrcamentoPage {
  diaria: number = 0;
  dias: number = 0;
  total: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orcamentoService: OrcamentoService
  ) {
    this.route.queryParams.subscribe(params => {
      this.diaria = +params['diaria'];
      this.dias = +params['dias'];
      this.total = +params['total'];
    });
  }

  async confirmar() {
    const orcamento = {
      diaria: this.diaria,
      dias: this.dias,
      total: this.total,
      data: new Date().toLocaleString()
    };

    await this.orcamentoService.addOrcamento(orcamento);
    this.router.navigate(['/confirmacao-reserva'], {
      queryParams: { total: this.total }
    });
  }

  voltar() {
    this.router.navigate(['/home']);
  }
}
