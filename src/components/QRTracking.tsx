// QR Tracking section — explains scan tracking included with each advertiser spot.
// Future: link to a real QR dashboard or tracking report page here.

// Minimal illustrative QR pattern (not scannable — visual only)
function QRIllustration() {
  const pattern = [
    1,1,1,0,1,1,1,
    1,0,1,0,1,0,1,
    1,1,1,0,1,1,1,
    0,1,0,1,0,1,0,
    1,1,1,0,1,1,1,
    1,0,1,0,1,0,1,
    1,1,1,0,1,1,1,
  ]
  return (
    <div
      className="grid gap-1"
      style={{ gridTemplateColumns: 'repeat(7, 1fr)', width: 56, height: 56 }}
      aria-hidden="true"
    >
      {pattern.map((filled, i) => (
        <div key={i} className={`rounded-sm ${filled ? 'bg-gray-800' : 'bg-white'}`} />
      ))}
    </div>
  )
}

const points = [
  {
    type: 'info',
    title: 'QR scans show engagement — not guaranteed sales.',
    body: 'Tracking shows how many people scanned your code. Scans do not guarantee inquiries, calls, or purchases.',
    icon: (
      <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    type: 'check',
    title: 'Link to anywhere relevant to your business.',
    body: 'Your website, booking page, Google Business profile, offer page, or contact form — your choice.',
    icon: (
      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    type: 'check',
    title: 'Scan activity available after mailing.',
    body: 'You can review how many times your QR code was scanned. Results are provided as part of your post-mailing summary.',
    icon: (
      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function QRTracking() {
  return (
    <section id="tracking" className="py-16 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* QR visual */}
          <div className="flex justify-center">
            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-8 flex flex-col items-center gap-5 w-60">
              <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4">
                <QRIllustration />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-800">yourbusiness.com</p>
                <p className="text-xs text-gray-400 mt-1">Unique QR code per advertiser</p>
              </div>
              <div className="w-full bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 text-center">
                <p className="text-xs text-blue-500 font-semibold uppercase tracking-wide">QR scans</p>
                <p className="text-2xl font-bold text-blue-700 mt-0.5">—</p>
                <p className="text-xs text-blue-400 mt-0.5">Available after mailing</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">QR Scan Tracking Included</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Each advertiser receives a unique QR code linking to their website, offer page, booking
              page, or contact form. Scan activity is available after the mailing as part of the
              post-mailing campaign summary.
            </p>

            <div className="space-y-3 mb-5">
              {points.map((point) => (
                <div key={point.title} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4">
                  <div className="flex-shrink-0 mt-0.5">{point.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{point.title}</p>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">{point.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Post-mailing summary note */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <p className="text-sm text-gray-600 leading-relaxed">
                <span className="font-semibold text-gray-700">After mailing,</span> advertisers receive
                a campaign summary including estimated homes mailed, target area, QR scan activity, and
                confirmation that the campaign was delivered. We do not provide detailed ROI reporting.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
