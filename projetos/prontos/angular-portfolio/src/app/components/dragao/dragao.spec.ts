import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Dragao } from './dragao';

describe('Dragao', () => {
  let component: Dragao;
  let fixture: ComponentFixture<Dragao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dragao],
    }).compileComponents();

    fixture = TestBed.createComponent(Dragao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
