// Future: replace this static section with live pricing pulled from a CMS or database.

const packages = [
  {
    name: 'Standard Spot',
    description: 'Affordable visibility on the shared postcard with your ad, QR code, and scan tracking.',
  },
  {
    name: 'Featured Spot',
    description: 'Larger placement for stronger visual presence on the postcard.',
  },
  {
    name: 'Front-Side Spot',
    description: 'Premium visibility on the front of the postcard for maximum exposure.',
  },
]

export default function PricingNote() {
  return (
    <section id="pricing" className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Pricing &amp; Availability</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pricing depends on postcard size, number of homes mailed, placement, print costs, and
            campaign structure. Request category availability for current campaign pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          {packages.map((pkg) => (
            <div key={pkg.name} className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">{pkg.name}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{pkg.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 text-center">
          <p className="text-sm text-gray-700 leading-relaxed">
            Exact pricing and placement options are confirmed when you request availability.
            A spot is not reserved until pricing and availability are confirmed and agreed upon.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Request Current Pricing
          </a>
        </div>
      </div>
    </section>
  )
}
