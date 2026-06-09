import { Question } from '../types';

export const quizQuestions: Question[] = [
  {
    id: 1,
    text: "Como você avalia a estabilidade da sua empresa ou vaga atual na CLT?",
    options: [
      { id: 'A', text: "Totalmente segura, confio 100% que nunca serei demitido." },
      { id: 'B', text: "Moderada, mas sinto um frio na barriga sempre que ouço falar em reestruturação, cortes ou layoffs no mercado." },
      { id: 'C', text: "Instável. Sinto que posso ser cortado a qualquer momento para a empresa reduzir custos." }
    ]
  },
  {
    id: 2,
    text: "Nos últimos processos seletivos ou entrevistas que você fez (ou viu colegas de TI fazendo), qual foi a sua percepção?",
    options: [
      { id: 'A', text: "Processos simples, rápidos e valorizados." },
      { id: 'B', text: "Exaustivos, com 4 ou 5 etapas, testes técnicos absurdos no fim de semana e salários menores do que o esperado." },
      { id: 'C', text: "Nem tenho conseguido avançar ou receber respostas por conta da saturação e concorrência bizarra." }
    ]
  },
  {
    id: 3,
    text: "Como está a sua rotina e qualidade de vida hoje trabalhando com TI?",
    options: [
      { id: 'A', text: "Super tranquila, trabalho poucas horas e tenho tempo para tudo." },
      { id: 'B', text: "Cansativa. Sinto que o trabalho consome a minha mente e dou por mim a pensar em código e bugs mesmo no sábado e domingo." },
      { id: 'C', text: "No limite do Burnout. Trabalho até tarde, fins de semana e sinto que estou a trocar a minha saúde por dinheiro." }
    ]
  },
  {
    id: 4,
    text: "Qual é o seu principal objetivo de carreira para os próximos 2 anos?",
    options: [
      { id: 'A', text: "Continuar a mudar de empresa a cada 1 ano a saltar de CLT em CLT para tentar ganhar mais." },
      { id: 'B', text: "Trabalhar remoto para a gringa e rezar para que o mercado do dólar não oscile." },
      { id: 'C', text: "Ter um salário alto (R$ 10k+), mas com estabilidade garantida por lei e uma rotina onde eu trabalhe para viver, e não viva para trabalhar." }
    ]
  }
];
