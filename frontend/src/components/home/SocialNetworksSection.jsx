import React from 'react';
import './SocialNetworksSection.css';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H6.8v3.2h2.9V21h3.7Z" /></svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
);

const socialNetworks = [
  {
    name: 'Facebook',
    handle: 'Posgrado de Estadística · UMSA',
    description: 'Convocatorias, novedades y noticias de nuestros programas de posgrado.',
    url: 'https://www.facebook.com/share/1AHBshwTmJ/',
    className: 'facebook',
    Icon: FacebookIcon,
    tag: 'Novedades y convocatorias',
    posts: [
      { title: 'Convocatorias', copy: 'Mantente al día con las nuevas oportunidades de formación.', art: 'call' },
      { title: 'Vida académica', copy: 'Actividades, investigación y comunidad universitaria.', art: 'campus' },
      { title: 'Posgrados UMSA', copy: 'Da el siguiente paso en tu desarrollo profesional.', art: 'data' },
    ],
  },
  {
    name: 'Instagram',
    handle: '@estadisticaumsa',
    description: 'Descubre en imágenes las actividades y oportunidades de nuestra comunidad.',
    url: 'https://www.instagram.com/estadisticaumsa?lqvp=c3ppYjFjaWo3amF0',
    className: 'instagram',
    Icon: InstagramIcon,
    tag: 'Historias de nuestra comunidad',
    posts: [
      { title: 'Inscripciones abiertas', copy: 'Conoce la oferta académica de esta gestión.', art: 'inscripcion' },
      { title: 'Ciencia de datos', copy: 'Estadística aplicada para comprender y transformar.', art: 'ciencia' },
      { title: 'Comunidad UMSA', copy: 'Aprendemos, investigamos y crecemos juntos.', art: 'comunidad' },
    ],
  },
];

function NetworkCard({ network }) {
  const Icon = network.Icon;
  return (
    <article className={`social-promo-card social-promo-card--${network.className}`}>
      <div className="social-promo-card__cover">
        <span className="social-promo-card__cover-label">Posgrado · Estadística · UMSA</span>
        <span className="social-promo-card__logo" aria-hidden="true">E</span>
      </div>
      <div className="social-promo-card__body">
        <div className="social-promo-card__identity">
          <span className="social-promo-card__icon"><Icon /></span>
          <div><h3>{network.name}</h3><span>{network.handle}</span></div>
        </div>
        <p className="social-promo-card__description">{network.description}</p>
        <a className="social-promo-card__button" href={network.url} target="_blank" rel="noopener noreferrer">
          <Icon /> Ver página en {network.name}
          <span aria-hidden="true">↗</span>
        </a>
        <div className="social-promo-card__feed-head">
          <span>{network.tag}</span><span>Una mirada a nuestras redes</span>
        </div>
        <div className="social-promo-card__feed">
          {network.posts.map((post) => (
            <div className={`social-promo-post social-promo-post--${post.art}`} key={post.title}>
              <div className="social-promo-post__art" role="img" aria-label={`Vista gráfica: ${post.title}`}>
                <span className="social-promo-post__eyebrow">Posgrado UMSA</span>
                <strong>{post.title}</strong>
                <span className="social-promo-post__mark" aria-hidden="true">EST</span>
              </div>
              <p>{post.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function SocialNetworksSection() {
  return (
    <section className="social-promo" aria-labelledby="social-promo-title">
      <div className="social-promo__inner">
        <header className="social-promo__header">
          <span className="social-promo__eyebrow">Comunidad de posgrado</span>
          <h2 id="social-promo-title">Síguenos en nuestras redes</h2>
          <p>Conoce convocatorias, actividades y novedades de la Carrera de Estadística.</p>
        </header>
        <div className="social-promo__grid">
          {socialNetworks.map((network) => <NetworkCard key={network.name} network={network} />)}
        </div>
        <p className="social-promo__note">Vistas ilustrativas. Visita nuestras páginas para consultar sus publicaciones.</p>
      </div>
    </section>
  );
}
