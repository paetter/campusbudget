import { useState } from 'react'
import BuchungsFormular from '../komponenten/BuchungsFormular.jsx'
import BuchungsListe from '../komponenten/BuchungsListe.jsx'
import BudgetUebersicht from '../komponenten/BudgetUebersicht.jsx'
import Icon from '../komponenten/Icons.jsx'
import { summeFuerTyp } from '../hilfen/budget.js'
import '../dashboard.css'

function BudgetSeite({ buchungen, onHinzufuegen, onLoeschen, onAktualisieren }) {
  const [formularVersion, setFormularVersion] = useState(0)
  const [buchungZumBearbeiten, setBuchungZumBearbeiten] = useState(null)
  const einnahmenCent = summeFuerTyp(buchungen, 'einnahme')
  const ausgabenCent = summeFuerTyp(buchungen, 'ausgabe')
  const saldoCent = einnahmenCent - ausgabenCent

  return (
    <main className="cb-seiteninhalt cb-budgetseite">
      <header className="cb-budget-kopf">
        <div>
          <h1>Monatsplanung</h1>
          <p>Einnahmen, Ausgaben und dein geplanter Rest – kompakt und aktuell.</p>
        </div>
        <div className="cb-zeitraum" tabIndex={0} data-hinweis="Demnächst mit Jahresübersicht!">
          <Icon name="kalender" size={20}/> Monatsdurchschnitt
        </div>
      </header>

      <BudgetUebersicht
        buchungen={buchungen}
        einnahmenCent={einnahmenCent}
        ausgabenCent={ausgabenCent}
        saldoCent={saldoCent}
      />

      <div className="cb-zweier-raster cb-unten">
        <BuchungsFormular
          key={formularVersion}
          onHinzufuegen={onHinzufuegen}
          buchungZumBearbeiten={buchungZumBearbeiten}
          onAktualisieren={(daten) => {
            onAktualisieren(buchungZumBearbeiten.id, daten)
            setBuchungZumBearbeiten(null)
          }}
          onAbbrechen={() => setBuchungZumBearbeiten(null)}
        />
        <BuchungsListe
          buchungen={buchungen}
          onLoeschen={(id) => {
            onLoeschen(id)
            if (buchungZumBearbeiten?.id === id) {
              setBuchungZumBearbeiten(null)
              // Durch den neuen key wird das Formular nach dem Löschen zurückgesetzt.
              setFormularVersion((nummer) => nummer + 1)
            }
          }}
          onBearbeiten={setBuchungZumBearbeiten}
        />
      </div>

      <p className="cb-seitenhinweis">
        CampusBudget zeigt einen monatlichen Planungsdurchschnitt, keinen echten Kontostand.
        Einmalige Buchungen gelten für einen Planungsmonat. EZB-Referenzkurse können vom Bankkurs abweichen.
      </p>
    </main>
  )
}

export default BudgetSeite
