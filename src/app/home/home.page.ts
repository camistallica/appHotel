import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  valorDiaria = 0;
  qtdDias = 1;

  constructor(private navControl: NavController) {}

  calcular(){
    const total = this.valorDiaria*this.qtdDias;

    this.navControl.navigateForward(['/detalhes-orcamento'], {
      queryParams: {
        diaria: this.valorDiaria,
        dias: this.qtdDias,
        total: total
      }
    });
  }
  

}
