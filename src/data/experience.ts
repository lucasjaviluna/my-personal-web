import type { Language } from '../i18n/ui';

type Entry = {
  period: Record<Language, string>;
  organization: string;
  role: Record<Language, string>;
  description?: Record<Language, string>;
};

// Entries follow the dates in Lucas's LinkedIn CV; overlapping roles are intentional.
export const experience: Entry[] = [
  { period: { es: '2025 — Actualidad', en: '2025 — Present' }, organization: 'UTN Rosario', role: { es: 'Profesor universitario adjunto', en: 'Associate university professor' } },
  { period: { es: '2022 — Actualidad', en: '2022 — Present' }, organization: 'Grupo San Cristóbal', role: { es: 'Arquitecto frontend', en: 'Frontend architect' } },
  { period: { es: '2022 — 2025', en: '2022 — 2025' }, organization: 'UTN Rosario', role: { es: 'Profesor universitario ayudante', en: 'Assistant university professor' }, description: { es: 'Desarrollo de Software, Ingeniería en Sistemas.', en: 'Software Development, Systems Engineering.' } },
  { period: { es: '2020 — 2022', en: '2020 — 2022' }, organization: 'Grupo San Cristóbal', role: { es: 'Desarrollador frontend senior Angular', en: 'Senior Angular frontend developer' } },
  { period: { es: '2017 — 2020', en: '2017 — 2020' }, organization: 'AAJ Technologies', role: { es: 'Desarrollador senior de aplicaciones web', en: 'Senior web application developer' } },
  { period: { es: '2017 — 2020', en: '2017 — 2020' }, organization: 'OZ', role: { es: 'Desarrollador senior de aplicaciones web', en: 'Senior web application developer' }, description: { es: 'Proyectos web y móviles para salud y turismo, con Angular, React Native y GraphQL.', en: 'Web and mobile projects in healthcare and travel using Angular, React Native and GraphQL.' } },
  { period: { es: '2015 — 2017', en: '2015 — 2017' }, organization: 'Globant', role: { es: 'Desarrollador web senior', en: 'Senior web developer' } },
  { period: { es: '2014 — 2015', en: '2014 — 2015' }, organization: 'EducaciónIT Rosario', role: { es: 'Docente', en: 'Instructor' } },
  { period: { es: '2013 — 2015', en: '2013 — 2015' }, organization: 'Donweb.com', role: { es: 'Desarrollador web', en: 'Web developer' } },
  { period: { es: '2012 — 2013', en: '2012 — 2013' }, organization: 'WebMind Soluciones Web', role: { es: 'Desarrollador PHP', en: 'PHP developer' } },
  { period: { es: '2008 — 2012', en: '2008 — 2012' }, organization: 'Universidad Nacional de Entre Ríos', role: { es: 'Docente', en: 'Instructor' }, description: { es: 'Docencia en lógica y programación, y participación en investigación.', en: 'Teaching logic and programming, and participation in research.' } },
];

export const education: Entry[] = [
  { period: { es: '2008 — 2011', en: '2008 — 2011' }, organization: 'Universidad Nacional de Entre Ríos', role: { es: 'Licenciado en Sistemas', en: 'Degree in Systems' } },
  { period: { es: '2002 — 2007', en: '2002 — 2007' }, organization: 'Universidad Nacional de Entre Ríos', role: { es: 'Programador de Sistemas', en: 'Systems Programmer' } },
];
