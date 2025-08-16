import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaSalvosPage } from './lista-salvos.page';

describe('ListaSalvosPage', () => {
  let component: ListaSalvosPage;
  let fixture: ComponentFixture<ListaSalvosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListaSalvosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
