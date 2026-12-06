import { useState } from 'react'
import Icon from '../komponenten/Icons.jsx'

// Die Startseite erklärt den Nutzen der App und führt zur eigentlichen Planung.
function Startseite({ onStarten }) {
  const [anleitungOffen, setAnleitungOffen] = useState(false)

  return (
    <main className="cb-seiteninhalt cb-startseite" id="startseite">
      <section className="cb-start-hero" aria-labelledby="cb-start-titel">
        <div className="cb-start-text">
          <h1 id="cb-start-titel">Willkommen bei<br/><span>CampusBudget</span></h1>
          <p>
            Plane dein Budget, behalte deine Ausgaben im Blick
            und nutze aktuelle EZB-Referenzkurse für CHF und EUR –
            alles an einem Ort.
          </p>
          <div className="cb-start-aktionen">
            <button type="button" className="cb-knopf-mint" onClick={onStarten}>
              <Icon name="diagramm" size={19}/> Zur Monatsplanung
            </button>
            <button type="button" className="cb-knopf-umriss" onClick={() => setAnleitungOffen(true)}>
              <Icon name="info" size={19}/> So funktioniert’s
            </button>
          </div>
        </div>
        <img
          className="cb-start-illustration"
          src="/studium-illustration.png"
          alt="Laptop mit Finanzdiagramm, Bücher, Doktorhut und Pflanze"
        />
      </section>

      <section id="funktionen" className="cb-start-funktionen" aria-label="Die drei wichtigsten Vorteile">
        <article className="cb-feature">
          <div className="cb-feature-symbol"><Icon name="muenzen" size={25}/></div>
          <div><h2>Budget planen</h2><p>Lege deine Einnahmen und Ausgaben fest und behalte deinen finanziellen Spielraum.</p></div>
        </article>
        <article className="cb-feature">
          <div className="cb-feature-symbol"><Icon name="wechsel" size={26}/></div>
          <div><h2>CHF und EUR</h2><p>Nutze verfügbare EZB-Referenzkurse für deine Planung mit Schweizer Franken.</p></div>
        </article>
        <article className="cb-feature">
          <div className="cb-feature-symbol"><Icon name="diagramm" size={25}/></div>
          <div><h2>Ausgaben verstehen</h2><p>Erkenne monatliche Kosten und ihre Verteilung nach Zahlungsrhythmus.</p></div>
        </article>
      </section>

      <blockquote className="cb-start-zitat">
        „Risiko entsteht, wenn man nicht weiß, was man tut.“
        <footer>Warren Buffett</footer>
      </blockquote>

      <p className="cb-seitenhinweis cb-start-hinweis">Patrick Frauenhoffer & Nick Vojisavljevic - WWIA25 - Web Programmierung</p>

      {anleitungOffen && (
        <div className="cb-modal-hintergrund" onClick={() => setAnleitungOffen(false)}>
          <section className="cb-modal" role="dialog" aria-modal="true" aria-labelledby="cb-anleitung-titel" onClick={(ereignis) => ereignis.stopPropagation()}>
            <div className="cb-modal-kopf">
              <h2 id="cb-anleitung-titel">So funktioniert CampusBudget</h2>
              <button type="button" className="cb-modal-schliessen" aria-label="Anleitung schließen" onClick={() => setAnleitungOffen(false)}>
                <Icon name="schliessen" size={21}/>
              </button>
            </div>
            <p><strong>1. Buchungen erfassen</strong><br/>Trage deine geplanten Einnahmen und Ausgaben ein. Wähle Betrag, Währung und Zahlungsrhythmus.</p>
            <p><strong>2. Monatsbudget berechnen</strong><br/>CampusBudget berücksichtigt vierteljährliche und jährliche Zahlungen als monatlichen Durchschnitt. CHF-Beträge werden in Euro umgerechnet.</p>
            <p><strong>3. Budget überprüfen</strong><br/>Im Dashboard siehst du deine Monatsbilanz, die Verteilung deiner Ausgaben und den Budget-Check mit drei Warnstufen.</p>
          </section>
        </div>
      )}
    </main>
  )
}

export default Startseite
