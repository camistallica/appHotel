import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetalhesOrcamentoPageRoutingModule } from './detalhes-orcamento-routing.module';

import { DetalhesOrcamentoPage } from './detalhes-orcamento.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalhesOrcamentoPageRoutingModule
  ],
  declarations: []
})
export class DetalhesOrcamentoPageModule {}
