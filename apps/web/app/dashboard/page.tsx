'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface TelemetryData {
  date: string
  tasksRun: number
  cost: number
}

const mockTelemetryData: TelemetryData[] = [
  { date: '2025-12-08', tasksRun: 12, cost: 0.45 },
  { date: '2025-12-09', tasksRun: 18, cost: 0.68 },
  { date: '2025-12-10', tasksRun: 15, cost: 0.52 },
  { date: '2025-12-11', tasksRun: 22, cost: 0.84 },
  { date: '2025-12-12', tasksRun: 19, cost: 0.71 },
  { date: '2025-12-13', tasksRun: 25, cost: 0.95 },
  { date: '2025-12-14', tasksRun: 28, cost: 1.12 },
]

interface DeployedAgent {
  id: string
  name: string
  icon: string
  deployedAt: string
  status: 'active' | 'paused'
  tasksRun: number
}

const mockDeployedAgents: DeployedAgent[] = [
  {
    id: '1',
    name: 'GmailAgent',
    icon: '📧',
    deployedAt: '2025-12-01',
    status: 'active',
    tasksRun: 142,
  },
  {
    id: '2',
    name: 'CalAgent',
    icon: '📅',
    deployedAt: '2025-12-05',
    status: 'active',
    tasksRun: 87,
  },
]

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')

  const totalTasks = mockTelemetryData.reduce((sum, day) => sum + day.tasksRun, 0)
  const totalCost = mockTelemetryData.reduce((sum, day) => sum + day.cost, 0)
  const avgTasksPerDay = Math.round(totalTasks / mockTelemetryData.length)

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              🤖 Agentify
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600">
                Marketplace
              </Link>
              <Link href="/dashboard" className="text-primary-600 font-semibold">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300">Monitor your deployed agents and usage</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                Total Tasks Run
              </span>
              <span className="text-2xl">📊</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">{totalTasks}</div>
            <div className="text-sm text-green-600 dark:text-green-400 mt-2">
              ↑ {avgTasksPerDay} avg/day
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                Total Cost
              </span>
              <span className="text-2xl">💰</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              ${totalCost.toFixed(2)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">Last 7 days</div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                Active Agents
              </span>
              <span className="text-2xl">🤖</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {mockDeployedAgents.filter((a) => a.status === 'active').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              of {mockDeployedAgents.length} total
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Usage Over Time</h2>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
          </div>

          {/* Simple Bar Chart */}
          <div className="space-y-4">
            {mockTelemetryData.map((day, idx) => {
              const maxTasks = Math.max(...mockTelemetryData.map((d) => d.tasksRun))
              const barWidth = (day.tasksRun / maxTasks) * 100

              return (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-gray-600 dark:text-gray-400">{day.date}</span>
                    <span className="text-gray-900 dark:text-white font-semibold">
                      {day.tasksRun} tasks (${day.cost.toFixed(2)})
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className="bg-primary-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Deployed Agents */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Deployed Agents</h2>
          
          {mockDeployedAgents.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🤖</div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">No agents deployed yet</p>
              <Link
                href="/"
                className="inline-block px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition"
              >
                Browse Templates
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {mockDeployedAgents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{agent.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {agent.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Deployed on {agent.deployedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {agent.tasksRun}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">tasks run</div>
                    </div>
                    <div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          agent.status === 'active'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                        }`}
                      >
                        {agent.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
