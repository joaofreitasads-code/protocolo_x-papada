type Answers = Record<number, string[] | undefined>;

export type Step =
  | { title: string; options: string[]; multiple?: boolean }
  | { title: string; body: string | ((answers: Answers) => string); button?: string }
  | { title: string; kind: 'result' | 'video' | 'offer' };

export const steps: Step[] = [
  // 1–4: entrada e boas-vindas
  {
    title: 'Quando você costuma reparar no contorno do seu rosto?',
    options: ['Em fotos ou vídeos', 'Quando me vejo de perfil', 'Na frente do espelho', 'Só quero conhecer a rotina'],
  },
  {
    title: 'Vamos encontrar um jeito de começar',
    body: 'Ao longo do quiz, você vai indicar o que quer priorizar e como uma prática de cuidados faciais pode caber no seu dia.',
  },
  {
    title: 'Você já conhecia exercícios faciais?',
    options: ['É novidade pra mim', 'Já tinha ouvido falar', 'Já experimentei'],
  },
  {
    title: 'Comece pelo que você quer cuidar',
    body: 'Sua rotina vai ficar mais fácil de planejar quando você tiver um foco e um horário definidos.',
    button: 'Escolher meu foco',
  },

  // 5–11: objetivo, preferências e pontes
  {
    title: 'Qual é seu objetivo principal?',
    options: ['Criar um hábito de autocuidado', 'Dar atenção à região abaixo do queixo', 'Conhecer a sequência de exercícios'],
  },
  {
    title: 'Como estão seus cuidados faciais hoje?',
    options: ['Ainda não tenho uma rotina', 'Faço alguns cuidados de vez em quando', 'Já tenho uma rotina diária'],
  },
  {
    title: 'O que costuma atrapalhar quando você tenta começar?',
    options: ['Pouco tempo', 'Muitas etapas', 'Falta de orientação', 'Esqueço de praticar', 'Ainda estou explorando'],
    multiple: true,
  },
  {
    title: 'O que você gostaria de ter ao fim dos 15 dias?',
    options: ['Uma rotina que eu consiga repetir', 'Mais familiaridade com os exercícios', 'Um horário reservado para autocuidado'],
  },
  {
    title: 'Quais áreas você quer priorizar?',
    options: ['Região abaixo do queixo', 'Contorno do rosto', 'Pescoço'],
    multiple: true,
  },
  {
    title: 'Seu foco já está definido',
    body: (answers) => `Você escolheu ${answers[9]?.join(', ').toLocaleLowerCase('pt-BR')}. Agora vamos encaixar a prática no seu dia.`,
  },
  {
    title: 'Uma aula por vez',
    body: 'Para começar, vale escolher uma aula, separar alguns minutos e seguir a demonstração no seu ritmo.',
    button: 'Ajustar à minha rotina',
  },

  // 12–23: rotina, experiência e preferências
  {
    title: 'Com que frequência você já reserva tempo para autocuidado?',
    options: ['Quase todos os dias', 'Alguns dias por semana', 'Quando sobra tempo'],
  },
  {
    title: 'Como você gosta de começar uma atividade nova?',
    options: ['Assistindo à demonstração primeiro', 'Acompanhando a aula enquanto pratico', 'Testando por alguns minutos'],
  },
  {
    title: 'O que mais te ajuda a seguir uma aula?',
    options: ['Ver o movimento de perto', 'Ouvir a orientação', 'Poder pausar e repetir'],
  },
  {
    title: 'Quão familiar você está com uma sequência de exercícios faciais?',
    options: ['Ainda não sei a ordem', 'Conheço alguns movimentos', 'Já segui uma sequência guiada'],
  },
  {
    title: 'Como costuma ser seu dia?',
    options: ['Tenho horários previsíveis', 'Muda um pouco a cada dia', 'É cheio de imprevistos'],
  },
  {
    title: 'Em quais dias costuma sobrar um tempo pra você?',
    options: ['Principalmente em dias úteis', 'Principalmente no fim de semana', 'Varia de semana para semana'],
  },
  {
    title: 'Prepare seu primeiro passo',
    body: 'Se o horário mudar, deixe a aula fácil de encontrar e escolha uma atividade que já faz todo dia para lembrar da prática.',
  },
  {
    title: 'Quando foi a última vez que você seguiu uma rotina em vídeo?',
    options: ['Nas últimas semanas', 'Já faz alguns meses', 'Seria a primeira vez'],
  },
  {
    title: 'O que você precisa ter à mão para começar?',
    options: ['Celular ou computador disponível', 'Um canto tranquilo', 'Tempo sem interrupção'],
    multiple: true,
  },
  {
    title: 'Deixe o começo mais fácil',
    body: (answers) => `Na hora de se preparar, sua prioridade é organizar: ${answers[20]?.join(', ').toLocaleLowerCase('pt-BR')}. Deixe isso resolvido antes da primeira aula.`,
  },
  {
    title: 'Como você prefere acompanhar uma sequência?',
    options: ['Uma instrução por vez', 'Com uma visão geral primeiro', 'Experimentando e revendo quando precisar'],
  },
  {
    title: 'Agora escolha seu horário',
    body: 'Quanto mais específico for o momento da prática, mais fácil será lembrar quando chegar a hora.',
    button: 'Planejar meus primeiros minutos',
  },

  // 24–31: plano prático
  {
    title: 'Quanto tempo você quer separar para a primeira sessão?',
    options: ['5 minutos', '10 minutos', 'Alguns minutos, conforme o dia'],
  },
  {
    title: 'Quando seria mais fácil praticar?',
    options: ['Pela manhã', 'Durante uma pausa à tarde', 'À noite', 'Em horários flexíveis'],
  },
  {
    title: 'Onde você pretende fazer a primeira sessão?',
    options: ['Em um canto tranquilo em casa', 'Em frente ao espelho', 'Onde eu conseguir alguns minutos'],
  },
  {
    title: 'O que vai te lembrar de começar?',
    options: ['Um alarme no celular', 'Um cuidado que já faço todo dia', 'O vídeo salvo nos favoritos'],
  },
  {
    title: 'Se o horário escolhido falhar, qual é seu plano?',
    options: ['Usar a próxima pausa livre', 'Passar para o fim do dia', 'Remarcar para o dia seguinte'],
  },
  {
    title: 'Como você prefere acompanhar a prática?',
    options: ['Marcar no calendário', 'Anotar a última aula que fiz', 'Retomar pela sequência do programa'],
  },
  {
    title: 'Quando você gostaria de conhecer a primeira aula?',
    options: ['Hoje', 'Amanhã', 'Quando tiver uns minutos livres'],
  },
  {
    title: 'Seu plano já tem hora, lugar e lembrete',
    body: 'Agora você pode conferir suas escolhas e ver como usar o programa de 15 dias para começar.',
    button: 'Revisar minhas respostas',
  },

  // 32–39: revisão, resultado, apresentação e oferta
  {
    title: 'Confira o que você escolheu',
    body: (answers) => `Seu foco é ${answers[9]?.join(', ').toLocaleLowerCase('pt-BR')}. Para começar, você reservou ${answers[24]?.[0].toLocaleLowerCase('pt-BR')}, ${answers[25]?.[0].toLocaleLowerCase('pt-BR')}.`,
    button: 'Ver meu plano',
  },
  { title: 'Seu ponto de partida', kind: 'result' },
  {
    title: 'Já deixe um plano B preparado',
    body: (answers) => `Se o primeiro horário não funcionar, você escolheu ${answers[28]?.[0].toLocaleLowerCase('pt-BR')}. Para acompanhar a prática, sua escolha foi ${answers[29]?.[0].toLocaleLowerCase('pt-BR')}.`,
  },
  {
    title: 'Conheça a rotina do Xô Papada',
    body: 'O programa organiza as aulas de exercícios faciais em uma sequência de 15 dias, com sessões guiadas de 5 a 10 minutos para praticar em casa.',
  },
  {
    title: 'O que você quer observar na apresentação?',
    options: ['Como é a primeira aula', 'Como praticar em casa', 'O que está incluído no acesso'],
  },
  {
    title: 'Antes de dar o play',
    body: (answers) => `Você escolheu ver ${answers[36]?.[0].toLocaleLowerCase('pt-BR')}. A seguir está o vídeo de apresentação do Protocolo Xô Papada.`,
    button: 'Abrir a apresentação',
  },
  { title: 'Veja a apresentação do Xô Papada', kind: 'video' },
  { title: 'Acesse o Protocolo Xô Papada', kind: 'offer' },
];
