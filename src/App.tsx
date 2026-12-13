import { useState, useEffect } from 'react';
import { TOPICOS_GOLPES, type Topico } from './data/topicosData';

const GOOGLE_FORMS_EMBED_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdWuL9GVxR5uIuV1hqFjaQQLKkZEQnP_Iv-cTAkBLkjQg4UhQ/viewform?embedded=true';

export function App() {
  const [fontSize, setFontSize] = useState<number>(18);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [topicoAberto, setTopicoAberto] = useState<number | null>(1);
  const [indicePergunta, setIndicePergunta] = useState<{ [topicoId: number]: number }>({});
  const [respostaSelecionada, setRespostaSelecionada] = useState<{
    [chave: string]: 'A' | 'B';
  }>({});
  const [falando, setFalando] = useState<boolean>(false);
  const [mostrarConfetes, setMostrarConfetes] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.style.setProperty('--base-font', `${fontSize}px`);
  }, [fontSize]);

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  const lerTextoPorVoz = (texto: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta leitura por voz.');
      return;
    }

    if (falando) {
      window.speechSynthesis.cancel();
      setFalando(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.95;
    utterance.onend = () => setFalando(false);
    setFalando(true);
    window.speechSynthesis.speak(utterance);
  };

  const lerTopicoAtual = () => {
    const topico = TOPICOS_GOLPES.find((t) => t.id === topicoAberto);
    if (!topico) {
      lerTextoPorVoz(
        'Bem-vindo ao Portal Vovô Tech. Clique em um dos 10 tópicos na tela para aprender a identificar golpes e testar seus conhecimentos.'
      );
      return;
    }
    const textoCompleto = `Tópico ${topico.id}: ${topico.titulo}. Como funciona: ${
      topico.comoFunciona
    }. Sinais de alerta: ${topico.sinaisAlerta.join('. ')}. Dica do Vovô Tech: ${topico.dicaVovoTech.join(
      '. '
    )}`;
    lerTextoPorVoz(textoCompleto);
  };

  const toggleTopico = (id: number) => {
    window.speechSynthesis?.cancel();
    setFalando(false);
    setTopicoAberto((anterior) => (anterior === id ? null : id));
  };

  const tocarSomFeedback = (acertou: boolean) => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const agora = ctx.currentTime;

    if (acertou) {
      const notas = [523.25, 659.25, 783.99];
      notas.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, agora + i * 0.1);
        gain.gain.setValueAtTime(0.18, agora + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + i * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(agora + i * 0.1);
        osc.stop(agora + i * 0.1 + 0.35);
      });
    } else {
      const notas = [246.94, 196.0];
      notas.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, agora + i * 0.18);
        gain.gain.setValueAtTime(0.22, agora + i * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + i * 0.18 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(agora + i * 0.18);
        osc.stop(agora + i * 0.18 + 0.4);
      });
    }
  };

  const tocarFanfarraVitoria = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const agora = ctx.currentTime;
    const notas = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const tempos = [0, 0.12, 0.24, 0.36, 0.54, 0.68];

    notas.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, agora + tempos[i]);
      gain.gain.setValueAtTime(0.24, agora + tempos[i]);
      gain.gain.exponentialRampToValueAtTime(0.001, agora + tempos[i] + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(agora + tempos[i]);
      osc.stop(agora + tempos[i] + 0.45);
    });
  };

  const selecionarResposta = (topicoId: number, qIdx: number, escolha: 'A' | 'B') => {
    const chave = `${topicoId}-${qIdx}`;
    if (respostaSelecionada[chave]) return;

    const novasRespostas = { ...respostaSelecionada, [chave]: escolha };
    setRespostaSelecionada(novasRespostas);

    const topico = TOPICOS_GOLPES.find((t) => t.id === topicoId);
    const pergunta = topico?.perguntas[qIdx];
    if (!topico || !pergunta) return;

    const totalAcertos = topico.perguntas.reduce((acc, p, idx) => {
      return novasRespostas[`${topicoId}-${idx}`] === p.correta ? acc + 1 : acc;
    }, 0);

    if (totalAcertos === topico.perguntas.length) {
      tocarFanfarraVitoria();
      setMostrarConfetes(true);
      setTimeout(() => setMostrarConfetes(false), 3500);
    } else {
      tocarSomFeedback(escolha === pergunta.correta);
    }
  };

  const mudarPergunta = (topicoId: number, novoIndice: number) => {
    setIndicePergunta((prev) => ({ ...prev, [topicoId]: novoIndice }));
  };

  const reiniciarTopico = (topico: Topico) => {
    const novasRespostas = { ...respostaSelecionada };
    topico.perguntas.forEach((_, idx) => {
      delete novasRespostas[`${topico.id}-${idx}`];
    });
    setRespostaSelecionada(novasRespostas);
    setIndicePergunta((prev) => ({ ...prev, [topico.id]: 0 }));
  };

  return (
    <div>
      {mostrarConfetes && (
        <div className="confetti-layer" aria-hidden="true">
          {Array.from({ length: 65 }).map((_, i) => {
            const cores = ['#D95D0B', '#0D2B22', '#F59E0B', '#10B981', '#3B82F6', '#EF4444'];
            return (
              <span
                key={i}
                className="confetti-piece"
                style={{
                  left: `${(i * 17) % 100}%`,
                  backgroundColor: cores[i % cores.length],
                  animationDelay: `${(i % 10) * 0.08}s`
                }}
              />
            );
          })}
        </div>
      )}

      <header className="topbar">
        <div className="logo-area">
          <div className="logo-badge" aria-hidden="true">
            🛡️
          </div>
          <div>
            <div className="logo-title">
              vovô<span>tech</span>
            </div>
            <div className="logo-sub">Portal de Proteção Digital para Idosos • UNINTER</div>
          </div>
        </div>

        <div className="a11y-controls" role="region" aria-label="Controles de acessibilidade">
          <button
            className="pill-btn white"
            onClick={() => setFontSize((s) => Math.min(24, s + 2))}
            title="Aumentar tamanho da letra"
          >
            A+
          </button>
          <button
            className="pill-btn white"
            onClick={() => setFontSize((s) => Math.max(16, s - 2))}
            title="Diminuir tamanho da letra"
          >
            A-
          </button>
          <button
            className="pill-btn"
            onClick={() => setHighContrast((c) => !c)}
            aria-pressed={highContrast}
          >
            ◐ ALTO CONTRASTE
          </button>
          <button className="pill-btn orange" onClick={lerTopicoAtual}>
            {falando ? '⏹ PARAR VOZ' : '🔊 LEITURA POR VOZ'}
          </button>
        </div>
      </header>

      <section id="topo" className="hero">
        <div className="hero-content">
          <h1>Aprenda com o Vovô Tech a navegar sem cair em golpes</h1>
          <p>
            Guia interativo com linguagem simples, letras grandes e 100 desafios práticos para
            proteger você e sua família na internet.
          </p>
          <a href="#topicos" className="hero-cta">
            Começar pelos 10 tópicos →
          </a>
        </div>
      </section>

      <main className="main-workspace">
        <aside id="participar" className="forms-sidebar" aria-label="Formulário de participação">
          <div className="forms-header">
            <h2>Avalie o Portal Vovô Tech</h2>
            <p>
              Registre sua visita e ajude a comprovar nossa atividade extensionista da UNINTER.
            </p>
          </div>
          <div className="forms-body">
            <iframe
              src={GOOGLE_FORMS_EMBED_URL}
              width="100%"
              height="1350"
              frameBorder="0"
              scrolling="no"
              style={{ display: 'block', border: 'none', overflow: 'hidden' }}
              title="Pesquisa de Satisfação Vovô Tech"
            >
              Carregando formulário...
            </iframe>
          </div>
        </aside>

        <section id="topicos" className="topics-column" aria-label="Lista dos 10 golpes digitais">
          {TOPICOS_GOLPES.map((topico) => {
            const aberto = topicoAberto === topico.id;
            const qAtual = indicePergunta[topico.id] ?? 0;
            const pergunta = topico.perguntas[qAtual];
            const chaveResp = `${topico.id}-${qAtual}`;
            const escolhaUsuario = respostaSelecionada[chaveResp];

            const acertosNoTopico = topico.perguntas.reduce((acc, p, idx) => {
              return respostaSelecionada[`${topico.id}-${idx}`] === p.correta ? acc + 1 : acc;
            }, 0);

            return (
              <article key={topico.id} className={`accordion-item ${aberto ? 'open' : ''}`}>
                <button
                  className="accordion-trigger"
                  onClick={() => toggleTopico(topico.id)}
                  aria-expanded={aberto}
                >
                  <span>
                    TÓPICO {topico.id}: {topico.titulo.toUpperCase()}
                  </span>
                  <span className="accordion-badge">{aberto ? 'Recolher ▲' : 'Abrir [+]'}</span>
                </button>

                {aberto && (
                  <div className="accordion-content">
                    <div className="info-grid">
                      <div className="info-card">
                        <span className="info-tag tag-blue">Como funciona o golpe</span>
                        <p>{topico.comoFunciona}</p>
                      </div>

                      <div className="info-card">
                        <span className="info-tag tag-orange">Sinais de alerta</span>
                        <ul>
                          {topico.sinaisAlerta.map((sinal, idx) => (
                            <li key={idx}>{sinal}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="info-card">
                        <span className="info-tag tag-green">Dica do Vovô Tech</span>
                        <ul>
                          {topico.dicaVovoTech.map((dica, idx) => (
                            <li key={idx}>{dica}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="quiz-box">
                      <div className="quiz-header">
                        <h3>DESAFIO DO VOVÔ TECH: TESTE SEUS CONHECIMENTOS</h3>
                        <span className="quiz-counter">
                          Questão {qAtual + 1} de {topico.perguntas.length} • Acertos:{' '}
                          {acertosNoTopico}/10
                        </span>
                      </div>

                      <div className="scenario-box">
                        <strong>Situação {qAtual + 1}:</strong> {pergunta.cenario}
                      </div>

                      <div className="options-grid">
                        <button
                          className={`option-btn ${
                            escolhaUsuario
                              ? pergunta.correta === 'A'
                                ? 'correct'
                                : escolhaUsuario === 'A'
                                ? 'wrong'
                                : ''
                              : ''
                          }`}
                          onClick={() => selecionarResposta(topico.id, qAtual, 'A')}
                          disabled={Boolean(escolhaUsuario)}
                        >
                          A) {pergunta.opcaoA}
                        </button>

                        <button
                          className={`option-btn ${
                            escolhaUsuario
                              ? pergunta.correta === 'B'
                                ? 'correct'
                                : escolhaUsuario === 'B'
                                ? 'wrong'
                                : ''
                              : ''
                          }`}
                          onClick={() => selecionarResposta(topico.id, qAtual, 'B')}
                          disabled={Boolean(escolhaUsuario)}
                        >
                          B) {pergunta.opcaoB}
                        </button>
                      </div>

                      {escolhaUsuario && (
                        <div
                          className={`feedback-banner ${
                            escolhaUsuario === pergunta.correta ? 'ok' : 'err'
                          }`}
                        >
                          {escolhaUsuario === pergunta.correta ? (
                            <>
                              <strong>✅ Resposta correta!</strong>{' '}
                              {escolhaUsuario === 'A' ? pergunta.explicacaoA : pergunta.explicacaoB}
                            </>
                          ) : (
                            <>
                              <strong>❌ Cuidado, essa opção é arriscada!</strong>{' '}
                              {escolhaUsuario === 'A' ? pergunta.explicacaoA : pergunta.explicacaoB}
                            </>
                          )}
                        </div>
                      )}

                      <div className="quiz-footer">
                        <div>
                          {qAtual > 0 && (
                            <button
                              className="pill-btn white"
                              style={{ borderColor: '#0D2B22' }}
                              onClick={() => mudarPergunta(topico.id, qAtual - 1)}
                            >
                              ← Pergunta Anterior
                            </button>
                          )}
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                          {qAtual < topico.perguntas.length - 1 ? (
                            <button
                              className="pill-btn orange"
                              onClick={() => mudarPergunta(topico.id, qAtual + 1)}
                            >
                              Próxima Pergunta →
                            </button>
                          ) : (
                            <button
                              className="pill-btn orange"
                              onClick={() => reiniciarTopico(topico)}
                            >
                              ↻ Refazer as 10 perguntas deste tópico
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      </main>

      <footer id="rodape" className="footer">
        <div>
          <strong>vovôtech</strong> | Portal de Educação e Proteção Digital para Idosos — UNINTER
        </div>
        <div>
          Em caso de golpe: Ligue <strong>190</strong> (Polícia) • <strong>135</strong> (INSS) •{' '}
          <strong>145</strong> (Banco Central)
        </div>
      </footer>
    </div>
  );
}

export default App;