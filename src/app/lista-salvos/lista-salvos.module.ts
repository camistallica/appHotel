import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListaSalvosPageRoutingModule } from './lista-salvos-routing.module';

import { ListaSalvosPage } from './lista-salvos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ListaSalvosPageRoutingModule
  ],
  declarations: []
})
export class ListaSalvosPageModule {}
