import { useState } from 'react'
import Card from '../components/Card'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Ici vous pouvez ajouter la logique d'envoi du formulaire
    console.log('Formulaire soumis:', formData)
    alert('Message envoyé ! Nous vous répondrons dans les plus brefs délais.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-anthracite-900 to-anthracite-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl text-anthracite-300">
            Une question ? Un projet ? N'hésitez pas à nous contacter pour discuter de vos besoins.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-anthracite-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire de contact */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Envoyez-nous un message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-anthracite-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-anthracite-300 rounded-lg focus:ring-2 focus:ring-racing-yellow-500 focus:border-transparent transition-colors duration-200"
                    placeholder="Votre nom complet"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-anthracite-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-anthracite-300 rounded-lg focus:ring-2 focus:ring-racing-yellow-500 focus:border-transparent transition-colors duration-200"
                    placeholder="votre@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-anthracite-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-anthracite-300 rounded-lg focus:ring-2 focus:ring-racing-yellow-500 focus:border-transparent transition-colors duration-200 resize-none"
                    placeholder="Décrivez votre projet ou votre demande..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full btn-primary"
                >
                  Envoyer le message
                </button>
              </form>
            </Card>

            {/* Informations de contact */}
            <div className="space-y-8">
              <Card>
                <h3 className="text-xl font-bold text-anthracite-900 mb-4">
                  Informations de contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-racing-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-racing-yellow-600 text-sm">📧</span>
                    </div>
                    <div>
                      <p className="font-medium text-anthracite-900">Email</p>
                      <p className="text-anthracite-600">contact@espry-informatique.fr</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-racing-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-racing-yellow-600 text-sm">📱</span>
                    </div>
                    <div>
                      <p className="font-medium text-anthracite-900">Téléphone</p>
                      <p className="text-anthracite-600">[Numéro à insérer]</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-racing-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-racing-yellow-600 text-sm">📍</span>
                    </div>
                    <div>
                      <p className="font-medium text-anthracite-900">Adresse</p>
                      <p className="text-anthracite-600">[Adresse à insérer]</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-xl font-bold text-anthracite-900 mb-4">
                  Horaires d'ouverture
                </h3>
                <div className="space-y-2 text-anthracite-600">
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span>9h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi</span>
                    <span>9h00 - 12h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimanche</span>
                    <span>Fermé</span>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-xl font-bold text-anthracite-900 mb-4">
                  Réseaux sociaux
                </h3>
                <div className="space-y-3">
                  <a 
                    href="https://instagram.com/espryinformatique" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-anthracite-600 hover:text-racing-yellow-500 transition-colors duration-200"
                  >
                    <span className="text-xl">📸</span>
                    <span>Instagram - @espryinformatique</span>
                  </a>
                  <a 
                    href="#" 
                    className="flex items-center space-x-3 text-anthracite-600 hover:text-racing-yellow-500 transition-colors duration-200"
                  >
                    <span className="text-xl">💼</span>
                    <span>LinkedIn - Espry Informatique</span>
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact