# Elite Content Generator

A sophisticated AI-powered content generation platform that transforms ideas into fully-researched, SEO-optimized, publication-ready articles.

## Features

- 🎯 **Intelligent Content Generation**: Advanced AI creates human-like, engaging content
- 🔍 **SEO Optimization**: Automatic keyword integration and semantic optimization
- 📊 **Customizable Parameters**: Control tone, length, audience, and style
- 📝 **Multiple Export Options**: Copy to clipboard or download as text file
- 🎨 **Modern UI**: Beautiful, responsive interface with dark mode support
- ⚡ **Real-time Generation**: Fast content creation with loading indicators

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) Configure Anthropic API:
```bash
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

The application will be deployed and you'll receive a production URL.

## Configuration

### Environment Variables

- `ANTHROPIC_API_KEY` (optional): Your Anthropic API key for AI-powered generation
  - Without this key, the app uses demo content
  - Get your key at: https://console.anthropic.com/

### Content Parameters

The generator supports the following customizable parameters:

- **Topic**: The main subject of your article
- **Primary Keyword**: Main SEO keyword (included in title)
- **Secondary Keywords**: Supporting keywords for SEO
- **Target Audience**: Who the content is written for
- **Tone of Voice**: Professional, conversational, authoritative, friendly, educational, or persuasive
- **Article Length**: 800, 1500, 2500, or 3500 words
- **Call to Action**: Optional CTA to include at the end

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Anthropic Claude API
- **Deployment**: Vercel-ready

Built with ❤️ using Next.js and Claude AI
