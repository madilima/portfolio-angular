import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';

interface LinkDoMenu {
  id: string;
  nome: string;
}

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
  host: { '(document:keydown.escape)': 'fecharMenu()' },
})
export class Menu {
  // Mesma ordem e numeração das seções da página
  protected readonly links: LinkDoMenu[] = [
    { id: 'sobre', nome: 'About' },
    { id: 'experiencia', nome: 'Experience' },
    { id: 'educacao', nome: 'Education' },
    { id: 'projetos', nome: 'Projects' },
    { id: 'contato', nome: 'Contact' },
  ];

  protected readonly secaoAtiva = signal('sobre');
  protected readonly menuAberto = signal(false);

  constructor() {
    let observador: IntersectionObserver | undefined;

    // Acende no menu a seção que está passando pelo meio da tela
    // (o jsdom dos testes não tem IntersectionObserver)
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;

      observador = new IntersectionObserver(
        (entradas) => {
          for (const entrada of entradas) {
            if (entrada.isIntersecting) this.secaoAtiva.set(entrada.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );

      for (const link of this.links) {
        const secao = document.getElementById(link.id);
        if (secao) observador.observe(secao);
      }
    });

    inject(DestroyRef).onDestroy(() => observador?.disconnect());
  }

  protected alternarMenu() {
    this.menuAberto.update((aberto) => !aberto);
  }

  protected fecharMenu() {
    this.menuAberto.set(false);
  }
}
