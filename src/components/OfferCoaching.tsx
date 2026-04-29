const offerExamples = [
  'First-time customer discount',
  'Free estimate or consultation',
  'Seasonal service special',
  'Limited-time offer',
  'Scan-to-book link',
  'Scan-to-view-menu link',
]

export default function OfferCoaching() {
  return (
    <section id="offer-help" className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Need Help Choosing Your Offer?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Strong postcard ads usually work best when they give the reader one clear reason to act.
                A simple, specific offer tends to perform better than a general brand message.
              </p>
              <p className="text-gray-600 leading-relaxed">
                If needed, we can help format your offer so it fits clearly on the postcard and makes
                sense for your business type.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Examples of offers that tend to work well
              </p>
              <ul className="space-y-2">
                {offerExamples.map((example) => (
                  <li key={example} className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-2.5">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                    <span className="text-sm text-gray-700">{example}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
