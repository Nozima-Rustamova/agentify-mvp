import Link from 'next/link'

export interface AgentTemplate {
  id: string
  name: string
  description: string
  icon: string
  price: number
  features: string[]
}

const templates: AgentTemplate[] = [
  {
    id: 'gmail-agent',
    name: 'GmailAgent',
    description: 'Auto-reply to unread emails with "Thanks, I\'ll get back soon."',
    icon: '📧',
    price: 20,
    features: [
      'Auto-reply to unread emails',
      'Customizable message templates',
      'Intelligent spam filtering',
      'Works with Gmail API',
    ],
  },
  {
    id: 'cal-agent',
    name: 'CalAgent',
    description: 'Email me tomorrow\'s calendar summary.',
    icon: '📅',
    price: 20,
    features: [
      'Daily calendar summaries',
      'Smart scheduling suggestions',
      'Meeting conflict detection',
      'Integration with Google Calendar',
    ],
  },
  {
    id: 'pay-agent',
    name: 'PayAgent',
    description: 'Create a Stripe payment link for $20 and email it to me.',
    icon: '💳',
    price: 20,
    features: [
      'Instant payment link creation',
      'Automated email notifications',
      'Secure Stripe integration',
      'Custom amount support',
    ],
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                🤖 Agentify
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                Marketplace
              </Link>
              <Link href="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white sm:text-6xl">
            Deploy AI Agents in{' '}
            <span className="text-primary-600 dark:text-primary-400">Seconds</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pre-built agent templates that integrate with your favorite tools. 
            No coding required, just deploy and automate.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a
              href="#templates"
              className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition"
            >
              Browse Templates
            </a>
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Agent Templates */}
      <div id="templates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">
          Featured Agent Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <Link
              key={template.id}
              href={`/template/${template.id}`}
              className="block bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="text-5xl mb-4">{template.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {template.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {template.description}
                </p>
                <div className="space-y-2 mb-4">
                  {template.features.slice(0, 2).map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <span className="mr-2">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    ${template.price}
                  </span>
                  <span className="px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg">
                    Deploy Now →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600 dark:text-gray-400">
            © 2025 Agentify MVP. Built with Next.js, Stripe & Dify.
          </p>
        </div>
      </footer>
    </main>
  )
}
