import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class OrcamentoService {
  private _storage: Storage | null = null;
  private ORCAMENTOS_KEY = 'orcamentos';

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
  }

  async getOrcamentos(): Promise<any[]> {
    return (await this._storage?.get(this.ORCAMENTOS_KEY)) || [];
  }

  async addOrcamento(orcamento: any) {
    const orcamentos = await this.getOrcamentos();
    orcamentos.push(orcamento);
    await this._storage?.set(this.ORCAMENTOS_KEY, orcamentos);
  }

  async removeOrcamento(index: number) {
    const orcamentos = await this.getOrcamentos();
    orcamentos.splice(index, 1);
    await this._storage?.set(this.ORCAMENTOS_KEY, orcamentos);
  }
}
