import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-anthracite-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo et description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-racing-yellow-500 rounded-lg flex items-center justify-center">
                <span className="text-anthracite-900 font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold">Espry Informatique</span>
            </div>
            <p className="text-anthracite-300 text-sm">
              Spécialiste PC gaming et bureautique sur mesure avec expertise en watercooling.
            </p>
          </div>

          {/* Liens rapides */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-racing-yellow-500">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/contact" 
                  className="text-anthracite-300 hover:text-racing-yellow-500 transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-anthracite-300 hover:text-racing-yellow-500 transition-colors duration-200"
                >
                  Réseaux sociaux
                </a>
              </li>
            </ul>
          </div>

          {/* Mentions légales */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-racing-yellow-500">Informations légales</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/mentions-legales" 
                  className="text-anthracite-300 hover:text-racing-yellow-500 transition-colors duration-200"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-anthracite-800 mt-8 pt-8 text-center">
          <p className="text-anthracite-400 text-sm">
            © 2024 Espry Informatique. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer