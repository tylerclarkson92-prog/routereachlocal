// HTML/CSS visual mockup of a shared postcard with multiple ad spaces.
// This is a simplified visual example — not a final postcard design.

const adSpots = [
  {
    label: 'LakePro Lawn Care',
    initials: 'LL',
    tagline: 'Free quote + 10% off first cut',
    qrBg: 'bg-green-600',
    cardBg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-800',
  },
  {
    label: 'Shield Pest Control',
    initials: 'SP',
    tagline: '$25 off first treatment',
    qrBg: 'bg-amber-600',
    cardBg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-800',
  },
  {
    label: 'CoolFlow HVAC',
    initials: 'CF',
    tagline: '$79 seasonal AC tune-up',
    qrBg: 'bg-blue-600',
    cardBg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
  },
  {
    label: 'BrightWash',
    initials: 'BW',
    tagline: 'Driveway cleaning from $99',
    qrBg: 'bg-cyan-600',
    cardBg: 'bg-cyan-50',
    border: 'border-cyan-200',
    text: 'text-cyan-800',
  },
  {
    label: 'Summit Roofing',
    initials: 'SR',
    tagline: 'Free roof inspection',
    qrBg: 'bg-red-600',
    cardBg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
  },
  {
    label: 'RapidFlow Plumbing',
    initials: 'RP',
    tagline: '$50 off emergency service',
    qrBg: 'bg-purple-600',
    cardBg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-800',
  },
]

// Minimal QR code pattern — illustrative only, not scannable
function QRPattern({ bgColor }: { bgColor: string }) {
  const pattern = [
    1,1,1,1,1,1,1,
    1,0,0,0,0,0,1,
    1,0,1,0,1,0,1,
    1,0,0,0,0,0,1,
    1,0,1,1,0,1,0,
    0,1,0,1,0,0,1,
    1,0,1,0,1,1,1,
  ]
  return (
    <div className="grid gap-px" style={{ gridTemplateColumns: 'repeat(7, 1fr)', width: 28, height: 28 }}>
      {pattern.map((filled, i) => (
        <div key={i} className={`${filled ? bgColor : 'bg-white'}`} />
      ))}
    </div>
  )
}

export default function PostcardMockup() {
  return (
    <div className="w-full max-w-xl mx-auto select-none">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">

        {/* Header bar */}
        <div className="bg-blue-600 px-5 py-3 flex items-center justify-between">
          <div>
            <p className="text-white font-bold text-sm tracking-wide">RouteReach Local</p>
            <p className="text-blue-200 text-xs mt-0.5">Lake County &amp; nearby Central Florida routes</p>
          </div>
          <div className="bg-white rounded border border-blue-300 px-2 py-1 text-center">
            <p className="text-blue-600 text-xs font-mono font-bold leading-tight">PRSRT</p>
            <p className="text-blue-400 text-xs font-mono leading-tight">STD</p>
          </div>
        </div>

        {/* Ad spots — 3 columns × 2 rows */}
        <div className="grid grid-cols-3 divide-x divide-y divide-gray-200">
          {adSpots.map((spot) => (
            <div
              key={spot.label}
              className={`${spot.cardBg} ${spot.border} p-3 flex flex-col items-center justify-between gap-2 min-h-[110px]`}
            >
              {/* Logo placeholder */}
              <div className={`w-9 h-9 rounded-lg ${spot.qrBg} flex items-center justify-center shadow-sm flex-shrink-0`}>
                <span className="text-white text-xs font-bold">{spot.initials}</span>
              </div>
              {/* Name + offer */}
              <div className="text-center">
                <p className={`text-xs font-bold ${spot.text} leading-tight`}>{spot.label}</p>
                <p className={`text-xs ${spot.text} opacity-70 leading-tight mt-0.5`}>{spot.tagline}</p>
              </div>
              {/* QR code */}
              <div className="bg-white rounded p-1 border border-gray-200">
                <QRPattern bgColor={spot.qrBg} />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-200 px-5 py-2.5 flex items-center justify-between">
          <p className="text-gray-400 text-xs">One business per category · Selected homeowner routes</p>
          <span className="text-xs text-gray-400 bg-white border border-gray-200 rounded px-2 py-0.5">
            routereachlocal.com
          </span>
        </div>
      </div>

      <p className="text-center text-gray-400 text-xs mt-3">
        Simplified visual example — actual postcard layout and design will vary.
      </p>
    </div>
  )
}
