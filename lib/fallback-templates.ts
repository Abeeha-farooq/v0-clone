import type { GeneratedPage, ProjectFile } from "./types"

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function extractKeywords(prompt: string): { title: string; subtitle: string; industry: string } {
  const lower = prompt.toLowerCase()

  const industries: Record<string, string> = {
    saas: "SaaS Platform",
    ecommerce: "E-Commerce",
    restaurant: "Restaurant",
    portfolio: "Portfolio",
    agency: "Creative Agency",
    fitness: "Fitness",
    health: "Health & Wellness",
    ai: "AI Technology",
    crypto: "Blockchain",
    education: "Education",
    travel: "Travel",
    fintech: "FinTech",
    startup: "Startup",
    app: "Mobile App",
  }

  let industry = "Digital Platform"
  for (const [key, value] of Object.entries(industries)) {
    if (lower.includes(key)) {
      industry = value
      break
    }
  }

  const words = prompt.split(" ").filter((w) => w.length > 2)
  const title = words.slice(0, 4).join(" ") || "Your Next Project"
  const subtitle = prompt.length > 20 ? prompt.slice(0, 80) : `A beautiful ${industry} landing page`

  return { title, subtitle, industry }
}

function generateModernMinimal(prompt: string): GeneratedPage {
  const { title, subtitle } = extractKeywords(prompt)
  const safeTitle = escapeHtml(title)
  const safeSubtitle = escapeHtml(subtitle)

  return {
    name: "Modern Minimal",
    description: "A clean, minimal design with elegant typography and subtle animations",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { font-family: 'Inter', sans-serif; }
    html { scroll-behavior: smooth; }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .animate-fade-up { animation: fadeInUp 0.8s ease-out forwards; }
    .animate-fade-in { animation: fadeIn 1s ease-out forwards; }
    .delay-100 { animation-delay: 0.1s; }
    .delay-200 { animation-delay: 0.2s; }
    .delay-300 { animation-delay: 0.3s; }
    .delay-400 { animation-delay: 0.4s; }
    .delay-500 { animation-delay: 0.5s; }
  </style>
</head>
<body class="bg-white text-gray-900">
  <!-- Navigation -->
  <nav class="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <span class="text-xl font-semibold tracking-tight">${safeTitle.split(" ")[0] || "Brand"}</span>
      <div class="hidden md:flex items-center gap-8">
        <a href="#features" class="text-sm text-gray-500 hover:text-gray-900 transition-colors">Features</a>
        <a href="#about" class="text-sm text-gray-500 hover:text-gray-900 transition-colors">About</a>
        <a href="#testimonials" class="text-sm text-gray-500 hover:text-gray-900 transition-colors">Testimonials</a>
        <a href="#cta" class="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">Get Started</a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="min-h-screen flex items-center justify-center px-6 pt-16">
    <div class="max-w-3xl text-center">
      <div class="opacity-0 animate-fade-up">
        <span class="inline-block px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium tracking-wide uppercase mb-6">Now Available</span>
      </div>
      <h1 class="opacity-0 animate-fade-up delay-100 text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
        ${safeTitle}
      </h1>
      <p class="opacity-0 animate-fade-up delay-200 text-lg md:text-xl text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
        ${safeSubtitle}. Designed with simplicity and power in mind.
      </p>
      <div class="opacity-0 animate-fade-up delay-300 flex flex-col sm:flex-row gap-3 justify-center">
        <a href="#cta" class="bg-gray-900 text-white px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 transition-all hover:shadow-lg">
          Start Building
        </a>
        <a href="#features" class="border border-gray-200 text-gray-700 px-8 py-3.5 rounded-full font-medium hover:bg-gray-50 transition-colors">
          Learn More
        </a>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section id="features" class="py-24 px-6 bg-gray-50">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Everything you need</h2>
        <p class="text-gray-500 max-w-md mx-auto">Powerful features designed to help you work smarter, not harder.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
          <div class="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mb-5">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Lightning Fast</h3>
          <p class="text-gray-500 text-sm leading-relaxed">Optimized performance that loads in milliseconds. Your users will love the speed.</p>
        </div>
        <div class="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
          <div class="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mb-5">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Secure by Default</h3>
          <p class="text-gray-500 text-sm leading-relaxed">Enterprise-grade security built in from day one. Your data is always protected.</p>
        </div>
        <div class="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
          <div class="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mb-5">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Fully Responsive</h3>
          <p class="text-gray-500 text-sm leading-relaxed">Looks stunning on every screen. From mobile to desktop, always pixel-perfect.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Stats Section -->
  <section id="about" class="py-24 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="grid md:grid-cols-4 gap-8 text-center">
        <div>
          <div class="text-4xl font-bold mb-1">10K+</div>
          <div class="text-gray-500 text-sm">Active Users</div>
        </div>
        <div>
          <div class="text-4xl font-bold mb-1">99.9%</div>
          <div class="text-gray-500 text-sm">Uptime</div>
        </div>
        <div>
          <div class="text-4xl font-bold mb-1">50M+</div>
          <div class="text-gray-500 text-sm">Requests Served</div>
        </div>
        <div>
          <div class="text-4xl font-bold mb-1">4.9</div>
          <div class="text-gray-500 text-sm">User Rating</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section id="testimonials" class="py-24 px-6 bg-gray-50">
    <div class="max-w-6xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-16">Loved by builders</h2>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white p-8 rounded-2xl border border-gray-100">
          <div class="flex items-center gap-1 mb-4">
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
          </div>
          <p class="text-gray-600 text-sm leading-relaxed mb-4">"This completely transformed how we build products. The speed and quality are unmatched."</p>
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div>
              <div class="text-sm font-medium">Sarah Chen</div>
              <div class="text-xs text-gray-400">CTO, TechFlow</div>
            </div>
          </div>
        </div>
        <div class="bg-white p-8 rounded-2xl border border-gray-100">
          <div class="flex items-center gap-1 mb-4">
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
          </div>
          <p class="text-gray-600 text-sm leading-relaxed mb-4">"We shipped our new product in half the time. The developer experience is incredible."</p>
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div>
              <div class="text-sm font-medium">Alex Rivera</div>
              <div class="text-xs text-gray-400">Founder, LaunchPad</div>
            </div>
          </div>
        </div>
        <div class="bg-white p-8 rounded-2xl border border-gray-100">
          <div class="flex items-center gap-1 mb-4">
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
            <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
          </div>
          <p class="text-gray-600 text-sm leading-relaxed mb-4">"Best tool we've added to our stack. The team adopted it instantly and productivity soared."</p>
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div>
              <div class="text-sm font-medium">Maria Santos</div>
              <div class="text-xs text-gray-400">VP Eng, DataScale</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section id="cta" class="py-24 px-6">
    <div class="max-w-2xl mx-auto text-center">
      <h2 class="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
      <p class="text-gray-500 mb-8">Join thousands of builders who are already shipping faster.</p>
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <a href="#" class="bg-gray-900 text-white px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 transition-all hover:shadow-lg">
          Start Free Trial
        </a>
        <a href="#" class="border border-gray-200 text-gray-700 px-8 py-3.5 rounded-full font-medium hover:bg-gray-50 transition-colors">
          Contact Sales
        </a>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-gray-100 py-12 px-6">
    <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <span class="text-sm text-gray-400">&copy; 2026 ${safeTitle.split(" ")[0] || "Brand"}. All rights reserved.</span>
      <div class="flex gap-6">
        <a href="#" class="text-sm text-gray-400 hover:text-gray-600 transition-colors">Privacy</a>
        <a href="#" class="text-sm text-gray-400 hover:text-gray-600 transition-colors">Terms</a>
        <a href="#" class="text-sm text-gray-400 hover:text-gray-600 transition-colors">Contact</a>
      </div>
    </div>
  </footer>
</body>
</html>`,
  }
}

function generateBoldCreative(prompt: string): GeneratedPage {
  const { title, subtitle } = extractKeywords(prompt)
  const safeTitle = escapeHtml(title)
  const safeSubtitle = escapeHtml(subtitle)

  return {
    name: "Bold Creative",
    description: "A vibrant, colorful design with strong visual impact and dynamic sections",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { font-family: 'Space Grotesk', sans-serif; }
    html { scroll-behavior: smooth; }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
    .float { animation: float 3s ease-in-out infinite; }
    .gradient-animate { background-size: 200% 200%; animation: gradientShift 8s ease infinite; }
    .glow { box-shadow: 0 0 40px rgba(99, 102, 241, 0.3); }
  </style>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: { 50: '#eef2ff', 100: '#e0e7ff', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 900: '#312e81' }
          }
        }
      }
    }
  <\/script>
</head>
<body class="bg-gray-950 text-white">
  <!-- Navigation -->
  <nav class="fixed top-0 w-full bg-gray-950/80 backdrop-blur-xl z-50 border-b border-white/5">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <span class="text-xl font-bold bg-gradient-to-r from-brand-500 to-pink-500 bg-clip-text text-transparent">${safeTitle.split(" ")[0] || "Brand"}</span>
      <div class="hidden md:flex items-center gap-8">
        <a href="#features" class="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
        <a href="#how" class="text-sm text-gray-400 hover:text-white transition-colors">How it Works</a>
        <a href="#pricing" class="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
        <a href="#cta" class="bg-gradient-to-r from-brand-500 to-pink-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">Get Started</a>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section class="min-h-screen flex items-center justify-center px-6 pt-16 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-br from-brand-900/50 via-gray-950 to-pink-900/30 gradient-animate"></div>
    <div class="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl"></div>
    <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"></div>
    <div class="relative z-10 max-w-4xl text-center">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur rounded-full text-xs font-medium mb-8 border border-white/10">
        <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
        New Release Available
      </div>
      <h1 class="text-5xl md:text-8xl font-bold mb-6 leading-[1.05]">
        <span class="bg-gradient-to-r from-white via-brand-100 to-pink-200 bg-clip-text text-transparent">${safeTitle}</span>
      </h1>
      <p class="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
        ${safeSubtitle}. Built for the modern web with cutting-edge technology.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#cta" class="bg-gradient-to-r from-brand-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all glow">
          Start Building Free
        </a>
        <a href="#features" class="border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white/5 transition-colors">
          Watch Demo
        </a>
      </div>
      <div class="mt-16 flex items-center justify-center gap-8 text-sm text-gray-500">
        <span>Trusted by 10,000+ developers</span>
        <span>|</span>
        <span>No credit card required</span>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section id="features" class="py-24 px-6 relative">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-brand-500 text-sm font-semibold uppercase tracking-wider">Features</span>
        <h2 class="text-3xl md:text-5xl font-bold mt-3 mb-4">Supercharge your workflow</h2>
        <p class="text-gray-400 max-w-md mx-auto">Everything you need to build, deploy, and scale your ideas.</p>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="group bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all hover:border-brand-500/50">
          <div class="w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Blazing Fast</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Sub-millisecond response times powered by edge computing.</p>
        </div>
        <div class="group bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all hover:border-pink-500/50">
          <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-700 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Developer Love</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Intuitive APIs and docs that make building a joy.</p>
        </div>
        <div class="group bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all hover:border-cyan-500/50">
          <div class="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-700 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Enterprise Security</h3>
          <p class="text-gray-400 text-sm leading-relaxed">SOC 2 compliant with end-to-end encryption.</p>
        </div>
        <div class="group bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all hover:border-emerald-500/50">
          <div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-700 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Global Scale</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Deploy to 30+ regions worldwide with one click.</p>
        </div>
        <div class="group bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all hover:border-amber-500/50">
          <div class="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-700 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">99.99% Uptime</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Guaranteed availability with auto-healing infrastructure.</p>
        </div>
        <div class="group bg-white/5 backdrop-blur border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all hover:border-purple-500/50">
          <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-700 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
          </div>
          <h3 class="text-lg font-semibold mb-2">Open Source</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Fully transparent codebase with an active community.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- How it Works -->
  <section id="how" class="py-24 px-6 bg-white/[0.02]">
    <div class="max-w-4xl mx-auto text-center">
      <span class="text-pink-500 text-sm font-semibold uppercase tracking-wider">How it works</span>
      <h2 class="text-3xl md:text-5xl font-bold mt-3 mb-16">Three simple steps</h2>
      <div class="grid md:grid-cols-3 gap-12">
        <div>
          <div class="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">1</div>
          <h3 class="text-lg font-semibold mb-2">Connect</h3>
          <p class="text-gray-400 text-sm">Integrate with your existing tools in minutes.</p>
        </div>
        <div>
          <div class="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-700 rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">2</div>
          <h3 class="text-lg font-semibold mb-2">Build</h3>
          <p class="text-gray-400 text-sm">Create stunning experiences with our powerful SDK.</p>
        </div>
        <div>
          <div class="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">3</div>
          <h3 class="text-lg font-semibold mb-2">Ship</h3>
          <p class="text-gray-400 text-sm">Deploy globally with zero configuration needed.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section id="cta" class="py-24 px-6">
    <div class="max-w-4xl mx-auto">
      <div class="bg-gradient-to-r from-brand-600 to-pink-600 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)] pointer-events-none"></div>
        <div class="relative">
          <h2 class="text-3xl md:text-5xl font-bold mb-4">Start building today</h2>
          <p class="text-white/70 text-lg mb-8 max-w-lg mx-auto">Get started for free. No credit card required. Scale when you're ready.</p>
          <a href="#" class="inline-block bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Get Started Free
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-white/10 py-12 px-6">
    <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <span class="font-bold bg-gradient-to-r from-brand-500 to-pink-500 bg-clip-text text-transparent">${safeTitle.split(" ")[0] || "Brand"}</span>
      <span class="text-sm text-gray-500">&copy; 2026 All rights reserved.</span>
      <div class="flex gap-6">
        <a href="#" class="text-sm text-gray-500 hover:text-white transition-colors">Privacy</a>
        <a href="#" class="text-sm text-gray-500 hover:text-white transition-colors">Terms</a>
        <a href="#" class="text-sm text-gray-500 hover:text-white transition-colors">Twitter</a>
      </div>
    </div>
  </footer>
</body>
</html>`,
  }
}

