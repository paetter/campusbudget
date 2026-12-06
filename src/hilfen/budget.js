const euroFormat = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
})

const chfFormat = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'CHF',
})

export const rhythmusNamen = {
  einmalig: 'Einmalig',
  monatlich: 'Monatlich',
  vierteljaehrlich: 'Vierteljährlich',
  jaehrlich: 'Jährlich',
}

// Für den Monatsdurchschnitt rechnen wir alle Zahlungsrhythmen auf einen Monat um.
// Einmalige Zahlungen zählen für einen Planungsmonat.
const monateProZahlung = {
  einmalig: 1,
  monatlich: 1,
  vierteljaehrlich: 3,
  jaehrlich: 12,
}

export function formatiereEuro(betragCent) {
  return euroFormat.format(betragCent / 100)
}

export function formatiereChf(betragCent) {
  return chfFormat.format(betragCent / 100)
}

export function monatsanteilBerechnen(buchung) {
  const monate = monateProZahlung[buchung.rhythmus] ?? 1
  return buchung.betragCent / monate
}

export function summeFuerTyp(buchungen, typ) {
  return buchungen
    .filter((buchung) => buchung.typ === typ)
    .reduce((summe, buchung) => summe + monatsanteilBerechnen(buchung), 0)
}

export function formatKursdatum(datum) {
  if (typeof datum !== 'string') return 'unbekannt'
  const [jahr, monat, tag] = datum.split('-')
  return jahr && monat && tag ? `${tag}.${monat}.${jahr}` : datum
}
