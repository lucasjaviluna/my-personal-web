import type { Language } from '../i18n/ui';

type ProjectCopy = { category: string; summary: string; overview: string; highlights: string[] };
export type Project = {
  slug: string;
  name: string;
  repository: string;
  technologies: string[];
  copy: Record<Language, ProjectCopy>;
};

export const projects: Project[] = [
  {
    slug: 'your-gear',
    name: 'Your Gear',
    repository: 'https://github.com/lucasjaviluna/your-gear',
    technologies: ['TypeScript', 'CLI / TUI', 'Pi'],
    copy: {
      es: {
        category: 'HERRAMIENTAS PARA IA',
        summary: 'Una plataforma local para coordinar trabajo de desarrollo con agentes de inteligencia artificial.',
        overview: 'Your Gear explora cómo organizar tareas de ingeniería de software asistidas por IA desde una experiencia de terminal. El proyecto combina herramientas, contexto y controles para acompañar el trabajo de desarrollo.',
        highlights: ['Flujos de trabajo con planificación y verificación.', 'Políticas y aprobaciones para mantener a las personas en control.', 'Conectores opcionales y herramientas de observabilidad y recuperación.'],
      },
      en: {
        category: 'AI TOOLING',
        summary: 'A local platform for coordinating development work with AI agents.',
        overview: 'Your Gear explores how to organize AI-assisted software engineering tasks from a terminal experience. It brings together tools, context and controls to support development work.',
        highlights: ['Workflows with planning and verification.', 'Policies and approvals that keep people in control.', 'Optional connectors, observability and recovery tools.'],
      },
    },
  },
  {
    slug: 'your-team-knowledge',
    name: 'Your Team Knowledge',
    repository: 'https://github.com/lucasjaviluna/your-team-knowledge',
    technologies: ['Go', 'SQLite', 'MCP'],
    copy: {
      es: {
        category: 'MEMORIA PARA AGENTES',
        summary: 'Memoria local para conservar y recuperar contexto de trabajo de agentes de desarrollo.',
        overview: 'Your Team Knowledge es un proyecto de memoria para sesiones agénticas. Busca que los agentes puedan guardar y consultar información útil de un proyecto a lo largo del tiempo.',
        highlights: ['Almacenamiento local con SQLite y búsqueda de texto.', 'Integración con agentes mediante MCP.', 'Herramientas de consulta, respaldo y mantenimiento.'],
      },
      en: {
        category: 'AGENT MEMORY',
        summary: 'Local memory for preserving and retrieving development agents’ working context.',
        overview: 'Your Team Knowledge is a memory project for agent sessions. It aims to help agents save and retrieve useful project information over time.',
        highlights: ['Local storage with SQLite and text search.', 'Agent integration through MCP.', 'Tools for querying, backups and maintenance.'],
      },
    },
  },
];

export function projectPath(lang: Language, slug: string): string {
  return `${lang === 'es' ? '/proyectos/' : '/en/projects/'}${slug}/`;
}
