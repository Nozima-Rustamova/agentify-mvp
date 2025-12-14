'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [isDeploying, setIsDeploying] = useState(true)
  const [executionId, setExecutionId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const sessionId = searchParams?.get('session_id')
  const templateId = searchParams?.get('template_id')

  useEffect(() => {
    const deployAgent = async () => {
      if (!sessionId || !templateId) {
        setError('Missing session or template information')
        setIsDeploying(false)
        return
      }

      try {
        // Call agent-api to deploy the agent
        const agentApiUrl = process.env.NEXT_PUBLIC_AGENT_API_URL || 'http://localhost:3001'
        const response = await fetch(`${agentApiUrl}/deploy`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            templateId,
            buyerEmail: 'demo@agentify.com', // In production, get from Stripe session
          }),
        })

        const data = await response.json()
        
        if (response.ok) {
          setExecutionId(data.executionId)
        } else {
          setError(data.error || 'Failed to deploy agent')
        }
      } catch (err: any) {
        console.error('Deployment error:', err)
        setError('Failed to connect to agent deployment service')
      } finally {
        setIsDeploying(false)
      }
    }

    deployAgent()
  }, [sessionId, templateId])

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              🤖 Agentify
            </Link>
            <Link href="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
              Go to Dashboard →
            </Link>
          </div>
        </div>
      </nav>

      {/* Success Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center">
          {isDeploying ? (
            <>
              <div className="text-6xl mb-6 animate-pulse">🚀</div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Deploying Your Agent...
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Please wait while we set up your agent. This usually takes a few seconds.
              </p>
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
            </>
          ) : error ? (
            <>
              <div className="text-6xl mb-6">❌</div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Deployment Error
              </h1>
              <p className="text-red-600 dark:text-red-400 mb-8">{error}</p>
              <div className="space-x-4">
                <Link
                  href="/"
                  className="inline-block px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition"
                >
                  Back to Marketplace
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="text-6xl mb-6">✅</div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Payment Successful!
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Your agent has been deployed successfully.
              </p>
              {executionId && (
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-8">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Execution ID:</p>
                  <code className="text-primary-600 dark:text-primary-400 font-mono text-sm break-all">
                    {executionId}
                  </code>
                </div>
              )}
              <div className="space-x-4">
                <Link
                  href="/dashboard"
                  className="inline-block px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition"
                >
                  View Dashboard
                </Link>
                <Link
                  href="/"
                  className="inline-block px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition"
                >
                  Browse More Agents
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Session Info */}
        {sessionId && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Session ID: <code className="text-xs">{sessionId}</code>
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
