// ============================================================
// UFSC MASTERMIND — prisma/seed.ts
// ============================================================
// Popula o banco com:
//   1. Slots de horário da UFSC (14 slots + referência de intervalos)
//   2. Departamento INE
//   3. Curso 238 — Sistemas de Informação (noturno)
//   4. Currículo 2011/1
//   5. Todas as disciplinas do currículo (obrigatórias + optativas + ativ. complementares)
//   6. Matriz curricular (fase, tipo)
//   7. Pré-requisitos (com grupos AND/OR)
//   8. Equivalências
//
// Como rodar:
//   npx prisma db seed
//
// package.json deve ter:
//   "prisma": { "seed": "ts-node prisma/seed.ts" }
// ============================================================

/* eslint-disable @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-assignment */
import { PrismaClient, PrerequisiteGroupType } from '@prisma/client';

const prisma: PrismaClient = new PrismaClient();

function getEntityId(value: unknown, entityName: string): string {
  if (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof (value as { id?: unknown }).id === 'string'
  ) {
    return (value as { id: string }).id;
  }

  throw new Error(
    `Resultado inválido ao criar/buscar ${entityName}: id ausente`,
  );
}

async function main() {
  console.log('🌱 Iniciando seed...');

  // ============================================================
  // 1. SLOTS DE HORÁRIO
  // ============================================================
  // Os 14 slots de aula da UFSC (50 min cada).
  // O campo breakBefore descreve o intervalo que ocorre ANTES do slot começar.

  console.log('⏰ Criando slots de horário...');

  const slots = [
    {
      id: 1,
      startTime: '07:30',
      endTime: '08:20',
      period: 'MANHA',
      breakBefore: null,
    },
    {
      id: 2,
      startTime: '08:20',
      endTime: '09:10',
      period: 'MANHA',
      breakBefore: null,
    },
    {
      id: 3,
      startTime: '09:10',
      endTime: '10:00',
      period: 'MANHA',
      breakBefore: null,
    },
    // Intervalo 10:00–10:10 (10min) — manhã
    {
      id: 4,
      startTime: '10:10',
      endTime: '11:00',
      period: 'MANHA',
      breakBefore: '10min (10:00–10:10)',
    },
    {
      id: 5,
      startTime: '11:00',
      endTime: '11:50',
      period: 'MANHA',
      breakBefore: null,
    },
    // Almoço 11:50–13:30 (1h40)
    {
      id: 6,
      startTime: '13:30',
      endTime: '14:20',
      period: 'TARDE',
      breakBefore: '1h40 almoço (11:50–13:30)',
    },
    {
      id: 7,
      startTime: '14:20',
      endTime: '15:10',
      period: 'TARDE',
      breakBefore: null,
    },
    {
      id: 8,
      startTime: '15:10',
      endTime: '16:00',
      period: 'TARDE',
      breakBefore: null,
    },
    // Intervalo 16:00–16:20 (20min) — tarde
    {
      id: 9,
      startTime: '16:20',
      endTime: '17:10',
      period: 'TARDE',
      breakBefore: '20min (16:00–16:20)',
    },
    {
      id: 10,
      startTime: '17:10',
      endTime: '18:00',
      period: 'TARDE',
      breakBefore: null,
    },
    // Janta 18:00–18:30 (30min)
    {
      id: 11,
      startTime: '18:30',
      endTime: '19:20',
      period: 'NOITE',
      breakBefore: '30min janta (18:00–18:30)',
    },
    {
      id: 12,
      startTime: '19:20',
      endTime: '20:10',
      period: 'NOITE',
      breakBefore: null,
    },
    // Intervalo 20:10–20:20 (10min) — noite
    {
      id: 13,
      startTime: '20:20',
      endTime: '21:10',
      period: 'NOITE',
      breakBefore: '10min (20:10–20:20)',
    },
    {
      id: 14,
      startTime: '21:10',
      endTime: '22:00',
      period: 'NOITE',
      breakBefore: null,
    },
  ];

  for (const slot of slots) {
    await prisma.timeSlot.upsert({
      where: { id: slot.id },
      update: slot,
      create: slot,
    });
  }

  // ============================================================
  // 2. DEPARTAMENTOS
  // ============================================================

  console.log('🏛️  Criando departamentos...');

  const deptINE = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'INE' },
        update: {},
        create: {
          acronym: 'INE',
          name: 'Departamento de Informática e Estatística',
        },
      }),
      'departamento INE',
    ),
  };

  const deptCAD = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'CAD' },
        update: {},
        create: {
          acronym: 'CAD',
          name: 'Departamento de Ciências da Administração',
        },
      }),
      'departamento CAD',
    ),
  };

  const deptEGC = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'EGC' },
        update: {},
        create: {
          acronym: 'EGC',
          name: 'Departamento de Engenharia e Gestão do Conhecimento',
        },
      }),
      'departamento EGC',
    ),
  };

  const deptEPS = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'EPS' },
        update: {},
        create: {
          acronym: 'EPS',
          name: 'Departamento de Engenharia de Produção e Sistemas',
        },
      }),
      'departamento EPS',
    ),
  };

  const deptDAS = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'DAS' },
        update: {},
        create: {
          acronym: 'DAS',
          name: 'Departamento de Automação e Sistemas',
        },
      }),
      'departamento DAS',
    ),
  };

  const deptANT = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'ANT' },
        update: {},
        create: { acronym: 'ANT', name: 'Departamento de Antropologia' },
      }),
      'departamento ANT',
    ),
  };

  const deptLSB = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'LSB' },
        update: {},
        create: { acronym: 'LSB', name: 'Departamento de Libras' },
      }),
      'departamento LSB',
    ),
  };

  const deptPSI = {
    id: getEntityId(
      await prisma.department.upsert({
        where: { acronym: 'PSI' },
        update: {},
        create: { acronym: 'PSI', name: 'Departamento de Psicologia' },
      }),
      'departamento PSI',
    ),
  };

  // ============================================================
  // 3. CURSO
  // ============================================================

  console.log('🎓 Criando curso...');

  const cursoSIN = {
    id: getEntityId(
      await prisma.course.upsert({
        where: { code: '238' },
        update: {},
        create: {
          code: '238',
          name: 'Sistemas de Informação (noturno)',
          departmentId: deptINE.id,
        },
      }),
      'curso 238',
    ),
  };

  // ============================================================
  // 4. CURRÍCULO 2011/1
  // ============================================================

  console.log('📋 Criando currículo 2011/1...');

  const curriculum = {
    id: getEntityId(
      await prisma.curriculum.upsert({
        where: { courseId_code: { courseId: cursoSIN.id, code: '20111' } },
        update: {},
        create: {
          code: '20111',
          name: 'Sistemas de Informação — Grade 2011/1',
          courseId: cursoSIN.id,
          totalHours: 3600,
          minSemesters: 8,
          maxSemesters: 16,
          minWeeklyHours: 10,
          maxWeeklyHours: 26,
        },
      }),
      'currículo 2011/1',
    ),
  };

  // ============================================================
  // 5. DISCIPLINAS
  // ============================================================

  console.log('📚 Criando disciplinas...');

  type SubjectInput = {
    code: string;
    name: string;
    workload: number;
    departmentId: string;
  };

  const subjectsData: SubjectInput[] = [
    // --- FASE 1 ---
    {
      code: 'CAD5240',
      name: 'Aspectos Comportamentais do Empreendedor',
      workload: 36,
      departmentId: deptCAD.id,
    },
    {
      code: 'EGC5015',
      name: 'Teoria Geral de Sistemas',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'INE5601',
      name: 'Fundamentos Matemáticos da Informática',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5602',
      name: 'Introdução à Informática',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5603',
      name: 'Introdução à Programação Orientada a Objetos',
      workload: 108,
      departmentId: deptINE.id,
    },
    // --- FASE 2 ---
    {
      code: 'CAD5103',
      name: 'Administração I',
      workload: 72,
      departmentId: deptCAD.id,
    },
    {
      code: 'EGC5036',
      name: 'Marketing Pessoal e Empreendedorismo',
      workload: 36,
      departmentId: deptEGC.id,
    },
    {
      code: 'INE5605',
      name: 'Desenvolvimento de Sistemas Orientados a Objetos I',
      workload: 108,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5606',
      name: 'Probabilidade e Estatística',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5607',
      name: 'Organização e Arquitetura de Computadores',
      workload: 72,
      departmentId: deptINE.id,
    },
    // --- FASE 3 ---
    {
      code: 'EGC5009',
      name: 'Geração de Idéias e Criatividade em Informática',
      workload: 54,
      departmentId: deptEGC.id,
    },
    {
      code: 'EPS7076',
      name: 'Gestão Econômica e de Investimentos',
      workload: 54,
      departmentId: deptEPS.id,
    },
    {
      code: 'INE5609',
      name: 'Estruturas de Dados',
      workload: 108,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5646',
      name: 'Programação para Web',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5649',
      name: 'Técnicas Estatísticas de Predição',
      workload: 72,
      departmentId: deptINE.id,
    },
    // --- FASE 4 ---
    {
      code: 'INE5608',
      name: 'Análise e Projeto de Sistemas',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5611',
      name: 'Sistemas Operacionais',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5613',
      name: 'Bancos de Dados I',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5659',
      name: 'Gestão Estratégica de Tecnologias, Informação e Comunicação',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5670',
      name: 'Desenvolvimento de Sistemas Móveis e Embarcados',
      workload: 72,
      departmentId: deptINE.id,
    },
    // --- FASE 5 ---
    {
      code: 'INE5614',
      name: 'Engenharia de Software',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5615',
      name: 'Redes de Computadores',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5616',
      name: 'Bancos de Dados II',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5645',
      name: 'Programação Paralela e Distribuída',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5681',
      name: 'Modelagem e Automação de Processos de Negócios',
      workload: 72,
      departmentId: deptINE.id,
    },
    // --- FASE 6 ---
    {
      code: 'INE5600',
      name: 'Bancos de Dados III',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5619',
      name: 'Administração e Gerência de Redes de Computadores',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5621',
      name: 'Informática e Sociedade',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5622',
      name: 'Introdução a Compiladores',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5624',
      name: 'Engenharia de Usabilidade',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5625',
      name: 'Computação Distribuída',
      workload: 72,
      departmentId: deptINE.id,
    },
    // --- FASE 7 ---
    {
      code: 'INE5617',
      name: 'Gerência de Projetos',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5633',
      name: 'Sistemas Inteligentes',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5638',
      name: 'Introdução a Projetos',
      workload: 18,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5664',
      name: 'Aprendizado de Máquina',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5680',
      name: 'Segurança da Informação e de Redes',
      workload: 72,
      departmentId: deptINE.id,
    },
    // --- FASE 8 ---
    {
      code: 'EGC5010',
      name: 'Plano de Negócios em Informática',
      workload: 36,
      departmentId: deptEGC.id,
    },
    {
      code: 'INE5631',
      name: 'Projetos I',
      workload: 144,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5687',
      name: 'Projeto em Ciência de Dados',
      workload: 72,
      departmentId: deptINE.id,
    },
    // --- FASE 9 ---
    {
      code: 'INE5660',
      name: 'Projetos II',
      workload: 234,
      departmentId: deptINE.id,
    },
    // --- ATIVIDADES COMPLEMENTARES ---
    {
      code: 'INE5673',
      name: 'Atividades Complementares: Ensino',
      workload: 0,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5674',
      name: 'Atividades Complementares: Pesquisa',
      workload: 0,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5675',
      name: 'Atividades Complementares: Extensão',
      workload: 0,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5676',
      name: 'Atividades Complementares: Vivência Profissional',
      workload: 0,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5677',
      name: 'Atividades Complementares: Voluntariado',
      workload: 0,
      departmentId: deptINE.id,
    },
    // --- OPTATIVAS ---
    {
      code: 'ANT7003',
      name: 'Relações Inter-étnicas',
      workload: 72,
      departmentId: deptANT.id,
    },
    {
      code: 'CAD5106',
      name: 'Teoria Geral da Administração',
      workload: 72,
      departmentId: deptCAD.id,
    },
    {
      code: 'CAD5213',
      name: 'Organização, Sistemas e Métodos',
      workload: 72,
      departmentId: deptCAD.id,
    },
    {
      code: 'CAD5241',
      name: 'Recursos Humanos em Informática',
      workload: 72,
      departmentId: deptCAD.id,
    },
    {
      code: 'CAD8051',
      name: 'Direitos Humanos nas Organizações',
      workload: 36,
      departmentId: deptCAD.id,
    },
    {
      code: 'DAS5316',
      name: 'Integração de Sistemas Corporativos',
      workload: 72,
      departmentId: deptDAS.id,
    },
    {
      code: 'EGC5001',
      name: 'Fundamentos de Gestão do Conhecimento',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5003',
      name: 'Fundamentos de Engenharia do Conhecimento',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5008',
      name: 'Qualidade da Informação',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5011',
      name: 'Web Semântica, Ontologias e Sistemas de Informação',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5016',
      name: 'Planejamento de Sistemas de Informação e Conhecimento',
      workload: 36,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5017',
      name: 'Comércio Eletrônico',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5018',
      name: 'Introdução a Gestão da Inovação',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5028',
      name: 'Habitats de Inovação',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5029',
      name: 'Gestão da Sustentabilidade',
      workload: 36,
      departmentId: deptEGC.id,
    },
    {
      code: 'EGC5038',
      name: 'Governança da Informação e Conhecimento',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'EPS7052',
      name: 'Tópicos Especiais em Engenharia Organizacional',
      workload: 54,
      departmentId: deptEPS.id,
    },
    {
      code: 'INE5376',
      name: 'Tópicos Especiais em Software Aplicativo I',
      workload: 36,
      departmentId: deptINE.id,
    },
    { code: 'INE5413', name: 'Grafos', workload: 72, departmentId: deptINE.id },
    {
      code: 'INE5454',
      name: 'Tópicos Especiais em Gerência de Dados',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5455',
      name: 'Testes de Software',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5458',
      name: 'Tecnologias Blockchain e Criptomoedas',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5628',
      name: 'Sistemas Multiagentes',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5636',
      name: 'Paradigmas de Programação',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5639',
      name: 'Sistemas Multimídia',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5640',
      name: 'Computação Móvel',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5642',
      name: 'Gerência de Redes de Telecomunicações',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5648',
      name: 'Gerenciamento do Relacionamento com o Cliente',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5653',
      name: 'Introdução à Internacionalização e Localização de Software',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5656',
      name: 'Introdução à Lógica Simbólica',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5657',
      name: 'Tecnologia da Informação e Governança',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5658',
      name: 'Lógica Simbólica II',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5661',
      name: 'Tópicos Avançados em Sistemas de Informação I',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5662',
      name: 'Tópicos Avançados em Sistemas de Informação II',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5682',
      name: 'Desenvolvimento Orientado a Componentes com UML',
      workload: 180,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5683',
      name: 'Introdução à Pesquisa Operacional',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5684',
      name: 'Tópicos Especiais em Modelagem Estatística',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5685',
      name: 'Teoria dos Conjuntos',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5686',
      name: 'Metodologia Científica',
      workload: 54,
      departmentId: deptINE.id,
    },
    {
      code: 'LSB7244',
      name: 'Língua Brasileira de Sinais - Libras I (PCC 18h-a)',
      workload: 72,
      departmentId: deptLSB.id,
    },
    {
      code: 'PSI5910',
      name: 'Temas em Psicologia: Orientação e Planejamento de Carreira',
      workload: 36,
      departmentId: deptPSI.id,
    },
    {
      code: 'PSI7002',
      name: 'Psicologia Organizacional',
      workload: 72,
      departmentId: deptPSI.id,
    },
    // Programas de intercâmbio (atividades complementares optativas)
    {
      code: 'INE5671',
      name: 'Programa de Intercâmbio I',
      workload: 0,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5672',
      name: 'Programa de Intercâmbio II',
      workload: 0,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5678',
      name: 'Programa de Intercâmbio III',
      workload: 0,
      departmentId: deptINE.id,
    },
    // Disciplinas de currículos antigos (aparecem como equivalentes)
    {
      code: 'INE5382',
      name: 'Introdução à Programação I (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5402',
      name: 'Introdução à Programação II (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5403',
      name: 'Matemática para Informática (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5404',
      name: 'Estruturas de Dados I (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5405',
      name: 'Probabilidade e Estatística (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5408',
      name: 'Estruturas de Dados (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5411',
      name: 'Org. e Arq. de Computadores (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5412',
      name: 'Sistemas Operacionais (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5416',
      name: 'Linguagens de Programação (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5417',
      name: 'Análise e Projeto OO (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5419',
      name: 'Engenharia de Software (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5423',
      name: 'Bancos de Dados (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5427',
      name: 'Gerência de Projetos (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5428',
      name: 'Informática e Sociedade (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5429',
      name: 'Segurança em Computação (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5431',
      name: 'Redes de Computadores (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5432',
      name: 'Bancos de Dados II (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5453',
      name: 'Introdução a Projetos (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5604',
      name: 'Teoria Geral de Sistemas (currículo anterior)',
      workload: 72,
      departmentId: deptEGC.id,
    },
    {
      code: 'INE5610',
      name: 'Criatividade (currículo anterior)',
      workload: 54,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5612',
      name: 'Sistemas Móveis (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5618',
      name: 'Estatística (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5623',
      name: 'Bancos de Dados III (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5629',
      name: 'Plano de Negócios (currículo anterior)',
      workload: 36,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5641',
      name: 'Comércio Eletrônico (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5647',
      name: 'Qualidade da Informação (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5650',
      name: 'Web Semântica (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5655',
      name: 'Gestão TIC (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5312',
      name: 'Grafos (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'CAD5146',
      name: 'Marketing (currículo anterior)',
      workload: 36,
      departmentId: deptCAD.id,
    },
    {
      code: 'CAD7001',
      name: 'Administração (currículo anterior)',
      workload: 72,
      departmentId: deptCAD.id,
    },
    {
      code: 'CAD7213',
      name: 'Org. Sistemas e Métodos (currículo anterior)',
      workload: 72,
      departmentId: deptCAD.id,
    },
    {
      code: 'INE5111',
      name: 'Cálculo (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5383',
      name: 'POO (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5384',
      name: 'Estruturas de Dados I (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5316',
      name: 'Estruturas de Dados II (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'EPS5211',
      name: 'Programação Econômica e Financeira (currículo anterior)',
      workload: 54,
      departmentId: deptEPS.id,
    },
    {
      code: 'INE5643',
      name: 'Data Warehouse (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'INE5644',
      name: 'Data Mining (currículo anterior)',
      workload: 72,
      departmentId: deptINE.id,
    },
    {
      code: 'LSB7904',
      name: 'Libras (currículo anterior)',
      workload: 72,
      departmentId: deptLSB.id,
    },
  ];

  // Cria todas as disciplinas e mantém um mapa codigo→id para uso nos próximos passos
  const discMap: Record<string, string> = {};

  for (const d of subjectsData) {
    const disc = await prisma.subject.upsert({
      where: { code: d.code },
      update: {
        name: d.name,
        workload: d.workload,
        departmentId: d.departmentId,
      },
      create: {
        code: d.code,
        name: d.name,
        workload: d.workload,
        departmentId: d.departmentId,
      },
    });
    discMap[d.code] = disc.id;
  }

  // ============================================================
  // 6. MATRIZ CURRICULAR (fase + tipo de cada disciplina no currículo)
  // ============================================================

  console.log('🗂️  Criando matriz curricular...');

  type CurriculumSubjectType =
    | 'MANDATORY'
    | 'ELECTIVE'
    | 'COMPLEMENTARY_ACTIVITY';

  type CurriculumSubjectInput = {
    code: string;
    term: number;
    type: CurriculumSubjectType;
  };

  const matrizObrigatoria = (
    code: string,
    term: number,
  ): CurriculumSubjectInput => ({
    code,
    term,
    type: 'MANDATORY',
  });

  const matrizOptativa = (code: string): CurriculumSubjectInput => ({
    code,
    term: 0,
    type: 'ELECTIVE',
  });

  const matrizAtivComp = (code: string): CurriculumSubjectInput => ({
    code,
    term: 0,
    type: 'COMPLEMENTARY_ACTIVITY',
  });

  const matrizes: CurriculumSubjectInput[] = [
    // Fase 1
    matrizObrigatoria('CAD5240', 1),
    matrizObrigatoria('EGC5015', 1),
    matrizObrigatoria('INE5601', 1),
    matrizObrigatoria('INE5602', 1),
    matrizObrigatoria('INE5603', 1),
    // Fase 2
    matrizObrigatoria('CAD5103', 2),
    matrizObrigatoria('EGC5036', 2),
    matrizObrigatoria('INE5605', 2),
    matrizObrigatoria('INE5606', 2),
    matrizObrigatoria('INE5607', 2),
    // Fase 3
    matrizObrigatoria('EGC5009', 3),
    matrizObrigatoria('EPS7076', 3),
    matrizObrigatoria('INE5609', 3),
    matrizObrigatoria('INE5646', 3),
    matrizObrigatoria('INE5649', 3),
    // Fase 4
    matrizObrigatoria('INE5608', 4),
    matrizObrigatoria('INE5611', 4),
    matrizObrigatoria('INE5613', 4),
    matrizObrigatoria('INE5659', 4),
    matrizObrigatoria('INE5670', 4),
    // Fase 5
    matrizObrigatoria('INE5614', 5),
    matrizObrigatoria('INE5615', 5),
    matrizObrigatoria('INE5616', 5),
    matrizObrigatoria('INE5645', 5),
    matrizObrigatoria('INE5681', 5),
    // Fase 6
    matrizObrigatoria('INE5600', 6),
    matrizObrigatoria('INE5619', 6),
    matrizObrigatoria('INE5621', 6),
    matrizObrigatoria('INE5622', 6),
    matrizObrigatoria('INE5624', 6),
    matrizObrigatoria('INE5625', 6),
    // Fase 7
    matrizObrigatoria('INE5617', 7),
    matrizObrigatoria('INE5633', 7),
    matrizObrigatoria('INE5638', 7),
    matrizObrigatoria('INE5664', 7),
    matrizObrigatoria('INE5680', 7),
    // Fase 8
    matrizObrigatoria('EGC5010', 8),
    matrizObrigatoria('INE5631', 8),
    matrizObrigatoria('INE5687', 8),
    // Fase 9
    matrizObrigatoria('INE5660', 9),
    // Atividades complementares obrigatórias
    matrizAtivComp('INE5673'),
    matrizAtivComp('INE5674'),
    matrizAtivComp('INE5675'),
    matrizAtivComp('INE5676'),
    matrizAtivComp('INE5677'),
    // Intercâmbio (ativ. comp. optativas)
    matrizAtivComp('INE5671'),
    matrizAtivComp('INE5672'),
    matrizAtivComp('INE5678'),
    // Optativas
    matrizOptativa('ANT7003'),
    matrizOptativa('CAD5106'),
    matrizOptativa('CAD5213'),
    matrizOptativa('CAD5241'),
    matrizOptativa('CAD8051'),
    matrizOptativa('DAS5316'),
    matrizOptativa('EGC5001'),
    matrizOptativa('EGC5003'),
    matrizOptativa('EGC5008'),
    matrizOptativa('EGC5011'),
    matrizOptativa('EGC5016'),
    matrizOptativa('EGC5017'),
    matrizOptativa('EGC5018'),
    matrizOptativa('EGC5028'),
    matrizOptativa('EGC5029'),
    matrizOptativa('EGC5038'),
    matrizOptativa('EPS7052'),
    matrizOptativa('INE5376'),
    matrizOptativa('INE5413'),
    matrizOptativa('INE5454'),
    matrizOptativa('INE5455'),
    matrizOptativa('INE5458'),
    matrizOptativa('INE5628'),
    matrizOptativa('INE5636'),
    matrizOptativa('INE5639'),
    matrizOptativa('INE5640'),
    matrizOptativa('INE5642'),
    matrizOptativa('INE5648'),
    matrizOptativa('INE5653'),
    matrizOptativa('INE5656'),
    matrizOptativa('INE5657'),
    matrizOptativa('INE5658'),
    matrizOptativa('INE5661'),
    matrizOptativa('INE5662'),
    matrizOptativa('INE5682'),
    matrizOptativa('INE5683'),
    matrizOptativa('INE5684'),
    matrizOptativa('INE5685'),
    matrizOptativa('INE5686'),
    matrizOptativa('LSB7244'),
    matrizOptativa('PSI5910'),
    matrizOptativa('PSI7002'),
  ];

  for (const m of matrizes) {
    const discId = discMap[m.code];
    if (!discId) {
      console.warn(`⚠️  Disciplina não encontrada: ${m.code}`);
      continue;
    }
    await prisma.curriculumSubject.upsert({
      where: {
        curriculumId_subjectId: {
          curriculumId: curriculum.id,
          subjectId: discId,
        },
      },
      update: { term: m.term, type: m.type },
      create: {
        curriculumId: curriculum.id,
        subjectId: discId,
        term: m.term,
        type: m.type,
      },
    });
  }

  // ============================================================
  // 7. PRÉ-REQUISITOS
  // ============================================================

  console.log('🔗 Criando pré-requisitos...');

  // Limpa pré-requisitos existentes para evitar duplicatas no re-seed
  await prisma.prerequisiteItem.deleteMany({});
  await prisma.prerequisiteGroup.deleteMany({});

  type GrupoReqDef = { type: PrerequisiteGroupType; items: string[] };
  type PreReqDef = { target: string; groups: GrupoReqDef[] };

  const AND = PrerequisiteGroupType.AND;
  const OR = PrerequisiteGroupType.OR;

  const preRequisitos: PreReqDef[] = [
    // FASE 1
    { target: 'EGC5015', groups: [{ type: AND, items: ['INE5604'] }] },
    { target: 'INE5601', groups: [{ type: AND, items: ['INE5403'] }] },
    {
      target: 'INE5603',
      groups: [{ type: OR, items: ['INE5382', 'INE5402'] }],
    },
    // FASE 2
    { target: 'INE5605', groups: [{ type: AND, items: ['INE5603'] }] },
    {
      target: 'INE5606',
      groups: [
        { type: OR, items: ['INE5111', 'INE5405'] },
        { type: AND, items: ['INE5601'] },
      ],
    },
    {
      target: 'INE5607',
      groups: [{ type: AND, items: ['INE5602', 'INE5603'] }],
    },
    // FASE 3
    {
      target: 'INE5609',
      groups: [
        { type: OR, items: ['INE5384', 'INE5408'] },
        { type: AND, items: ['INE5605'] },
      ],
    },
    { target: 'INE5646', groups: [{ type: AND, items: ['INE5605'] }] },
    { target: 'INE5649', groups: [{ type: AND, items: ['INE5606'] }] },
    // FASE 4
    { target: 'INE5608', groups: [{ type: AND, items: ['INE5609'] }] },
    {
      target: 'INE5611',
      groups: [{ type: AND, items: ['INE5607', 'INE5609'] }],
    },
    { target: 'INE5613', groups: [{ type: AND, items: ['INE5609'] }] },
    { target: 'INE5670', groups: [{ type: AND, items: ['INE5646'] }] },
    // FASE 5
    { target: 'INE5614', groups: [{ type: AND, items: ['INE5608'] }] },
    { target: 'INE5615', groups: [{ type: AND, items: ['INE5611'] }] },
    { target: 'INE5616', groups: [{ type: AND, items: ['INE5613'] }] },
    { target: 'INE5645', groups: [{ type: AND, items: ['INE5611'] }] },
    { target: 'INE5681', groups: [{ type: AND, items: ['INE5608'] }] },
    // FASE 6
    { target: 'INE5600', groups: [{ type: AND, items: ['INE5616'] }] },
    { target: 'INE5619', groups: [{ type: AND, items: ['INE5615'] }] },
    { target: 'INE5622', groups: [{ type: AND, items: ['INE5609'] }] },
    {
      target: 'INE5624',
      groups: [{ type: AND, items: ['INE5614', 'INE5670'] }],
    },
    {
      target: 'INE5625',
      groups: [{ type: AND, items: ['INE5615', 'INE5645'] }],
    },
    // FASE 7
    { target: 'INE5617', groups: [{ type: AND, items: ['INE5614'] }] },
    {
      target: 'INE5633',
      groups: [{ type: OR, items: ['INE5612', 'INE5670'] }],
    },
    { target: 'INE5638', groups: [{ type: AND, items: ['INE5614'] }] },
    {
      target: 'INE5664',
      groups: [{ type: OR, items: ['INE5405', 'INE5606'] }],
    },
    {
      target: 'INE5680',
      groups: [{ type: AND, items: ['INE5615', 'INE5645'] }],
    },
    // FASE 8
    {
      target: 'EGC5010',
      groups: [{ type: AND, items: ['CAD5103', 'CAD5240'] }],
    },
    {
      target: 'INE5631',
      groups: [{ type: AND, items: ['INE5617', 'INE5638'] }],
    },
    {
      target: 'INE5687',
      groups: [
        { type: OR, items: ['INE5405', 'INE5606'] },
        { type: OR, items: ['INE5423', 'INE5613'] },
        { type: AND, items: ['INE5664'] },
      ],
    },
    // FASE 9
    { target: 'INE5660', groups: [{ type: AND, items: ['INE5631'] }] },
    // OPTATIVAS
    { target: 'CAD5106', groups: [{ type: AND, items: ['CAD5103'] }] },
    { target: 'CAD5213', groups: [{ type: AND, items: ['CAD5103'] }] },
    { target: 'DAS5316', groups: [{ type: AND, items: ['INE5625'] }] },
    { target: 'EGC5008', groups: [{ type: AND, items: ['INE5647'] }] },
    {
      target: 'EGC5011',
      groups: [{ type: OR, items: ['INE5611', 'INE5670'] }],
    },
    { target: 'EGC5017', groups: [{ type: AND, items: ['INE5625'] }] },
    { target: 'EGC5038', groups: [{ type: AND, items: ['EGC5015'] }] },
    { target: 'INE5376', groups: [{ type: AND, items: ['INE5608'] }] },
    {
      target: 'INE5413',
      groups: [{ type: AND, items: ['INE5601', 'INE5609'] }],
    },
    { target: 'INE5454', groups: [{ type: AND, items: ['INE5613'] }] },
    {
      target: 'INE5455',
      groups: [{ type: OR, items: ['INE5417', 'INE5608'] }],
    },
    { target: 'INE5628', groups: [{ type: AND, items: ['INE5625'] }] },
    { target: 'INE5636', groups: [{ type: AND, items: ['INE5609'] }] },
    { target: 'INE5639', groups: [{ type: AND, items: ['INE5615'] }] },
    { target: 'INE5640', groups: [{ type: AND, items: ['INE5625'] }] },
    { target: 'INE5642', groups: [{ type: AND, items: ['INE5619'] }] },
    { target: 'INE5653', groups: [{ type: AND, items: ['INE5614'] }] },
    { target: 'INE5657', groups: [{ type: AND, items: ['INE5617'] }] },
    { target: 'INE5658', groups: [{ type: AND, items: ['INE5656'] }] },
    { target: 'INE5672', groups: [{ type: AND, items: ['INE5671'] }] },
    { target: 'INE5678', groups: [{ type: AND, items: ['INE5672'] }] },
    { target: 'INE5682', groups: [{ type: AND, items: ['INE5608'] }] },
    {
      target: 'INE5683',
      groups: [
        { type: OR, items: ['INE5403', 'INE5601'] },
        { type: OR, items: ['INE5408', 'INE5609'] },
      ],
    },
    { target: 'INE5684', groups: [{ type: AND, items: ['INE5649'] }] },
  ];

  for (const pr of preRequisitos) {
    const targetId = discMap[pr.target];
    if (!targetId) {
      console.warn(`⚠️  Disciplina alvo não encontrada: ${pr.target}`);
      continue;
    }

    for (const group of pr.groups) {
      const createdGroup = await prisma.prerequisiteGroup.create({
        data: {
          curriculumId: curriculum.id,
          targetSubjectId: targetId,
          type: group.type,
        },
      });

      for (const reqCode of group.items) {
        const reqId = discMap[reqCode];
        if (!reqId) {
          console.warn(
            `⚠️  Requisito não encontrado: ${reqCode} (para ${pr.target})`,
          );
          continue;
        }
        await prisma.prerequisiteItem.create({
          data: {
            groupId: createdGroup.id,
            requirementSubjectId: reqId,
          },
        });
      }
    }
  }

  // ============================================================
  // 8. EQUIVALÊNCIAS
  // ============================================================

  console.log('🔄 Criando equivalências...');

  type EquivDef = { origin: string; target: string };

  const equivalencias: EquivDef[] = [
    // Fase 1
    { origin: 'INE5604', target: 'EGC5015' },
    { origin: 'INE5403', target: 'INE5601' },
    { origin: 'INE5382', target: 'INE5603' },
    { origin: 'INE5402', target: 'INE5603' },
    // Fase 2
    { origin: 'CAD7001', target: 'CAD5103' },
    { origin: 'CAD5146', target: 'EGC5036' },
    { origin: 'INE5383', target: 'INE5605' },
    { origin: 'INE5404', target: 'INE5605' },
    { origin: 'INE5111', target: 'INE5606' },
    { origin: 'INE5405', target: 'INE5606' },
    { origin: 'INE5411', target: 'INE5607' },
    // Fase 3
    { origin: 'INE5610', target: 'EGC5009' },
    { origin: 'INE5384', target: 'INE5609' },
    { origin: 'INE5408', target: 'INE5609' },
    { origin: 'INE5618', target: 'INE5649' },
    // Fase 4
    { origin: 'INE5417', target: 'INE5608' },
    { origin: 'INE5655', target: 'INE5659' },
    { origin: 'INE5612', target: 'INE5670' },
    // Fase 5
    { origin: 'INE5419', target: 'INE5614' },
    { origin: 'INE5432', target: 'INE5616' },
    // Fase 6
    { origin: 'INE5623', target: 'INE5600' },
    { origin: 'INE5428', target: 'INE5621' },
    { origin: 'INE5431', target: 'INE5639' }, // Sistemas Multimídia (optativa)
    // Fase 7
    { origin: 'INE5427', target: 'INE5617' },
    { origin: 'INE5453', target: 'INE5638' },
    { origin: 'INE5405', target: 'INE5664' },
    { origin: 'INE5429', target: 'INE5680' },
    // Fase 8
    { origin: 'INE5629', target: 'EGC5010' },
    { origin: 'INE5423', target: 'INE5613' },
    // Optativas
    { origin: 'CAD7213', target: 'CAD5213' },
    { origin: 'INE5312', target: 'INE5413' },
    { origin: 'INE5416', target: 'INE5636' },
    { origin: 'INE5650', target: 'EGC5011' },
    { origin: 'INE5641', target: 'EGC5017' },
    { origin: 'INE5647', target: 'EGC5008' },
    // Dispensas especiais (portarias)
    { origin: 'INE5644', target: 'INE5664' }, // Data Mining dispensa Aprendizado de Máquina
    { origin: 'INE5643', target: 'INE5687' }, // Data Warehouse dispensa Projeto em Ciência de Dados
    { origin: 'EPS5211', target: 'EPS7076' }, // Prog. Econômica dispensa Gestão Econômica
    { origin: 'LSB7904', target: 'LSB7244' },
  ];

  for (const eq of equivalencias) {
    const originId = discMap[eq.origin];
    const targetId = discMap[eq.target];
    if (!originId) {
      console.warn(`⚠️  Equivalência: origem não encontrada: ${eq.origin}`);
      continue;
    }
    if (!targetId) {
      console.warn(`⚠️  Equivalência: alvo não encontrado: ${eq.target}`);
      continue;
    }

    const existing = await prisma.equivalence.findFirst({
      where: {
        curriculumId: curriculum.id,
        originSubjectId: originId,
        targetSubjectId: targetId,
      },
    });
    if (!existing) {
      await prisma.equivalence.create({
        data: {
          curriculumId: curriculum.id,
          originSubjectId: originId,
          targetSubjectId: targetId,
        },
      });
    }
  }

  // ============================================================
  // 9. ATIVIDADES COMPLEMENTARES
  // ============================================================

  console.log('📝 Criando atividades complementares...');

  const atividadesComp = [
    { code: 'INE5673', description: 'Atividades Complementares: Ensino' },
    { code: 'INE5674', description: 'Atividades Complementares: Pesquisa' },
    { code: 'INE5675', description: 'Atividades Complementares: Extensão' },
    {
      code: 'INE5676',
      description: 'Atividades Complementares: Vivência Profissional',
    },
    { code: 'INE5677', description: 'Atividades Complementares: Voluntariado' },
    { code: 'INE5671', description: 'Programa de Intercâmbio I' },
    { code: 'INE5672', description: 'Programa de Intercâmbio II' },
    { code: 'INE5678', description: 'Programa de Intercâmbio III' },
  ];

  for (const ac of atividadesComp) {
    await prisma.complementaryActivity.upsert({
      where: { code: ac.code },
      update: { description: ac.description },
      create: {
        code: ac.code,
        description: ac.description,
        curriculumId: curriculum.id,
      },
    });
  }

  console.log('✅ Seed concluído com sucesso!');
  console.log(`   Slots:       ${slots.length}`);
  console.log(`   Disciplinas: ${subjectsData.length}`);
  console.log(`   Matriz:      ${matrizes.length} entradas`);
  console.log(
    `   Pré-reqs:    ${preRequisitos.length} disciplinas com requisitos`,
  );
  console.log(`   Equivalências: ${equivalencias.length}`);
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
