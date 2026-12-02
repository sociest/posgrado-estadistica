import React, { useEffect, useState } from 'react';
import { getInitials } from './InstitutionUI';

export default function AdministrativePersonCard({ person, featured = false, tone = 'green' }) {
  const nombre = person.nombre?.trim() || 'Nombre no registrado';
  const [showPhoto, setShowPhoto] = useState(Boolean(person.foto_url));

  useEffect(() => { setShowPhoto(Boolean(person.foto_url)); }, [person.foto_url]);
  return (
    <article className={`institution-person-card tone-${tone}${featured ? ' institution-person-card--featured' : ''}`}>
      <div className="institution-person-card__avatar">
        {showPhoto ? (
          <img src={person.foto_url} alt={`Fotografía de ${nombre}`} loading="lazy" onError={() => setShowPhoto(false)} />
        ) : <span aria-hidden="true">{getInitials(nombre) || '?'}</span>}
      </div>

      <div className="institution-person-card__content">
        <span className="institution-person-card__role">{person.cargo || 'Personal administrativo'}</span>
        <h4>{nombre}</h4>
      </div>
    </article>
  );
}
