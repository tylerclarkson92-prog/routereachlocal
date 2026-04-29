// Future: replace static data here with a database or CMS fetch
// so upcoming mailers can be managed without code changes.

const mailerDetails = [
  {
    label: 'Target Area',
    value: 'Lake County and nearby Central Florida homeowner routes',
    note: 'May include Eustis, Leesburg, Mount Dora, Tavares, and surrounding communities, depending on the campaign.',
  },
  { label: 'Estimated Homes', value: '2,500 – 5,000', note: null },
  { label: 'Category Exclusivity', value: 'One business per category', note: null },
  { label: 'Status', value: 'Now collecting interest', note: null },
]

export default function UpcomingMailer() {
  return (
    <section id="upcoming" className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-blue-600 rounded-2xl p-8 sm:p-10 text-white">
          {/* Badge */}
          <div className="mb-4">
            <span className="inline-block bg-white text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Now Open
            </span>
          </div>

          <h2 className="text-3xl font-bold mb-2">Upcoming Local Mailer</h2>
          <p className="text-blue-200 mb-8 text-sm">
            We are currently collecting advertiser interest for the next postcard run.
          </p>

          {/* Detail cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {mailerDetails.map((detail) => (
              <div key={detail.label} className="bg-blue-700 rounded-xl p-5">
                <p className="text-blue-300 text-xs font-semibold uppercase tracking-wide mb-1">
                  {detail.label}
                </p>
                <p className="text-white font-semibold text-base">{detail.value}</p>
                {detail.note && (
                  <p className="text-blue-300 text-xs mt-2 leading-relaxed">{detail.note}</p>
                )}
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors text-sm"
          >
            Check Category Availability
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <p className="text-center text-gray-400 text-sm mt-4">
          Mailing timeline depends on advertiser participation, route finalization, and print readiness.
        </p>

      </div>
    </section>
  )
}
