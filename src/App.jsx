import { useState } from 'react';
import { dados } from './data/curriculo';
import ProjectModal from './components/ProjectModal';

function splitTags(tags) {
  return String(tags)
    .split('/')
    .map((t) => t.trim())
    .filter(Boolean);
}

export default function App() {
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);
  const ano = new Date().getFullYear();

  return (
    <div className="app">
      <nav className="site-nav" aria-label="Navegação principal">
        <div className="site-nav-inner">
          <a className="brand" href="#inicio" aria-label="Ir para o início">
            <span className="brand-mark" aria-hidden="true">&gt;_</span>
            <span>{dados.nome}</span>
          </a>
          <div className="nav-links">
            <a href="#sobre"><span className="nav-index">01</span>Sobre</a>
            <a href="#projetos"><span className="nav-index">02</span>Projetos</a>
            <a href="#stack"><span className="nav-index">03</span>Stack</a>
            <a href="#contato"><span className="nav-index">04</span>Contato</a>
          </div>
        </div>
      </nav>

      <main id="inicio">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span>Portfolio / {ano}</span>
              </p>
              <h1 className="hero-title">
                Henrique
                <br />
                Freitas<span style={{ color: 'var(--accent-signal)' }}>.</span>
              </h1>
              <p className="hero-subtitle">{dados.subtitulo}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projetos">Ver projetos</a>
                <a className="btn btn-ghost" href={dados.redes.find((r) => r.nome === 'GitHub')?.url} target="_blank" rel="noreferrer">
                  GitHub <span className="mono" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <aside className="hero-panel" aria-label="Informações rápidas">
              <div className="hero-panel-header">
                <span className="panel-label">// Perfil</span>
                <span className="status-pill"><span className="status-dot" aria-hidden="true"></span>Disponível</span>
              </div>
              <dl className="meta-list">
                <div className="meta-row">
                  <dt className="meta-key">Local</dt>
                  <dd className="meta-val">Iguatu, CE</dd>
                </div>
                <div className="meta-row">
                  <dt className="meta-key">Foco</dt>
                  <dd className="meta-val">Backend Java / Spring Boot</dd>
                </div>
                <div className="meta-row">
                  <dt className="meta-key">Contato</dt>
                  <dd className="meta-val">
                    <a href="mailto:henriquefreitas967@gmail.com">henriquefreitas967@gmail.com</a>
                  </dd>
                </div>
                <div className="meta-row">
                  <dt className="meta-key">Redes</dt>
                  <dd className="meta-val meta-links">
                    {dados.redes.map((r) => (
                      <a key={r.nome} href={r.url} target="_blank" rel="noreferrer">
                        {r.nome} <span className="mono" aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="sobre" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-index">01</span>
              <div>
                <span className="section-kicker">// Resumo</span>
                <h2 className="section-title">Sobre</h2>
                <p className="section-desc">Contexto rápido sobre formação, foco técnico e forma de trabalho.</p>
              </div>
            </div>

            <div className="about-layout">
              <div className="about-card">
                <p><strong>Recém-formado em Análise e Desenvolvimento de Sistemas</strong> na FIAP, com foco em backend Java e ecossistema Spring Boot. Aplico boas práticas de engenharia (Design Patterns, SOLID) e tenho experiência prática com Docker e fundamentos de AWS. Também possuo noções de frontend com React/TypeScript, o que facilita a atuação em times full stack.</p>
              </div>
              <div className="about-aside">
                <div className="aside-block">
                  <span className="aside-label">Formação</span>
                  <span className="aside-value">ADS — FIAP</span>
                  <span className="aside-value muted">Conclusão: 2026</span>
                </div>
                <div className="aside-block">
                  <span className="aside-label">Idiomas</span>
                  <span className="aside-value">Inglês intermediário</span>
                  <span className="aside-value muted">Leitura técnica</span>
                </div>
                <div className="aside-block">
                  <span className="aside-label">Localidade</span>
                  <span className="aside-value">Iguatu, CE — Brasil</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-index">02</span>
              <div>
                <span className="section-kicker">// Seleção</span>
                <h2 className="section-title">Projetos em destaque</h2>
                <p className="section-desc">Trabalhos que mostram prática com backend, arquitetura, dados e construção de sistemas do zero.</p>
              </div>
            </div>

            <div className="projects-list">
              {dados.projetos.map((p, i) => (
                <article
                  key={i}
                  className="project-card"
                  onClick={() => setProjetoSelecionado({ ...p, index: i })}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setProjetoSelecionado({ ...p, index: i }); } }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Abrir detalhes do projeto ${p.titulo}`}
                >
                  <div className="project-top">
                    <span className="project-index">[{String(i + 1).padStart(2, '0')}]</span>
                    <div className="project-tags">
                      {splitTags(p.tags).map((t) => (
                        <span className="tag" key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-media" aria-hidden="true">
                    {p.imagem ? (
                      <img src={p.imagem} alt="" loading="lazy" />
                    ) : (
                      <div className="media-placeholder">
                        <div className="media-placeholder-top">
                          <span>Project.Record</span>
                          <span>{String(i + 1).padStart(2, '0')}/05</span>
                        </div>
                        <div className="media-placeholder-mark"><span>&gt;</span> sem preview</div>
                      </div>
                    )}
                  </div>

                  <div className="project-body">
                    <h3 className="project-title">{p.titulo}</h3>
                    <p className="project-desc">{p.desc}</p>
                  </div>

                  <div className="project-footer">
                    <span className="project-cta">
                      Ver detalhes <span className="project-cta-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-index">03</span>
              <div>
                <span className="section-kicker">// Capabilidades</span>
                <h2 className="section-title">Stack & certificados</h2>
                <p className="section-desc">Tecnologias que uso no dia a dia e estudos que sustentam a base.</p>
              </div>
            </div>

            <div className="stack-layout">
              <div className="stack-panel">
                <div className="panel-head">
                  <h3 className="panel-title">Tech stack</h3>
                  <span className="panel-count">{String(dados.skills.length).padStart(2, '0')} itens</span>
                </div>
                <div className="tech-list">
                  {dados.skills.map((s) => (
                    <span className="tech-chip" key={s}>{s}</span>
                  ))}
                </div>
              </div>

              <div className="stack-panel">
                <div className="panel-head">
                  <h3 className="panel-title">Certificações</h3>
                  <span className="panel-count">{String(dados.certificados.length).padStart(2, '0')} itens</span>
                </div>
                <ul className="cert-list">
                  {dados.certificados.map((c, i) => (
                    <li className="cert-item" key={i}>
                      <span className="cert-marker" aria-hidden="true">[{String(i + 1).padStart(2, '0')}]</span>
                      <span className="cert-name">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-name">Henrique Freitas</span>
              <p className="footer-note">
                <span className="mono">henriquefreitas967@gmail.com</span><br />
                Aberto a oportunidades como desenvolvedor Java Júnior.
              </p>
            </div>
            <div className="footer-links" aria-label="Links de contato">
              {dados.redes.map((r) => (
                <a key={r.nome} href={r.url} className="footer-link" target="_blank" rel="noreferrer">
                  {r.nome} <span className="footer-link-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
              <a href="mailto:henriquefreitas967@gmail.com" className="footer-link">
                Email <span className="footer-link-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {ano} Henrique Freitas</span>
            <span>Built with React + Vite</span>
          </div>
        </div>
      </footer>

      <ProjectModal projeto={projetoSelecionado} onClose={() => setProjetoSelecionado(null)} />
    </div>
  );
}
