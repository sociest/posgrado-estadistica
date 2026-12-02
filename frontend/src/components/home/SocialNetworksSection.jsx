import React from 'react';
import carreraBanner from '../../assets/images/social/carrera-facebook-banner.webp';
import posgradoBanner from '../../assets/images/social/posgrado-facebook-banner.webp';
import './SocialNetworksSection.css';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H6.8v3.2h2.9V21h3.7Z" />
  </svg>
);

const paginas = [
  {
    nombre: 'Carrera de Estadística',
    unidad: 'Facultad de Ciencias Puras y Naturales · UMSA',
    banner: carreraBanner,
    enlace: 'https://www.facebook.com/share/1AHBshwTmJ/',
    alt: 'Banner oficial de la Carrera de Estadística UMSA',
  },
  {
    nombre: 'Posgrado de Estadística',
    unidad: 'Unidad de Posgrado e Investigación · UMSA',
    banner: posgradoBanner,
    enlace: 'https://www.facebook.com/share/1DZZ7X8cxv/',
    alt: 'Banner oficial del Posgrado de Estadística UMSA',
  },
];

export default function SocialNetworksSection() {
  return (
    <section className="social-promo" aria-labelledby="social-promo-title">
      <div className="social-promo__inner">
        <header className="social-promo__header">
          <span className="social-promo__eyebrow">Comunidad UMSA</span>
          <h2 id="social-promo-title">Síguenos en Facebook</h2>
          <p>Encuentra la información oficial de la Carrera y del Posgrado de Estadística.</p>
        </header>

        <div className="social-promo__grid">
          {paginas.map((pagina) => (
            <article className="social-promo-card" key={pagina.nombre}>
              <div className="social-promo-card__banner-wrap">
                <img className="social-promo-card__banner" src={pagina.banner} alt={pagina.alt} loading="lazy" />
              </div>
              <div className="social-promo-card__body">
                <div className="social-promo-card__identity">
                  <span className="social-promo-card__icon" aria-hidden="true"><FacebookIcon /></span>
                  <div>
                    <h3>{pagina.nombre}</h3>
                    <span>{pagina.unidad}</span>
                  </div>
                </div>
                <a className="social-promo-card__button" href={pagina.enlace} target="_blank" rel="noopener noreferrer">
                  <FacebookIcon /> Seguir página <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
