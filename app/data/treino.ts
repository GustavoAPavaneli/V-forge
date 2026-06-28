export type Exercicio = {
  id: string;
  nome: string;
  series: number;
  reps: string;
  obs?: string;
  musculo: string;
  // ↓ Cole aqui a URL do GIF/vídeo de demonstração para cada exercício
  gifUrl?: string;
};

export type Condicionamento = {
  tipo: string;
  duracao: string;
  desc: string;
};

export type DiaTreino = {
  dia: number;
  titulo: string;
  foco: string;
  musculos: string[];
  exercicios: Exercicio[];
  condicionamento?: Condicionamento;
};

export const treino: DiaTreino[] = [
  {
    dia: 1,
    titulo: "Superior: Largura",
    foco: "Dorsais + Deltoide Lateral",
    musculos: ["dorsais", "deltoide-lateral", "deltoide-posterior"],
    exercicios: [
      {
        id: "d1-e1",
        nome: "Barra Fixa Pegada Aberta (ou Puxada Alta Aberta)",
        series: 4,
        reps: "6–10",
        obs: "A largura das costas vem daqui",
        musculo: "Dorsais",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d1-e2",
        nome: "Desenvolvimento Militar (Barra ou Halter)",
        series: 4,
        reps: "5–8",
        obs: "Força de ombro",
        musculo: "Deltoide Lateral",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d1-e3",
        nome: "Remada Cavalinho / Remada Apoiada no Banco",
        series: 4,
        reps: "8–12",
        obs: "Espessura das costas",
        musculo: "Dorsais",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d1-e4",
        nome: "Elevação Lateral",
        series: 5,
        reps: "12–20",
        obs: "Inegociável — alarga o frame",
        musculo: "Deltoide Lateral",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d1-e5",
        nome: "Face Pull",
        series: 3,
        reps: "15–20",
        obs: "Deltoide posterior + postura",
        musculo: "Deltoide Posterior",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
    ],
    condicionamento: {
      tipo: "Finisher",
      duracao: "8–10 min",
      desc: "EMOM ou remo ergômetro intervalado moderado",
    },
  },
  {
    dia: 2,
    titulo: "Inferior + Posterior",
    foco: "Pernas + Cadeia Posterior",
    musculos: ["quadriceps", "posterior-coxa", "gluteos", "panturrilha", "core"],
    exercicios: [
      {
        id: "d2-e1",
        nome: "Agachamento Livre (ou Leg Press)",
        series: 4,
        reps: "5–8",
        musculo: "Quadríceps",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d2-e2",
        nome: "Good Morning (Barra) ou Cadeira Flexora em Pé",
        series: 3,
        reps: "10–12",
        obs: "Mantém o hip hinge e a tensão na cadeia posterior sem carga axial",
        musculo: "Posterior de Coxa",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d2-e3",
        nome: "Afundo / Búlgaro",
        series: 3,
        reps: "10–12 (cada perna)",
        musculo: "Quadríceps e Glúteos",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d2-e4",
        nome: "Mesa Flexora",
        series: 3,
        reps: "12–15",
        musculo: "Posterior de Coxa",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d2-e5",
        nome: "Panturrilha",
        series: 4,
        reps: "12–20",
        musculo: "Panturrilha",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d2-e6",
        nome: "Core Anti-Rotação (Prancha, Pallof Press)",
        series: 3,
        reps: "30–45s",
        musculo: "Core",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
    ],
    condicionamento: {
      tipo: "Zona 2",
      duracao: "25–35 min",
      desc: "Ritmo fácil, consegue conversar. Esteira inclinada, bike ou remo.",
    },
  },
  {
    dia: 3,
    titulo: "Superior: Espessura",
    foco: "Costas + Ombros",
    musculos: ["dorsais", "deltoide-lateral", "deltoide-posterior", "peito", "trapezio"],
    exercicios: [
      {
        id: "d3-e1",
        nome: "Supino Inclinado (Barra ou Halter)",
        series: 4,
        reps: "6–10",
        obs: "Peito equilibra a silhueta",
        musculo: "Peito",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d3-e2",
        nome: "Puxada Pegada Neutra/Fechada",
        series: 4,
        reps: "8–12",
        obs: "Profundidade do dorsal",
        musculo: "Dorsais",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d3-e3",
        nome: "Remada Curvada (Barra ou T-Bar)",
        series: 4,
        reps: "8–10",
        obs: "Densidade do meio das costas",
        musculo: "Dorsais",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d3-e4",
        nome: "Elevação Lateral na Polia",
        series: 4,
        reps: "12–20",
        obs: "Deltoide lateral de novo",
        musculo: "Deltoide Lateral",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d3-e5",
        nome: "Crucifixo Invertido (Rear Delt Fly)",
        series: 3,
        reps: "15–20",
        musculo: "Deltoide Posterior",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d3-e6",
        nome: "Pullover na Polia",
        series: 3,
        reps: "12–15",
        obs: "Isola o dorsal, finaliza",
        musculo: "Dorsais",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
    ],
    condicionamento: {
      tipo: "Finisher",
      duracao: "8–12 min",
      desc: "Steady moderado ou sprints curtos no airbike.",
    },
  },
  {
    dia: 4,
    titulo: "Híbrido: Condicionamento",
    foco: "Condicionamento Forte",
    musculos: ["posterior-coxa", "gluteos", "dorsais", "deltoide-lateral", "core"],
    exercicios: [
      {
        id: "d4-e1",
        nome: "Hip Thrust com Barra",
        series: 3,
        reps: "6–8",
        obs: "Máxima ativação de glúteo, sem carga compressiva na coluna",
        musculo: "Posterior de Coxa e Glúteos",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d4-e2",
        nome: "Caminhada do Fazendeiro (Farmer Carry)",
        series: 3,
        reps: "30–40m",
        musculo: "Core e Dorsais",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d4-e3",
        nome: "Puxada ou Remada Acessória",
        series: 3,
        reps: "10–12",
        musculo: "Dorsais",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
      {
        id: "d4-e4",
        nome: "Elevação Lateral",
        series: 3,
        reps: "15–20",
        musculo: "Deltoide Lateral",
        // gifUrl: "https://...", // ← Cole o URL do GIF aqui
      },
    ],
    condicionamento: {
      tipo: "FORTE",
      duracao: "20–40 min",
      desc: "Escolha um: 6–8 x 400m forte / 90s trote leve; OU corrida contínua 30–40min moderada; OU 20min AMRAP (10 swings kettlebell + 10 box jumps + 200m remo).",
    },
  },
];
