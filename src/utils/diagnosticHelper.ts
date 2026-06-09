import { DiagnosticResult } from '../types';

export function calculateDiagnostic(answers: { [key: number]: 'A' | 'B' | 'C' }): DiagnosticResult {
  let countA = 0;
  let countB = 0;
  let countC = 0;

  Object.values(answers).forEach(val => {
    if (val === 'A') countA++;
    if (val === 'B') countB++;
    if (val === 'C') countC++;
  });

  // Calculate a score from 0 to 100 representing instability risk
  // C gives 25 points, B gives 15 points, A gives 5 points.
  // Weighting the risk out of 100
  const totalScoreVal = (countC * 25) + (countB * 15) + (countA * 5);
  // Cap between 15 and 98 to keep it looking realistic and alarming
  const score = Math.max(20, Math.min(98, totalScoreVal));

  if (countC >= 2 || (countC + countB >= 3)) {
    return {
      score,
      riskLevel: 'Crítico',
      riskTitle: 'Instabilidade Extrema & Risco de Burnout Crônico',
      badgeColor: 'bg-red-500/10 text-red-500 border-red-500/30',
      cltAnalysis: 'Sua carreira atual está posicionada sobre uma verdadeira bomba de pavio curto. A combinação de processos seletivos desgastantes, rotina no limite do cansaço mental e a falsa sensação de segurança da CLT mostram que você está pagando com a sua saúde para enriquecer acionistas. É o perfil clássico do desenvolvedor que pode ser descartado no próximo layoff corporativo sem qualquer aviso prévio.',
      solutionIntro: 'Seu diagnóstico mostra que você precisa de proteção imediata. O seu veículo atual (CLT tradicional) é ineficiente e arriscado demais.'
    };
  } else if (countB >= 2 || countC >= 1) {
    return {
      score,
      riskLevel: 'Moderado',
      riskTitle: 'Instabilidade Silenciosa & Desgaste Psicológico',
      badgeColor: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
      cltAnalysis: 'Você sente o frio na barriga e seu subconsciente já sabe do perigo. Embora ainda tenha alguma tolerância na função atual, as constantes notícias de reestruturações e testes absurdos de 5 fases para vagas de salário medíocre provam que o mercado mudou de patamar. Você trabalha preocupado com as noites de plantão e finais de semana sacrificados em prol de metas inalcançáveis.',
      solutionIntro: 'O diagnóstico indica que você está na fase ideal para transição segura antes do colapso inevitável do mercado privado.'
    };
  } else {
    return {
      score: 45,
      riskLevel: 'Moderado',
      riskTitle: 'Risco de Estagnação Oculta & Ilusão de Segurança',
      badgeColor: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
      cltAnalysis: 'Embora você avalie sua vaga como segura e tranquila, a história recente do mercado tech ensina que a segurança na CLT privada é uma mera ilusão. Diretores decidem layoffs com uma simples linha em planilhas financeiras de investidores bilionários. Ficar muito tempo na zona de conforto sem uma estabilidade garantida em lei é o caminho mais rápido para ficar obsoleto e à mercê do mercado.',
      solutionIntro: 'Para você, o foco deve ser consolidar essa tranquilidade atual em Estabilidade Real Garantida por Lei, com salários altos e carga horária respeitável.'
    };
  }
}
