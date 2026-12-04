import React from 'react';
import { CircleHelp } from 'lucide-react';

const questions = [
  {
    question: '¿Cuánto dura la Maestría en Ciencia y Análisis de Datos?',
    answer: 'La tercera versión tiene actividades académicas programadas desde abril de 2027 hasta enero de 2029, aproximadamente 20 meses (un año y ocho meses). A este periodo se añade el tiempo previsto por la normativa para la tesis de maestría.',
  },
  {
    question: '¿Quiénes pueden postular a la maestría?',
    answer: 'La preinscripción solicita título académico y título profesional. El programa tiene orientación multidisciplinaria y no establece una lista cerrada de carreras admitidas. La aceptación se comunica después de revisar la postulación.',
  },
  {
    question: '¿Cuál es la modalidad de estudio?',
    answer: 'La modalidad publicada es semipresencial. Algunas materias serán 100 % virtuales y otras combinarán actividades presenciales y virtuales.',
  },
  {
    question: '¿Qué documentos se necesitan para postular?',
    answer: 'Se solicitan copias escaneadas del título académico, título profesional, hoja de vida resumida y cédula de identidad por ambos lados. Después de la admisión se indican los documentos que deben presentarse físicamente.',
  },
  {
    question: '¿Qué conocimientos se desarrollan durante la maestría?',
    answer: 'Se estudian programación estadística, bases de datos, análisis multivariante, Big Data, minería de datos, modelos lineales y no lineales, y aprendizaje automático y profundo.',
  },
  {
    question: '¿Cuáles son los horarios de clases?',
    answer: 'Las clases son los lunes y miércoles, de 19:00 a 22:00, y los sábados, de 08:00 a 13:00.',
  },
  {
    question: '¿Qué título y certificaciones intermedias se obtienen?',
    answer: 'El título es Magister Scientiarum en Ciencia y Análisis de Datos. La tercera versión contempla dos diplomas intermedios: Ciencia de Datos y Big Data, y Ciencia de Datos y Data Mining.',
  },
  {
    question: '¿En qué ámbitos se pueden aplicar los conocimientos adquiridos?',
    answer: 'En investigación y análisis de datos, así como en asesoramiento a instituciones públicas y privadas. La formación aborda aplicaciones en negocios, economía, salud y tecnología.',
  },
];

export const FAQSection = () => (
  <section
    className="section-spacing"
    aria-labelledby="faq-title"
    style={{ background: '#f8fafc', padding: 'clamp(3.5rem, 6vw, 5.5rem) 1rem' }}
  >
    <div className="container" style={{ maxWidth: '900px' }}>
      <div className="section-header">
        <div className="section-tag">
          <CircleHelp size={14} aria-hidden="true" />
          <span>TE AYUDAMOS</span>
        </div>
        <h2 id="faq-title" className="section-title">Preguntas frecuentes</h2>
        <p className="section-subtitle">Respuestas rápidas sobre nuestros programas y el proceso de admisión.</p>
      </div>

      <div style={{ display: 'grid', gap: '0.85rem' }}>
        {questions.map(({ question, answer }) => (
          <details
            key={question}
            style={{
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: 'var(--radius-md)',
              padding: '1.1rem 1.25rem',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <summary style={{ color: 'var(--color-umsa-blue-dark)', cursor: 'pointer', fontWeight: 750, lineHeight: 1.5 }}>
              {question}
            </summary>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, margin: '0.8rem 0 0' }}>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
