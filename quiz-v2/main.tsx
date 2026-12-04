import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, Check, Clock, PlayCircle } from 'lucide-react';
import './styles.css';

const questions = [
  {
    title: 'Quando você mais repara no contorno do seu rosto?',
    options: ['Em fotos ou vídeos', 'Quando me vejo de perfil', 'No espelho, no dia a dia', 'Só quero conhecer a rotina'],
  },
  {
    title: 'O que você quer priorizar?',
    options: ['Cuidar da região abaixo do queixo', 'Dar atenção também ao pescoço', 'Montar uma rotina de cuidados faciais'],
  },
  {
    title: 'Você já fez algum exercício facial?',
    options: ['Nunca fiz', 'Já experimentei algumas vezes', 'Já tenho alguma prática'],
  },
  {
    title: 'O que mais dificulta manter uma rotina?',
    options: ['Encontrar tempo', 'Saber por onde começar', 'Lembrar de praticar'],
  },
  {
    title: 'Quanto tempo cabe no seu dia?',
    options: ['Cerca de 5 minutos', 'Até 10 minutos', 'Prefiro decidir depois'],
  },
  {
    title: 'Em que momento seria mais fácil praticar?',
    options: ['Pela manhã', 'Durante uma pausa à tarde', 'À noite', 'Depende do dia'],
  },
];

const focus = ['da região abaixo do queixo', 'do contorno do rosto e do pescoço', 'do rosto no dia a dia'];
const experience = [
  'Comece pela primeira aula e acompanhe a demonstração no seu ritmo.',
  'Use a sequência guiada para organizar o que você já experimentou.',
  'Reserve a primeira sessão para conhecer a sequência completa.',
];
const habit = [
  'Deixe a aula salva para aproveitar um intervalo sem precisar procurar o vídeo.',
  'Separe a primeira aula com antecedência para já saber o que fazer.',
  'Associe a prática a algo que você já faz, como escovar os dentes.',
];
const moments = ['de manhã', 'na sua pausa da tarde', 'à noite', 'no horário que funcionar no dia'];
const durations = ['5 minutos', 'até 10 minutos', 'um intervalo curto'];
const context = [
  'Você mencionou fotos e vídeos.',
  'Você disse que costuma reparar mais quando se vê de perfil.',
  'Você disse que costuma reparar no espelho.',
  'Você está explorando a ideia de começar uma rotina.',
];

type PixelWindow = Window & {
  fbq?: (command: string, event: string, properties?: Record<string, string>) => void;
};

const productionHost = 'protocolo-x-papada-w5c3.vercel.app';
const trackingEnabled = window.location.hostname === productionHost;
const checkout = new URL('https://appdigitalhub.com.br/c/5955893C');

for (const [key, value] of new URLSearchParams(window.location.search)) {
  if (/^utm_[a-z_]+$/i.test(key) || ['fbclid', 'gclid', 'ttclid', 'src', 'sck'].includes(key)) {
    checkout.searchParams.append(key, value);
  }
}

if (trackingEnabled) {
  const pixel = document.createElement('script');
  pixel.async = true;
  pixel.src = 'https://trackeamento-vip.vercel.app/t.js';
  pixel.dataset.pixels = '1867124711516258';
  document.head.append(pixel);
}

function track(event: string, command = 'trackCustom', properties?: Record<string, string>) {
  if (trackingEnabled) {
    (window as PixelWindow).fbq?.(command, event, properties);
  }
}

function Quiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const trackedCompletion = useRef(false);
  const trackedStart = useRef(false);
  const trackedVideo = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const result = step === questions.length;
  const question = questions[step];

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step]);

  function selectAnswer(index: number) {
    if (!trackedStart.current) {
      track('QuizV2Start');
      trackedStart.current = true;
    }

    const nextAnswers = [...answers];
    nextAnswers[step] = index;
    setAnswers(nextAnswers);
    setStep(step + 1);

    if (step + 1 === questions.length && !trackedCompletion.current) {
      track('QuizV2Complete');
      trackedCompletion.current = true;
    }
  }

  return (
    <div className="quiz-shell">
      <header className="quiz-header">
        {step > 0 && (
          <button className="back-button" type="button" onClick={() => setStep(step - 1)}>
            <ArrowLeft size={17} aria-hidden="true" /> Voltar
          </button>
        )}
        <img src="/assets/new-logo-v2.webp" width="110" height="55" alt="Xô Papada" />
      </header>

      <main className="quiz-main">
        {result ? (
          <div className="result-stack">
            <section className="quiz-card result-card" aria-labelledby="quiz-result">
              <p className="eyebrow"><Check size={16} aria-hidden="true" /> Seu ponto de partida</p>
              <h1 id="quiz-result" tabIndex={-1} ref={heading}>Uma rotina para cuidar {focus[answers[1]]}</h1>
              <p>{context[answers[0]]} Reserve {durations[answers[4]]} {moments[answers[5]]} para começar.</p>
              <ul className="result-tips">
                <li><Check size={18} aria-hidden="true" /> {experience[answers[2]]}</li>
                <li><Check size={18} aria-hidden="true" /> {habit[answers[3]]}</li>
              </ul>
            </section>

            <section className="quiz-card offer-card" aria-labelledby="quiz-offer">
              <h2 id="quiz-offer">Conheça o Protocolo Xô Papada</h2>
              <p>Um programa digital para praticar em casa, com uma sequência organizada para 15 dias.</p>
              <ul className="result-tips">
                <li><Check size={18} aria-hidden="true" /> Aulas guiadas de exercícios faciais</li>
                <li><Check size={18} aria-hidden="true" /> Sessões de 5 a 10 minutos</li>
                <li><Check size={18} aria-hidden="true" /> Orientações sobre hábitos do dia a dia</li>
              </ul>
              {videoOpen ? (
                <video
                  aria-label="Apresentação do Protocolo Xô Papada"
                  controls
                  playsInline
                  preload="metadata"
                  src="https://i.imgur.com/RvFjxh8.mp4"
                  onPlay={() => {
                    if (!trackedVideo.current) {
                      track('QuizV2VideoPlay');
                      trackedVideo.current = true;
                    }
                  }}
                />
              ) : (
                <button type="button" className="video-button" onClick={() => setVideoOpen(true)}>
                  <PlayCircle size={21} aria-hidden="true" /> Abrir vídeo de apresentação
                </button>
              )}
              <p className="offer-price"><strong>R$ 37,90</strong> no checkout</p>
              <a
                className="checkout-button"
                href={checkout.href}
                onClick={() => track('InitiateCheckout', 'track', { content_name: 'Protocolo Xô Papada' })}
              >
                Quero acessar o protocolo <ArrowRight size={19} aria-hidden="true" />
              </a>
              <p className="offer-guarantee">Garantia de 7 dias pelo checkout</p>
            </section>
          </div>
        ) : (
          <section className="quiz-card question-card" aria-labelledby="quiz-question">
            <div className="progress-info">
              <span>Pergunta {step + 1} de {questions.length}</span>
              {step === 0 && <span><Clock size={15} aria-hidden="true" /> Cerca de 1 minuto</span>}
            </div>
            <progress aria-label="Progresso do quiz" value={step + 1} max={questions.length} />
            {step === 0 && <p className="quiz-intro">Descubra por onde começar uma rotina de cuidados com o contorno do rosto.</p>}
            <h1 id="quiz-question" tabIndex={-1} ref={heading}>{question.title}</h1>
            <div className="answer-list">
              {question.options.map((option, index) => (
                <button
                  type="button"
                  key={option}
                  className={answers[step] === index ? 'answer selected' : 'answer'}
                  onClick={() => selectAnswer(index)}
                >
                  {option}
                  {answers[step] === index ? <Check size={18} aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<Quiz />);
