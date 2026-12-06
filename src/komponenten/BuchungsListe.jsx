import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'
import { formatiereChf, formatiereEuro, formatKursdatum, monatsanteilBerechnen, rhythmusNamen } from '../hilfen/budget.js'

function BuchungsListe({ buchungen, onLoeschen, onBearbeiten }) {
  const [filter, setFilter] = useState('alle')
  const [menueId, setMenueId] = useState(null)

  // Der Filter verändert nur die Anzeige, nicht die gespeicherten Buchungen.
  const gefilterte = buchungen.filter((buchung) => {
    if (filter === 'alle') return true
    if (filter === 'einnahme' || filter === 'ausgabe') {
      return buchung.typ === filter
    }
    return buchung.rhythmus === filter
  })

  useEffect(() => {
    function klickAusserhalb(event) {
      if (!event.target.closest('.cb-transaktion-menue')) {
        setMenueId(null)
      }
    }
    document.addEventListener('click', klickAusserhalb)
    return () => document.removeEventListener('click', klickAusserhalb)
  }, [])

  return (
    <section className="cb-panel cb-panel-liste" aria-labelledby="cb-liste-titel">
      <div className="cb-listen-kopf">
        <div className="cb-panel-title-mit-icon">
          <h2 id="cb-liste-titel">Deine Buchungen</h2>
          <span className="cb-title-icon"><Icon name="liste" size={21}/></span>
        </div>
        <div className="cb-liste-filter">
          <label className="sr-only" htmlFor="cb-filter">Buchungen filtern</label>
          <select id="cb-filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="alle">Alle Buchungen</option>
            <option value="einnahme">Einnahmen</option>
            <option value="ausgabe">Ausgaben</option>
            <option value="monatlich">Monatlich</option>
            <option value="vierteljaehrlich">Vierteljährlich</option>
            <option value="jaehrlich">Jährlich</option>
            <option value="einmalig">Einmalig</option>
          </select>
        </div>
      </div>

      {gefilterte.length === 0 ? (
        <div className="cb-liste-leer">
          <Icon name="liste" size={30}/>
          <strong>Keine passenden Buchungen</strong>
          <p>Trage eine Einnahme oder Ausgabe ein oder ändere den Filter.</p>
        </div>
      ) : (
        <ul className="cb-transaktionen">
          {gefilterte.map((buchung) => {
            const istEinnahme = buchung.typ === 'einnahme'
            const anteilCent = monatsanteilBerechnen(buchung)
            const istChf = buchung.waehrung === 'CHF'
              && Number.isSafeInteger(buchung.ursprungsBetragCent)
              && Number.isFinite(buchung.wechselkurs)
              && typeof buchung.kursDatum === 'string'
            return (
              <li className="cb-transaktion" key={buchung.id}>
                <div className={`cb-transaktion-icon ${istEinnahme ? 'cb-transaktion-einnahme' : 'cb-transaktion-ausgabe'}`}>
                  <Icon name={istEinnahme ? 'muenzen' : 'karte'} size={21}/>
                </div>
                <div className="cb-transaktion-inhalt">
                  <div className="cb-transaktion-haupt">
                    <strong>{buchung.beschreibung}</strong>
                    <span className={`cb-typ-chip ${istEinnahme ? 'cb-chip-plus' : 'cb-chip-minus'}`}>{istEinnahme ? 'Einnahme' : 'Ausgabe'}</span>
                  </div>
                  <p>
                    {rhythmusNamen[buchung.rhythmus] ?? 'Buchung'} · {istChf ? formatiereChf(buchung.ursprungsBetragCent) : formatiereEuro(buchung.betragCent)}
                    {['vierteljaehrlich', 'jaehrlich'].includes(buchung.rhythmus) && ` · ${formatiereEuro(anteilCent)} im Monat`}
                  </p>
                  {istChf && (
                    <p className="cb-chf-details">
                      1 CHF = {buchung.wechselkurs.toLocaleString('de-DE', { maximumFractionDigits: 6 })} EUR · Kursdatum {buchung.kursQuelle === 'EZB' ? 'EZB' : 'laut Datenquelle'} {formatKursdatum(buchung.kursDatum)}
                    </p>
                  )}
                </div>
                <strong className={`cb-transaktion-betrag ${istEinnahme ? 'cb-text-mint' : 'cb-text-koralle'}`}>
                  {istEinnahme ? '+' : '−'}{formatiereEuro(buchung.betragCent)}
                </strong>
                <div className="cb-transaktion-menue" onMouseLeave={() => setMenueId(null)}>
                  <button
                    type="button"
                    className="cb-menue-knopf"
                    aria-label={`Aktionen für ${buchung.beschreibung}`}
                    aria-expanded={menueId === buchung.id}
                    onClick={() => setMenueId(menueId === buchung.id ? null : buchung.id)}
                  >
                    <Icon name="punkte" size={20}/>
                  </button>
                  {menueId === buchung.id && (
                    <div className="cb-menue-popup">
                      <button type="button" onClick={() => { onBearbeiten(buchung); setMenueId(null) }}>
                        <Icon name="bearbeiten" size={16}/> Bearbeiten
                      </button>
                      <button type="button" onClick={() => { onLoeschen(buchung.id); setMenueId(null) }}>
                        <Icon name="loeschen" size={16}/> Löschen
                      </button>
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default BuchungsListe
