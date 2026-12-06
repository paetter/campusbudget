# CampusBudget

CampusBudget ist eine Single-Page-Application für die monatliche Finanzplanung im Studium.
Der Ursprungsgedanke war, vor dem Studium einen Einblick zu haben, ob man für ein Studium mit Schweizer Partnerunternehmen
genug Geld verdient, um alleine zu Wohnen.
Die Anwendung wurde mit React, JavaScript und CSS entwickelt.

## Starten

Voraussetzung: Node.js und npm.

```bash
npm install
npm run dev
```

Die lokale Adresse wird von Vite im Terminal angezeigt (meist `http://localhost:5173/`).

## Produktions-Build und Codeprüfung

```bash
npm run build
npm run lint
```

## Funktionen

- Informative Startseite mit Einstieg in die Finanzplanung
- Einnahmen und Ausgaben erfassen, bearbeiten, filtern und löschen
- Monatliche Durchschnittsberechnung für einmalige, monatliche, vierteljährliche und jährliche Zahlungen
- Darstellung der monatlichen Ausgaben als Ringdiagramm
- Regelbasierter Budget-Check
- CHF-/EUR-Umrechnung beim Speichern einer Buchung mit dem zuletzt verfügbaren EZB-Referenzkurs
- Speicherung von Originalbetrag, Referenzkurs und Kursdatum bei CHF-Buchungen
- Speicherung der Buchungen im `localStorage` des Browsers
- Beispieldaten über **Einstellungen** laden, sofern noch keine Buchungen vorhanden sind

## Wichtige Hinweise

Die Ergebnisse sind eine **Budgetplanung als Monatsdurchschnitt**, keine historische Monatsübersicht. Einmalige Zahlungen werden in einem Planungsmonat berücksichtigt. Die Anwendung besitzt keine Bankanbindung.

Die Umrechnung erfolgt über `https://api.frankfurter.dev/v2/rate/CHF/EUR?providers=ECB`. Für das Abrufen von Kursen ist eine Internetverbindung erforderlich; ein API-Schlüssel ist nicht notwendig. Die Kurse sind Referenzwerte und können vom tatsächlichen Kurs einer Bank abweichen. Gespeicherte CHF-Buchungen behalten bewusst den jeweils verwendeten Kurs und werden nicht automatisch neu berechnet.

Der Browser speichert Buchungen unter dem Schlüssel `campusbudget-buchungen-v1`. Daten in unterschiedlichen Browsern oder unter unterschiedlichen Localhost-Ports sind voneinander getrennt.

## Aufbau des Projekts

- `src/App.jsx` – Navigation, Zustand, Speicherung und Beispieldaten
- `src/komponenten/Seitenleiste.jsx` – gemeinsame Navigation für beide Seiten
- `src/seiten/Startseite.jsx` – informative Landing Page
- `src/seiten/BudgetSeite.jsx` – Zusammenstellung der Budgetseite
- `src/komponenten/BudgetUebersicht.jsx` – Einnahmen, Ausgaben, Ringdiagramm und Budget-Check
- `src/komponenten/BuchungsFormular.jsx` – Eingabe und Validierung von Buchungen
- `src/komponenten/BuchungsListe.jsx` – Buchungsliste, Filter, Bearbeiten und Löschen
- `src/komponenten/Icons.jsx` – einheitliche SVG-Symbole
- `src/hilfen/budget.js` – Berechnungen und Zahlenformatierung
- `src/hilfen/wechselkurs.js` – API-Abfrage und Prüfung der Antwort
- `src/App.css`, `src/dashboard.css`, `src/index.css` – Responsive Layout und Farben
- `public/studium-illustration.png` – grafisches Motiv der Landing Page
