import Card from './Card'

const ServiceCard = ({ icon, title, description, features = [] }) => {
  return (
    <Card className="h-full hover:shadow-xl transition-shadow duration-300">
      <div className="text-center">
        <div className="w-16 h-16 bg-racing-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-xl font-semibold text-anthracite-900 mb-3">{title}</h3>
        <p className="text-anthracite-600 mb-4">{description}</p>
        {features.length > 0 && (
          <ul className="text-left space-y-2">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-anthracite-600">
                <span className="w-2 h-2 bg-racing-yellow-500 rounded-full mr-3 flex-shrink-0"></span>
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  )
}

export default ServiceCard