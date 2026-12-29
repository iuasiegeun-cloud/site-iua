import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plane,
  GraduationCap,
  Globe2,
  CheckCircle2,
  FileCheck,
  Calendar,
  ArrowRight,
  HelpCircle,
  Building,
} from 'lucide-react'
import PageHero from '../../components/PageHero'
import { conditions, etapesIUA, vagues } from '../../data/mobilite'
import { partenaires } from '../../data/partenairesIntl'

export default function MobilitePage() {
  const [activeTab, setActiveTab] = useState<'conditions' | 'etapes' | 'destinations'>('conditions')

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHero
        title="Programme de Mobilité Internationale"
        subtitle="Poursuivez une partie de vos études dans une université partenaire en Europe, en Amérique du Nord, en Asie ou en Afrique."
        badge="Mobilité & Échanges"
        breadcrumbs={[
          { label: 'International', href: '/international' },
          { label: 'Mobilité Internationale' },
        ]}
        bgImage="/assets/graduation-1.jpg"
      />

      {/* Navigation tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-20 z-20 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-2 sm:gap-6 py-3">
            <button
              onClick={() => setActiveTab('conditions')}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'conditions'
                  ? 'bg-navy-900 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Critères d'Éligibilité
            </button>
            <button
              onClick={() => setActiveTab('etapes')}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'etapes'
                  ? 'bg-navy-900 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Étapes de la Procédure
            </button>
            <button
              onClick={() => setActiveTab('destinations')}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'destinations'
                  ? 'bg-navy-900 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Destinations & Universités
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {activeTab === 'conditions' && (
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-700 flex items-center justify-center">
                  <FileCheck size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-900 font-display">
                    Conditions pour Candidater à la Mobilité
                  </h3>
                  <p className="text-xs text-gray-500">Pour candidater, l’étudiant doit :</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {conditions.map((crit, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 bg-gray-50 rounded-xl border border-gray-100 text-xs sm:text-sm text-gray-800">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{crit}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-navy-50 rounded-2xl border border-navy-100 flex items-start gap-3 text-xs text-navy-900">
                <HelpCircle size={18} className="text-navy-900 shrink-0 mt-0.5" />
                <div>
                  <strong>Calendrier des candidatures :</strong>
                  <ul className="mt-1 space-y-1">
                    {vagues.map((v) => (
                      <li key={v.nom}>{v.nom} : <strong>{v.periode.toLowerCase()}</strong> ({v.semestre})</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'etapes' && (
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <h3 className="text-2xl font-bold text-navy-900 font-display">
                  Parcours de Candidature & Accompagnement
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  L'IUA vous guide pas-à-pas jusqu'à votre arrivée dans votre université d'accueil.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {etapesIUA.map((st, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-2xl font-black text-gold-500 font-display">{idx + 1}</span>
                      <h4 className="text-base font-bold text-navy-900 mt-2 mb-2 font-display">{st.titre}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">{st.texte}</p>
                      {st.pieces && (
                        <ul className="mt-2 list-disc pl-4 space-y-1 text-xs text-gray-600">
                          {st.pieces.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'destinations' && (
            <div className="space-y-8">
              {partenaires.map(([pays, unis]) => (
                <div key={pays} className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                    <Building className="text-navy-900" size={24} />
                    <h3 className="text-xl font-bold text-navy-900 font-display">
                      Accords Partenaires — {pays}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {unis.map((u) => (
                      <div key={u} className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                        <h4 className="font-bold text-sm text-navy-900">{u}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Help */}
      <section className="py-12 bg-navy-900 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h3 className="text-2xl font-bold font-display mb-3">
            Vous avez un projet d'études à l'international ?
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm max-w-xl mx-auto mb-6">
            Contactez le Service de Mobilité Internationale de l'IUA pour identifier le programme adapté à votre projet.
          </p>
          <Link
            to="/international/procedures"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs rounded-xl shadow-lg transition-colors"
          >
            <span>Voir la procédure complète et les contacts</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  )
}
