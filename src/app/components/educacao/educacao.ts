import { Component } from '@angular/core';

interface Formacao {
  tipo: string;
  titulo: string;
  instituicao: string;
  detalhe?: string;
  status: string;
  emAndamento: boolean;
  descricao?: string;
}

interface Curso {
  titulo: string;
  escola: string;
  emAndamento?: boolean;
  topicos?: string[];
}

interface GrupoDeCursos {
  nome: string;
  icone: 'banco' | 'codigo' | 'dados';
  cursos: Curso[];
}

@Component({
  imports: [],
  selector: 'app-educacao',
  styleUrl: './educacao.css',
  templateUrl: './educacao.html',
})
export class Educacao {
  // Conteúdo tirado do currículo; para adicionar um curso, basta incluir mais um item no grupo certo

  // Formação principal
  protected readonly formacoes: Formacao[] = [
    {
      tipo: 'Undergraduate degree',
      titulo: 'Systems Analysis and Development',
      instituicao: 'Unisinos',
      detalhe: 'Expected graduation 07/2027',
      status: 'In progress',
      emAndamento: true,
      descricao: 'The academic foundation for my work as a full stack developer, with a growing focus on the back end.',
    },
    {
      tipo: 'Training program',
      titulo: 'CWI Crescer · Level 1',
      instituicao: 'CWI Software',
      detalhe: '29th edition · 200h · Jul – Aug 2026',
      status: 'Completed',
      emAndamento: false,
      descricao: 'Object-oriented programming, databases, HTML/CSS and JavaScript, practiced in hands-on projects.',
    },
    {
      tipo: 'Languages',
      titulo: 'English and Spanish',
      instituicao: 'Eagle',
      status: 'In progress',
      emAndamento: true,
    },
  ];

  // Cursos técnicos, separados como as trilhas do sobre (back-end primeiro)
  protected readonly grupos: GrupoDeCursos[] = [
    {
      nome: 'Back-end & databases',
      icone: 'banco',
      cursos: [
        { titulo: 'Java', escola: 'Rocketseat' },
        { titulo: 'SQL', escola: 'Rocketseat' },
        { titulo: 'Database Fundamentals', escola: 'Udemy' },
      ],
    },
    {
      nome: 'Full stack & front-end',
      icone: 'codigo',
      cursos: [
        { titulo: 'Full Stack Development', escola: 'Rocketseat', topicos: ['Java', 'JavaScript', 'TypeScript', 'React'] },
        { titulo: 'React', escola: 'Rocketseat' },
        { titulo: 'QA: Test Planning', escola: 'Alura' },
      ],
    },
    {
      nome: 'Data',
      icone: 'dados',
      cursos: [
        { titulo: 'Data Analysis', escola: 'Rocketseat', emAndamento: true },
        { titulo: 'Power BI', escola: 'Data Science Academy', emAndamento: true },
        { titulo: 'Advanced Excel', escola: 'Udemy' },
      ],
    },
  ];
}
