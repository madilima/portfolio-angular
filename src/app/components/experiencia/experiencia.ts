import { Component } from '@angular/core';

interface Emprego {
  area: string;
  cargo: string;
  empresa: string;
  periodo?: string;
  atual?: boolean;
  atividades: string[];
  tecnologias: string[];
}

@Component({
  imports: [],
  selector: 'app-experiencia',
  styleUrl: './experiencia.css',
  templateUrl: './experiencia.html',
})
export class Experiencia {
  // Conteúdo tirado do currículo, da mais recente para a mais antiga;
  // para adicionar uma experiência, basta incluir mais um item no começo da lista
  protected readonly experiencias: Emprego[] = [
    {
      area: 'Full stack',
      cargo: 'Full Stack Development Intern',
      empresa: 'CWI Software',
      periodo: '2026 – Present',
      atual: true,
      atividades: [
        'Develop full stack web applications with Java on the back end, SQL for the database and Angular with TypeScript on the front end.',
        'Take part in the CWI Crescer training program, covering Java with Spring Boot, application security, DevOps and AI-assisted development.',
        'Apply object-oriented programming and database fundamentals in hands-on projects.',
      ],
      tecnologias: ['Java', 'Spring Boot', 'SQL', 'Angular', 'TypeScript'],
    },
    {
      area: 'Front-end',
      cargo: 'Freelance Front-End Developer',
      empresa: 'Diamovi',
      periodo: '1 year',
      atividades: [
        'Built websites with JavaScript and TypeScript, focusing on usability, responsive design and user experience.',
        'Took part in project planning and task organization, consistently meeting delivery deadlines.',
      ],
      tecnologias: ['JavaScript', 'TypeScript', 'HTML', 'CSS'],
    },
    {
      area: 'Data',
      cargo: 'Registration Assistant',
      empresa: 'Portal Brasil',
      atividades: [
        'Maintained large datasets in SAP Business One and built reports and analyses in Power BI and Excel.',
        'Reconciled data across systems and departments, finding and correcting discrepancies.',
      ],
      tecnologias: ['SAP Business One', 'Power BI', 'Excel'],
    },
  ];
}
