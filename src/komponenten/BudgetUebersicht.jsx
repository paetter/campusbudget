import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'
import { formatiereEuro, formatKursdatum, monatsanteilBerechnen } from '../hilfen/budget.js'
import { holeChfEuroKurs } from '../hilfen/wechselkurs.js'

const rhythmusGruppen = [
  { id: 'monatlich', name: 'Aus monatlichen Kosten', farbe: '#7C68B8' },
  { id: 'vierteljaehrlich', name: 'Aus vierteljährlichen Kosten', farbe: '#9B7ED8' },
  { id: 'jaehrlich', name: 'Aus jährlichen Kosten', farbe: '#B59AE6' },
  { id: 'einmalig', name: 'Aus einmaligen Kosten', farbe: '#D0B8EE' },
]

function BudgetUebersicht({ buchungen, einnahmenCent, ausgabenCent, saldoCent }) {
  const [kursdaten, setKursdaten] = useState(null)
  const [kursFehler, setKursFehler] = useState(false)

  // Die Anzeige des Referenzkurses ist unabhängig von den gespeicherten Buchungen.
  useEffect(() => {
    let aktiv = true
    holeChfEuroKurs()
      .then((daten) => { if (aktiv) setKursdaten(daten) })
      .catch(() => { if (aktiv) setKursFehler(true) })
    return () => { aktiv = false }
  }, [])

  const quote = einnahmenCent > 0 ? (ausgabenCent / einnahmenCent) * 100 : null
  const quoteText = quote === null ? '–' : `${quote.toLocaleString('de-DE', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} %`

  // Wir gruppieren die monatlichen Ausgaben nach Zahlungsrhythmus.
  // Die Beträge und Prozentanteile bestimmen die Darstellung im Kreisdiagramm.
  const gruppen = rhythmusGruppen.map((gruppe) => {
    const betragCent = buchungen
      .filter((buchung) => buchung.typ === 'ausgabe' && buchung.rhythmus === gruppe.id)
      .reduce((summe, buchung) => summe + monatsanteilBerechnen(buchung), 0)
    const prozent = ausgabenCent > 0 ? (betragCent / ausgabenCent) * 100 : 0
    return { ...gruppe, betragCent, prozent }
  }).filter((gruppe) => gruppe.betragCent > 0)

  let bisher = 0
  const ringTeile = gruppen.map((gruppe) => {
    const start = bisher
    bisher += gruppe.prozent
    return `${gruppe.farbe} ${start}% ${bisher}%`
  })
  const ringFarbe = gruppen.length ? `conic-gradient(${ringTeile.join(', ')})` : '#2b3038'


  let status = 'neutral'
  let statusTitel = 'Deine Planung beginnt.'
  let statusText = 'Füge Einnahmen und Ausgaben hinzu, um deinen Budget-Check zu sehen.'

  if (einnahmenCent === 0 && ausgabenCent > 0) {
    status = 'warnung'
    statusTitel = 'Einnahmen fehlen.'
    statusText = 'Du hast Ausgaben erfasst, aber noch keine Einnahmen.'
  } else if (einnahmenCent > 0 && saldoCent < 0) {
    status = 'warnung'
    statusTitel = 'Dein Budget ist überplant.'
    statusText = 'Deine Ausgaben übersteigen deine Einnahmen!'
  } else if (einnahmenCent > 0 && quote >= 80) {
    status = 'knapp'
    statusTitel = 'Dein Budget wird knapp.'
    statusText = 'Behalte deine Ausgaben im Blick.'
  } else if (einnahmenCent > 0) {
    status = 'positiv'
    statusTitel = 'Du liegst im Plan.'
    statusText = 'Nach deinen Ausgaben bleiben dir genug übrig.'
  }

  return (
    <>
      <section className="cb-gesamtzahlen" aria-label="Geplante Monatsbilanz">
        <article className="cb-zahl">
          <span className="cb-zahl-icon cb-icon-mint"><Icon name="muenzen" size={28}/></span>
          <div className="cb-zahl-inhalt"><span>Einnahmen</span><strong>{formatiereEuro(einnahmenCent)}</strong></div>
          <div className="cb-zahl-linie cb-linie-mint" aria-hidden="true"/>
        </article>
        <article className="cb-zahl">
          <span className="cb-zahl-icon cb-icon-rot"><Icon name="karte" size={28}/></span>
          <div className="cb-zahl-inhalt"><span>Ausgaben</span><strong>{formatiereEuro(ausgabenCent)}</strong></div>
          <div className="cb-zahl-linie cb-linie-rot" aria-hidden="true"/>
        </article>
        <article className="cb-zahl">
          <span className="cb-zahl-icon cb-icon-mint"><Icon name="ebenen" size={28}/></span>
          <div className="cb-zahl-inhalt"><span>Geplanter Rest</span><strong className={saldoCent < 0 ? 'cb-text-koralle' : 'cb-text-mint'}>{formatiereEuro(saldoCent)}</strong></div>
          <div className="cb-zahl-linie cb-linie-mint" aria-hidden="true"/>
        </article>
      </section>

      <div className="cb-analyse-grid">
        <section className="cb-panel cb-panel-auswertung" aria-labelledby="cb-rhythmus-titel">
          <div className="cb-panel-ueberschrift">
            <h2 id="cb-rhythmus-titel">Deine monatlichen Ausgaben</h2>
          </div>
          {ausgabenCent > 0 ? (
            <div className="cb-ring-inhalt">
              <div
                className="cb-ring"
                style={{ background: ringFarbe }}
                role="img"
                aria-label="Ringdiagramm der Ausgabenanteile nach Zahlungsrhythmus"
              >
                <div className="cb-ring-mitte">
                  <strong>{formatiereEuro(ausgabenCent)}</strong><span>Gesamt</span>
                </div>
              </div>
              <div className="cb-rhythmus-legende">
                {gruppen.map((gruppe) => (
                  <div className="cb-legende-zeile" key={gruppe.id}>
                    <span className="cb-legende-punkt" style={{ backgroundColor: gruppe.farbe }} aria-hidden="true"/>
                    <span>{gruppe.name}</span>
                    <small>{Math.round(gruppe.prozent)} %</small>
                    <strong>{formatiereEuro(gruppe.betragCent)}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="cb-leertext"><Icon name="diagramm" size={28}/><p>Noch keine Ausgaben erfasst. Deine Ausgabenstruktur erscheint nach der ersten Buchung.</p></div>
          )}
        </section>

        <section className={`cb-panel cb-panel-check cb-status-${status}`} aria-labelledby="cb-check-titel">
          <div className="cb-panel-ueberschrift">
            <h2 id="cb-check-titel">Budget-Check</h2>
            <p>Wie viel deines Einkommens ist bereits eingeplant?</p>
          </div>
          <div className="cb-check-haupt">
            <div className="cb-quote"><strong>{quoteText}</strong><span>des Einkommens<br/>eingeplant</span></div>
            <div className="cb-check-aussage">
              <span className="cb-status-symbol"><Icon name={status === 'positiv' ? 'haken' : status === 'knapp' ? 'warndreieck' : status === 'warnung' ? 'ausrufezeichen' : 'info'} size={18}/></span>
              <div><h3>{statusTitel}</h3><p>{statusText}</p></div>
            </div>
          </div>
          <div className="cb-wechselkursstreifen">
            <div className="cb-wechselkurs-titel"><Icon name="wechsel" size={19}/> <b>CHF → EUR</b></div>
            <div className="cb-wechselkurs-info" aria-live="polite">
              {kursdaten
                ? `1 CHF = ${kursdaten.kurs.toLocaleString('de-DE', { maximumFractionDigits: 6 })} EUR · EZB ${formatKursdatum(kursdaten.datum)}`
                : kursFehler
                  ? 'Referenzkurs gerade nicht erreichbar'
                  : 'EZB-Referenzkurs wird geladen …'}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default BudgetUebersicht
