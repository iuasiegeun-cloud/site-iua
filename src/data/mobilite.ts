// Programme de mobilité : données communes aux pages Mobilité et Procédures.
export const conditions = [
  'Être régulièrement inscrit à l’IUA',
  'Avoir validé les prérequis académiques exigés par l’université d’accueil',
  'Présenter un bon dossier académique',
  'Démontrer sa motivation à travers une lettre de motivation',
  'Respecter les exigences linguistiques éventuelles du programme choisi',
]

export const etapesIUA: { titre: string; texte: string; pieces?: string[] }[] = [
  { titre: 'Information et orientation', texte: 'Prendre contact avec le Service de Mobilité Internationale afin d’identifier le programme correspondant à son projet académique.' },
  { titre: 'Constitution du dossier', texte: 'Le dossier comprend généralement :', pieces: ['Formulaire de candidature', 'Relevés de notes', 'Curriculum Vitae', 'Lettre de motivation', 'Copie du passeport ou de la pièce d’identité', 'Documents complémentaires demandés par l’université partenaire'] },
  { titre: 'Sélection et transmission', texte: 'Après validation par l’IUA, le dossier est transmis à l’université partenaire pour examen.' },
  { titre: 'Admission et préparation au départ', texte: 'Les étudiants admis bénéficient d’un accompagnement administratif et académique jusqu’à leur départ.' },
]

export const vagues = [
  { nom: 'Première vague', periode: 'Janvier à mars', semestre: '1er semestre universitaire' },
  { nom: 'Deuxième vague', periode: 'Juin à août', semestre: '2nd semestre universitaire' },
]