function generateProfessionalCorporate(prompt: string): GeneratedPage {
  const { title, subtitle } = extractKeywords(prompt)
  const safeTitle = escapeHtml(title)
  const safeSubtitle = escapeHtml(subtitle)

  return {
    name: "Professional Corporate",
    description: "A structured, trustworthy design with professional layout and detailed sections",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { font-family: 'DM Sans', sans-serif; }
    html { scroll-behavior: smooth; }
  </style>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            navy: { 50: '#f0f4ff', 100: '#dbe4ff', 500: '#1e40af', 600: '#1e3a8a', 700: '#1e3372', 800: '#172554', 900: '#0f172a' }
          }
        }
      }
    }
  <\/script>
</head>
<body class="bg-white text-gray-900">
  <!-- Navigation -->
  <nav class="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-navy-500 rounded-lg flex items-center justify-center">
          <span class="text-white font-bold text-sm">${(safeTitle.split(" ")[0] || "B")[0]}</span>
        </div>
        <span class="text-lg font-bold text-navy-900">${safeTitle.split(" ")[0] || "Brand"}</span>
      </div>
      <div class="hidden md:flex items-center gap-8">
        <a href="#solutions" class="text-sm text-gray-600 hover:text-navy-600 transition-colors font-medium">Solutions</a>
        <a href="#features" class="text-sm text-gray-600 hover:text-navy-600 transition-colors font-medium">Features</a>
        <a href="#enterprise" class="text-sm text-gray-600 hover:text-navy-600 transition-colors font-medium">Enterprise</a>
        <a href="#contact" class="text-sm text-gray-600 hover:text-navy-600 transition-colors font-medium">Contact</a>
        <a href="#contact" class="bg-navy-500 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-navy-600 transition-colors shadow-md shadow-navy-500/20">Request Demo</a>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section class="pt-32 pb-20 px-6 bg-gradient-to-b from-navy-50 to-white">
    <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <div>
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-navy-100 text-navy-600 rounded-full text-xs font-semibold mb-6">
          <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          Rated #1 in customer satisfaction
        </div>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 leading-[1.1] mb-6">
          ${safeTitle}
        </h1>
        <p class="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
          ${safeSubtitle}. Trusted by Fortune 500 companies to deliver reliable, scalable solutions.
        </p>
        <div class="flex flex-col sm:flex-row gap-3">
          <a href="#contact" class="bg-navy-500 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-navy-600 transition-all shadow-lg shadow-navy-500/25 text-center">
            Schedule a Demo
          </a>
          <a href="#solutions" class="border-2 border-navy-200 text-navy-700 px-7 py-3.5 rounded-lg font-semibold hover:bg-navy-50 transition-colors text-center">
            View Solutions
          </a>
        </div>
        <div class="flex items-center gap-6 mt-8 pt-8 border-t border-gray-200">
          <div class="flex -space-x-2">
            <div class="w-8 h-8 bg-navy-200 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-blue-200 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-sky-200 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-indigo-200 rounded-full border-2 border-white"></div>
          </div>
          <span class="text-sm text-gray-500">Join <strong class="text-navy-900">2,500+</strong> enterprise teams</span>
        </div>
      </div>
      <div class="hidden md:block">
        <div class="bg-gradient-to-br from-navy-100 to-blue-50 rounded-2xl p-8 border border-navy-100 shadow-2xl shadow-navy-200/30">
          <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-3 h-3 bg-red-400 rounded-full"></div>
              <div class="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div class="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div class="space-y-3">
              <div class="h-4 bg-navy-100 rounded w-3/4"></div>
              <div class="h-4 bg-gray-100 rounded w-full"></div>
              <div class="h-4 bg-gray-100 rounded w-5/6"></div>
              <div class="h-8 bg-navy-500 rounded-lg w-1/3 mt-4"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Trust Badges -->
  <section class="py-12 px-6 border-y border-gray-100 bg-gray-50">
    <div class="max-w-7xl mx-auto">
      <p class="text-center text-xs text-gray-400 uppercase tracking-wider font-semibold mb-8">Trusted by industry leaders</p>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-40">
        <div class="text-2xl font-bold text-gray-900">Acme Inc</div>
        <div class="text-2xl font-bold text-gray-900">Globex</div>
        <div class="text-2xl font-bold text-gray-900">Initech</div>
        <div class="text-2xl font-bold text-gray-900">Umbrella</div>
        <div class="text-2xl font-bold text-gray-900">Stark</div>
      </div>
    </div>
  </section>

  <!-- Solutions -->
  <section id="solutions" class="py-24 px-6">
    <div class="max-w-7xl mx-auto">
      <div class="max-w-2xl mb-16">
        <span class="text-navy-500 text-sm font-semibold uppercase tracking-wider">Solutions</span>
        <h2 class="text-3xl md:text-4xl font-bold text-navy-900 mt-3 mb-4">Built for every team</h2>
        <p class="text-gray-600 leading-relaxed">From startups to enterprises, our platform adapts to your needs with scalable, secure solutions.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white p-8 rounded-xl border border-gray-200 hover:border-navy-300 hover:shadow-lg transition-all group">
          <div class="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-navy-500 transition-colors">
            <svg class="w-6 h-6 text-navy-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
          </div>
          <h3 class="text-lg font-bold text-navy-900 mb-2">Enterprise</h3>
          <p class="text-gray-500 text-sm leading-relaxed mb-4">Custom solutions with dedicated support, SLA guarantees, and advanced compliance features.</p>
          <a href="#" class="text-navy-500 text-sm font-semibold hover:text-navy-700 transition-colors">Learn more &rarr;</a>
        </div>
        <div class="bg-white p-8 rounded-xl border border-gray-200 hover:border-navy-300 hover:shadow-lg transition-all group">
          <div class="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-navy-500 transition-colors">
            <svg class="w-6 h-6 text-navy-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          </div>
          <h3 class="text-lg font-bold text-navy-900 mb-2">Teams</h3>
          <p class="text-gray-500 text-sm leading-relaxed mb-4">Collaboration tools, shared workspaces, and team management built for growing companies.</p>
          <a href="#" class="text-navy-500 text-sm font-semibold hover:text-navy-700 transition-colors">Learn more &rarr;</a>
        </div>
        <div class="bg-white p-8 rounded-xl border border-gray-200 hover:border-navy-300 hover:shadow-lg transition-all group">
          <div class="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-navy-500 transition-colors">
            <svg class="w-6 h-6 text-navy-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
          </div>
          <h3 class="text-lg font-bold text-navy-900 mb-2">Developers</h3>
          <p class="text-gray-500 text-sm leading-relaxed mb-4">Powerful APIs, SDKs, and documentation that make integration seamless and fast.</p>
          <a href="#" class="text-navy-500 text-sm font-semibold hover:text-navy-700 transition-colors">Learn more &rarr;</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section id="features" class="py-24 px-6 bg-navy-900 text-white">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Why choose us</h2>
        <p class="text-navy-200 max-w-md mx-auto">Industry-leading features that set us apart.</p>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div class="text-center">
          <div class="text-4xl font-bold mb-2">99.99%</div>
          <div class="text-navy-300 text-sm">Uptime SLA</div>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold mb-2">SOC 2</div>
          <div class="text-navy-300 text-sm">Certified</div>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold mb-2">24/7</div>
          <div class="text-navy-300 text-sm">Support</div>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold mb-2">150+</div>
          <div class="text-navy-300 text-sm">Integrations</div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section id="contact" class="py-24 px-6">
    <div class="max-w-3xl mx-auto text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Ready to transform your business?</h2>
      <p class="text-gray-600 text-lg mb-8">Talk to our team and discover how we can help you achieve your goals.</p>
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <a href="#" class="bg-navy-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-navy-600 transition-all shadow-lg shadow-navy-500/25">
          Schedule a Demo
        </a>
        <a href="#" class="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
          Contact Sales
        </a>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-navy-900 text-white py-16 px-6">
    <div class="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
      <div>
        <div class="flex items-center gap-2 mb-4">
          <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span class="text-navy-900 font-bold text-sm">${(safeTitle.split(" ")[0] || "B")[0]}</span>
          </div>
          <span class="font-bold">${safeTitle.split(" ")[0] || "Brand"}</span>
        </div>
        <p class="text-navy-300 text-sm leading-relaxed">Enterprise-grade solutions for modern businesses.</p>
      </div>
      <div>
        <h4 class="font-semibold mb-4 text-sm">Product</h4>
        <div class="flex flex-col gap-2">
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Features</a>
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Pricing</a>
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Changelog</a>
        </div>
      </div>
      <div>
        <h4 class="font-semibold mb-4 text-sm">Company</h4>
        <div class="flex flex-col gap-2">
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">About</a>
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Blog</a>
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Careers</a>
        </div>
      </div>
      <div>
        <h4 class="font-semibold mb-4 text-sm">Legal</h4>
        <div class="flex flex-col gap-2">
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Privacy</a>
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Terms</a>
          <a href="#" class="text-navy-300 text-sm hover:text-white transition-colors">Security</a>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10">
      <p class="text-navy-400 text-sm text-center">&copy; 2026 ${safeTitle.split(" ")[0] || "Brand"}. All rights reserved.</p>
    </div>
  </footer>
