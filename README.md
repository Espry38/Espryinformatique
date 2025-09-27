# Espry Informatique - Site Vitrine

Site vitrine moderne et responsive pour Espry Informatique, développé avec Vite + React + TailwindCSS.

## 🚀 Technologies utilisées

- **Vite** - Build tool rapide et moderne
- **React 18** - Bibliothèque JavaScript pour l'interface utilisateur
- **React Router DOM** - Routing côté client
- **TailwindCSS** - Framework CSS utility-first
- **PostCSS** - Outil de transformation CSS

## 🎨 Design

- **Couleurs principales** : Gris anthracite (dominant) et jaune racing (accent)
- **Design** : Moderne, esthétique et minimaliste
- **Responsive** : Optimisé pour mobile, tablette et desktop
- **Typographie** : Inter (Google Fonts)

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── Header.jsx      # En-tête avec navigation
│   ├── Footer.jsx      # Pied de page
│   ├── Card.jsx        # Composant carte générique
│   └── ServiceCard.jsx # Carte de service spécialisée
├── pages/              # Pages de l'application
│   ├── Home.jsx        # Page d'accueil
│   ├── Contact.jsx     # Page de contact
│   └── MentionsLegales.jsx # Mentions légales
├── assets/             # Images, logos, etc.
├── styles/             # Fichiers de style
├── App.jsx             # Composant principal
├── main.jsx            # Point d'entrée
└── index.css           # Styles globaux et Tailwind
```

## 🏗️ Pages disponibles

### Page d'accueil (/)
- **Hero section** : Titre accrocheur et présentation
- **Section Bio** : Présentation de l'entreprise
- **Section Services** : PC gaming, bureautique, watercooling
- **Section Galerie** : Placeholder pour intégration Instagram

### Page Contact (/contact)
- **Formulaire de contact** : Nom, email, message
- **Coordonnées** : Email, téléphone, adresse
- **Horaires d'ouverture**
- **Réseaux sociaux**

### Page Mentions légales (/mentions-legales)
- **Identification de l'entreprise**
- **Informations légales**
- **Protection des données**
- **Hébergement**

## 🚀 Installation et démarrage

1. **Installer les dépendances** :
```bash
npm install
```

2. **Démarrer le serveur de développement** :
```bash
npm run dev
```

3. **Build de production** :
```bash
npm run build
```

4. **Prévisualiser le build** :
```bash
npm run preview
```

## 🔧 Configuration

### TailwindCSS
Les couleurs personnalisées sont définies dans `tailwind.config.js` :
- `anthracite` : Palette de gris (50-950)
- `racing-yellow` : Palette de jaune (50-950)

### Variables à personnaliser
Dans les pages, vous trouverez des placeholders à remplir :
- Nom du responsable légal
- Adresse de l'entreprise
- Numéro de téléphone
- SIRET/SIREN
- Informations de l'hébergeur

## 🔮 Évolutions futures

- **Intégration API Instagram** : Remplacer les images placeholder par les vraies photos Instagram
- **Système de devis en ligne** : Formulaire de demande de devis
- **Blog/Actualités** : Section pour partager les dernières réalisations
- **Témoignages clients** : Section avis et retours clients
- **Chat en ligne** : Support client en temps réel

## 📱 Responsive Design

Le site est entièrement responsive avec des breakpoints optimisés :
- **Mobile** : < 768px
- **Tablette** : 768px - 1024px
- **Desktop** : > 1024px

## 🎯 Performance

- **Vite** pour un build rapide
- **Images optimisées** avec lazy loading
- **CSS purgé** automatiquement par TailwindCSS
- **Code splitting** automatique avec React Router

## 📞 Support

Pour toute question ou modification, contactez Espry Informatique.