import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const distances = [
    {
      id: 'intime',
      name: 'Distance Intime',
      range: '0 - 45 cm',
      color: '#ef4444',
      description: 'La zone la plus personnelle et protégée',
      characteristics: [
        'Réservée aux personnes très proches (famille, partenaire)',
        'Contact physique possible et fréquent',
        'Partage d\'émotions intenses',
        'Violation perçue comme une agression',
        'Communication non-verbale dominante'
      ],
      examples: [
        'Câlins et embrassades',
        'Conversations intimes',
        'Soins médicaux',
        'Relations amoureuses',
        'Réconfort émotionnel'
      ],
      culturalNotes: 'Varie selon les cultures : plus réduite dans les pays nordiques, plus étendue dans les cultures méditerranéennes'
    },
    {
      id: 'personnelle',
      name: 'Distance Personnelle',
      range: '45 cm - 1,2 m',
      color: '#f59e0b',
      description: 'La zone des interactions amicales et familiales',
      characteristics: [
        'Interactions avec amis proches et famille',
        'Conversations personnelles possibles',
        'Contact visuel facile',
        'Gestes expressifs naturels',
        'Sentiment de confort et confiance'
      ],
      examples: [
        'Discussions entre amis',
        'Réunions familiales',
        'Conversations au restaurant',
        'Interactions sociales informelles',
        'Travail en petits groupes'
      ],
      culturalNotes: 'Distance standard pour les interactions sociales dans la plupart des cultures occidentales'
    },
    {
      id: 'sociale',
      name: 'Distance Sociale',
      range: '1,2 m - 3,6 m',
      color: '#3b82f6',
      description: 'La zone des interactions professionnelles et formelles',
      characteristics: [
        'Relations professionnelles et formelles',
        'Interactions avec connaissances',
        'Communication claire et structurée',
        'Respect des conventions sociales',
        'Maintien d\'une certaine formalité'
      ],
      examples: [
        'Réunions professionnelles',
        'Entretiens d\'embauche',
        'Interactions commerciales',
        'Consultations professionnelles',
        'Présentations en petit groupe'
      ],
      culturalNotes: 'Essentielle dans le monde professionnel, respectée universellement dans les contextes formels'
    },
    {
      id: 'publique',
      name: 'Distance Publique',
      range: '> 3,6 m',
      color: '#8b5cf6',
      description: 'La zone des interactions publiques et formelles',
      characteristics: [
        'Communication unidirectionnelle souvent',
        'Pas d\'interaction personnelle',
        'Voix amplifiée nécessaire',
        'Langage corporel exagéré',
        'Formalité maximale'
      ],
      examples: [
        'Conférences et présentations',
        'Discours publics',
        'Performances artistiques',
        'Enseignement en amphithéâtre',
        'Cérémonies officielles'
      ],
      culturalNotes: 'Distance universelle pour les événements publics, peu de variations culturelles'
    }
  ];

  const additionalConcepts = [
    {
      title: 'Proxémique',
      description: 'Science qui étudie l\'organisation de l\'espace dans les relations interpersonnelles',
      founder: 'Edward T. Hall (1966)',
      importance: 'Comprendre comment l\'espace influence la communication et les relations sociales'
    },
    {
      title: 'Facteurs Influençant les Distances',
      factors: [
        'Culture et origine géographique',
        'Genre et identité',
        'Âge et génération',
        'Statut social et hiérarchie',
        'Contexte situationnel',
        'État émotionnel',
        'Personnalité (introverti/extraverti)',
        'Expériences passées'
      ]
    },
    {
      title: 'Variations Culturelles',
      cultures: [
        { region: 'Amérique du Nord', distance: 'Grande', note: 'Valorisation de l\'espace personnel' },
        { region: 'Europe du Nord', distance: 'Très grande', note: 'Respect strict de l\'intimité' },
        { region: 'Europe du Sud', distance: 'Moyenne', note: 'Plus de proximité acceptée' },
        { region: 'Amérique Latine', distance: 'Petite', note: 'Contact physique fréquent' },
        { region: 'Moyen-Orient', distance: 'Petite', note: 'Proximité dans les interactions' },
        { region: 'Asie', distance: 'Variable', note: 'Dépend fortement du contexte' }
      ]
    },
    {
      title: 'Impact du COVID-19',
      changes: [
        'Augmentation générale des distances sociales',
        'Nouvelle norme de 2 mètres dans l\'espace public',
        'Réduction des contacts physiques',
        'Adaptation des rituels sociaux',
        'Conscience accrue de l\'espace personnel',
        'Digitalisation des interactions'
      ]
    },
    {
      title: 'Applications Pratiques',
      domains: [
        {
          field: 'Architecture et Design',
          applications: ['Conception d\'espaces de travail', 'Aménagement urbain', 'Design d\'intérieur']
        },
        {
          field: 'Communication',
          applications: ['Négociation', 'Vente', 'Relations publiques', 'Enseignement']
        },
        {
          field: 'Santé',
          applications: ['Relation patient-soignant', 'Thérapie', 'Soins palliatifs']
        },
        {
          field: 'Technologie',
          applications: ['Réalité virtuelle', 'Robotique sociale', 'Interfaces homme-machine']
        }
      ]
    }
  ];

  const slides = [
    { type: 'title', title: 'Les Distances Sociales', subtitle: 'Une exploration complète de la proxémique et des interactions humaines' },
    { type: 'intro', title: 'Qu\'est-ce que la Proxémique ?', content: additionalConcepts[0] },
    ...distances.map(d => ({ type: 'distance', data: d })),
    { type: 'factors', title: 'Facteurs Influençant les Distances', content: additionalConcepts[1] },
    { type: 'cultural', title: 'Variations Culturelles', content: additionalConcepts[2] },
    { type: 'covid', title: 'Impact du COVID-19', content: additionalConcepts[3] },
    { type: 'applications', title: 'Applications Pratiques', content: additionalConcepts[4] },
    { type: 'conclusion', title: 'Conclusion', subtitle: 'Comprendre les distances sociales pour mieux communiquer' }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const renderSlide = () => {
    const slide = slides[currentSlide];

    switch (slide.type) {
      case 'title':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <h1 className="text-7xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
              {slide.title}
            </h1>
            <p className="text-3xl text-gray-600 dark:text-gray-300 max-w-4xl">
              {slide.subtitle}
            </p>
            <div className="mt-16 grid grid-cols-4 gap-6 w-full max-w-5xl">
              {distances.map((d, idx) => (
                <div
                  key={d.id}
                  className="p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer"
                  style={{ backgroundColor: d.color + '20', borderLeft: `4px solid ${d.color}` }}
                  onClick={() => goToSlide(idx + 2)}
                >
                  <h3 className="font-bold text-lg mb-2" style={{ color: d.color }}>{d.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{d.range}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'intro':
        return (
          <div className="flex flex-col h-full p-12">
            <h2 className="text-5xl font-bold mb-8 text-blue-600 dark:text-blue-400">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
                <h3 className="text-3xl font-bold mb-6 text-purple-600">Définition</h3>
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  {slide.content.description}
                </p>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-6">
                  <p className="text-lg font-semibold text-purple-700 dark:text-purple-300">
                    Fondateur : {slide.content.founder}
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-8 flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-6 text-blue-600 dark:text-blue-400">Importance</h3>
                <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                  {slide.content.importance}
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center">
                    <div className="text-4xl font-bold text-blue-600">4</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Types de distances</div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center">
                    <div className="text-4xl font-bold text-purple-600">∞</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Applications</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'distance':
        const distance = slide.data;
        return (
          <div className="flex flex-col h-full p-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-5xl font-bold" style={{ color: distance.color }}>
                {distance.name}
              </h2>
              <div className="text-right">
                <div className="text-4xl font-bold text-gray-800 dark:text-gray-200">{distance.range}</div>
                <div className="text-lg text-gray-600 dark:text-gray-400">Distance</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 flex-1">
              <div className="col-span-2 space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Description</h3>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    {distance.description}
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Caractéristiques</h3>
                  <ul className="space-y-3">
                    {distance.characteristics.map((char, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="inline-block w-2 h-2 rounded-full mt-2 mr-3" style={{ backgroundColor: distance.color }}></span>
                        <span className="text-gray-700 dark:text-gray-300">{char}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Exemples</h3>
                  <ul className="space-y-3">
                    {distance.examples.map((example, idx) => (
                      <li key={idx} className="bg-white dark:bg-gray-600 rounded-lg p-3 text-gray-700 dark:text-gray-300 shadow">
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl shadow-xl p-6" style={{ backgroundColor: distance.color + '20' }}>
                  <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">Note Culturelle</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {distance.culturalNotes}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'factors':
        return (
          <div className="flex flex-col h-full p-12">
            <h2 className="text-5xl font-bold mb-8 text-blue-600 dark:text-blue-400">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-6 flex-1">
              {slide.content.factors.map((factor, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 flex items-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl mr-4">
                    {idx + 1}
                  </div>
                  <p className="text-xl text-gray-700 dark:text-gray-300 font-medium">{factor}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'cultural':
        return (
          <div className="flex flex-col h-full p-12">
            <h2 className="text-5xl font-bold mb-8 text-blue-600 dark:text-blue-400">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-6 flex-1">
              {slide.content.cultures.map((culture, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{culture.region}</h3>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      culture.distance === 'Très grande' ? 'bg-blue-100 text-blue-800' :
                      culture.distance === 'Grande' ? 'bg-green-100 text-green-800' :
                      culture.distance === 'Moyenne' ? 'bg-yellow-100 text-yellow-800' :
                      culture.distance === 'Petite' ? 'bg-orange-100 text-orange-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {culture.distance}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{culture.note}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'covid':
        return (
          <div className="flex flex-col h-full p-12">
            <h2 className="text-5xl font-bold mb-8 text-red-600 dark:text-red-400">{slide.title}</h2>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex-1">
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                La pandémie de COVID-19 a profondément transformé notre perception et notre utilisation des distances sociales.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {slide.content.changes.map((change, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6 border-l-4 border-red-500"
                  >
                    <p className="text-lg text-gray-700 dark:text-gray-300">{change}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-red-50 dark:bg-red-900/20 rounded-xl p-6">
                <p className="text-lg text-red-800 dark:text-red-300 font-semibold text-center">
                  Ces changements ont créé une nouvelle conscience collective de l'importance de l'espace personnel dans la santé publique.
                </p>
              </div>
            </div>
          </div>
        );

      case 'applications':
        return (
          <div className="flex flex-col h-full p-12">
            <h2 className="text-5xl font-bold mb-8 text-blue-600 dark:text-blue-400">{slide.title}</h2>
            <div className="grid grid-cols-2 gap-6 flex-1">
              {slide.content.domains.map((domain, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300"
                >
                  <h3 className="text-2xl font-bold mb-4 text-purple-600 dark:text-purple-400">{domain.field}</h3>
                  <ul className="space-y-3">
                    {domain.applications.map((app, appIdx) => (
                      <li key={appIdx} className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-purple-500 mr-3"></span>
                        <span className="text-gray-700 dark:text-gray-300">{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );

      case 'conclusion':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center px-8">
            <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {slide.title}
            </h1>
            <p className="text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mb-12">
              {slide.subtitle}
            </p>
            <div className="grid grid-cols-3 gap-8 w-full max-w-6xl">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-4">Respect</h3>
                <p className="text-lg">Respecter les distances sociales, c'est respecter l'autre</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-4">Adaptation</h3>
                <p className="text-lg">S'adapter aux contextes culturels et situationnels</p>
              </div>
              <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl shadow-xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-4">Communication</h3>
                <p className="text-lg">Améliorer la qualité de nos interactions</p>
              </div>
            </div>
            <div className="mt-12 text-xl text-gray-500 dark:text-gray-400">
              Merci de votre attention !
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="h-screen flex flex-col">
        <div className="flex-1 overflow-hidden">
          {renderSlide()}
        </div>

        <div className="bg-white dark:bg-gray-800 shadow-lg px-8 py-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300"
            >
              ← Précédent
            </button>

            <div className="flex items-center space-x-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentSlide
                      ? 'bg-blue-600 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-gray-600 dark:text-gray-400 font-medium">
                {currentSlide + 1} / {slides.length}
              </span>
              <button
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300"
              >
                Suivant →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => document.documentElement.classList.toggle('dark')}
          className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <span className="text-2xl">🌓</span>
        </button>
      </div>
    </div>
  );
}

export default App;
