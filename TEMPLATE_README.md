# 🚀 AI-Powered Admin Panel Template

A modern, responsive admin panel template with integrated AI assistant capabilities powered by OpenAI and Perplexity AI.

![Admin Panel Preview](src/assets/admin-hero.jpg)

## ✨ Features

- **🤖 AI Assistant Integration**: Built-in chat interface with OpenAI and Perplexity AI
- **🎨 Modern Design System**: Beautiful glassmorphism UI with dark/light mode
- **📱 Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **🔐 Authentication System**: Secure login with admin credentials
- **📊 Dashboard Analytics**: Real-time metrics and activity monitoring
- **🎯 Quick Actions**: Fast access to common admin tasks
- **⚡ Performance Optimized**: Built with React 18, TypeScript, and Vite

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **UI Components**: shadcn/ui with custom variants
- **Icons**: Lucide React
- **AI Integration**: OpenAI GPT-4 & Perplexity AI APIs
- **Styling**: Custom CSS variables with semantic design tokens

## 🚀 Quick Start

### 1. Use This Template

Click the "Use this template" button above to create a new repository from this template.

### 2. Clone & Install

```bash
git clone https://github.com/your-username/your-project-name.git
cd your-project-name
npm install
```

### 3. Start Development

```bash
npm run dev
```

Visit `http://localhost:8080` to see your admin panel.

### 4. Login Credentials

```
Email: admin@example.com
Password: admin123
```

### 5. Configure AI APIs

1. Click the AI assistant button (bottom right)
2. Click "Set up API keys"
3. Add your OpenAI API key (required)
4. Add your Perplexity API key (optional)

## 🔑 API Keys Setup

### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Copy the key (starts with `sk-`)

### Perplexity API Key (Optional)
1. Go to [Perplexity Settings](https://www.perplexity.ai/settings/api)
2. Create a new API key
3. Copy the key (starts with `pplx-`)

## 📁 Project Structure

```
src/
├── components/
│   ├── admin/          # Admin-specific components
│   │   ├── AdminDashboard.tsx
│   │   ├── AdminHeader.tsx
│   │   ├── AdminLayout.tsx
│   │   ├── AdminLogin.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── AIAgentChat.tsx
│   │   └── ApiKeySetup.tsx
│   └── ui/             # Reusable UI components
├── lib/
│   ├── api.ts          # AI service integration
│   └── utils.ts        # Utility functions
├── pages/              # Page components
├── assets/             # Static assets
└── index.css           # Global styles & design tokens
```

## 🎨 Customization

### Design System

The template uses a semantic design system defined in:
- `src/index.css` - CSS custom properties
- `tailwind.config.ts` - Tailwind configuration

### Color Scheme

Modify the CSS variables in `src/index.css`:

```css
:root {
  --primary: 262 83% 58%;    # Main brand color
  --secondary: 220 14% 96%;  # Secondary color
  --accent: 262 83% 58%;     # Accent color
  --background: 0 0% 100%;   # Background color
  --foreground: 222 47% 11%; # Text color
}
```

### Adding New Features

1. Create components in `src/components/admin/`
2. Add routes in `src/App.tsx`
3. Update navigation in `AdminSidebar.tsx`

## 🤖 AI Assistant Features

- **Multi-Provider Support**: Switch between OpenAI and Perplexity AI
- **Context Awareness**: Understands admin panel context
- **Quick Actions**: Pre-defined admin tasks
- **Secure**: API keys stored locally (frontend-only)

## 🔧 Environment Setup

### For Production (Recommended: Supabase)

For production applications, use Supabase Edge Functions to securely handle API keys:

1. Connect to Supabase
2. Add API keys to Supabase secrets
3. Create Edge Functions for AI API calls
4. Update the `AIService` to call your Edge Functions

### Frontend-Only Setup

API keys are stored in localStorage for demo purposes. Not recommended for production.

## 📦 Deployment

### CapRover (Self-Hosted)

Deploy to your own CapRover instance with one click:

1. Push your code to GitHub
2. In CapRover dashboard, go to Apps → One-Click Apps/Databases
3. Select "Deploy from GitHub" 
4. Enter your repository URL
5. Click "Deploy"

Or deploy manually:
```bash
# Install CapRover CLI
npm install -g caprover

# Deploy to your CapRover server
caprover deploy
```

### Vercel (Recommended)

```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Netlify

```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### GitHub Pages

```bash
npm run build
# Deploy the dist/ folder to GitHub Pages
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the amazing UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icons
- [OpenAI](https://openai.com/) for GPT API
- [Perplexity](https://perplexity.ai/) for search-augmented AI

## 🔗 Links

- [Live Demo](https://your-demo-url.com)
- [Documentation](https://your-docs-url.com)
- [Report Bug](https://github.com/your-username/your-project-name/issues)
- [Request Feature](https://github.com/your-username/your-project-name/issues)

---

⭐ **Star this repository if you found it helpful!**

Made with ❤️ using Lovable AI