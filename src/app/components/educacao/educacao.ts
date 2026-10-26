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
  icone: 'codigo' | 'dados';
  cursos: Curso[];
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
      descricao: 'The foundation for working where front-end development and data analysis meet.',
    },
    {
      tipo: 'Languages',
      titulo: 'English and Spanish',
      instituicao: 'Eagle',
      status: 'In progress',
      emAndamento: true,
    },
  ];

  // Cursos técnicos, separados como as trilhas do sobre
  protected readonly grupos: GrupoDeCursos[] = [
    {
      nome: 'Development',
      icone: 'codigo',
      cursos: [
        { titulo: 'Full Stack Development', escola: 'Rocketseat', topicos: ['Java', 'JavaScript', 'TypeScript', 'React'] },
        { titulo: 'React', escola: 'Rocketseat' },
        { titulo: 'Java', escola: 'Rocketseat' },
      ],
    },
    {
      nome: 'Data',
      icone: 'dados',
      cursos: [
        { titulo: 'Data Analysis', escola: 'Rocketseat', emAndamento: true },
        { titulo: 'Power BI', escola: 'Data Science Academy', emAndamento: true },
        { titulo: 'SQL', escola: 'Rocketseat' },
        { titulo: 'Database Fundamentals', escola: 'Udemy' },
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
