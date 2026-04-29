const businessTypes = [
  'Pressure Washing',
  'Lawn Care',
  'Pool Service',
  'Pest Control',
  'HVAC',
  'Plumbing',
  'Roofing',
  'Garage Doors',
  'Junk Removal',
  'Mobile Detailing',
  'Realtors',
  'Local Restaurants',
  'Bakeries',
  'Salons',
  'Barbers',
  'Pet Groomers',
]

const bestFit = [
  'Home service businesses serving Lake County homeowners',
  'Local service providers with a clear offer or call-to-action',
  'Businesses that benefit from repeat local visibility',
  'Businesses looking to test direct mail at a lower cost',
  'Businesses whose customers live in the mailing area',
]

const notAFit = [
  'Businesses that need guaranteed leads or sales',
  'Businesses with no clear offer for homeowners',
  'Businesses operating outside the Lake County area',
  'Businesses expecting detailed digital-ad-style attribution',
  'Businesses expecting immediate results from one mailing',
]

export default function WhoItsFor() {
  return (
    <section id="who-its-for" className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Who Is This For?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            If your customers are homeowners in Lake County or nearby Central Florida communities,
            this format is built for you. It works best for service businesses that benefit from
            being top-of-mind when a homeowner has a need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Best fit / not a fit */}
          <div className="lg:col-span-1 space-y-5">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
              <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-3">Best fit for</p>
              <ul className="space-y-2">
                {bestFit.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-blue-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-100 border border-gray-200 rounded-xl p-5">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Probably not a fit for</p>
              <ul className="space-y-2">
                {notAFit.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-gray-400 font-bold mt-0.5 flex-shrink-0">–</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Business type grid */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              Examples of good-fit businesses
            </p>
            <div className="grid grid-cols-2 gap-2">
              {businessTypes.map((type) => (
                <div
                  key={type}
                  className="flex items-center gap-2.5 bg-white border border-gray-200 rounded-lg px-3 py-2.5"
                >
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                  <span className="text-sm text-gray-700 font-medium">{type}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
