import { useEffect, useState } from 'react'
import Startseite from './seiten/Startseite.jsx'
import BudgetSeite from './seiten/BudgetSeite.jsx'
import Seitenleiste from './komponenten/Seitenleiste.jsx'
import Icon from './komponenten/Icons.jsx'
import './App.css'

const speicherSchluessel = 'campusbudget-buchungen-v1'

function App() {
  // Wir steuern die Navigation über React-State.
  // So wechseln wir zwischen Startseite und Budget, ohne die Webseite neu zu laden.
  const [zeigeBudget, setZeigeBudget] = useState(false)
  const [zeigeEinstellungen, setZeigeEinstellungen] = useState(false)
  const [buchungen, setBuchungen] = useState(() => {
    try {
      const gespeichert = localStorage.getItem(speicherSchluessel)
      const daten = gespeichert ? JSON.parse(gespeichert) : []
      return Array.isArray(daten) ? daten : []
    } catch {
      return []
    }
  })

  // Bei jeder Änderung wird die Buchungsliste im Browser gespeichert.
  useEffect(() => {
    try {
      localStorage.setItem(speicherSchluessel, JSON.stringify(buchungen))
    } catch {
      // Falls Speichern blockiert wird, funktioniert die Planung dennoch.
    }
  }, [buchungen])

  function buchungHinzufuegen(neueBuchung) {
    const buchungMitId = { ...neueBuchung, id: crypto.randomUUID() }
    setBuchungen((bisher) => [buchungMitId, ...bisher])
  }

  function buchungLoeschen(id) {
    setBuchungen((bisher) => bisher.filter((buchung) => buchung.id !== id))
  }

  function buchungAktualisieren(id, aktualisierteDaten) {
    setBuchungen((bisher) => bisher.map((buchung) =>
      buchung.id === id
        ? { ...buchung, ...aktualisierteDaten, id: buchung.id }
        : buchung
    ))
  }

  function beispieldatenLaden() {
    if (buchungen.length > 0) return

    const beispielkurs = 1 / 0.9223
    const vorlagen = [
      { typ: 'einnahme', beschreibung: 'Gehalt', betragCent: Math.round(85000 * beispielkurs), rhythmus: 'monatlich', waehrung: 'CHF', ursprungsBetragCent: 85000, wechselkurs: beispielkurs, kursDatum: '2026-12-04', kursQuelle: 'EZB' },
      { typ: 'einnahme', beschreibung: 'BAföG', betragCent: 42000, rhythmus: 'monatlich', waehrung: 'EUR' },
      { typ: 'ausgabe', beschreibung: 'Haftpflicht', betragCent: 7200, rhythmus: 'jaehrlich', waehrung: 'EUR' },
      { typ: 'ausgabe', beschreibung: 'Semesterbeitrag', betragCent: 21000, rhythmus: 'vierteljaehrlich', waehrung: 'EUR' },
      { typ: 'ausgabe', beschreibung: 'Miete', betragCent: 48500, rhythmus: 'monatlich', waehrung: 'EUR' },
    ]
    setBuchungen(vorlagen.map((buchung) => ({ ...buchung, id: crypto.randomUUID() })))
  }

  return (
    <div className="cb-layout">
      <Seitenleiste
        seite={zeigeBudget ? 'budget' : 'start'}
        onStartseite={() => setZeigeBudget(false)}
        onBudget={() => setZeigeBudget(true)}
        onEinstellungen={() => setZeigeEinstellungen(true)}
      />

      {zeigeBudget ? (
        <BudgetSeite
          buchungen={buchungen}
          onHinzufuegen={buchungHinzufuegen}
          onLoeschen={buchungLoeschen}
          onAktualisieren={buchungAktualisieren}
        />
      ) : (
        <Startseite onStarten={() => setZeigeBudget(true)} />
      )}

      {zeigeEinstellungen && (
        <div className="cb-modal-hintergrund" onClick={() => setZeigeEinstellungen(false)}>
          <section
            className="cb-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cb-modal-titel"
            onClick={(ereignis) => ereignis.stopPropagation()}
          >
            <div className="cb-modal-kopf">
              <h2 id="cb-modal-titel">Einstellungen &amp; Hinweise</h2>
              <button
                className="cb-modal-schliessen"
                type="button"
                aria-label="Einstellungen schließen"
                onClick={() => setZeigeEinstellungen(false)}
              ><Icon name="schliessen" size={21}/></button>
            </div>
            <p>Deine Buchungen werden in diesem Browser gespeichert. CampusBudget benötigt kein Benutzerkonto und keine Bankverbindung.</p>
            <p>Wir zeigen einen monatlichen Planungsdurchschnitt, keine tatsächlichen Kontobewegungen oder historischen Monate.</p>
            <p>CHF-Buchungen werden zum zuletzt verfügbaren EZB-Referenzkurs umgerechnet. Der Kurs und sein Datum werden bei der Buchung gespeichert.</p>
            {buchungen.length === 0 ? (
              <button
                className="cb-knopf-mint"
                type="button"
                onClick={() => { beispieldatenLaden(); setZeigeEinstellungen(false); setZeigeBudget(true) }}
              >
                <Icon name="plus" size={20}/> Beispieldaten laden
              </button>
            ) : (
              <p className="cb-modal-notiz">Beispieldaten lassen sich nur laden, wenn noch keine Buchungen vorhanden sind. Deine Einträge werden nicht überschrieben.</p>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
