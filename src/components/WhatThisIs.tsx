const pillars = [
  {
    icon: '📬',
    title: 'Physical Mail Delivery',
    body: "Your ad lands in homeowner mailboxes — a physical touchpoint that doesn't get filtered out like email or digital ads.",
  },
  {
    icon: '🤝',
    title: 'Shared Campaign Cost',
    body: 'Multiple non-competing businesses split the cost of one campaign. Each advertiser pays for their spot, not the entire mailing.',
  },
  {
    icon: '🏘️',
    title: 'Selected Homeowner Routes',
    body: 'Postcards go to selected residential delivery routes in Lake County and nearby communities — not broad zip code blasts.',
  },
]

export default function WhatThisIs() {
  return (
    <section id="what-this-is" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What Is Shared Postcard Advertising?</h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Shared postcard advertising lets multiple non-competing local businesses split the cost of one
            direct mail campaign. Each business gets its own ad space on a shared postcard mailed to
            selected residential routes. This gives small businesses a lower-cost way to test direct mail
            without paying for design, printing, postage, and mailing coordination alone.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {pillars.map((p) => (
            <div key={p.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <div className="text-3xl mb-3">{p.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{p.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Why shared mail comparison */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 sm:p-8">
          <h3 className="font-bold text-gray-900 text-lg mb-3">Why shared mail?</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            A solo direct mail campaign can require paying for design, printing, postage, route planning,
            and tracking coordination by yourself. RouteReach Local splits those campaign costs across
            multiple non-competing businesses, giving each advertiser a lower-cost way to get into local
            mailboxes without running a full campaign alone.
          </p>
        </div>
      </div>
    </section>
  )
}
