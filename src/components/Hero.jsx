import { useState, useEffect } from "react";
import {
  ArrowRight,
  Shield,
  Zap,
  BarChart3,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileCheck,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Risk Assessment",
    description: "AI-powered analysis in seconds",
  },
  {
    icon: Shield,
    title: "Automated Compliance",
    description: "Built-in regulatory checks",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "Data-driven settlement forecasts",
  },
];

const FloatingClaim = ({ id, type, status, risk, value, delay, position }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const statusConfig = {
    processing: { icon: Clock, label: "Processing", color: "text-green-600" },
    assessed: {
      icon: AlertTriangle,
      label: "Assessed",
      color: "text-yellow-600",
    },
    approved: {
      icon: CheckCircle2,
      label: "Approved",
      color: "text-green-600",
    },
  };

  const StatusIcon = statusConfig[status].icon;

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case "low":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "high":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div
      className={`
        absolute bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl shadow-lg p-4 w-64 
        transition-all duration-700 transform
        ${position === "left" ? "left-0" : "right-0"}
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
      `}
      style={{
        animationDelay: `${delay}ms`,
        top: position === "left" ? "20%" : "40%",
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs text-gray-500">{id}</p>
          <p className="text-sm font-medium text-gray-900">{type}</p>
        </div>
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(
            risk
          )}`}
        >
          {risk.charAt(0).toUpperCase() + risk.slice(1)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div
          className={`flex items-center gap-1.5 text-xs ${statusConfig[status].color}`}
        >
          <StatusIcon className="w-3.5 h-3.5" />
          {statusConfig[status].label}
        </div>
        <span className="text-sm font-semibold text-gray-900">{value}</span>
      </div>
    </div>
  );
};

const AnimatedCounter = ({ end, suffix = "", prefix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Button = ({
  children,
  variant = "default",
  size = "md",
  className,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    default: "bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900",
    hero: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-600",
    "hero-outline":
      "bg-transparent text-green-600 border border-green-600 hover:bg-green-50 focus:ring-green-600",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
    xl: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant] || variants.default} ${
        sizes[size] || sizes.md
      } ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
};

export function Hero() {
  const [activeClaimIndex, setActiveClaimIndex] = useState(0);

  const claims = [
    {
      id: "CLM-7842",
      type: "Vehicle Collision",
      status: "approved",
      risk: "low",
      value: "$12,400",
      delay: 300,
      position: "left",
    },
    {
      id: "CLM-7843",
      type: "Workplace Injury",
      status: "processing",
      risk: "high",
      value: "$185,000",
      delay: 600,
      position: "right",
    },
    {
      id: "CLM-7844",
      type: "Property Damage",
      status: "assessed",
      risk: "medium",
      value: "$45,200",
      delay: 900,
      position: "left",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveClaimIndex((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-teal-50" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-green-200/30 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-10rem)]">
          {/* Left Content */}
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 border border-green-200 mb-6 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-green-600 font-medium">
                AI-Powered Claims Processing
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Automate Liability Claims with{" "}
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                Intelligent AI
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-gray-600 mb-8">
              An AI-powered liability assistant that automates claims intake,
              assesses risk, and accelerates claim resolutions — reducing
              processing time by 85%.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Button variant="hero" size="xl">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="hero-outline" size="xl">
                Watch Demo
              </Button>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200"
                >
                  <div className="p-2 rounded-lg bg-green-100">
                    <feature.icon className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {feature.title}
                    </p>
                    <p className="text-xs text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual Dashboard Preview */}
          <div className="relative">
            {/* Main Dashboard Card */}
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-xl p-6 relative">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Claims Overview
                  </h3>
                  <p className="text-sm text-gray-600">Real-time processing</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 text-green-800 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Live
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-gray-900">
                    <AnimatedCounter end={2847} />
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Claims Processed</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">
                    <AnimatedCounter end={94} suffix="%" />
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Auto-Resolved</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">
                    <AnimatedCounter end={18} suffix=" min" />
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Avg. Time</p>
                </div>
              </div>

              {/* Processing Animation */}
              <div className="relative h-48 overflow-hidden rounded-xl bg-gray-50 border border-gray-200">
                {/* Pipeline visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-4">
                    {/* Stage 1 - Intake */}
                    <div
                      className={`
                      flex flex-col items-center gap-2 transition-all duration-500
                      ${
                        activeClaimIndex === 0
                          ? "scale-110 opacity-100"
                          : "scale-100 opacity-60"
                      }
                    `}
                    >
                      <div
                        className={`
                        w-14 h-14 rounded-xl flex items-center justify-center transition-all shadow-lg
                        ${
                          activeClaimIndex === 0
                            ? "bg-green-600 shadow-green-200"
                            : "bg-gray-200"
                        }
                      `}
                      >
                        <FileCheck className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-600">Intake</span>
                    </div>

                    <div className="w-8 h-0.5 bg-gray-300">
                      <div
                        className="h-full bg-green-600 transition-all duration-1000"
                        style={{ width: activeClaimIndex >= 1 ? "100%" : "0%" }}
                      />
                    </div>

                    {/* Stage 2 - Assess */}
                    <div
                      className={`
                      flex flex-col items-center gap-2 transition-all duration-500
                      ${
                        activeClaimIndex === 1
                          ? "scale-110 opacity-100"
                          : "scale-100 opacity-60"
                      }
                    `}
                    >
                      <div
                        className={`
                        w-14 h-14 rounded-xl flex items-center justify-center transition-all shadow-lg
                        ${
                          activeClaimIndex === 1
                            ? "bg-yellow-500 shadow-yellow-200"
                            : "bg-gray-200"
                        }
                      `}
                      >
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-600">Assess</span>
                    </div>

                    <div className="w-8 h-0.5 bg-gray-300">
                      <div
                        className="h-full bg-green-600 transition-all duration-1000"
                        style={{ width: activeClaimIndex >= 2 ? "100%" : "0%" }}
                      />
                    </div>

                    {/* Stage 3 - Resolve */}
                    <div
                      className={`
                      flex flex-col items-center gap-2 transition-all duration-500
                      ${
                        activeClaimIndex === 2
                          ? "scale-110 opacity-100"
                          : "scale-100 opacity-60"
                      }
                    `}
                    >
                      <div
                        className={`
                        w-14 h-14 rounded-xl flex items-center justify-center transition-all shadow-lg
                        ${
                          activeClaimIndex === 2
                            ? "bg-green-600 shadow-green-200"
                            : "bg-gray-200"
                        }
                      `}
                      >
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-600">Resolve</span>
                    </div>
                  </div>
                </div>

                {/* Current claim info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg p-3 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                        <Shield className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {claims[activeClaimIndex].type}
                        </p>
                        <p className="text-xs text-gray-600">
                          {claims[activeClaimIndex].id}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        {claims[activeClaimIndex].value}
                      </p>
                      <span
                        className={`
                        text-xs font-medium
                        ${
                          claims[activeClaimIndex].risk === "low" &&
                          "text-green-600"
                        }
                        ${
                          claims[activeClaimIndex].risk === "medium" &&
                          "text-yellow-600"
                        }
                        ${
                          claims[activeClaimIndex].risk === "high" &&
                          "text-red-600"
                        }
                      `}
                      >
                        {claims[activeClaimIndex].risk.charAt(0).toUpperCase() +
                          claims[activeClaimIndex].risk.slice(1)}{" "}
                        Risk
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Processing indicator */}
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600">
                <div className="typing-indicator flex gap-1">
                  <span
                    className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  ></span>
                  <span
                    className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  ></span>
                  <span
                    className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  ></span>
                </div>
                <span>AI processing claims in real-time</span>
              </div>
            </div>

            {/* Decorative floating elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-200/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-green-100/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
