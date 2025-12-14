# 📚 Agentify Documentation

Additional documentation for the Agentify MVP.

## 📖 Contents

- [Setup Guide](./SETUP.md)
- [API Documentation](./API.md)
- [Architecture](./ARCHITECTURE.md)
- [Deployment Guide](./DEPLOYMENT.md)

## 🎯 Quick Links

- [Main README](../README.md)
- [Troubleshooting Guide](./TROUBLESHOOTING.md)
- [Contributing Guide](./CONTRIBUTING.md)

## 🚀 Getting Started

For first-time setup, see the main [README](../README.md#-quick-start).

## 🔗 Useful Resources

### External Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Stripe API](https://stripe.com/docs/api)
- [Dify Documentation](https://docs.dify.ai/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Internal Guides
- **Web App**: See `apps/web/README.md`
- **Agent API**: See `apps/agent-api/README.md`

## 💡 Tips & Best Practices

### Development
- Always run `pnpm install` after pulling changes
- Use `pnpm type-check` before committing
- Test Stripe checkout in test mode first

### Deployment
- Set all environment variables before deploying
- Use production Stripe keys in production
- Monitor Dify API rate limits

### Security
- Never commit `.env` files
- Rotate API keys regularly
- Use Stripe webhook signatures in production

## 🐛 Known Issues

1. **Cold Start Delays**: First Dify API call may take 5-10s
2. **Mock Data**: Dashboard shows static test data
3. **No Auth**: User authentication is hard-coded for demo

See [4-Day MVP Caveats](../README.md#-4-day-mvp-caveats) for more details.

## 📬 Support

- GitHub Issues: [Create an issue](https://github.com/Nozima-Rustamova/agentify-mvp/issues)
- Email: support@agentify.com (coming soon)

---

Last updated: December 14, 2025
