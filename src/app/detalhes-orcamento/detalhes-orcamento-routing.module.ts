import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetalhesOrcamentoPage } from './detalhes-orcamento.page';

const routes: Routes = [
  {
    path: '',
    component: DetalhesOrcamentoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetalhesOrcamentoPageRoutingModule {}
