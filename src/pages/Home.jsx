import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'

const Home = () => {
  const services = [
    {
      icon: "🎮",
      title: "PC Gaming",
      description: "Ordinateurs gaming haute performance pour une expérience de jeu optimale.",
      features: [
        "Composants gaming haut de gamme",
        "Optimisation pour les jeux récents",
        "Refroidissement avancé",
        "RGB et esthétique gaming"
      ]
    },
    {
      icon: "💼",
      title: "PC Bureautique",
      description: "Solutions informatiques professionnelles pour votre productivité.",
      features: [
        "Performance optimisée",
        "Silence et efficacité énergétique",
        "Fiabilité professionnelle",
        "Maintenance simplifiée"
      ]
    },
    {
      icon: "💧",
      title: "Watercooling sur mesure",
      description: "Refroidissement liquide personnalisé pour des performances maximales.",
      features: [
        "Design unique et personnalisé",
        "Températures optimales",
        "Esthétique premium",
        "Installation professionnelle"
      ]
    }
  ]

  const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop", alt: "PC Gaming setup" },
    { id: 2, src: "https://images.unsplash.com/photo-1587831990718-80c84e9d8b6f?w=400&h=300&fit=crop", alt: "Watercooling system" },
    { id: 3, src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop", alt: "Gaming station" },
    { id: 4, src: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&h=300&fit=crop", alt: "Custom PC build" },
    { id: 5, src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop", alt: "RGB lighting" },
    { id: 6, src: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop", alt: "Professional setup" }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-anthracite-900 to-anthracite-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                PC Gaming & Bureautique
                <span className="block text-racing-yellow-500">sur mesure</span>
              </h1>
              <p className="text-xl text-anthracite-300 leading-relaxed">
                Découvrez nos solutions informatiques personnalisées avec une expertise particulière 
                en watercooling sur-mesure. Performance, esthétique et qualité garanties.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary text-center">
                  Demander un devis
                </Link>
                <button className="btn-secondary">
                  Voir nos réalisations
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-racing-yellow-500 to-racing-yellow-600 rounded-2xl p-8">
                <div className="w-full h-full bg-anthracite-800 rounded-xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-24 h-24 bg-racing-yellow-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl">🖥️</span>
                    </div>
                    <p className="text-lg font-semibold">PC sur mesure</p>
                    <p className="text-sm text-anthracite-300">Image à venir</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-anthracite-900 mb-8">
            Qui suis-je ?
          </h2>
          <div className="prose prose-lg max-w-none text-anthracite-600">
            <p className="text-lg leading-relaxed mb-6">
              Passionné d'informatique depuis plus de 10 ans, je me suis spécialisé dans la fabrication 
              de PC gaming et bureautiques sur mesure. Mon expertise particulière en watercooling me 
              permet de créer des machines uniques, alliant performance et esthétique.
            </p>
            <p className="text-lg leading-relaxed">
              Chez Espry Informatique, chaque projet est unique. Je prends le temps de comprendre 
              vos besoins pour vous proposer la solution la plus adaptée, que ce soit pour le gaming, 
              le travail ou les deux. Qualité, performance et service client sont mes priorités.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-anthracite-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-anthracite-900 mb-4">
              Nos Services
            </h2>
            <p className="text-xl text-anthracite-600 max-w-3xl mx-auto">
              Découvrez nos prestations spécialisées pour tous vos besoins informatiques
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-anthracite-900 mb-4">
              Galerie
            </h2>
            <p className="text-xl text-anthracite-600">
              Découvrez nos dernières réalisations sur Instagram
            </p>
            <div className="mt-4">
              <a 
                href="https://instagram.com/espryinformatique" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-racing-yellow-500 hover:text-racing-yellow-600 font-semibold"
              >
                <span className="mr-2">📸</span>
                @espryinformatique
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image) => (
              <div key={image.id} className="group cursor-pointer">
                <div className="aspect-square overflow-hidden rounded-xl bg-anthracite-100">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-anthracite-500 text-sm">
              * Intégration API Instagram à venir - Images d'illustration actuelles
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home