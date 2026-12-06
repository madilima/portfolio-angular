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

interface Tema {
  titulo: string;
  onde: string;
}

interface Certificado {
  titulo: string;
  emissor: string;
  cargaHoraria?: string;
}

@Component({
  imports: [],
  selector: 'app-educacao',
  styleUrl: './educacao.css',
  templateUrl: './educacao.html',
})
export class Educacao {
  // Conteúdo tirado do currículo; para adicionar um curso ou certificado, basta incluir mais um item na lista certa

  // Linha do tempo: formação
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

  // O que estou estudando agora no programa de formação da CWI
  protected readonly aprendendo: Tema[] = [
    { titulo: 'Java with Spring Boot', onde: 'CWI Crescer' },
    { titulo: 'Application security', onde: 'CWI Crescer' },
    { titulo: 'DevOps', onde: 'CWI Crescer' },
    { titulo: 'AI-assisted development', onde: 'CWI Crescer' },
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

  protected readonly certificados: Certificado[] = [
    { titulo: 'QA: Test Planning', emissor: 'Alura' },
    { titulo: 'Financial and Budgetary Administration', emissor: 'Estratégia Concursos', cargaHoraria: '80h' },
    { titulo: 'Administrative Law', emissor: 'Estratégia Concursos', cargaHoraria: '122h' },
  ];
}
