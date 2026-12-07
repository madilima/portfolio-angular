import { Injectable, effect, signal } from '@angular/core';

export type Idioma = 'en' | 'pt';

/** Um texto nas duas versões: { en: 'Projects', pt: 'Projetos' } */
export type Texto = Record<Idioma, string>;

const CHAVE = 'portfolio-idioma';

const TITULO: Texto = {
  en: 'Maria Pereira | Portfolio',
  pt: 'Maria Pereira | Portfólio',
};

const DESCRICAO: Texto = {
  en: 'Maria Pereira, full stack developer focused on the back end: Java, Spring Boot, SQL and Angular.',
  pt: 'Maria Pereira, desenvolvedora full stack com foco em back-end: Java, Spring Boot, SQL e Angular.',
};

/**
 * Idioma do site. A escolha fica salva no navegador; na primeira visita,
 * segue o idioma do navegador (português para quem usa pt, inglês para o resto).
 */
@Injectable({ providedIn: 'root' })
export class IdiomaService {
  readonly atual = signal<Idioma>(idiomaInicial());

  constructor() {
    // Mantém salvos a escolha, o atributo lang da página, o título da aba e a descrição.
    effect(() => {
      const idioma = this.atual();
      try {
        localStorage.setItem(CHAVE, idioma);
      } catch {
        // navegação privada pode bloquear o localStorage; o site segue funcionando
      }
      document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
      document.title = TITULO[idioma];
      document.querySelector('meta[name="description"]')?.setAttribute('content', DESCRICAO[idioma]);
    });
  }

  definir(idioma: Idioma) {
    this.atual.set(idioma);
  }

  /** Devolve a versão do texto no idioma atual. Lê o signal, então o template se atualiza sozinho. */
  tr(texto: Texto): string {
    return texto[this.atual()];
  }
}

function idiomaInicial(): Idioma {
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === 'en' || salvo === 'pt') return salvo;
  } catch {
    // sem acesso ao localStorage: usa o idioma do navegador
  }
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}
