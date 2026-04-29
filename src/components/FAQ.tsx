'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'Is this guaranteed to bring me customers?',
    answer:
      'No. RouteReach Local provides local advertising exposure and QR engagement tracking — not guaranteed sales, calls, leads, or ROI. No advertising campaign can promise those outcomes.',
  },
  {
    question: 'What does category-exclusive mean?',
    answer:
      'Only one business from each category appears on that mailing. For example, one lawn care company, one pest control company, and one HVAC company. Once a category is reserved, it is closed for that campaign.',
  },
  {
    question: 'Do I need to design my own ad?',
    answer:
      'No. A clean ad layout is built for you using your logo, offer, contact information, and website. You review and approve the design before anything goes to print.',
  },
  {
    question: 'When does the postcard get mailed?',
    answer:
      'After enough advertiser spots are filled, ads are approved, and the card is ready for print. There is no fixed mailing date until the campaign is complete and ready to go. Advertisers are updated before mailing proceeds.',
  },
  {
    question: 'Can I choose the mailing area?',
    answer:
      'Not at this time. Advertisers join the current selected Lake County and nearby Central Florida route campaign. Route selection is handled by RouteReach Local based on the campaign plan, route availability, and advertiser fit.',
  },
  {
    question: 'Can results be tracked?',
    answer:
      'QR scan activity can be tracked and is included in your post-mailing summary. Scans show engagement with your QR code, but they do not prove calls, sales, or ROI.',
  },
  {
    question: 'What happens if the card is not filled right away?',
    answer:
      'The campaign timeline may be delayed until enough advertiser spots are reserved. Advertisers are kept informed before the mailing proceeds.',
  },
  {
    question: 'When do I pay, and what is the refund policy?',
    answer:
      'Payment timing and refund terms are provided before a spot is confirmed. A campaign does not move to print until enough spots are filled and all advertiser proofs are approved. Details are shared when you request availability.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
          <p className="text-gray-600">Honest answers to questions local businesses ask most.</p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-gray-900 text-sm sm:text-base pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 pt-1">
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
