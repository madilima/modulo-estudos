import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Educacao } from './educacao';

describe('Educacao', () => {
  let component: Educacao;
  let fixture: ComponentFixture<Educacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Educacao],
    }).compileComponents();

    fixture = TestBed.createComponent(Educacao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
