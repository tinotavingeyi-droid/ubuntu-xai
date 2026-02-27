# Contributing to UBUNTU-XAI

Thank you for your interest in contributing to UBUNTU-XAI! This project thrives on community involvement, and we welcome contributions from researchers, developers, linguists, cultural experts, and anyone passionate about fair AI for African communities.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Adding New Content](#adding-new-content)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)
- [Community](#community)

## Code of Conduct

This project follows the Ubuntu philosophy: *"I am because we are."* We are committed to providing a welcoming and inclusive experience for everyone. By participating, you agree to:

- Be respectful and considerate in all interactions
- Welcome newcomers and help them get started
- Value diverse perspectives, especially those from African communities
- Handle cultural content with sensitivity and accuracy
- Address disagreements constructively

## How Can I Contribute?

### Report Bugs

Found a bug? [Open an issue](https://github.com/ubuntu-xai/ubuntu-xai/issues/new?template=bug_report.md) using the bug report template. Please include:

- Steps to reproduce the issue
- Expected vs. actual behavior
- Browser/OS information
- Screenshots if applicable

### Suggest Features

Have an idea? [Open a feature request](https://github.com/ubuntu-xai/ubuntu-xai/issues/new?template=feature_request.md) using the feature request template. We especially welcome:

- New fairness metrics relevant to African contexts
- Additional African language support
- New benchmark datasets
- Visualization improvements
- Accessibility enhancements

### Add Languages

One of the most impactful contributions is adding support for new African languages. To add a language:

1. Add the language name to the seed data in `server/seed.ts`
2. If you have benchmark data for the language, add it to the relevant benchmark dataset
3. Include any language-specific evaluation considerations in a PR comment

### Add Benchmark Datasets

To contribute a new benchmark dataset:

1. Define the benchmark in `shared/schema.ts` following the existing pattern
2. Add seed data in `server/seed.ts`
3. Include documentation about the dataset's methodology and coverage
4. Reference any academic papers or data sources

### Add AI Models

To add a new model to the directory:

1. Add the model entry in `server/seed.ts`
2. Include accurate cultural alignment and bias scores (with methodology citation)
3. Specify the model type: `afrocentric`, `commercial`, or `open`

### Improve Documentation

Documentation improvements are always welcome:

- Fix typos or unclear wording
- Add examples or tutorials
- Translate documentation into African languages
- Improve API documentation

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Git

### Setup

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR-USERNAME/ubuntu-xai.git
cd ubuntu-xai

# Add upstream remote
git remote add upstream https://github.com/ubuntu-xai/ubuntu-xai.git

# Install dependencies
npm install

# Set up your database
export DATABASE_URL="postgresql://user:password@localhost:5432/ubuntu_xai"

# Push the schema
npm run db:push

# Start the development server
npm run dev
```

### Project Structure

```
client/src/pages/       → React page components
client/src/components/  → Reusable UI components (shadcn/ui)
server/routes.ts        → API endpoint handlers
server/storage.ts       → Database access layer
shared/schema.ts        → Database schema and types
```

## Development Workflow

1. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the style guide below

3. **Test locally** — make sure the app runs without errors:
   ```bash
   npm run dev
   ```

4. **Commit your changes** with a clear, descriptive message:
   ```bash
   git commit -m "Add Wolof language support with benchmark data"
   ```

5. **Push and open a PR** against `main`

## Pull Request Process

1. Fill out the PR template completely
2. Link any related issues
3. Ensure the app builds and runs without errors
4. Add screenshots for UI changes
5. Wait for at least one maintainer review
6. Address any requested changes promptly

### PR Title Format

Use clear, descriptive titles:
- `Add: Wolof language support`
- `Fix: Radar chart rendering on mobile`
- `Improve: Dashboard loading performance`
- `Docs: Update API endpoint documentation`

## Style Guide

### TypeScript/React

- Use TypeScript for all new files
- Use functional components with hooks
- Import types from `@shared/schema` for consistency
- Add `data-testid` attributes to interactive and display elements
- Use shadcn/ui components where possible

### CSS/Styling

- Use Tailwind CSS utility classes
- Follow the existing color palette (Deep Indigo, Terracotta, Gold)
- Use `font-serif` (Lora) for headings, default `font-sans` (Inter) for body text
- Maintain responsive design (mobile-first)

### API Routes

- Prefix all routes with `/api`
- Use Zod schemas for request validation
- Return appropriate HTTP status codes
- Keep route handlers thin — delegate to the storage layer

### Database

- Define schemas in `shared/schema.ts` using Drizzle ORM
- Create insert schemas with `createInsertSchema` from `drizzle-zod`
- Use the storage interface (`server/storage.ts`) for all database operations

## Community

- **Questions?** Start a discussion on [GitHub Discussions](https://github.com/ubuntu-xai/ubuntu-xai/discussions)
- **Found a bug?** [Open an issue](https://github.com/ubuntu-xai/ubuntu-xai/issues)
- **Want to chat?** Join the conversation in Discussions

## Recognition

All contributors are recognized in our project. Significant contributions may be acknowledged in research publications that use the UBUNTU-XAI platform.

---

Thank you for helping make AI fairer for African communities. Every contribution matters.

*"I am because we are."*
