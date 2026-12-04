import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { steps } from './long-steps';
import { presentationPoster, QuizPortrait, RoutineExamples } from './long-visuals';
import './styles.css';
import './long.css';

const checkout = new URL('https://appdigitalhub.com.br/c/5955893C');
for (const [key, value] of new URLSearchParams(window.location.search)) {
  if (/^utm_[a-z_]+$/i.test(key) || ['fbclid', 'gclid', 'ttclid', 'src', 'sck'].includes(key)) {
    checkout.searchParams.append(key, value);
  }
}

function LongQuiz() {
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const screen = steps[step];
  const number = step + 1;
  const selected = answers[number] ?? [];
  const next = () => setStep(step + 1);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step]);

  function choose(option: string, multiple: boolean) {
    if (!multiple) {
      setAnswers({ ...answers, [number]: [option] });
      next();
      return;
    }
    const updated = selected.includes(option)
      ? selected.filter((answer) => answer !== option)
      : [...selected, option];
    setAnswers({ ...answers, [number]: updated });
  }

  return (
    <div className="quiz-shell long-quiz">
      <header className="quiz-header">
        {step > 0 && (
          <button type="button" className="back-button" onClick={() => setStep(step - 1)}>
            <ArrowLeft size={17} aria-hidden="true" /> Voltar
          </button>
        )}
        <img src="/assets/new-logo-v2.webp" width="110" height="55" alt="Xô Papada" />
      </header>
      <main className="quiz-main">
        {step === 0 && (
          <div className="long-opening">
            <p className="long-opening-kicker">O método de 15 dias</p>
            <p className="long-opening-name">Xô Papada</p>
            <p className="long-opening-audience">Para mulheres de <strong>18 a 65+ anos</strong></p>
            <p className="long-opening-description">Uma rotina guiada para cuidar do contorno do rosto.</p>
            <QuizPortrait step={number} />
          </div>
        )}
        <section className="quiz-card question-card" aria-labelledby="quiz-heading">
          <div className="progress-info"><span>Etapa {number} de {steps.length}</span></div>
          <progress aria-label="Progresso do quiz" value={number} max={steps.length} />
          <h1 id="quiz-heading" ref={heading} tabIndex={-1}>{screen.title}</h1>

          {number > 1 && number < 38 && <QuizPortrait key={number} step={number} />}
          {number === 18 && <RoutineExamples compact />}

          {'options' in screen && (
            <>
              {screen.multiple && <p className="quiz-intro">Escolha uma ou mais opções.</p>}
              <div className="answer-list">
                {screen.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={selected.includes(option) ? 'answer selected' : 'answer'}
                    aria-pressed={screen.multiple ? selected.includes(option) : undefined}
                    onClick={() => choose(option, screen.multiple ?? false)}
                  >
                    {option}
                    {selected.includes(option)
                      ? <Check size={18} aria-hidden="true" />
                      : <ArrowRight size={18} aria-hidden="true" />}
                  </button>
                ))}
              </div>
              {screen.multiple && (
                <button type="button" className="checkout-button long-continue" disabled={!selected.length} onClick={next}>
                  Continuar <ArrowRight size={18} aria-hidden="true" />
                </button>
              )}
            </>
          )}

          {'body' in screen && (
            <>
              <p className="quiz-intro">{typeof screen.body === 'function' ? screen.body(answers) : screen.body}</p>
              <button type="button" className="checkout-button long-continue" onClick={next}>
                {screen.button ?? 'Continuar'} <ArrowRight size={18} aria-hidden="true" />
              </button>
            </>
          )}

          {'kind' in screen && screen.kind === 'result' && (
            <>
              <dl className="result-tips long-summary">
                <div><dt>Objetivo</dt><dd>{answers[5]?.[0]}</dd></div>
                <div><dt>Foco</dt><dd>{answers[9]?.join(' · ')}</dd></div>
                <div><dt>Primeira sessão</dt><dd>{answers[24]?.[0]} · {answers[25]?.[0]}</dd></div>
                <div><dt>Onde praticar</dt><dd>{answers[26]?.[0]}</dd></div>
                <div><dt>Seu lembrete</dt><dd>{answers[27]?.[0]}</dd></div>
                <div><dt>Quando começar</dt><dd>{answers[30]?.[0]}</dd></div>
              </dl>
              <button type="button" className="checkout-button long-continue" onClick={next}>
                Ver meu próximo passo <ArrowRight size={18} aria-hidden="true" />
              </button>
            </>
          )}

          {'kind' in screen && screen.kind === 'video' && (
            <>
              <video
                aria-label="Apresentação do Protocolo Xô Papada"
                controls
                playsInline
                preload="none"
                poster={presentationPoster}
                src="https://i.imgur.com/RvFjxh8.mp4"
              />
              <button type="button" className="checkout-button long-continue" onClick={next}>
                Ver a oferta <ArrowRight size={18} aria-hidden="true" />
              </button>
            </>
          )}

          {'kind' in screen && screen.kind === 'offer' && (
            <>
              <p className="quiz-intro">Programa digital com uma sequência de 15 dias para fazer em casa.</p>
              <ul className="result-tips">
                <li><Check size={18} aria-hidden="true" /> Aulas guiadas de exercícios faciais</li>
                <li><Check size={18} aria-hidden="true" /> Sessões de 5 a 10 minutos</li>
                <li><Check size={18} aria-hidden="true" /> Orientações sobre hábitos do dia a dia</li>
              </ul>
              <QuizPortrait step={number} />
              <RoutineExamples />
              <p className="offer-price"><strong>R$ 37,90</strong> no checkout</p>
              <a className="checkout-button" href={checkout.href}>
                Quero acessar o protocolo <ArrowRight size={18} aria-hidden="true" />
              </a>
              <p className="offer-guarantee">Garantia de 7 dias pelo checkout</p>
              <div className="long-faq">
                <details>
                  <summary>O que eu recebo?</summary>
                  <p>Um programa digital com aulas de exercícios faciais e orientações para organizar a prática ao longo de 15 dias.</p>
                </details>
                <details>
                  <summary>Quanto tempo dura uma sessão?</summary>
                  <p>O programa propõe sessões de 5 a 10 minutos para fazer em casa.</p>
                </details>
                <details>
                  <summary>Como funciona a garantia?</summary>
                  <p>O checkout informa a garantia de 7 dias. Os detalhes da compra aparecem antes do pagamento.</p>
                </details>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<LongQuiz />);