</body>
</html>`,
  }
}

function generateProjectFiles(prompt: string): ProjectFile[] {
  const { title } = extractKeywords(prompt)
  const safeTitle = title.replace(/'/g, "\\'")

  return [
    {
      path: "app/layout.tsx",
      content: `import type { Metadata } from 'next'\nimport { Inter } from 'next/font/google'\nimport './globals.css'\n\nconst inter = Inter({ subsets: ['latin'] })\n\nexport const metadata: Metadata = {\n  title: '${safeTitle}',\n  description: 'AI-generated landing page',\n}\n\nexport default function RootLayout({\n  children,\n}: {\n  children: React.ReactNode\n}) {\n  return (\n    <html lang="en">\n      <body className={inter.className}>{children}</body>\n    </html>\n  )\n}`,
      type: "tsx",
    },
    {
      path: "app/page.tsx",
      content: `import { Hero } from '@/components/hero'\nimport { Features } from '@/components/features'\nimport { Testimonials } from '@/components/testimonials'\nimport { CTA } from '@/components/cta'\nimport { Footer } from '@/components/footer'\n\nexport default function Home() {\n  return (\n    <main>\n      <Hero />\n      <Features />\n      <Testimonials />\n      <CTA />\n      <Footer />\n    </main>\n  )\n}`,
      type: "tsx",
    },
    {
      path: "components/hero.tsx",
      content: `export function Hero() {\n  return (\n    <section className="min-h-screen flex items-center justify-center px-6">\n      <div className="max-w-3xl text-center">\n        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">\n          ${safeTitle}\n        </h1>\n        <p className="text-lg text-gray-500 mb-8">\n          Built with Next.js, Tailwind CSS, and AI\n        </p>\n        <button className="bg-black text-white px-8 py-3 rounded-full">\n          Get Started\n        </button>\n      </div>\n    </section>\n  )\n}`,
      type: "tsx",
    },
    {
      path: "app/globals.css",
      content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n:root {\n  --foreground-rgb: 0, 0, 0;\n  --background-rgb: 255, 255, 255;\n}\n\nbody {\n  color: rgb(var(--foreground-rgb));\n  background: rgb(var(--background-rgb));\n}`,
      type: "css",
    },
    {
      path: "package.json",
      content: `{\n  "name": "${safeTitle.toLowerCase().replace(/\\s+/g, "-")}",\n  "version": "0.1.0",\n  "private": true,\n  "scripts": {\n    "dev": "next dev",\n    "build": "next build",\n    "start": "next start"\n  },\n  "dependencies": {\n    "next": "14.0.0",\n    "react": "18.2.0",\n    "react-dom": "18.2.0",\n    "tailwindcss": "3.3.0"\n  }\n}`,
      type: "json",
    },
    {
      path: "tailwind.config.ts",
      content: `import type { Config } from 'tailwindcss'\n\nconst config: Config = {\n  content: [\n    './app/**/*.{js,ts,jsx,tsx}',\n    './components/**/*.{js,ts,jsx,tsx}',\n  ],\n  theme: { extend: {} },\n  plugins: [],\n}\nexport default config`,
      type: "ts",
    },
  ]
}

export function generateFallbackPages(prompt: string): {
  pages: GeneratedPage[]
  projectFiles: ProjectFile[]
} {
  return {
    pages: [
      generateModernMinimal(prompt),
      generateBoldCreative(prompt),
      generateProfessionalCorporate(prompt),
    ],
    projectFiles: generateProjectFiles(prompt),
  }
}
