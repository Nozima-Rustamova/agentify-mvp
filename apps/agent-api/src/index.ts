import express, { Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import axios from 'axios'

dotenv.config({ path: '../../.env' })

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage for demo (in production, use a real database)
interface DeploymentStatus {
  executionId: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  output?: string
  templateId: string
  buyerEmail: string
  createdAt: Date
}

const deployments = new Map<string, DeploymentStatus>()

// Template configurations for Dify workflows
const templateConfigs: Record<string, { workflowId: string; description: string }> = {
  'gmail-agent': {
    workflowId: 'gmail-workflow-001',
    description: 'Auto-reply to unread emails',
  },
  'cal-agent': {
    workflowId: 'cal-workflow-001',
    description: 'Daily calendar summary',
  },
  'pay-agent': {
    workflowId: 'pay-workflow-001',
    description: 'Stripe payment link creator',
  },
}

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Agent API is running' })
})

// Deploy endpoint
app.post('/deploy', async (req: Request, res: Response) => {
  try {
    const { templateId, buyerEmail } = req.body

    if (!templateId || !buyerEmail) {
      return res.status(400).json({ error: 'Missing templateId or buyerEmail' })
    }

    const templateConfig = templateConfigs[templateId]
    if (!templateConfig) {
      return res.status(404).json({ error: 'Template not found' })
    }

    // Generate execution ID
    const executionId = `exec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Store deployment status
    const deployment: DeploymentStatus = {
      executionId,
      status: 'pending',
      templateId,
      buyerEmail,
      createdAt: new Date(),
    }
    deployments.set(executionId, deployment)

    // Simulate calling Dify workflow (in production, make actual API call)
    const difyApiKey = process.env.DIFY_API_KEY
    const difyApiUrl = process.env.DIFY_API_URL || 'https://api.dify.ai/v1'

    console.log(`Deploying ${templateId} for ${buyerEmail}`)
    console.log(`Execution ID: ${executionId}`)
    
    // Simulate async deployment
    setTimeout(async () => {
      try {
        // In production, make actual Dify API call:
        /*
        const response = await axios.post(
          `${difyApiUrl}/workflows/${templateConfig.workflowId}/run`,
          {
            inputs: {
              buyerEmail,
              templateId,
            },
          },
          {
            headers: {
              'Authorization': `Bearer ${difyApiKey}`,
              'Content-Type': 'application/json',
            },
          }
        )
        */

        // For demo, simulate success
        const deployment = deployments.get(executionId)
        if (deployment) {
          deployment.status = 'completed'
          deployment.output = `Successfully deployed ${templateId}. Agent is now running and monitoring your ${templateConfig.description}.`
          deployments.set(executionId, deployment)
        }
      } catch (error) {
        console.error('Deployment error:', error)
        const deployment = deployments.get(executionId)
        if (deployment) {
          deployment.status = 'failed'
          deployment.output = 'Deployment failed. Please contact support.'
          deployments.set(executionId, deployment)
        }
      }
    }, 2000) // Simulate 2 second deployment

    return res.json({
      executionId,
      status: 'pending',
      message: 'Deployment initiated',
    })
  } catch (error: any) {
    console.error('Deploy error:', error)
    return res.status(500).json({ error: error.message || 'Deployment failed' })
  }
})

// Status endpoint
app.get('/status/:executionId', (req: Request, res: Response) => {
  try {
    const { executionId } = req.params

    const deployment = deployments.get(executionId)
    if (!deployment) {
      return res.status(404).json({ error: 'Execution not found' })
    }

    // Truncate output to 300 chars
    const truncatedOutput = deployment.output
      ? deployment.output.substring(0, 300) + (deployment.output.length > 300 ? '...' : '')
      : undefined

    return res.json({
      executionId: deployment.executionId,
      status: deployment.status,
      output: truncatedOutput,
      templateId: deployment.templateId,
      createdAt: deployment.createdAt,
    })
  } catch (error: any) {
    console.error('Status check error:', error)
    return res.status(500).json({ error: error.message || 'Failed to check status' })
  }
})

// List all deployments (for debugging)
app.get('/deployments', (req: Request, res: Response) => {
  const allDeployments = Array.from(deployments.values()).map((d) => ({
    executionId: d.executionId,
    status: d.status,
    templateId: d.templateId,
    buyerEmail: d.buyerEmail,
    createdAt: d.createdAt,
  }))
  res.json({ deployments: allDeployments })
})

app.listen(PORT, () => {
  console.log(`🚀 Agent API running on http://localhost:${PORT}`)
  console.log(`📊 Dify API URL: ${process.env.DIFY_API_URL || 'https://api.dify.ai/v1'}`)
  console.log(`🔑 Dify API Key configured: ${process.env.DIFY_API_KEY ? 'Yes' : 'No'}`)
})
