import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import PageHero from '../../components/PageHero'
import { conditions, etapesIUA, vagues } from '../../data/mobilite'
import { partenaires } from '../../data/partenairesIntl'

const domaines = ['Droit', 'Sciences Économiques', 'Administration des Affaires', 'Finance', 'Informatique', 'Ingénierie', 'Sciences Politiques', 'Études Internationales', 'Études du Développement', 'Communication', 'Géomatique', 'Gestion de Projet', 'Cinéma et Audiovisuel', 'Musique']

const aides = ['Bourses d’excellence', 'Bourses gouvernementales', 'Exonérations partielles ou totales des frais de scolarité', 'Aides au logement', 'Allocations de mobilité', 'Programmes de soutien aux étudiants internationaux']

const accompagnement = [
  { moment: 'Avant le départ', points: ['Orientation académique', 'Conseils sur le choix de la destination', 'Préparation des dossiers', 'Accompagnement aux démarches de visa'] },
  { moment: 'Pendant la mobilité', points: ['Suivi académique', 'Assistance administrative', 'Liaison avec l’université d’accueil'] },
  { moment: 'Au retour', points: ['Validation des crédits', 'Valorisation de l’expérience internationale', 'Accompagnement à l’insertion professionnelle'] },
]

const photos = [
  { src: '/assets/convention-uqtr.jpg', legende: 'Signature de la convention avec l’Université du Québec à Trois-Rivières, février 2026' },
  { src: '/assets/convention-isen-ouest.jpg', legende: 'Signature du partenariat avec l’ISEN Ouest' },
]

