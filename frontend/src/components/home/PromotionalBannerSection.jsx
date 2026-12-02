import React, { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { programaService } from '../../services/programaService';
import promoPhoto from '../../assets/images/carrusel/hero_banner.jpg';
import { useInstitutionWhatsApp } from '../../hooks/useInstitutionWhatsApp';

const meaningful = (value) => {
  if (typeof value !== 'string') return '';
  const text = value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length < 8 || !/[aeiouáéíóú]/i.test(text)) return '';
  if (/^(.)\1{5,}$/i.test(text) || /^[a-z]{7,}$/i.test(text) && !/[aeiouáéíóú].*[aeiouáéíóú]/i.test(text)) return '';
  return text;
};

const getSubjects = (edition) => {
  const fromModules = (edition?.malla?.modulos || [])
    .flatMap((module) => module.materias || [])
    .map((item) => meaningful(item.materia?.nombre_mat || item.nombre_mat))
    .filter(Boolean);
  const fromDiploma = (edition?.malla?.materias_diplomado || [])
    .map((item) => meaningful(item.materia?.nombre_mat || item.nombre_mat))
    .filter(Boolean);
  return [...new Set([...fromModules, ...fromDiploma])];
};

const getTeachers = (edition) => {
  const teachers = (edition?.docentes || []).map((teacher) =>
    meaningful(teacher.nombre_completo || `${teacher.nombre_doc || ''} ${teacher.apellido_doc || ''}`)
  ).filter(Boolean);
  return [...new Set(teachers)];
};

const titleCaseProgram = (name = '') => name
  .toLocaleLowerCase('es')
  .replace(/\b(maestria)\b/i, 'Maestría')
  .replace(/\b(ciencia|datos|analisis|estadistica|aplicada|gestion|finanzas|economia|educacion)\b/gi, (word) => {
    const accents = { analisis: 'Análisis', estadistica: 'Estadística', economia: 'Economía', educacion: 'Educación', gestion: 'Gestión' };
    return accents[word] || word.charAt(0).toLocaleUpperCase('es') + word.slice(1);
  });

const scoreProgram = (program) => {
  const editions = program.ediciones || [];
  const edition = editions.find((item) => ['abierta', 'en curso', 'en proceso'].includes((item.estado || '').toLowerCase())) || editions[0];
  const subjects = getSubjects(edition);
  const teachers = getTeachers(edition);
  return [
    meaningful(program.nombre_programa), meaningful(program.descripcion), meaningful(program.area_conocimiento),
    meaningful(program.perfil_aspirante), meaningful(program.perfil_egreso), meaningful(program.informacion_documentada?.mision),
    meaningful(edition?.nombre_edicion), meaningful(edition?.descripcion), meaningful(edition?.requisitos),
    edition?.banner, edition?.folleto, subjects.length, teachers.length,
  ].filter(Boolean).length;
};

