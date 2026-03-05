# AI Readiness Assessment Tool - Frontend

A modern, full-stack web application built with React and Next.js that helps organizations assess whether their legacy or custom-built applications are ready for AI integration.

## Problem Statement

Most organizations rely on legacy or custom-built web applications (Java, MEAN, MERN stack). While there is high demand to integrate AI features into these platforms, many are not structurally ready to support AI, leading to integration failures or security risks. This tool provides a standardized way to scan application code and design documents to objectively verify AI readiness.

## Features

### 1. Home Page (`/`)
- Modern, gradient-based landing page
- Overview of 8 assessment categories
- Clear call-to-action for starting assessments
- Responsive design with dark mode support

### 2. Upload Page (`/upload`)
- Drag-and-drop file upload interface
- Support for multiple file formats: ZIP, PDF, TXT, source code files
- Repository link input for GitHub/GitLab integration
- **Priority Configuration**: Users can set priority levels (Low/Medium/High) for each of the 8 assessment categories:
  1. **Data Layer Readiness** - Multi-modal storage, real-time streaming, sensitive data handling
  2. **Interoperability & Integration** - API standards, OAuth, data model interoperability
  3. **Security & Protection** - RBAC, encryption, audit logging, PII masking, bias detection
  4. **AI-Enabled UX Foundation** - Multimodal I/O, conversational support, context-aware workflows
  5. **Scalability & Performance** - Horizontal scaling, caching, cost management
  6. **Engineering Readiness** - CI/CD maturity, feature experimentation, observability
  7. **Accessibility & Inclusivity** - Localization, assistive tech, cognitive accessibility
  8. **AI Compliance Readiness** - Explainability, traceability, data sovereignty

### 3. Dashboard Page (`/dashboard`)
- **Overall Readiness Score** (0-100%) with visual circular progress indicator
- **Category-wise breakdown** with expandable details showing sub-criteria scores
- **Key Recommendations** with priority levels, impact assessment, and effort estimation
- **Analyzed Files** section showing all uploaded sources
- Export/print functionality for reports
- Interactive UI with collapsible sections

## Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **UI Library**: React 19.2.3
- **Styling**: Tailwind CSS 4
- **Language**: JavaScript (ES6+)
- **State Management**: React Hooks (useState, useEffect)
- **Routing**: Next.js App Router with client-side navigation

## Project Structure

```
frontend/
├── src/
│   └── app/
│       ├── layout.js           # Root layout with fonts and metadata
│       ├── globals.css         # Global styles and Tailwind imports
│       ├── page.js             # Home page
│       ├── upload/
│       │   └── page.js         # Upload page with file handling
│       └── dashboard/
│           └── page.js         # Assessment results dashboard
├── public/                     # Static assets
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Assessment Categories Explained

### Priority Levels

- **High Priority**: Critical areas that must be thoroughly evaluated. Issues here have the most impact on AI readiness.
- **Medium Priority**: Important areas that should be checked, but not as critical.
- **Low Priority**: Nice-to-have features that won't significantly impact overall readiness.

### The 8 Assessment Dimensions

Each category contains multiple sub-criteria that are evaluated:

1. **Data Layer Readiness** (6 sub-criteria)
   - Multi-modal data storage support
   - Real-time data access and streaming
   - Event and state data capture
   - Sensitive data handling (encryption, masking)
   - Data accessibility (not locked in proprietary formats)
   - Data quality monitoring mechanism

2. **Interoperability & Integration** (5 sub-criteria)
   - API Standards & Design (REST, OpenAPI)
   - Data Model Interoperability
   - Authentication & Authorization (OAuth 2.0, OIDC)
   - Integration Ecosystem
   - Cross-application context sharing

3. **Security & Protection** (9 sub-criteria)
   - Authentication & Access Control (RBAC)
   - Data Security (encryption, classification)
   - AI-Specific Data Privacy (PII masking, tokenization)
   - Audit, Logging & Monitoring
   - Human-in-the-loop for sensitive actions
   - Data Residency & Sovereignty
   - API Security (rate limiting, validation)
   - Bias detection and mitigation
   - Abuse prevention mechanisms

4. **AI-Enabled UX Foundation** (7 sub-criteria)
   - Multimodal input/output readiness
   - Conversational interaction support
   - Context-aware UX workflow support
   - User feedback loop in UI
   - Personalization hooks
   - Graceful failover and exception handling
   - Configurability and control mechanism

5. **Scalability & Performance** (7 sub-criteria)
   - Computational Scalability
   - Caching & Reuse features
   - Cost management & traceability
   - Resource Utilization tracking
   - Architectural best practices
   - Performance and SLA tracking
   - Disaster recovery, failover

6. **Engineering Readiness** (6 sub-criteria)
   - CI/CD Maturity
   - Feature experimentation capability
   - Infrastructure Automation & Scalability
   - Observability & Insights Maturity
   - Developer Experience & Velocity
   - Organizational Transformation Readiness

7. **Accessibility & Inclusivity** (5 sub-criteria)
   - Language & Localization support
   - Cognitive Accessibility
   - Cognitive load reduction
   - Assistive tech compatibility
   - AI Bias & Fairness testing

8. **AI Compliance Readiness** (4 sub-criteria)
   - Explainability and traceability support
   - Data residency and sovereignty support
   - Transparency of data and intelligence
   - Documentation & Audit Trail

## User Flow

1. **Landing** → User arrives at home page, learns about the tool
2. **Upload** → User uploads files/repo link and sets assessment priorities
3. **Analysis** → System shows loading state while processing (simulated)
4. **Results** → User views comprehensive dashboard with scores and recommendations
5. **Export** → User can download/print the report or run a new assessment

## Design Principles

- **Modern UI/UX**: Gradient backgrounds, smooth transitions, hover effects
- **Responsive Design**: Mobile-first approach, works on all screen sizes
- **Dark Mode**: Full dark mode support with proper contrast
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Performance**: Optimized with Next.js App Router and Turbopack
- **Visual Hierarchy**: Clear information architecture with proper spacing

## Future Enhancements

- Backend integration with FastAPI for actual code analysis
- Real file parsing and scanning engine (Rule-based or LLM-assisted)
- User authentication and saved assessments
- Comparison reports across multiple assessments
- Manual score override and architect remarks
- Detailed sub-criteria analysis with code snippets
- Integration with CI/CD pipelines

## Deployment

### Recommended Platforms

- **Vercel** (Recommended for Next.js)
- **Netlify**
- **GitHub Pages** (with static export)

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Contributing

This project follows professional engineering standards:

1. **No blind copy-paste**: Understand every line of code
2. **Design first**: Create wireframes before implementation
3. **Git hygiene**: Meaningful commits, proper branching
4. **Code quality**: Follow ESLint rules, maintain consistency

## License

This project is part of an academic internship program focused on AI integration assessment.

## Team

- Frontend Development: React + Next.js + Tailwind CSS
- Backend Development: FastAPI (separate repository)
- Assessment Engine: Rule-based + LLM-assisted analysis

---

**Note**: This is the frontend portion of the AI Readiness Assessment Tool. The backend API and scanning engine are developed separately.
