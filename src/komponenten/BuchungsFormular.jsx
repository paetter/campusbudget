import { useState } from 'react'
import Icon from './Icons.jsx'
import { formatiereEuro, formatKursdatum } from '../hilfen/budget.js'
import { holeChfEuroKurs } from '../hilfen/wechselkurs.js'

function BuchungsFormular({ onHinzufuegen, buchungZumBearbeiten, onAktualisieren, onAbbrechen }) {
  const [typ, setTyp] = useState('')
  const [beschreibung, setBeschreibung] = useState('')
  const [betrag, setBetrag] = useState('')
  const [waehrung, setWaehrung] = useState('EUR')
  const [rhythmus, setRhythmus] = useState('monatlich')
  const [fehler, setFehler] = useState('')
  const [hinweis, setHinweis] = useState('')
  const [wirdGespeichert, setWirdGespeichert] = useState(false)
  const [vorherigeBuchung, setVorherigeBuchung] = useState(null)

  // Beim Wechsel der bearbeiteten Buchung übernehmen wir ihre Werte ins Formular.
  if (buchungZumBearbeiten !== vorherigeBuchung) {
    setVorherigeBuchung(buchungZumBearbeiten)

    if (buchungZumBearbeiten) {
      const buchung = buchungZumBearbeiten
      const originalCent = buchung.waehrung === 'CHF'
        ? (buchung.ursprungsBetragCent ?? buchung.betragCent)
        : buchung.betragCent

      setTyp(buchung.typ)
      setBeschreibung(buchung.beschreibung)
      setBetrag((originalCent / 100).toFixed(2).replace('.', ','))
      setWaehrung(buchung.waehrung ?? 'EUR')
      setRhythmus(buchung.rhythmus)
      setFehler('')
      setHinweis('')
    }
  }

  function bearbeitungAbbrechen() {
    onAbbrechen()
    setTyp('')
    setBeschreibung('')
    setBetrag('')
    setWaehrung('EUR')
    setRhythmus('monatlich')
    setFehler('')
    setHinweis('')
  }

  async function formularAbsenden(ereignis) {
    ereignis.preventDefault()
    if (wirdGespeichert) return
    setFehler('')
    setHinweis('')
    if (!typ) {
      setFehler('Bitte wähle Ausgabe oder Einnahme.')
      return
    }
    const text = beschreibung.trim()
    const betragMitPunkt = betrag.trim().replace(',', '.')
    if (text.length === 0) {
      setFehler('Bitte gib eine Beschreibung ein.')
      return
    }
    if (!/^\d+(\.\d{1,2})?$/.test(betragMitPunkt)) {
      setFehler('Bitte gib einen gültigen Betrag ein, z. B. 12,50.')
      return
    }
    const ursprungsBetragCent = Math.round(Number(betragMitPunkt) * 100)
    if (!Number.isSafeInteger(ursprungsBetragCent) || ursprungsBetragCent <= 0) {
      setFehler('Der Betrag muss größer als 0 sein.')
      return
    }

    setWirdGespeichert(true)
    try {
      let betragCent = ursprungsBetragCent
      let wechselkurs = null
      let kursDatum = null

      // CHF-Beträge werden für die Budgetberechnung in Euro umgerechnet.
      // Originalbetrag, Wechselkurs und Kursdatum speichern wir zusätzlich.
      if (waehrung === 'CHF') {
        const kursdaten = await holeChfEuroKurs()
        wechselkurs = kursdaten.kurs
        kursDatum = kursdaten.datum
        betragCent = Math.round(ursprungsBetragCent * wechselkurs)
      }
      if (!Number.isSafeInteger(betragCent) || betragCent <= 0) {
        setFehler('Der umgerechnete Betrag ist ungültig.')
        return
      }

      (buchungZumBearbeiten ? onAktualisieren : onHinzufuegen)({
        typ,
        beschreibung: text,
        betragCent,
        rhythmus,
        waehrung,
        ursprungsBetragCent,
        wechselkurs,
        kursDatum,
        kursQuelle: waehrung === 'CHF' ? 'EZB' : null,
      })

      setHinweis(buchungZumBearbeiten
         ? 'Buchung erfolgreich aktualisiert.'
         : waehrung === 'CHF'
         ? `Umrechnung: ${formatiereEuro(betragCent)} · EZB-Kurs vom ${formatKursdatum(kursDatum)}.`
         : 'Buchung erfolgreich hinzugefügt.')

      setBeschreibung('')
      setBetrag('')
      setTyp('')
      setWaehrung('EUR')
      setRhythmus('monatlich')

    } catch {
      setFehler('CHF-Umrechnung nicht möglich. Prüfe deine Internetverbindung und versuche es erneut.')
    } finally {
      setWirdGespeichert(false)
    }
  }

  return (
    <section className="cb-panel cb-panel-formular" aria-labelledby="cb-formular-titel">
      <div className="cb-panel-title-mit-icon">
        <span className="cb-title-icon"><Icon name="plus" size={21}/></span>
        <h2 id="cb-formular-titel">{buchungZumBearbeiten ? 'Buchung bearbeiten' : 'Neue Buchung'}</h2>
      </div>

      <form className="cb-formular" onSubmit={formularAbsenden} noValidate>
        <div className="cb-typ-zeile" role="group" aria-label="Art der Buchung">
          <span>Art</span>
          <button type="button" className={typ === 'ausgabe' ? 'ausgewaehlt' : ''} aria-pressed={typ === 'ausgabe'} onClick={() => setTyp('ausgabe')}>Ausgabe</button>
          <button type="button" className={typ === 'einnahme' ? 'ausgewaehlt' : ''} aria-pressed={typ === 'einnahme'} onClick={() => setTyp('einnahme')}>Einnahme</button>
        </div>
        <div className="cb-feld">
          <label htmlFor="cb-beschreibung">Beschreibung</label>
          <input id="cb-beschreibung" type="text" maxLength={60} value={beschreibung} onChange={(e) => setBeschreibung(e.target.value)} placeholder="z. B. Miete, Netflix, Vergütung" />
        </div>
        <div className="cb-feld-raster">
          <div className="cb-feld">
            <label htmlFor="cb-betrag">Betrag</label>
            <input id="cb-betrag" type="text" inputMode="decimal" value={betrag} onChange={(e) => setBetrag(e.target.value)} placeholder="z. B. 100,00" />
          </div>
          <div className="cb-feld">
            <label htmlFor="cb-waehrung">Währung</label>
            <select id="cb-waehrung" value={waehrung} onChange={(e) => setWaehrung(e.target.value)}>
              <option value="EUR">EUR</option>
              <option value="CHF">CHF</option>
            </select>
          </div>
          <div className="cb-feld">
            <label htmlFor="cb-rhythmus">Rhythmus</label>
            <select id="cb-rhythmus" value={rhythmus} onChange={(e) => setRhythmus(e.target.value)}>
              <option value="einmalig">Einmalig</option>
              <option value="monatlich">Monatlich</option>
              <option value="vierteljaehrlich">Vierteljährlich</option>
              <option value="jaehrlich">Jährlich</option>
            </select>
          </div>
        </div>
        {fehler && <p className="cb-formular-meldung cb-formular-fehler" role="alert">{fehler}</p>}
        {hinweis && <p className="cb-formular-meldung cb-formular-erfolg" role="status">{hinweis}</p>}
        {buchungZumBearbeiten && (
          <button type="button" className="cb-knopf-umriss" onClick={bearbeitungAbbrechen} disabled={wirdGespeichert}>
            Abbrechen
          </button>
        )}

        <button className="cb-knopf-mint cb-formular-submit" type="submit" disabled={wirdGespeichert}>
          <Icon name={buchungZumBearbeiten ? 'bearbeiten' : 'plus'} size={23}/>{wirdGespeichert ? 'Wird gespeichert …' : buchungZumBearbeiten ? 'Änderungen speichern' : 'Buchung hinzufügen'}
        </button>
      </form>
    </section>
  )
}

export default BuchungsFormular
