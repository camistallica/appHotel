import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-confirmacao-reserva',
  templateUrl: './confirmacao-reserva.page.html',
  styleUrls: ['./confirmacao-reserva.page.scss'],
  standalone: true,
  imports: [IonicModule]
})
export class ConfirmacaoReservaPage {
  total: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParams.subscribe(params => {
      this.total = +params['total'] || 0;
    });
  }

  novaReserva() {
    this.router.navigate(['/home']);
  }

  verLista() {
    this.router.navigate(['/lista-salvos']);
  }
}
