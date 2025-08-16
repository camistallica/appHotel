import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'detalhes-orcamento',
    loadChildren: () => import('./detalhes-orcamento/detalhes-orcamento.module').then( m => m.DetalhesOrcamentoPageModule)
  },
  {
    path: 'confirmacao-reserva',
    loadChildren: () => import('./confirmacao-reserva/confirmacao-reserva.module').then( m => m.ConfirmacaoReservaPageModule)
  },
  {
    path: 'lista-salvos',
    loadChildren: () => import('./lista-salvos/lista-salvos.module').then( m => m.ListaSalvosPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
