Multi-Agent React Code Analyzer is a frontend-only AI system that allows developers to paste React code and receive intelligent analysis across four dimensions: Performance, Accessibility, Architecture, and Code Quality.

The system uses a custom-built multi-agent architecture where each agent is responsible for a specific analysis domain. These agents leverage LLMs (Groq/Gemini) along with AST parsing to detect real-world issues in React code.

Key Features:
- ⚡ Performance analysis (re-renders, memoization, expensive computations)
- ♿ Accessibility auditing (ARIA, semantic HTML, keyboard navigation)
- 🏗️ Architecture review (prop drilling, coupling, component structure)
- 🧹 Code quality checks (naming, DRY, readability, complexity)
- 🧠 Multi-agent orchestration system
- 📊 Real-time analysis timeline
- 🔄 Code diff viewer (original vs improved code)

Tech Stack:
- React + Vite
- TailwindCSS
- Groq / Gemini LLM API
- @babel/parser (AST analysis)
- Custom agent orchestration system

This project demonstrates advanced frontend architecture, AI integration, and real-world code analysis capabilities — built entirely without a backend.

Demo URL : https://multi-agent-react-code-analyzer.vercel.app/