const demarchesPays = [
  { pays: 'France', etapes: ['Créer son dossier sur la plateforme Études en France (Campus France Côte d’Ivoire)', 'Choisir les formations et payer les frais Campus France', 'Passer l’entretien pédagogique', 'Après admission, demander le visa long séjour étudiant'], lien: 'https://www.cotedivoire.campusfrance.org', site: 'Campus France' },
  { pays: 'Canada', etapes: ['Obtenir l’admission d’un établissement d’enseignement désigné', 'Obtenir l’attestation provinciale (LAP), ou le CAQ au Québec, selon le programme', 'Réunir la preuve de fonds et demander le permis d’études en ligne', 'Faire la biométrie et la visite médicale'], lien: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/presenter-demande.html', site: 'Gouvernement du Canada' },
  { pays: 'Chine', etapes: ['Obtenir la lettre d’admission et le formulaire JW201 ou JW202', 'Faire l’examen médical demandé', 'Demander le visa X1 (plus de 180 jours) ou X2 (180 jours au plus)', 'Avec un visa X1, demander le titre de séjour dans les 30 jours après l’arrivée'], lien: 'https://www.campuschina.org', site: 'Campus China' },
]

function Bloc({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 text-2xl font-bold text-navy-900 font-display">{titre}</h2>
      {children}
    </section>
  )
}

const puces = 'list-disc pl-5 space-y-1.5 text-sm text-gray-700 marker:text-gold-500'

export default function ProceduresPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHero title="Étudier à l’international" subtitle="Étudiez dans les meilleures universités partenaires à travers le monde : Europe, Amérique du Nord, Asie, Afrique." badge="Programme de mobilité internationale" breadcrumbs={[{ label: 'International', href: '/international' }, { label: 'Procédures' }]} bgImage="/assets/amphi-2.jpg" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-16">
        <section className="grid items-start gap-8 md:grid-cols-2">
          <div className="space-y-4 text-base leading-relaxed text-gray-700">
            <p>Dans le cadre de sa politique d’ouverture internationale, l’Institut Universitaire d’Abidjan (IUA) met à la disposition de ses étudiants un programme de mobilité académique leur permettant de poursuivre une partie de leurs études dans des universités partenaires de renom en Europe, en Amérique du Nord et en Asie.</p>
            <p>Ce programme vise à favoriser l’excellence académique, l’ouverture interculturelle, le développement des compétences professionnelles et l’employabilité internationale des étudiants de l’IUA.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {photos.map((p) => (
              <figure key={p.src}>
                <img src={p.src} alt={p.legende} loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover" />
                <figcaption className="mt-2 text-xs text-gray-600">{p.legende}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Bloc titre="Domaines couverts">
          <ul className="flex flex-wrap gap-2">
            {domaines.map((d) => <li key={d} className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-navy-900">{d}</li>)}
          </ul>
        </Bloc>

        <Bloc titre="Niveaux et durée">
          <dl className="grid gap-6 text-sm text-gray-700 sm:grid-cols-2">
            <div><dt className="mb-1 font-bold text-navy-900">Niveaux concernés</dt><dd>Licence et Master, selon les accords conclus avec les universités partenaires.</dd></div>
            <div><dt className="mb-1 font-bold text-navy-900">Durée</dt><dd>Les programmes d’échange peuvent être semestriels ou annuels.</dd></div>
          </dl>
        </Bloc>

        <Bloc titre="Conditions d’éligibilité">
          <p className="mb-4 text-sm text-gray-700">Pour candidater à un programme de mobilité internationale, l’étudiant doit :</p>
          <ul className="space-y-3 text-sm text-gray-800">
            {conditions.map((c) => <li key={c} className="flex items-start gap-3"><Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-600" />{c}</li>)}
          </ul>
        </Bloc>

        <Bloc titre="Procédure de candidature">
          <ol className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
            {etapesIUA.map((e, i) => (
              <li key={e.titre} className="flex gap-4 p-5 sm:p-6">
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 font-bold text-gold-400">{i + 1}</span>
                <div>
                  <h3 className="mb-1 font-bold text-navy-900">{e.titre}</h3>
                  <p className="text-sm text-gray-700">{e.texte}</p>
                  {e.pieces && <ul className={`${puces} mt-3`}>{e.pieces.map((p) => <li key={p}>{p}</li>)}</ul>}
                </div>
              </li>
            ))}
          </ol>
        </Bloc>

        <Bloc titre="Calendrier des candidatures">
          <div className="grid gap-4 sm:grid-cols-2">
            {vagues.map((v) => (
              <div key={v.nom} className="rounded-2xl bg-navy-900 p-6 text-white">
                <h3 className="text-sm font-medium text-gray-200">{v.nom}</h3>
                <p className="mt-1 text-2xl font-bold text-gold-400 font-display">{v.periode}</p>
                <p className="mt-1 text-sm">{v.semestre}</p>
              </div>
            ))}
          </div>
        </Bloc>

        <Bloc titre="Universités et pays partenaires">
          <div className="gap-8 sm:columns-2 lg:columns-3">
            {partenaires.map(([pays, liste]) => (
              <div key={pays} className="mb-6 break-inside-avoid">
                <h3 className="mb-2 font-bold text-navy-900">{pays}</h3>
                <ul className="space-y-1 text-sm text-gray-700">{liste.map((u) => <li key={u}>{u}</li>)}</ul>
              </div>
            ))}
          </div>
        </Bloc>

        <Bloc titre="Frais, bourses et aides financières">
          <p className="mb-4 text-sm text-gray-700">Selon les universités partenaires et les programmes concernés, les étudiants peuvent bénéficier de :</p>
          <ul className={puces}>{aides.map((a) => <li key={a}>{a}</li>)}</ul>
          <p className="mt-4 text-sm text-gray-700">Le Service de Mobilité Internationale accompagne les étudiants dans la recherche et le montage des dossiers de financement.</p>
        </Bloc>

        <Bloc titre="Accompagnement proposé par l’IUA">
          <p className="mb-5 text-sm text-gray-700">L’IUA met à disposition un accompagnement complet avant, pendant et après la mobilité.</p>
          <div className="grid gap-8 md:grid-cols-3">
            {accompagnement.map((a) => (
              <div key={a.moment} className="border-t-2 border-gold-500 pt-4">
                <h3 className="mb-3 font-bold text-navy-900">{a.moment}</h3>
                <ul className={puces}>{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </Bloc>

        <Bloc titre="Démarches de visa par pays">
          <div className="grid gap-6 md:grid-cols-3">
            {demarchesPays.map((p) => (
              <div key={p.pays} className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="mb-3 text-lg font-bold text-navy-900">{p.pays}</h3>
                <ol className="list-decimal space-y-2 pl-5 text-sm text-gray-700">{p.etapes.map((e) => <li key={e}>{e}</li>)}</ol>
                <a href={p.lien} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-bold text-navy-900 underline">{p.site}</a>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-600">Les règles de visa changent : vérifiez toujours auprès de l’organisme officiel du pays.</p>
        </Bloc>

        <section className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
          <h2 className="text-2xl font-bold font-display">Contacts</h2>
          <p className="mt-2 text-sm text-gray-200">Service de Mobilité, de Partenariats et des Bourses, Institut Universitaire d’Abidjan (IUA)</p>
          <dl className="mt-6 grid gap-6 text-sm md:grid-cols-3">
            <div><dt className="mb-1 font-bold text-gold-400">Adresse</dt><dd>Campus de l’IUA (Siège), Angré 7e Tranche, carrefour Cascades, Abidjan, Côte d’Ivoire</dd></div>
            <div><dt className="mb-1 font-bold text-gold-400">E-mail</dt><dd><a href="mailto:jean.amon@iua.ci" className="underline">jean.amon@iua.ci</a></dd></div>
            <div><dt className="mb-1 font-bold text-gold-400">Téléphone</dt><dd className="space-y-1"><a href="tel:+2252722422265" className="block underline">+225 27 22 42 22 65</a><a href="tel:+2250708901345" className="block underline">+225 07 08 90 13 45</a></dd></div>
          </dl>
        </section>
      </div>
    </div>
  )
}
