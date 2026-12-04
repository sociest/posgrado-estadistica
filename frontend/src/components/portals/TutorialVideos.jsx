import React, { useEffect, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import './TutorialVideos.css';

export const TUTORIALES_ADMIN = [
  { id: 'registro', titulo: 'Registro de Maestría', videoId: 'fYkQvWzgZKQ', descripcion: 'Crear y completar el registro de una maestría o diplomado.' },
  { id: 'mallas', titulo: 'Mallas Curriculares', videoId: 'hb_7RpBy6Kc', descripcion: 'Gestionar mallas, módulos y materias.' },
  { id: 'ediciones', titulo: 'Ediciones y Convocatorias', videoId: 'CbteNcYN4yU', descripcion: 'Administrar ediciones y sus convocatorias.' },
  { id: 'admin', titulo: 'Panel Administrativo', videoId: 'qaT1w-OtHBg', descripcion: 'Recorrido general por las herramientas administrativas.' },
];

export function TutorialVideoButton({ tutorialId, label = 'Ver tutorial', className = 'btn btn-secondary btn-sm' }) {
  const [abierto, setAbierto] = useState(false);
  const tutorial = TUTORIALES_ADMIN.find((item) => item.id === tutorialId);

  useEffect(() => {
    if (!abierto) return undefined;
    const cerrarConEscape = (event) => {
      if (event.key === 'Escape') setAbierto(false);
    };
    window.addEventListener('keydown', cerrarConEscape);
    return () => window.removeEventListener('keydown', cerrarConEscape);
  }, [abierto]);

  if (!tutorial) return null;

  return <>
    <button type="button" className={className} onClick={() => setAbierto(true)} aria-haspopup="dialog">
      <Play size={15} /> {label}
    </button>
    {abierto && <div className="tutorial-video-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setAbierto(false);
    }}>
      <section className="tutorial-video-dialog" role="dialog" aria-modal="true" aria-labelledby={`tutorial-title-${tutorial.id}`}>
        <header className="tutorial-video-header">
          <h2 id={`tutorial-title-${tutorial.id}`}>{tutorial.titulo}</h2>
          <button type="button" className="tutorial-video-close" onClick={() => setAbierto(false)} aria-label="Cerrar tutorial" autoFocus>
            <X size={20} />
          </button>
        </header>
        <div className="tutorial-video-frame">
          <iframe
            src={`https://www.youtube.com/embed/${tutorial.videoId}?autoplay=1&rel=0`}
            title={tutorial.titulo}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <a className="tutorial-video-fallback" href={`https://youtu.be/${tutorial.videoId}`} target="_blank" rel="noopener noreferrer">
          Si el video no reproduce aquí, abrir en YouTube <ExternalLink size={14} />
        </a>
      </section>
    </div>}
  </>;
}

export function TutorialVideosGuide() {
  return <section className="tutorial-guide animate-fade-in" aria-labelledby="tutorial-guide-title">
    <div className="tutorial-guide-heading">
      <div>
        <h2 id="tutorial-guide-title">Guía de videos administrativos</h2>
        <p>Selecciona un tutorial para reproducirlo en una ventana emergente.</p>
      </div>
    </div>
    <div className="tutorial-guide-grid">
      {TUTORIALES_ADMIN.map((tutorial, index) => <article className="tutorial-guide-card" key={tutorial.id}>
        <span className="tutorial-guide-number">{index + 1}</span>
        <h3>{tutorial.titulo}</h3>
        <p>{tutorial.descripcion}</p>
        <TutorialVideoButton tutorialId={tutorial.id} label="Reproducir tutorial" className="btn btn-primary" />
      </article>)}
    </div>
  </section>;
}
