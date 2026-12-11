import { Reveal, Bouton, Animations } from './motion.jsx'
import {
  identite, univers, prestations, recherche, enseignement,
  realisations, competences, certifications, formation,
} from './data.js'

// Affiche le texte normalement, et met en évidence les passages « [À COMPLÉTER ...] »
function T({ children }) {
  const parts = String(children).split(/(\[À (?:COMPLÉTER|CONFIRMER)[^\]]*\])/g)
  return parts.map((p, i) =>
    p.startsWith('[À ') ? <mark className="todo" key={i}>{p}</mark> : p
  )
}

function Section({ id, titre, intro, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-titre`}>
      <div className="wrap">
        <Reveal as="h2" id={`${id}-titre`}>{titre}</Reveal>
        {intro && <p className="section-intro"><T>{intro}</T></p>}
        {children}
      </div>
    </section>
  )
}

export default function App() {
  const lienMail = `mailto:${identite.email}?subject=${encodeURIComponent(identite.objetMail)}&body=${encodeURIComponent(identite.corpsMail)}`
  return (
    <Animations>
      <a className="skip" href="#contenu">Aller au contenu</a>

      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href="#accueil">{identite.nom}</a>
          <nav aria-label="Navigation principale">
            <ul>
              <li><a href="#prestations">Prestations</a></li>
              <li><a href="#recherche">Recherche</a></li>
              <li><a href="#enseignement">Enseignement</a></li>
              <li><a href="#realisations">Réalisations</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="contenu">
        <section id="accueil" className="hero">
          <div className="wrap">
            <Reveal as="h1">{identite.titre}</Reveal>
            <p className="lead">{identite.intro}</p>
            <p className="hero-actions">
              <Bouton className="btn btn-main" href={lienMail}>Parler de votre besoin</Bouton>
              <Bouton className="btn" href={identite.cv}>Télécharger mon CV (PDF)</Bouton>
            </p>
            <ul className="trois" aria-label="Les trois univers">
              {univers.map((u, i) => (
                <li key={u.id} className={`bande bande-${u.id}`}>
                  <a href={`#${u.id}`}>
                    <span className="bande-nom">{u.nom}</span>
                    <span className="bande-phrase">{u.phrase}</span>
                    <span className="bande-preuve">{u.preuve}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Section
          id="prestations"
          titre="Prestations"
          intro="Quatre prestations, pour des équipes en entreprise, des écoles et des organismes de formation."
        >
          <div className="offres">
            {prestations.map((p) => (
              <article className="offre" key={p.titre}>
                <h3>{p.titre}</h3>
                <p className="pitch">{p.pitch}</p>
                <h4>Ce que vous saurez faire</h4>
                <ul>{p.saurez.map((s) => <li key={s}>{s}</li>)}</ul>
                <h4>Ce que j'ai déjà fait</h4>
                <p>{p.preuve}</p>
                {p.format && (
                  <>
                    <h4>Durée et format</h4>
                    <p><T>{p.format}</T></p>
                  </>
                )}
              </article>
            ))}
          </div>
          {identite.statut && <p className="statut"><T>{identite.statut}</T></p>}
        </Section>

        <Section
          id="recherche"
          titre="Recherche"
          intro="Docteure en informatique, spécialité réseaux et systèmes distribués."
        >
          <div className="deux">
            <div>
              <h3>{recherche.these.titre}</h3>
              <p>{recherche.these.detail}</p>
              <ul>{recherche.points.map((p) => <li key={p}><T>{p}</T></li>)}</ul>
            </div>
            <aside className="carte-lilas">
              <h3>Publications</h3>
              <ul className="pubs">
                {recherche.publications.map((p) => (
                  <li key={p.doi}>
                    <a href={p.doi}>{p.titre}</a>
                    <span>{p.ou}</span>
                  </li>
                ))}
              </ul>
              <p><a href={identite.scholar}>Voir mon profil Google Scholar</a></p>
            </aside>
          </div>
        </Section>

        <Section
          id="enseignement"
          titre="Enseignement"
          intro="À l'université puis en école du numérique, auprès d'étudiants et d'adultes en reconversion."
        >
          <ol className="frise">
            {enseignement.map((e) => (
              <li key={e.poste + e.periode}>
                <p className="periode"><T>{e.periode}</T></p>
                <h3><T>{e.poste}</T></h3>
                <p className="lieu"><T>{e.lieu}</T></p>
                <ul>{e.points.map((p) => <li key={p}><T>{p}</T></li>)}</ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="realisations"
          titre="Réalisations"
          intro="Ce que j'ai conçu, avec le détail de la démarche."
        >
          <div className="realisations">
            {realisations.map((r) => (
              <details key={r.titre}>
                <summary>
                  <span className="r-titre"><T>{r.titre}</T></span>
                  <span className="r-resume"><T>{r.resume}</T></span>
                </summary>
                <ul>{r.details.map((d) => <li key={d}><T>{d}</T></li>)}</ul>
                {r.lien && <p className="r-lien"><a href={r.lien.url}>{r.lien.texte}</a></p>}
              </details>
            ))}
          </div>
        </Section>

        <Section id="competences" titre="Compétences et certifications">
          <div className="competences">
            {competences.map((c) => (
              <div key={c.groupe}>
                <h3>{c.groupe}</h3>
                <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="certs"><strong>Certifications : </strong>{certifications.join(' ; ')}.</p>
        </Section>

        <Section id="formation" titre="Formation">
          <ol className="frise">
            {formation.map((f) => (
              <li key={f.titre}>
                <p className="periode"><T>{f.periode}</T></p>
                <h3>{f.titre}</h3>
                <p className="lieu">{f.lieu}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" titre="Contact" intro="Décrivez-moi votre équipe et votre besoin, je vous réponds avec une proposition d'atelier.">
          <p>
            <Bouton className="btn btn-main" href={lienMail}>Écrire par e-mail</Bouton>
            <Bouton className="btn" href={identite.linkedin}>Profil LinkedIn</Bouton>
          </p>
        </Section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>{identite.nom}. Site mis à jour en décembre 2026.</p>
        </div>
      </footer>
    </Animations>
  )
}
