import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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

  const abrirTutorial = () => {
    const url = `https://www.youtube.com/watch?v=${tutorial.videoId}`;
    const ancho = 1000;
    const alto = 680;
    const izquierda = Math.max(0, Math.round((window.screen.availWidth - ancho) / 2));
    const arriba = Math.max(0, Math.round((window.screen.availHeight - alto) / 2));
    const popup = window.open(
      url,
      'tutorialVideoPopup',
      `popup=yes,width=${ancho},height=${alto},left=${izquierda},top=${arriba},resizable=yes,scrollbars=yes`
    );

    if (popup) {
      popup.opener = null;
      popup.focus();
      setAbierto(false);
      return;
    }

    // Si el navegador bloquea ventanas emergentes, mostrar un diálogo pequeño
    // con un enlace directo que el usuario pueda abrir manualmente.
    setAbierto(true);
  };

  return <>
    <button type="button" className={className} onClick={abrirTutorial} aria-haspopup="dialog">
      <Play size={15} /> {label}
    </button>
    {abierto && createPortal(<div className="tutorial-video-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setAbierto(false);
    }}>
      <section className="tutorial-video-dialog" role="dialog" aria-modal="true" aria-labelledby={`tutorial-title-${tutorial.id}`}>
        <header className="tutorial-video-header">
          <h2 id={`tutorial-title-${tutorial.id}`}>{tutorial.titulo}</h2>
          <button type="button" className="tutorial-video-close" onClick={() => setAbierto(false)} aria-label="Cerrar tutorial" autoFocus>
            <X size={20} />
          </button>
        </header>
        <div className="tutorial-video-blocked-message">
          El navegador impide reproducir este video dentro de la página. Ábrelo en la ventana de YouTube para verlo.
        </div>
        <a className="tutorial-video-fallback" href={`https://www.youtube.com/watch?v=${tutorial.videoId}`} target="_blank" rel="noopener noreferrer">
          Abrir {tutorial.titulo} en YouTube <ExternalLink size={14} />
        </a>
      </section>
    </div>, document.body)}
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
