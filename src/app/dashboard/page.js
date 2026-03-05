"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ThemeToggle from "../components/ThemeToggle";

export default function Dashboard() {
  const router = useRouter();
  const [assessmentData, setAssessmentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedCategory, setExpandedCategory] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("assessmentData");
    if (!data) {
      router.push("/upload");
      return;
    }

    setAssessmentData(JSON.parse(data));
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-300">
            Loading assessment...
          </p>
        </div>
      </div>
    );
  }

  if (!assessmentData) return null;

  const overallScore = 76;

  const categoryScores = [
    {
      name: "1. Data Layer Readiness",
      score: 82,
      priority: assessmentData.priorities.dataLayer,
      status: "good",
      details:
        "Multi-modal storage capabilities with good data streaming support",
      icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4",
      subcriteria: [
        { name: "Multi-modal data storage", score: 85, status: "pass" },
        { name: "Real-time data access", score: 78, status: "pass" },
        { name: "Event & state capture", score: 80, status: "pass" },
        { name: "Sensitive data handling", score: 88, status: "pass" },
        { name: "Data accessibility", score: 75, status: "warning" },
        { name: "Data quality monitoring", score: 82, status: "pass" },
      ],
    },
    {
      name: "2. Interoperability & Integration",
      score: 68,
      priority: assessmentData.priorities.interoperability,
      status: "warning",
      details: "RESTful APIs present, OpenAPI documentation missing",
      icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
      subcriteria: [
        { name: "API standards & design", score: 70, status: "warning" },
        { name: "Data model interoperability", score: 65, status: "warning" },
        { name: "OAuth 2.0 / OIDC", score: 60, status: "warning" },
        { name: "Integration ecosystem", score: 72, status: "pass" },
        { name: "Cross-app context sharing", score: 68, status: "warning" },
      ],
    },
    {
      name: "3. Security & Protection",
      score: 74,
      priority: assessmentData.priorities.security,
      status: "warning",
      details: "Strong authentication, audit logging needs enhancement",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      subcriteria: [
        { name: "RBAC implementation", score: 80, status: "pass" },
        { name: "Data encryption", score: 85, status: "pass" },
        { name: "AI-specific PII masking", score: 70, status: "warning" },
        { name: "Audit & logging", score: 65, status: "warning" },
        { name: "Human-in-the-loop", score: 60, status: "warning" },
        { name: "Data residency controls", score: 75, status: "pass" },
        { name: "API security", score: 82, status: "pass" },
        { name: "Bias detection", score: 55, status: "fail" },
        { name: "Abuse prevention", score: 78, status: "pass" },
      ],
    },
    {
      name: "4. AI-Enabled UX Foundation",
      score: 62,
      priority: assessmentData.priorities.aiUX,
      status: "warning",
      details:
        "Basic UI present, needs multimodal and conversational capabilities",
      icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      subcriteria: [
        { name: "Multimodal I/O readiness", score: 55, status: "fail" },
        { name: "Conversational support", score: 50, status: "fail" },
        { name: "Context-aware workflows", score: 65, status: "warning" },
        { name: "User feedback loops", score: 70, status: "warning" },
        { name: "Personalization hooks", score: 68, status: "warning" },
        { name: "Graceful failover", score: 72, status: "pass" },
        { name: "Configurability controls", score: 65, status: "warning" },
      ],
    },
    {
      name: "5. Scalability & Performance",
      score: 79,
      priority: assessmentData.priorities.scalability,
      status: "good",
      details: "Good horizontal scaling potential, caching strategies in place",
      icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
      subcriteria: [
        { name: "Horizontal scaling", score: 82, status: "pass" },
        { name: "Caching & reuse", score: 75, status: "pass" },
        { name: "Cost management", score: 70, status: "warning" },
        { name: "Resource tracking", score: 80, status: "pass" },
        { name: "Architectural patterns", score: 85, status: "pass" },
        { name: "Performance tracking", score: 78, status: "pass" },
        { name: "Disaster recovery", score: 82, status: "pass" },
      ],
    },
    {
      name: "6. Engineering Readiness",
      score: 71,
      priority: assessmentData.priorities.engineering,
      status: "warning",
      details:
        "CI/CD present, observability and experimentation need improvement",
      icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
      subcriteria: [
        { name: "CI/CD maturity", score: 80, status: "pass" },
        { name: "Feature experimentation", score: 58, status: "fail" },
        { name: "Infrastructure automation", score: 75, status: "pass" },
        { name: "Observability maturity", score: 65, status: "warning" },
        { name: "Developer experience", score: 78, status: "pass" },
        { name: "Transformation readiness", score: 70, status: "warning" },
      ],
    },
    {
      name: "7. Accessibility & Inclusivity",
      score: 58,
      priority: assessmentData.priorities.accessibility,
      status: "warning",
      details:
        "Basic accessibility present, needs localization and assistive tech support",
      icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
      subcriteria: [
        { name: "Language & localization", score: 45, status: "fail" },
        { name: "Cognitive accessibility", score: 60, status: "warning" },
        { name: "Cognitive load reduction", score: 65, status: "warning" },
        { name: "Assistive tech compatibility", score: 55, status: "fail" },
        { name: "AI bias & fairness testing", score: 50, status: "fail" },
      ],
    },
    {
      name: "8. AI Compliance Readiness",
      score: 77,
      priority: assessmentData.priorities.compliance,
      status: "good",
      details: "Good documentation and audit trails, explainability needs work",
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      subcriteria: [
        { name: "Explainability support", score: 68, status: "warning" },
        { name: "Data residency & sovereignty", score: 82, status: "pass" },
        { name: "Transparency mechanisms", score: 75, status: "pass" },
        { name: "Documentation & audit trail", score: 85, status: "pass" },
      ],
    },
  ];

  const recommendations = [
    {
      priority: "high",
      category: "AI-Enabled UX",
      title: "Implement Multimodal Input/Output Support",
      description:
        "Add support for text, voice, and image inputs to enable rich AI interactions. Consider integrating Web Speech API and file upload handlers.",
      impact: "High",
      effort: "High",
    },
    {
      priority: "high",
      category: "Interoperability",
      title: "Add OpenAPI 3.0 Documentation",
      description:
        "Document all API endpoints using OpenAPI specification. This enables AI services to discover and integrate with your APIs programmatically.",
      impact: "High",
      effort: "Medium",
    },
    {
      priority: "high",
      category: "Security",
      title: "Implement Bias Detection Mechanisms",
      description:
        "Add monitoring and testing framework to detect and mitigate AI bias in model outputs and decision-making processes.",
      impact: "High",
      effort: "High",
    },
    {
      priority: "medium",
      category: "Security",
      title: "Enhance Audit Logging System",
      description:
        "Implement comprehensive audit trails for all AI-related operations, including model queries, data access, and sensitive actions.",
      impact: "Medium",
      effort: "Medium",
    },
    {
      priority: "medium",
      category: "Engineering",
      title: "Add Feature Experimentation Framework",
      description:
        "Implement A/B testing and feature flags to enable rapid AI feature experimentation and rollout.",
      impact: "Medium",
      effort: "Medium",
    },
    {
      priority: "medium",
      category: "Compliance",
      title: "Implement AI Explainability Layer",
      description:
        "Add mechanisms to trace and explain AI decisions, including model versioning and decision logging.",
      impact: "Medium",
      effort: "High",
    },
    {
      priority: "low",
      category: "Accessibility",
      title: "Add Internationalization (i18n) Support",
      description:
        "Implement multi-language support and localization framework for global AI feature deployment.",
      impact: "Low",
      effort: "Medium",
    },
    {
      priority: "low",
      category: "Accessibility",
      title: "Enhance Screen Reader Compatibility",
      description:
        "Ensure all AI-generated content and interactions are accessible via assistive technologies.",
      impact: "Low",
      effort: "Low",
    },
  ];

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600 dark:text-green-400";
    if (score >= 60) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const getScoreBackground = (score) => {
    if (score >= 80) return "from-green-500 to-emerald-500";
    if (score >= 60) return "from-yellow-500 to-orange-500";
    return "from-red-500 to-rose-500";
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      medium:
        "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    };
    return colors[priority] || colors.medium;
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <nav className="border-b border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <Link href="/" className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-linear-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <span className="text-base sm:text-xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                AI Readiness
              </span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />
              <Link
                href="/upload"
                className="hidden sm:block px-3 py-1.5 sm:px-4 sm:py-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer text-xs sm:text-sm"
              >
                New
              </Link>
              <button
                onClick={() => window.print()}
                className="hidden sm:block px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-xs sm:text-sm cursor-pointer"
              >
                Export
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-3 sm:mb-4">
            <Link
              href="/"
              className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
            >
              Home
            </Link>
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span className="truncate">Assessment Report</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            AI Readiness Assessment Report
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Generated on {new Date(assessmentData.timestamp).toLocaleString()}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-8 mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
            <div className="relative">
              <svg className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-slate-200 dark:text-slate-700 sm:hidden"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - overallScore / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 sm:hidden"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="72"
                  stroke="currentColor"
                  strokeWidth="14"
                  fill="none"
                  className="text-slate-200 dark:text-slate-700 hidden sm:block lg:hidden"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="72"
                  stroke="url(#gradient)"
                  strokeWidth="14"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 72}`}
                  strokeDashoffset={`${2 * Math.PI * 72 * (1 - overallScore / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 hidden sm:block lg:hidden"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="16"
                  fill="none"
                  className="text-slate-200 dark:text-slate-700 hidden lg:block"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="url(#gradient)"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${2 * Math.PI * 88 * (1 - overallScore / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 hidden lg:block"
                />
                <defs>
                  <linearGradient
                    id="gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      className="text-blue-500"
                      stopColor="currentColor"
                    />
                    <stop
                      offset="100%"
                      className="text-indigo-500"
                      stopColor="currentColor"
                    />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div
                    className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${getScoreColor(overallScore)}`}
                  >
                    {overallScore}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                    / 100
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4 text-center lg:text-left">
                Overall Readiness Score
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 mb-4 sm:mb-6 text-center lg:text-left">
                Your application shows{" "}
                <strong className="text-slate-900 dark:text-white">
                  good potential
                </strong>{" "}
                for AI integration with some areas requiring attention.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 sm:p-4 border border-green-200 dark:border-green-800">
                  <div className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">
                    3
                  </div>
                  <div className="text-xs sm:text-sm text-green-700 dark:text-green-300">
                    Strong
                  </div>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 sm:p-4 border border-yellow-200 dark:border-yellow-800">
                  <div className="text-xl sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                    4
                  </div>
                  <div className="text-xs sm:text-sm text-yellow-700 dark:text-yellow-300">
                    Warning
                  </div>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-3 sm:p-4 border border-red-200 dark:border-red-800">
                  <div className="text-xl sm:text-2xl font-bold text-red-600 dark:text-red-400">
                    1
                  </div>
                  <div className="text-xs sm:text-sm text-red-700 dark:text-red-300">
                    Critical
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 sm:p-4 border border-blue-200 dark:border-blue-800">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {assessmentData.files.length}
                  </div>
                  <div className="text-xs sm:text-sm text-blue-700 dark:text-blue-300">
                    Files
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8 items-stretch">
          <div className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-6 lg:p-8 flex flex-col">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-2">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              Category Scores
            </h2>

            <div className="space-y-3 overflow-y-auto max-h-[520px] pr-1 custom-scrollbar">
              {categoryScores.map((category, index) => (
                <div
                  key={index}
                  className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedCategory(
                        expandedCategory === index ? null : index,
                      )
                    }
                    className="w-full p-4 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <svg
                          className="w-5 h-5 text-slate-600 dark:text-slate-400 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={category.icon}
                          />
                        </svg>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">
                              {category.name}
                            </span>
                            <span
                              className={`text-xs px-2 py-1 rounded-full ${getPriorityBadge(category.priority)}`}
                            >
                              {category.priority}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                            {category.details}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xl font-bold ${getScoreColor(category.score)}`}
                        >
                          {category.score}%
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2 mt-3">
                      <div
                        className={`h-2 rounded-full bg-linear-to-r ${getScoreBackground(category.score)} transition-all duration-1000`}
                        style={{ width: `${category.score}%` }}
                      />
                    </div>
                  </button>

                  {expandedCategory === index && category.subcriteria && (
                    <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                      <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                        Detailed Criteria
                      </h4>
                      <div className="space-y-2">
                        {category.subcriteria.map((sub, subIndex) => (
                          <div
                            key={subIndex}
                            className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg"
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-2 h-2 rounded-full ${
                                  sub.status === "pass"
                                    ? "bg-green-500"
                                    : sub.status === "warning"
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                }`}
                              />
                              <span className="text-sm text-slate-700 dark:text-slate-300">
                                {sub.name}
                              </span>
                            </div>
                            <span
                              className={`text-sm font-semibold ${getScoreColor(sub.score)}`}
                            >
                              {sub.score}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-6 lg:p-8 flex flex-col">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-2">
              <svg
                className="w-6 h-6 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
              Key Recommendations
            </h2>

            <div className="space-y-4 overflow-y-auto max-h-[520px] pr-1 custom-scrollbar">
              {recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${getPriorityBadge(rec.priority)}`}
                        >
                          {rec.priority}
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                          {rec.category}
                        </span>
                      </div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {rec.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
                    {rec.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500 dark:text-slate-400">
                        Impact:
                      </span>
                      <span
                        className={`font-semibold ${
                          rec.impact === "High"
                            ? "text-red-600 dark:text-red-400"
                            : rec.impact === "Medium"
                              ? "text-yellow-600 dark:text-yellow-400"
                              : "text-green-600 dark:text-green-400"
                        }`}
                      >
                        {rec.impact}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500 dark:text-slate-400">
                        Effort:
                      </span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {rec.effort}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-4 sm:p-6 lg:p-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center gap-2">
            <svg
              className="w-6 h-6 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Assessment Summary
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                Files Analyzed
              </h3>
              <div className="space-y-2">
                {assessmentData.files.slice(0, 5).map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
                  >
                    <svg
                      className="w-4 h-4 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span className="truncate">{file.name}</span>
                  </div>
                ))}
                {assessmentData.files.length > 5 && (
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    +{assessmentData.files.length - 5} more files
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                Priority Settings
              </h3>
              <div className="space-y-2">
                {Object.entries(assessmentData.priorities).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-slate-600 dark:text-slate-400 capitalize">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadge(value)}`}
                      >
                        {value}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:hidden gap-3 mt-6">
          <Link
            href="/upload"
            className="w-full px-4 py-3 text-center bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-700 dark:hover:bg-slate-600 rounded-lg transition-colors font-medium cursor-pointer shadow-md"
          >
            Run New Assessment
          </Link>
          <button
            onClick={() => window.print()}
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium cursor-pointer shadow-md"
          >
            Download Report
          </button>
        </div>
      </main>
    </div>
  );
}
