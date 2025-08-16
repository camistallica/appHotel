import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalhesOrcamentoPage } from './detalhes-orcamento.page';

describe('DetalhesOrcamentoPage', () => {
  let component: DetalhesOrcamentoPage;
  let fixture: ComponentFixture<DetalhesOrcamentoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalhesOrcamentoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
