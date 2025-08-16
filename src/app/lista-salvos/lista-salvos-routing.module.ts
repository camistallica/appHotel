import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListaSalvosPage } from './lista-salvos.page';

const routes: Routes = [
  {
    path: '',
    component: ListaSalvosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListaSalvosPageRoutingModule {}
