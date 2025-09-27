import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-racing-yellow-500 rounded-lg flex items-center justify-center">
              <span className="text-anthracite-900 font-bold text-lg">E</span>
            </div>
            <span className="text-xl font-bold text-anthracite-900">Espry Informatique</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-anthracite-700 hover:text-racing-yellow-500 transition-colors duration-200"
            >
              Accueil
            </Link>
            <Link 
              to="/contact" 
              className="btn-primary"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Link 
              to="/contact" 
              className="btn-primary text-sm py-2 px-4"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header