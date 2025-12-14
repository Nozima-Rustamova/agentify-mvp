'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

interface AgentTemplate {
  id: string
  name: string
  description: string
  icon: string
  price: number
  features: string[]
  longDescription: string
  useCases: string[]
}

const templates: Record<string, AgentTemplate> = {
  'gmail-agent': {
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
      'Scheduled auto-responses',
      'Smart threading support',
    ],
    longDescription:
      'GmailAgent automatically monitors your inbox and sends professional auto-replies to unread emails. Perfect for when you\'re away or need to manage high email volumes.',
    useCases: [
      'Out-of-office responses',
      'Customer support acknowledgments',
      'High-volume email management',
      'After-hours notifications',
    ],
  },
  'cal-agent': {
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
      'Time zone management',
      'Meeting preparation tips',
    ],
    longDescription:
      'CalAgent sends you daily summaries of your upcoming meetings and helps you stay organized. Never miss an important meeting again.',
    useCases: [
      'Morning briefings',
      'Weekly planning',
      'Meeting preparation',
      'Schedule optimization',
    ],
  },
  'pay-agent': {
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
      'Invoice generation',
      'Payment tracking',
    ],
    longDescription:
      'PayAgent streamlines payment collection by automatically creating Stripe payment links and sending them via email. Perfect for freelancers and small businesses.',
    useCases: [
      'Freelance invoicing',
      'Quick payment requests',
      'Service billing',
      'Product sales',
    ],
  },
}

export default function TemplatePage() {
  const params = useParams()
  const router = useRouter()
  const templateId = params?.id as string
  const template = templates[templateId]

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Template Not Found</h1>
          <Link href="/" className="text-primary-600 hover:underline">
            ← Back to Marketplace
          </Link>
        </div>
      </div>
    )
  }

  const handleDeployNow = async () => {
    try {
      // Create checkout session
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          templateId: template.id,
          templateName: template.name,
          price: template.price,
        }),
      })

      const { sessionId } = await response.json()
      
      const stripe = await stripePromise
      if (stripe) {
        await stripe.redirectToCheckout({ sessionId })
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to initiate checkout. Please try again.')
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              🤖 Agentify
            </Link>
            <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
              ← Back to Marketplace
            </Link>
          </div>
        </div>
      </nav>

      {/* Template Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-7xl">{template.icon}</div>
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {template.name}
                  </h1>
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    {template.description}
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  About This Agent
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {template.longDescription}
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Key Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {template.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-primary-600 dark:text-primary-400 text-xl">✓</span>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Use Cases
                </h2>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  {template.useCases.map((useCase, idx) => (
                    <li key={idx}>{useCase}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-6">
              <div className="mb-6">
                <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  ${template.price}
                </div>
                <div className="text-gray-600 dark:text-gray-400">One-time payment</div>
              </div>

              <button
                onClick={handleDeployNow}
                className="w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition mb-4"
              >
                Deploy Now
              </button>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  What's Included:
                </h3>
                <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Instant deployment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Pre-configured workflow</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>✓</span>
                    <span>24/7 execution</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Dashboard access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span>✓</span>
                    <span>Email notifications</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
