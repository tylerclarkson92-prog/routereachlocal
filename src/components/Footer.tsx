const footerLinks = [
  { href: '#contact', label: 'Contact' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Advertise With Us' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-1 mb-3">
              <span className="text-blue-400 font-bold text-xl tracking-tight">RouteReach</span>
              <span className="text-white font-semibold text-xl tracking-tight">Local</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Shared postcard advertising for local businesses. Affordable mailbox exposure, targeted
              homeowner routes, and simple QR tracking.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-gray-200 font-semibold text-xs uppercase tracking-widest mb-4">Links</h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-xs">
            © {year} RouteReach Local. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs text-center sm:text-right max-w-sm leading-relaxed">
            Campaign timing, pricing, and availability depend on route selection, print costs, and advertiser participation.
          </p>
        </div>

      </div>
    </footer>
  )
}
