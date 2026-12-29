import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bus, ChevronDown, GraduationCap, Search } from 'lucide-react'
import PageHero from '../../components/PageHero'
import { carsIUA } from '../../data/carsIUA'

/** Ignore accents, majuscules, tirets et apostrophes : « port bouet » trouve « Port-Bouët ». */
const normaliser = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

export default function TransportIUAPage() {
  const [recherche, setRecherche] = useState('')
  const [ouverts, setOuverts] = useState<number[]>([])

  const q = normaliser(recherche)
  const correspond = (texte: string) => q !== '' && normaliser(texte).includes(q)

  const resultats = carsIUA.filter(
    (c) => q === '' || correspond(`Car ${c.numero}`) || correspond(`${c.zone} ${c.via ?? ''}`) || c.arrets.some(correspond) || c.sites.some(correspond),
  )

  const basculer = (numero: number) =>
    setOuverts((o) => (o.includes(numero) ? o.filter((n) => n !== numero) : [...o, numero]))

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHero title="Les cars de l’IUA" subtitle={`${carsIUA.length} cars relient les quartiers d’Abidjan, Bingerville et Grand-Bassam aux sites de l’IUA. Trouvez celui qui passe près de chez vous.`} badge="IUA" breadcrumbs={[{ label: 'Vie de campus', href: '/vie-campus' }, { label: 'Transport' }]} bgImage="/assets/amphi-2.jpg" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <section>
          <label htmlFor="recherche-arret" className="block text-lg font-bold text-navy-900 font-display mb-3">
            Quel est votre quartier ou votre arrêt&nbsp;?
          </label>
          <div className="relative">
            <Search size={20} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              id="recherche-arret"
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Ex. : Siporex, Abobo, Koumassi"
              className="w-full rounded-xl border border-gray-300 bg-white py-3.5 pl-12 pr-4 text-base text-navy-900 placeholder:text-gray-500"
            />
          </div>
          <p role="status" className="mt-3 text-sm text-gray-600">
            {q === ''
              ? 'Touchez un car pour voir tous ses arrêts, dans l’ordre de passage vers l’IUA.'
              : resultats.length === 0
                ? 'Aucun car trouvé. Essayez le nom de votre commune ou d’un lieu connu proche de chez vous.'
                : `${resultats.length} car${resultats.length > 1 ? 's' : ''} pour « ${recherche.trim()} »`}
          </p>
        </section>

        <ul className="space-y-4">
          {resultats.map((c) => {
            const ouvert = q !== '' || ouverts.includes(c.numero)
            const entete = (
              <>
                <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-navy-900 text-white">
                  <span className="text-xs leading-none">Car</span>
                  <span className="text-2xl font-bold leading-tight text-gold-400">{c.numero}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold text-navy-900 font-display">
                    {c.zone}
                    {c.via && <span className="font-medium text-gray-600"> par le {c.via}</span>}
                  </span>
                  <span className="mt-0.5 block text-sm text-gray-600">
                    Départ : {c.arrets[0]}, {c.arrets.length} arrêts avant l’IUA
                  </span>
                </span>
              </>
            )
            return (
              <li key={c.numero} className="rounded-2xl border border-gray-200 bg-white">
                <h2>
                  {q === '' ? (
                    <button type="button" onClick={() => basculer(c.numero)} aria-expanded={ouvert} aria-controls={`car-${c.numero}`} className="flex w-full items-center gap-4 p-4 sm:p-5 text-left">
                      {entete}
                      <ChevronDown size={22} aria-hidden="true" className={`shrink-0 text-navy-900 transition-transform ${ouvert ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <span className="flex items-center gap-4 p-4 sm:p-5">{entete}</span>
                  )}
                </h2>

                <div id={`car-${c.numero}`} hidden={!ouvert} className="border-t border-gray-200 p-4 sm:p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-bold text-navy-900"><Bus size={18} aria-hidden="true" /> Où monter dans le car</h3>
                  <ol className="gap-x-8 sm:columns-2 lg:columns-3">
                    {c.arrets.map((a, i) => (
                      <li key={a} className="flex break-inside-avoid items-start gap-3 py-1.5 text-sm text-gray-800">
                        <span className="w-6 shrink-0 text-right font-semibold tabular-nums text-gray-500">{i + 1}.</span>
                        <span className={correspond(a) ? 'rounded bg-gold-200 px-1 font-bold text-navy-900' : ''}>{a}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-6 rounded-xl bg-navy-50 p-4">
                    <h3 className="mb-3 flex items-center gap-2 font-bold text-navy-900"><GraduationCap size={18} aria-hidden="true" /> Où le car dépose les étudiants</h3>
                    <ol className="flex flex-wrap gap-2">
                      {c.sites.map((s, i) => (
                        <li key={s} className={`rounded-lg border border-navy-200 px-3 py-1.5 text-sm font-semibold text-navy-900 ${correspond(s) ? 'bg-gold-200' : 'bg-white'}`}>{i + 1}. {s}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <section className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
          <h2 className="text-lg font-bold font-display">Horaires, tarifs et inscription</h2>
          <p className="mt-2 text-sm text-gray-200">Pour connaître l’heure de passage à votre arrêt et le tarif, contactez l’IUA.</p>
          <Link to="/contact" className="mt-4 inline-flex rounded-xl bg-gold-400 px-6 py-3 text-sm font-bold text-navy-900">Contacter l’IUA</Link>
        </section>

        <p className="text-sm text-gray-600">Aucun car IUA près de chez vous ? <Link to="/international/transport" className="font-bold text-navy-900 underline">Voir les transports à Abidjan</Link>.</p>
      </div>
    </div>
  )
}
