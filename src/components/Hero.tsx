import PostcardMockup from './PostcardMockup'

export default function Hero() {
  return (
    <section className="bg-gray-50 border-b border-gray-200 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Text content */}
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-5 uppercase tracking-wider">
              Shared Direct Mail · Lake County &amp; Central Florida
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-5">
              Get Your Business Into Lake County Mailboxes Without Paying for a Full Mail Campaign.
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              RouteReach Local helps small businesses share the cost of a local postcard mailing.
              Your business gets a category-exclusive ad spot, clean ad layout, and QR scan tracking
              on a postcard mailed to selected Lake County homeowner routes.
            </p>

            {/* Estimated reach */}
            <p className="text-sm font-semibold text-gray-500 mb-5">
              Estimated reach: 2,500 to 5,000 homeowner mailboxes
            </p>

            {/* Category exclusivity callout */}
            <div className="bg-white border border-blue-200 rounded-xl px-4 py-3 mb-7">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold text-blue-700">Only one business per category per mailing.</span>{' '}
                Once your category is reserved, it is closed for that campaign.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="inline-flex justify-center items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-base shadow-sm"
              >
                Check Category Availability
              </a>
              <a
                href="#how-it-works"
                className="inline-flex justify-center items-center px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors text-base"
              >
                See How It Works
              </a>
            </div>
            <p className="mt-5 text-sm text-gray-400">
              Built for local exposure and measurable QR engagement. Sales and ROI are not guaranteed.
            </p>
          </div>

          {/* Postcard mockup */}
          <div className="flex justify-center">
            <PostcardMockup />
          </div>

        </div>
      </div>
    </section>
  )
}
