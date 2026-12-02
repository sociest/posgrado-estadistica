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
      { title: 'Convocatorias', copy: 'Explora esta publicación de nuestra página.', art: 'call', url: 'https://www.facebook.com/share/p/1FZhnkbahL/' },
      { title: 'Novedades', copy: 'Conoce más en la publicación de Facebook.', art: 'campus', url: 'https://www.facebook.com/share/v/1YQfmhrNgV/' },
      { title: 'Vida académica', copy: 'Una mirada a las actividades de la institución.', art: 'data', url: 'https://www.facebook.com/share/1DZZ7X8cxv/' },
      { title: 'Posgrados UMSA', copy: 'Descubre esta publicación en Facebook.', art: 'call', url: 'https://www.facebook.com/share/p/1A7Q3eMa1a/' },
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
      { title: 'Comunidad UMSA', copy: 'Mira esta publicación en Instagram.', art: 'comunidad', url: 'https://www.instagram.com/p/Conr4AwsKqk/?lqvp=MXhiZnNub2wyenMzbA==' },
      { title: 'Vida académica', copy: 'Descubre más historias de la comunidad.', art: 'ciencia', url: 'https://www.instagram.com/estadisticaumsa?lqvp=c3ppYjFjaWo3amF0' },
      { title: 'Posgrados UMSA', copy: 'Visita el perfil y conoce sus novedades.', art: 'inscripcion', url: 'https://www.instagram.com/estadisticaumsa?lqvp=c3ppYjFjaWo3amF0' },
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
          <span>{network.tag}</span><span>Selecciona una tarjeta para visitar</span>
        </div>
        <div className="social-promo-card__feed">
          {network.posts.map((post) => (
            <a className={`social-promo-post social-promo-post--${post.art}`} href={post.url} target="_blank" rel="noopener noreferrer" key={post.title} aria-label={`${post.title}: abrir en ${network.name}`}>
              <div className="social-promo-post__art" role="img" aria-label={`Vista gráfica: ${post.title}`}>
                <span className="social-promo-post__eyebrow">Posgrado UMSA</span>
                <strong>{post.title}</strong>
                <span className="social-promo-post__mark" aria-hidden="true">EST</span>
              </div>
              <p>{post.copy}</p>
              <span className="social-promo-post__link">Ver publicación <span aria-hidden="true">↗</span></span>
            </a>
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
        <p className="social-promo__note">Las tarjetas son una vista gráfica de muestra y abren los enlaces compartidos en una nueva pestaña.</p>
      </div>
    </section>
  );
}
