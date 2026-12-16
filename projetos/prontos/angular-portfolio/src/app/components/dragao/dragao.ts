import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { iniciarDragao } from './dragao-animacao';

@Component({
  imports: [],
  selector: 'app-dragao',
  styleUrl: './dragao.css',
  templateUrl: './dragao.html',
})
export class Dragao {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    let parar: (() => void) | undefined;

    afterNextRender(() => {
      parar = iniciarDragao(this.canvas().nativeElement);
    });

    inject(DestroyRef).onDestroy(() => parar?.());
  }
}
