import Icon from './Icons.jsx'

// Dieselbe Sidebar wird auf Start- und Budgetseite verwendet.
function Seitenleiste({ seite, onStartseite, onBudget, onEinstellungen }) {
  return (
    <aside className="cb-sidebar" aria-label="Seitennavigation">
      <div>
        <div className="cb-sidebar-marke">
          <span className="cb-markenzeichen" aria-hidden="true"><i/><i/></span>
          <strong>CampusBudget</strong>
          <p>Dein Finanzplaner<br/>fürs Studium</p>
        </div>
        <nav className="cb-sidebar-navigation" aria-label="Hauptnavigation">
          <button type="button" className={`cb-nav-eintrag ${seite === 'start' ? 'ist-aktiv' : ''}`} onClick={onStartseite} aria-current={seite === 'start' ? 'page' : undefined}>
            <Icon name="haus" size={20}/> Übersicht
          </button>
          <button type="button" className={`cb-nav-eintrag ${seite === 'budget' ? 'ist-aktiv' : ''}`} onClick={onBudget} aria-current={seite === 'budget' ? 'page' : undefined}>
            <Icon name="diagramm" size={20}/> Budget
          </button>
          <button type="button" className="cb-nav-eintrag" onClick={onEinstellungen}>
            <Icon name="einstellungen" size={20}/> Einstellungen
          </button>
        </nav>
      </div>
      <div className="cb-sidebar-unten">
        <Icon name="akademisch" size={47}/>
        <p>Studium. Budget.<br/>Alles im Griff.</p>
      </div>
    </aside>
  )
}

export default Seitenleiste