export const PromotionalBannerSection = ({ onSelectProgram }) => {
  const [targetProgram, setTargetProgram] = useState(null);
  const [activeEdition, setActiveEdition] = useState(null);

  useEffect(() => {
    let isMounted = true;
    programaService.getActivos().then((data) => {
      const list = Array.isArray(data) ? data : [];
      const promoted = list.find((program) => program.promocionado);
      const candidates = list.filter((program) => (program.type || program.tipo_programa || '').toLowerCase().includes('maestr'));
      const featured = promoted || [...(candidates.length ? candidates : list)].sort((a, b) => scoreProgram(b) - scoreProgram(a))[0];
      if (!featured) return;
      if (isMounted) {
        setTargetProgram(featured);
        const edicionActiva = featured.ediciones?.find((edicion) => ['Abierta', 'En Curso', 'En Proceso'].includes(edicion.estado))
          ?? featured.ediciones?.[0];
        setActiveEdition(edicionActiva || null);
      }
    }).catch((error) => {
      console.error('Error cargando banner promocional desde la base de datos:', error);
    });
    return () => { isMounted = false; };
  }, []);

  const handleRedirect = () => {
    const pid = targetProgram?.id_programa ?? targetProgram?.id;
    if (!pid) return;
    if (onSelectProgram) {
      onSelectProgram(pid);
    } else {
      window.location.hash = `programa/${pid}`;
    }
  };

  const rawProgramTitle = meaningful(targetProgram?.nombre_programa || targetProgram?.title);
  const programTitle = rawProgramTitle ? titleCaseProgram(rawProgramTitle) : 'Maestría en Ciencia y Análisis de Datos';
  const whatsappUrl = useInstitutionWhatsApp(`Hola, deseo información sobre ${programTitle}${activeEdition?.nombre_edicion ? `, ${activeEdition.nombre_edicion}` : ''}.`);

  return (
    <section
      style={{
        background: '#0B192C',
        width: '100%',
        position: 'relative',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        overflow: 'hidden',
      }}
    >
      <div className="promo-banner-grid">
        <div className="promo-image-box">
          <img src={promoPhoto} alt="Estudiante analizando datos en una computadora" />
        </div>

        <div className="promo-banner-copy">
          <p className="promo-banner-eyebrow">POSGRADO · UMSA · FCPN · ESTADÍSTICA</p>
          <h2>{programTitle}</h2>
          <p className="promo-banner-tagline">Transforma datos en conocimiento y desarrolla soluciones basadas en inteligencia artificial.</p>

          <ul className="promo-banner-benefits" aria-label="Áreas de formación">
            <li>Ciencia de datos</li>
            <li>Machine Learning</li>
            <li>Big Data</li>
          </ul>

          <div className="promo-banner-actions">
            <button type="button" onClick={handleRedirect} disabled={!targetProgram}>
              <span>Conoce el programa</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a href={whatsappUrl || undefined} aria-disabled={!whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="promo-banner-identity">Carrera de Estadística · UMSA · FCPN</p>
        </div>
      </div>

      <style>{`
        .promo-banner-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(300px, 1fr); align-items: stretch; gap: clamp(1.5rem, 4vw, 3.5rem); width: min(100%, 1320px); margin: 0 auto; padding: clamp(1.5rem, 4vw, 3rem); }
        .promo-image-box { min-height: 340px; overflow: hidden; border-radius: 18px; }
        .promo-image-box img { display: block; width: 100%; height: 100%; min-height: 340px; object-fit: cover; object-position: center; }
        .promo-banner-copy { display: flex; flex-direction: column; justify-content: center; gap: 1rem; color: #fff; }
        .promo-banner-eyebrow { margin: 0; color: #93c5fd; font-size: .75rem; font-weight: 850; letter-spacing: .12em; }
        .promo-banner-copy h2 { margin: 0; color: #fff; font-size: clamp(1.8rem, 3.2vw, 2.65rem); font-weight: 900; line-height: 1.12; letter-spacing: -.03em; }
        .promo-banner-tagline { margin: 0; max-width: 38ch; color: #e2e8f0; font-size: clamp(1rem, 1.4vw, 1.12rem); line-height: 1.6; }
        .promo-banner-benefits { display: flex; flex-wrap: wrap; gap: .55rem; margin: .15rem 0; padding: 0; list-style: none; }
        .promo-banner-benefits li { padding: .45rem .7rem; border: 1px solid rgba(147,197,253,.35); border-radius: 999px; background: rgba(147,197,253,.1); color: #dbeafe; font-size: .82rem; font-weight: 750; }
        .promo-banner-actions { display: flex; flex-wrap: wrap; gap: .7rem; margin-top: .2rem; }
        .promo-banner-actions button, .promo-banner-actions a { display: inline-flex; min-height: 2.9rem; align-items: center; justify-content: center; gap: .5rem; padding: .7rem 1rem; border: 0; border-radius: 9px; background: #16834f; color: #fff; font: inherit; font-size: .87rem; font-weight: 850; text-decoration: none; cursor: pointer; transition: transform .18s ease, background .18s ease; }
        .promo-banner-actions button:hover, .promo-banner-actions a:hover { transform: translateY(-2px); background: #0f6b40; }
        .promo-banner-actions button:disabled, .promo-banner-actions a[aria-disabled="true"] { opacity: .55; cursor: not-allowed; pointer-events: none; }
        .promo-banner-identity { margin: .2rem 0 0; color: #bfdbfe; font-size: .78rem; font-weight: 700; }
        @media (max-width: 860px) { .promo-banner-grid { grid-template-columns: 1fr; gap: 1.4rem; } .promo-image-box, .promo-image-box img { min-height: 230px; max-height: 300px; } .promo-banner-copy { padding: .25rem; } }
        @media (max-width: 480px) { .promo-banner-grid { padding: 1.2rem; } .promo-image-box, .promo-image-box img { min-height: 190px; } .promo-banner-actions { flex-direction: column; } .promo-banner-actions button, .promo-banner-actions a { width: 100%; box-sizing: border-box; } }
        @media (prefers-reduced-motion: reduce) { .promo-banner-actions button, .promo-banner-actions a { transition: none; } }
      `}</style>
    </section>
  );
};
