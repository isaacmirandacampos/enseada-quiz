import type { QuestaoSobrecarga } from "./types-sobrecarga";

export const questoesSobrecarga: QuestaoSobrecarga[] = [
  {
    id: 1,
    quest: "Como você descobre que terá que cobrir uma agenda no domingo?",
    alternatives: [
      { answer: "Recebo o aviso na sexta.", points: 5 },
      { answer: "No sábado à noite, já me preparando pra dormir.", points: 10 },
      { answer: "No domingo de manhã, com a mensagem \"já tá chegando?\".", points: 17 },
    ],
  },
  {
    id: 2,
    quest: "Na reunião da sua equipe de comunicação participam...",
    alternatives: [
      { answer: "Jornalista, social media, videomaker, fotógrafo e designer", points: 5 },
      { answer: "Dois profissionais ultra mega multimídia", points: 10 },
      { answer: "Só eu mesmo :(", points: 17 },
    ],
  },
  {
    id: 3,
    quest: "Já é sábado à noite e você recebe uma mensagem reclamando que não postou nada sobre o Dia Internacional da Árvore….",
    alternatives: [
      { answer: "Fico tranquilo/a, porque não estava no planejamento mensal de postagens", points: 5 },
      { answer: "Tento explicar, mas acabo repostando o post de alguém nos stories", points: 10 },
      { answer: "Abro o Canva, edito um template genérico, com legenda feita por IA", points: 17 },
    ],
  },
  {
    id: 4,
    quest: "Você precisa de um logotipo pra colocar em um card e recebe...",
    alternatives: [
      { answer: "Logo vetorizado e arquivo em PNG transparente", points: 5 },
      { answer: "Logo em Word em formato gif", points: 10 },
      { answer: "Print do logo, pixelado e em baixa qualidade", points: 17 },
    ],
  },
  {
    id: 5,
    quest: "Quando pede uma foto para o card de aniversário, você recebe…",
    alternatives: [
      { answer: "Foto oficial em alta resolução", points: 5 },
      { answer: "Selfie tirada no corredor, contra a luz", points: 10 },
      { answer: "Recorte de WhatsApp com filtro de coração", points: 17 },
    ],
  },
  {
    id: 6,
    quest: "Reels de 30 segundos urgente e você recebe as imagens pra editar...",
    alternatives: [
      { answer: "Mapeadas e com os melhores cortes pré-editados", points: 5 },
      { answer: "Todas na horizontal… com um dedinho na lente", points: 10 },
      { answer: "Com 2 horas de duração em 16 arquivos diferentes", points: 17 },
    ],
  },
];
