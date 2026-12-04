const portraits = {
  welcome: [1, 'Juliana sorrindo, com as mãos abertas'],
  listening: [2, 'Juliana sentada, com expressão atenta'],
  profile: [3, 'Juliana de perfil, indicando a região abaixo do queixo'],
  routine: [4, 'Juliana apresentando a rotina'],
  notebook: [5, 'Juliana com um caderno bordô nas mãos'],
  presenting: [6, 'Juliana sentada olhando para a câmera'],
  phone: [7, 'Juliana olhando para o celular'],
  mirror: [8, 'Juliana segurando um espelho de mão'],
  closeup: [9, 'Retrato aproximado de Juliana'],
  planning: [10, 'Juliana organizando o caderno junto à janela'],
  encouragement: [11, 'Juliana em pé, fazendo um gesto de incentivo'],
  tablet: [12, 'Juliana sentada com um tablet'],
  calm: [13, 'Juliana com os olhos fechados e um sorriso tranquilo'],
  overShoulder: [14, 'Juliana olhando por cima do ombro'],
  reviewing: [15, 'Juliana revisando um caderno no colo'],
  window: [16, 'Juliana em pé junto à janela'],
  ready: [17, 'Juliana sentada consultando um tablet'],
} as const;

const imagesByStep: Partial<Record<number, keyof typeof portraits>> = {
  1: 'welcome',
  2: 'listening',
  3: 'closeup',
  4: 'profile',
  10: 'mirror',
  11: 'routine',
  13: 'phone',
  14: 'presenting',
  15: 'encouragement',
  18: 'calm',
  19: 'notebook',
  21: 'planning',
  31: 'tablet',
  32: 'reviewing',
  35: 'overShoulder',
  37: 'window',
  39: 'ready',
};

export const presentationPoster = '/assets/quiz39/juliana-18.webp';

export function QuizPortrait({ step }: { step: number }) {
  const pose = imagesByStep[step];
  if (!pose) return null;

  const [image, description] = portraits[pose];
  return (
    <figure className={step === 1 ? 'long-portrait long-portrait-opening' : 'long-portrait'}>
      <img
        src={`/assets/quiz39/juliana-${image}.webp`}
        alt={description}
        width="512"
        height="512"
        fetchPriority={step === 1 ? 'high' : undefined}
        decoding="async"
      />
      {step === 1 && <figcaption>Juliana Saraiva · Personagem virtual criada com IA</figcaption>}
    </figure>
  );
}

const examples = [
  { label: 'Pouco tempo livre', suggestion: 'Reserve cinco minutos para conhecer a primeira aula.' },
  { label: 'Prefere ver de perto', suggestion: 'Use um espelho enquanto acompanha a demonstração.' },
  { label: 'Horários que mudam', suggestion: 'Deixe a aula salva e escolha uma pausa do dia.' },
];

export function RoutineExamples({ compact = false }: { compact?: boolean }) {
  return (
    <section className="long-examples" aria-label="Exemplos ilustrativos de rotina">
      {!compact && <h2>Três formas de começar</h2>}
      <p className="long-media-note">Cenários fictícios com imagens geradas por IA.</p>
      <div className={compact ? 'long-example-grid long-example-grid-compact' : 'long-example-grid'}>
        {examples.map(({ label, suggestion }, index) => (
          <article className="long-example" key={label}>
            <img
              src={`/assets/quiz39/perfil-${index + 1}.webp`}
              alt=""
              width="300"
              height="450"
              loading={compact ? 'eager' : 'lazy'}
              decoding="async"
            />
            <div>
              <h3>{label}</h3>
              {!compact && <p>{suggestion}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
