import { Component } from '@angular/core';

interface Tecnologia {
  nome: string;
  icone: string;
}

interface Projeto {
  titulo: string;
  descricao: string;
  imagem: string;
  imagemAlt: string;
  // Parte da foto que aparece no recorte 16:9 (object-position); o padrão é o centro
  foco?: string;
  tecnologias: Tecnologia[];
  repositorio: string;
  site?: string;
}

// Ícones das linguagens, reaproveitados entre os projetos
const tecnologias = {
  typescript: { nome: 'TypeScript', icone: 'assets/icones/typescript.svg' },
  javascript: { nome: 'JavaScript', icone: 'assets/icones/javascript.svg' },
  html: { nome: 'HTML', icone: 'assets/icones/html.svg' },
  css: { nome: 'CSS', icone: 'assets/icones/css.svg' },
  react: { nome: 'React', icone: 'assets/icones/react.svg' },
  tailwind: { nome: 'Tailwind CSS', icone: 'assets/icones/tailwind.svg' },
  angular: { nome: 'Angular', icone: 'assets/icones/angular.svg' },
  java: { nome: 'Java', icone: 'assets/icones/java.svg' },
  spring: { nome: 'Spring Boot', icone: 'assets/icones/spring.svg' },
  postgresql: { nome: 'PostgreSQL', icone: 'assets/icones/sql.svg' },
} satisfies Record<string, Tecnologia>;

@Component({
  imports: [],
  selector: 'app-projetos',
  styleUrl: './projetos.css',
  templateUrl: './projetos.html',
})
export class Projetos {
  // Os projetos full stack com back-end em Java vêm primeiro; o primeiro da lista aparece em destaque.
  // Para adicionar um projeto, basta incluir mais um item na lista (a foto vai em public/assets/imagens)
  protected readonly projetos: Projeto[] = [
    {
      titulo: 'Lê+',
      descricao:
        'A library management system: a Spring Boot REST API with loan, renewal and late fee rules modeled in the domain, a Flyway-versioned PostgreSQL schema and tests, plus an Angular admin dashboard.',
      imagem: 'assets/imagens/projeto-lemais.jpg',
      imagemAlt: 'Lê+ dashboard, with indicators for books, open loans, overdue returns and pending fees, and lists of overdue and upcoming returns',
      foco: 'left top',
      tecnologias: [tecnologias.java, tecnologias.spring, tecnologias.postgresql, tecnologias.angular, tecnologias.typescript],
      repositorio: 'https://github.com/madilima/biblioteca-lemais',
    },
    {
      titulo: 'Konecta',
      descricao:
        'A full stack social network: a Spring Boot REST API with JWT login, roles and PostgreSQL, and an Angular app with feed, friends, chat, communities and an admin panel.',
      imagem: 'assets/imagens/projeto-konecta.jpg',
      imagemAlt: 'Konecta feed, with the profile card, a new post form, friend requests, messages and a photo post',
      foco: 'center top',
      tecnologias: [tecnologias.java, tecnologias.spring, tecnologias.postgresql, tecnologias.angular, tecnologias.typescript],
      repositorio: 'https://github.com/madilima/konecta',
    },
    {
      titulo: 'Refund System',
      descricao: 'Refund requests with receipt upload, login and an admin panel to review them.',
      imagem: 'assets/imagens/projeto-refund-system.jpg',
      imagemAlt: 'Refund request form, with name, category, amount and receipt fields',
      tecnologias: [tecnologias.typescript, tecnologias.react, tecnologias.tailwind],
      repositorio: 'https://github.com/madilima/refund-system',
    },
    {
      titulo: 'VS Code Portfolio',
      descricao: 'My portfolio styled as a VS Code window, with an explorer, tabs and syntax highlighting.',
      imagem: 'assets/imagens/projeto-vscode-portfolio.jpg',
      imagemAlt: 'Portfolio styled as VS Code, with the file me.md open in the editor',
      tecnologias: [tecnologias.typescript, tecnologias.react, tecnologias.tailwind],
      repositorio: 'https://github.com/madilima/vscode-portfolio',
      site: 'https://madu.dev/',
    },
    {
      titulo: 'Sorting Hat',
      descricao: 'The Sorting Hat picks a Hogwarts house for each student on the list, and you can still swap it afterwards.',
      imagem: 'assets/imagens/projeto-sorting-hat.jpg',
      imagemAlt: 'Sorting Hat page on a parchment pinboard, with the four Hogwarts house crests',
      tecnologias: [tecnologias.typescript, tecnologias.angular],
      repositorio: 'https://github.com/madilima/sorting-hat',
    },
    {
      titulo: 'Favorite Things',
      descricao: 'A showcase of my favorite movies, animations, series, games and books, each with its own page.',
      imagem: 'assets/imagens/projeto-favorite-things.jpg',
      imagemAlt: 'Favorite Things home page, with a menu of categories and cards for movies and animations',
      foco: 'left center',
      tecnologias: [tecnologias.javascript, tecnologias.react],
      repositorio: 'https://github.com/madilima/favorite-things',
    },
    {
      titulo: 'Convert',
      descricao: 'Converts 14 foreign currencies into Brazilian reais, showing the exchange rate next to the total.',
      imagem: 'assets/imagens/projeto-convert.jpg',
      imagemAlt: 'Currency converter turning 1000 Kuwaiti dinars into 17,320.00 reais',
      foco: '50% 61%',
      tecnologias: [tecnologias.html, tecnologias.css, tecnologias.javascript],
      repositorio: 'https://github.com/madilima/convert',
    },
  ];
}
