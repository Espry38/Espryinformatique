import Card from '../components/Card'

const MentionsLegales = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-anthracite-900 to-anthracite-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Mentions légales
          </h1>
          <p className="text-xl text-anthracite-300">
            Informations légales concernant Espry Informatique
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-anthracite-50">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {/* Identification de l'entreprise */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Identification de l'entreprise
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Dénomination sociale :</h3>
                  <p className="text-anthracite-600">Espry Informatique</p>
                </div>
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Statut :</h3>
                  <p className="text-anthracite-600">Micro-entreprise</p>
                </div>
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Responsable légal :</h3>
                  <p className="text-anthracite-600">[Nom à insérer]</p>
                </div>
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Adresse :</h3>
                  <p className="text-anthracite-600">[Adresse à insérer]</p>
                </div>
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Email de contact :</h3>
                  <p className="text-anthracite-600">contact@espry-informatique.fr</p>
                </div>
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">N° SIRET / SIREN :</h3>
                  <p className="text-anthracite-600">[À insérer]</p>
                </div>
              </div>
            </Card>

            {/* Hébergement */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Hébergement du site
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Hébergeur :</h3>
                  <p className="text-anthracite-600">[Nom de l'hébergeur à insérer]</p>
                </div>
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Adresse de l'hébergeur :</h3>
                  <p className="text-anthracite-600">[Adresse de l'hébergeur à insérer]</p>
                </div>
                <div>
                  <h3 className="font-semibold text-anthracite-900 mb-2">Téléphone de l'hébergeur :</h3>
                  <p className="text-anthracite-600">[Téléphone de l'hébergeur à insérer]</p>
                </div>
              </div>
            </Card>

            {/* Propriété intellectuelle */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Propriété intellectuelle
              </h2>
              <div className="prose prose-anthracite max-w-none">
                <p className="text-anthracite-600 leading-relaxed">
                  L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur 
                  et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour 
                  les documents téléchargeables et les représentations iconographiques et photographiques.
                </p>
                <p className="text-anthracite-600 leading-relaxed mt-4">
                  La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est 
                  formellement interdite sauf autorisation expresse du directeur de la publication.
                </p>
              </div>
            </Card>

            {/* Protection des données */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Protection des données personnelles
              </h2>
              <div className="prose prose-anthracite max-w-none">
                <p className="text-anthracite-600 leading-relaxed">
                  Les informations recueillies sur ce site font l'objet d'un traitement informatique destiné 
                  à Espry Informatique. Conformément à la loi "informatique et libertés" du 6 janvier 1978 
                  modifiée, vous bénéficiez d'un droit d'accès et de rectification aux informations qui vous 
                  concernent, que vous pouvez exercer en nous contactant.
                </p>
                <p className="text-anthracite-600 leading-relaxed mt-4">
                  Les données personnelles collectées ne sont en aucun cas transmises à des tiers sans votre 
                  accord explicite.
                </p>
              </div>
            </Card>

            {/* Responsabilité */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Limitation de responsabilité
              </h2>
              <div className="prose prose-anthracite max-w-none">
                <p className="text-anthracite-600 leading-relaxed">
                  Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour 
                  à différentes périodes de l'année, mais peut toutefois contenir des inexactitudes ou des omissions.
                </p>
                <p className="text-anthracite-600 leading-relaxed mt-4">
                  Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien 
                  vouloir le signaler par email, à l'adresse contact@espry-informatique.fr, en décrivant le problème 
                  de la manière la plus précise possible.
                </p>
              </div>
            </Card>

            {/* Cookies */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Cookies
              </h2>
              <div className="prose prose-anthracite max-w-none">
                <p className="text-anthracite-600 leading-relaxed">
                  Ce site utilise des cookies techniques nécessaires au bon fonctionnement du site. 
                  Aucun cookie de tracking ou de publicité n'est utilisé.
                </p>
              </div>
            </Card>

            {/* Droit applicable */}
            <Card>
              <h2 className="text-2xl font-bold text-anthracite-900 mb-6">
                Droit applicable
              </h2>
              <div className="prose prose-anthracite max-w-none">
                <p className="text-anthracite-600 leading-relaxed">
                  Tout litige en relation avec l'utilisation du site espry-informatique.fr est soumis au droit français. 
                  Il est fait attribution exclusive de juridiction aux tribunaux compétents de [Ville à insérer].
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MentionsLegales