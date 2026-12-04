import { useEffect } from 'react';

function splitTags(tags) {
  return String(tags || '')
    .split('/')
    .map((t) => t.trim())
    .filter(Boolean);
}

export default function ProjectModal({ projeto, onClose }) {
  useEffect(() => {
    if (!projeto) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [projeto, onClose]);

  useEffect(() => {
    if (!projeto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [projeto]);

  if (!projeto) return null;

  const index = typeof projeto.index === 'number' ? String(projeto.index + 1).padStart(2, '0') : '00';

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={projeto.titulo}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-bar">
          <span className="modal-bar-label">// Project.Record.{index}</span>
          <button className="modal-close" onClick={onClose} aria-label="Fechar modal" type="button">
            [ ESC ]
          </button>
        </div>

        <div className="modal-content">
          <div className="modal-media" aria-hidden={!projeto.imagem}>
            {projeto.imagem ? (
              <img src={projeto.imagem} alt={`Preview do projeto ${projeto.titulo}`} />
            ) : (
              <div className="media-placeholder" style={{ minHeight: '100%' }}>
                <div className="media-placeholder-top">
                  <span>Project.Record</span>
                  <span>{index}</span>
                </div>
                <div className="media-placeholder-mark"><span>&gt;</span> sem preview disponível</div>
              </div>
            )}
          </div>

          <span className="modal-index">[{index}]</span>
          <h3 className="modal-title">{projeto.titulo}</h3>

          <div className="modal-tags">
            {splitTags(projeto.tags).map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>

          <p className="modal-desc">{projeto.desc}</p>

          {projeto.detalhes && (
            <div className="modal-detail">{projeto.detalhes}</div>
          )}

          <div className="modal-actions">
            {projeto.link && (
              <a href={projeto.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                Abrir projeto <span className="mono" aria-hidden="true">↗</span>
              </a>
            )}
            <button type="button" className="btn btn-ghost" onClick={onClose}>Fechar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
