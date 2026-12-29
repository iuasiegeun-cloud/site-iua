import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero'

const procedures = [
  { pays: 'Avec l’IUA (tous pays)', etapes: ['S’informer auprès du Service de Mobilité Internationale', 'Déposer le dossier : formulaire, relevés de notes, CV, lettre de motivation, passeport ou pièce d’identité', 'Validation par l’IUA puis transmission à l’université d’accueil', 'Admission, visa et préparation du départ'], lien: 'https://www.iuaci.org/programme-de-mobilite-internationale/' },
  { pays: 'France', etapes: ['Créer son dossier sur la plateforme Études en France (Campus France Côte d’Ivoire)', 'Choisir les formations et payer les frais Campus France', 'Passer l’entretien pédagogique', 'Après admission, demander le visa long séjour étudiant'], lien: 'https://www.cotedivoire.campusfrance.org' },
  { pays: 'Canada', etapes: ['Obtenir l’admission d’un établissement d’enseignement désigné', 'Obtenir l’attestation provinciale (LAP), ou le CAQ au Québec, selon le programme', 'Réunir la preuve de fonds et demander le permis d’études en ligne', 'Faire la biométrie et la visite médicale'], lien: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/etudier-canada/permis-etudes/presenter-demande.html' },
  { pays: 'Chine', etapes: ['Obtenir la lettre d’admission et le formulaire JW201 ou JW202', 'Faire l’examen médical demandé', 'Demander le visa X1 (plus de 180 jours) ou X2 (180 jours au plus)', 'Avec un visa X1, demander le titre de séjour dans les 30 jours après l’arrivée'], lien: 'https://www.campuschina.org' },
]

export default function ProceduresPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHero title="Étudier à l’international" subtitle="Les étapes pour partir depuis l’IUA." badge="IUA" breadcrumbs={[{ label: 'International', href: '/international' }, { label: 'Procédures' }]} bgImage="/assets/amphi-2.jpg" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-12">
        {procedures.map((p) => (
          <section key={p.pays} className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200">
            <h2 className="text-xl font-bold text-navy-900 font-display mb-4">{p.pays}</h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">{p.etapes.map((e) => <li key={e}>{e}</li>)}</ol>
            <a href={p.lien} target="_blank" rel="noreferrer" className="inline-block mt-4 text-sm font-bold text-navy-900 underline">Site officiel</a>
          </section>
        ))}
        <p className="text-sm text-gray-600">Candidatures IUA : janvier à mars (1er semestre) et juin à août (2nd semestre). Les règles de visa changent : vérifiez sur le site officiel. Contact : <a className="underline" href="mailto:jean.amon@iua.ci">jean.amon@iua.ci</a>, +225 27 22 42 22 65.</p>
      </div>
    </div>
  )
}
