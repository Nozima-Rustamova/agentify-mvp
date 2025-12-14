# 🤖 Agentify MVP

**AI Agent Marketplace** - Deploy pre-built AI agents in seconds with Stripe payments and Dify workflows.

## 🚀 Quick Start

One command to rule them all:

```bash
pnpm install && pnpm dev
```

This will:
- Install all dependencies for web and agent-api
- Start Next.js frontend on `http://localhost:3000`
- Start Express agent-api on `http://localhost:3001`

## 📁 Project Structure

```
agentify-mvp/
├── apps/
│   ├── web/              # Next.js 14 marketplace frontend
│   │   ├── app/          # App Router pages
│   │   │   ├── page.tsx              # Homepage with agent cards
│   │   │   ├── template/[id]/        # Template detail pages
│   │   │   ├── dashboard/            # Telemetry dashboard
│   │   │   ├── success/              # Post-checkout success
│   │   │   └── api/                  # API routes
│   │   └── package.json
│   │
│   ├── agent-api/        # Express proxy for Dify workflows
│   │   ├── src/
│   │   │   └── index.ts  # Main server file
│   │   └── package.json
│   │
│   └── docs/             # Additional documentation
│
├── .github/
│   └── workflows/
│       └── ci.yml        # GitHub Actions CI
├── .env.example          # Environment template
├── package.json          # Root package with workspace scripts
└── pnpm-workspace.yaml   # Monorepo configuration
```

## 🎯 Features

### Marketplace Frontend (`/apps/web`)
- **Homepage**: Hero section + 3 agent template cards (GmailAgent, CalAgent, PayAgent)
- **Template Pages**: Dynamic routes with detailed info and "Deploy now" button
- **Dashboard**: Fake telemetry showing tasks run + cost over time
- **Stripe Checkout**: Test mode integration with success redirect

### Agent API (`/apps/agent-api`)
- `POST /deploy` - Deploys an agent (calls Dify workflow)
- `GET /status/:executionId` - Polls deployment status
- `GET /health` - Health check endpoint
- `GET /deployments` - List all deployments (debug)

### Agent Templates

#### 1. 📧 GmailAgent
**Description**: Auto-reply to unread emails with "Thanks, I'll get back soon."

**Features**:
- Auto-reply to unread emails
- Customizable message templates
- Intelligent spam filtering
- Works with Gmail API

#### 2. 📅 CalAgent
**Description**: Email me tomorrow's calendar summary.

**Features**:
- Daily calendar summaries
- Smart scheduling suggestions
- Meeting conflict detection
- Integration with Google Calendar

#### 3. 💳 PayAgent
**Description**: Create a Stripe payment link for $20 and email it to me.

**Features**:
- Instant payment link creation
- Automated email notifications
- Secure Stripe integration
- Custom amount support

## 🔧 Environment Setup

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Fill in your credentials:

```env
# Stripe (get from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Dify (get from https://dify.ai)
DIFY_API_KEY=your_dify_api_key_here
DIFY_API_URL=https://api.dify.ai/v1

# NextAuth (generate with: openssl rand -base64 32)
NEXTAUTH_SECRET=your_random_secret_here
NEXTAUTH_URL=http://localhost:3000

# Agent API
AGENT_API_URL=http://localhost:3001
```

## 💳 Stripe Test Mode

This project uses Stripe test mode. Use these test cards:

| Card Number         | Result  |
|---------------------|---------|
| 4242 4242 4242 4242 | Success |
| 4000 0000 0000 0002 | Decline |

- **Expiry**: Any future date
- **CVC**: Any 3 digits
- **ZIP**: Any 5 digits

Price: **$20** per agent deployment

## 🔄 Development Workflow

### Start all services
```bash
pnpm dev
```

### Build all apps
```bash
pnpm build
```

### Type checking
```bash
pnpm type-check
```

### Linting
```bash
pnpm lint
```

### Individual apps
```bash
# Just the web frontend
cd apps/web
pnpm dev

# Just the agent API
cd apps/agent-api
pnpm dev
```

## 📊 API Endpoints

### Agent API (`http://localhost:3001`)

#### Deploy Agent
```bash
POST /deploy
Content-Type: application/json

{
  "templateId": "gmail-agent",
  "buyerEmail": "user@example.com"
}

# Response
{
  "executionId": "exec_1234567890_abc123",
  "status": "pending",
  "message": "Deployment initiated"
}
```

#### Check Status
```bash
GET /status/:executionId

# Response
{
  "executionId": "exec_1234567890_abc123",
  "status": "completed",
  "output": "Successfully deployed gmail-agent. Agent is now running...",
  "templateId": "gmail-agent",
  "createdAt": "2025-12-14T12:00:00.000Z"
}
```

## 🎨 Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, App Router
- **Payments**: Stripe Checkout, @stripe/stripe-js
- **Backend**: Express.js, TypeScript
- **AI Workflows**: Dify API integration
- **Monorepo**: pnpm workspaces
- **CI/CD**: GitHub Actions

## 📦 Package Management

This project uses **pnpm** for faster, more efficient package management.

Install pnpm globally:
```bash
npm install -g pnpm
```

## 🚨 4-Day MVP Caveats

### ⚠️ What's Missing (By Design)

1. **Hard-coded JWT Demo**
   - No real authentication yet
   - User email is hard-coded in success page
   - Production needs NextAuth or Auth0

2. **No Zero-Trust Vault**
   - Environment variables stored in `.env`
   - Roadmap: Integrate HashiCorp Vault or AWS Secrets Manager
   - Current: Hard-coded DIFY_API_KEY

3. **GPU Cold-Start Delays**
   - Dify workflows may take 5-10s on first run
   - Pre-warm script included (TODO: implement)
   - Production: Keep GPU instances warm or use serverless GPU

4. **Mock Data**
   - Dashboard telemetry is static JSON
   - No real database (in-memory Map)
   - Production: PostgreSQL + Prisma or similar

5. **No Tests**
   - No unit or integration tests
   - CI only checks lint + type-check + build
   - Production: Add Jest/Vitest + Playwright

6. **Simplified Error Handling**
   - Basic try-catch blocks
   - No structured logging
   - Production: Add Sentry, DataDog, or similar

7. **Single Region**
   - No CDN or edge deployment
   - Production: Vercel Edge, Cloudflare Workers

## 🛠️ Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 3001
npx kill-port 3001
```

### Stripe webhook issues
For local testing with webhooks:
```bash
stripe listen --forward-to localhost:3000/api/webhooks
```

### Dify API connection
Test your Dify API key:
```bash
curl -X GET https://api.dify.ai/v1/workflows \
  -H "Authorization: Bearer YOUR_DIFY_API_KEY"
```

## 📝 Roadmap

- [ ] Real authentication (NextAuth)
- [ ] Database integration (PostgreSQL + Prisma)
- [ ] Dify workflow builder UI
- [ ] Agent customization interface
- [ ] Real-time deployment logs
- [ ] Usage analytics
- [ ] Team collaboration features
- [ ] API key management
- [ ] Webhook support for agent events
- [ ] Multi-language support

## 🤝 Contributing

This is a 4-day MVP. Contributions welcome!

1. Fork the repo
2. Create a feature branch
3. Commit your changes
4. Push and create a PR

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Payments by [Stripe](https://stripe.com/)
- AI workflows by [Dify](https://dify.ai/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ for the AI Agent revolution**

Questions? Open an issue or contact the maintainers.
