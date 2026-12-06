// Frankfurter liefert hier ausschließlich EZB-Referenzkurse.
// Die API benötigt keinen Schlüssel und ist kein Ersatz für einen Bankkurs.
export async function holeChfEuroKurs() {
  const antwort = await fetch('https://api.frankfurter.dev/v2/rate/CHF/EUR?providers=ECB')

  if (!antwort.ok) {
    throw new Error('Der Wechselkursdienst ist momentan nicht erreichbar.')
  }

  const daten = await antwort.json()

  if (
    daten.base !== 'CHF' ||
    daten.quote !== 'EUR' ||
    !Number.isFinite(daten.rate) ||
    daten.rate <= 0 ||
    typeof daten.date !== 'string'
  ) {
    throw new Error('Der Wechselkursdienst hat ungültige Daten geliefert.')
  }

  return { kurs: daten.rate, datum: daten.date }
}
