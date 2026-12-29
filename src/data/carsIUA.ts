// Cars de l'IUA : une fiche par car, arrêts dans l'ordre du trajet du matin.
// Pour ajouter, retirer ou corriger un arrêt, modifiez simplement la liste.
export interface CarIUA {
  numero: number
  /** Zone desservie, affichée en titre */
  zone: string
  /** Précision sur l'itinéraire (pont emprunté…) */
  via?: string
  /** Arrêts où l'étudiant monte dans le car */
  arrets: string[]
  /** Sites IUA où le car dépose les étudiants, dans l'ordre */
  sites: string[]
}

export const carsIUA: CarIUA[] = [
  {
    numero: 1,
    zone: 'Yopougon',
    via: '1er pont',
    arrets: ['Niangon Texaco', 'Saint Pierre', 'Akadjoba', 'Palais de Justice', 'Saguidiba', 'Commissariat du 16ème arrondissement', 'Score', 'William Ponty', 'Maria Yop Marie', 'Complexe', 'Bel Air', 'Institut des Aveugles', 'Sable'],
    sites: ['IUA Corniche', 'IUA Siège', 'IUA Zinsou', 'IUA Bluetooth', 'IUA Bonoumin'],
  },
  {
    numero: 2,
    zone: 'Yopougon',
    via: '2ème pont',
    arrets: ['Académie', 'Jatak', 'Lokoua', 'Carrefour à droite', 'Centre Social', 'Terminus 27', 'Saint Pierre', 'Akadjoba', 'Palais', 'Kouté', 'Camp Militaire', 'Rond-Point Ghandi', 'Sapeurs-Pompiers', 'Nouveaux Bureaux', 'Complexe', 'Bel Air', 'Institut des Aveugles', 'Autoroute du Nord'],
    sites: ['IUA Corniche', 'IUA Siège', 'IUA Zinsou', 'IUA Bluetooth', 'IUA Bonoumin'],
  },
  {
    numero: 3,
    zone: 'Bingerville',
    arrets: ['Nouvelle gare', 'SICOGI', 'Saint Marc', 'Lycée Garçons', 'Station', 'CIE', 'Free World (après le feu tricolore)', 'Carrefour Adama', 'Feh Késsé', 'Panneau Orange', 'Jules Verne', 'Nouveau Goudron', 'Playce', 'Faya', 'Nouveau Camp (station Total)', 'Palmeraie (pharmacie du Bonheur)'],
    sites: ['IUA Bonoumin', 'IUA Bluetooth', 'IUA Zinsou', 'IUA Siège', 'IUA Corniche'],
  },
  {
    numero: 4,
    zone: 'Yopougon',
    via: '2ème pont',
    arrets: ['Lubafrique', 'Niangon Nord', 'Paroisse Sainte Rita', 'Mairie annexe', 'Pharmacie Boby', 'Petro Ivoire', 'SICOGI Magasin', 'Pharmacie du marché', 'Pâtisserie', 'Score', 'Ancien lavage', 'Saint André', 'Keneya', 'Figayo', 'Église Kabadougou', 'Siporex', 'Autoroute du Nord'],
    sites: ['IUA Corniche', 'IUA Siège', 'IUA Zinsou', 'IUA Bluetooth', 'IUA Bonoumin'],
  },
  {
    numero: 5,
    zone: 'Yopougon',
    via: '3ème pont',
    // Correction manuscrite : « Station Petro Ivoire » et « Carrefour Sorbonne » supprimés,
    // remplacés par « Station Total Guichardin » et « Coopec ».
    arrets: ['Pharmacie du Cénacle', 'CHU', 'Cité Mamie Adjoua', 'Pharmacie Mamie Adjoua', 'Rond-Point', 'Carrefour Oasis', 'Station Total Guichardin', 'Coopec', 'Canaris', 'Antenne Maroc', 'Mosquée Maroc', 'Hôtel Kimi', 'Carrefour Obama', 'CIE', 'Pâtisserie', 'Résidence George Colette', 'Carrefour Niangon', 'Pharmacie Port-Bouët 2', 'Carrefour Zone', 'BAE', 'Autoroute du Nord'],
    sites: ['IUA Corniche', 'IUA Siège', 'IUA Zinsou', 'IUA Bluetooth', 'IUA Bonoumin'],
  },
  {
    numero: 6,
    zone: 'Adjouffou – Port-Bouët – Treichville',
    arrets: ['Station Texaco', 'Rond-Point de l’Hôpital Général', 'Moossou', 'NSA Hôtel', 'Robert Léon', 'UIGB', 'Lavage', 'Maison Jaune', 'Carrefour Roi', 'Rosier', 'Gonzague', 'Corridor', 'Pharmacie des plages', 'Carrefour Aéroport', 'Pharmacie Malone', 'Centre Pilote', 'Vridi Cité', 'Carrefour Biétry', 'Camp commando', 'Grand carrefour de Koumassi', 'ORCA', 'Grand carrefour de Marcory', 'Treichville Gare de Bassam', 'Église Notre Dame', 'Nanan Yamousso', 'Plateau boulevard', 'Boulevard Latrille'],
    sites: ['IUA Corniche', 'IUA Zinsou', 'IUA Bluetooth', 'IUA Bonoumin'],
  },
  {
    numero: 7,
    zone: 'Koumassi – Marcory',
    // « Pharmacie Prodomo » et « Insha Allah » sont barrés d'une croix sur le document : non repris.
    arrets: ['Pharmacie Bethany', 'Soweto', 'Terminus 45', 'Pharmacie Fanny', 'Kahira', 'Grand marché (Marcory)', 'Petit marché (Marcory)'],
    sites: ['IUA Corniche', 'IUA Zinsou', 'IUA Bluetooth', 'IUA Bonoumin'],
  },
  {
    numero: 8,
    zone: 'Abobo',
    arrets: ['Grand carrefour N’Dotré', 'Carrefour Diallo', 'Carrefour AGRIPPAC', 'Carrefour Dépôt 9', 'Marché de nuit', 'Mosquée Blanche', 'Rond-Point Gendarmerie', 'CMA Abobo', 'Ciné Coul', 'Rond-Point Samaké', 'Carrefour Angré'],
    sites: ['IUA Bluetooth', 'IUA Zinsou', 'IUA Siège', 'IUA Corniche'],
  },
  {
    numero: 9,
    zone: 'Grand-Bassam',
    arrets: ['Rond-Point Grand Marché', 'VETECO', 'Carrefour N’Guessan', 'Carrefour Château (Petit Marché)', 'Carrefour Ahoussi', 'Grand Carrefour Moossou', 'Pharmacie Eunice', 'Edoukou Miezan', 'Escale', 'Université Américaine', 'Ancienne Gendarmerie', 'Bon Berger', 'Maison Jaune', 'Citydia', 'Mak Mirmont (carrefour Château)', 'Carrefour Roi', 'Rosiers 1, 2, 3, 4', 'Modeste Nouveau Goudron', 'Lavage nouveau goudron', 'Carrefour Modeste', 'Station ORYX', 'Carrefour Chinois', 'Carrefour Oilibya', 'Vision Future', 'Maison Blanche', 'Afriquia 1', 'Rond-Point Anani'],
    sites: ['IUA Corniche', 'IUA Zinsou', 'IUA Bluetooth', 'IUA Bonoumin'],
  },
]
