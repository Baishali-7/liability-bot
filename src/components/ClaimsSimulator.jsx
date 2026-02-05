import { useState } from "react";
import {
  FileWarning,
  MapPin,
  Calendar,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";

const claimTypes = [
  { id: "injury", label: "Personal Injury", icon: "🩹" },
  { id: "property", label: "Property Damage", icon: "🏠" },
  { id: "professional", label: "Professional Liability", icon: "💼" },
  { id: "vehicle", label: "Vehicle Collision", icon: "🚗" },
];

const severityLevels = [
  {
    id: "minor",
    label: "Minor",
    description: "Limited impact, quick resolution expected",
  },
  {
    id: "moderate",
    label: "Moderate",
    description: "Significant impact, standard process",
  },
  {
    id: "severe",
    label: "Severe",
    description: "Major impact, complex resolution",
  },
];

function calculateAssessment(claimType, severity) {
  const baseRisk = {
    injury: { low: 0.3, medium: 0.5, high: 0.2 },
    property: { low: 0.5, medium: 0.35, high: 0.15 },
    professional: { low: 0.2, medium: 0.4, high: 0.4 },
    vehicle: { low: 0.6, medium: 0.3, high: 0.1 },
  };

  const severityMultiplier = {
    minor: 0.8,
    moderate: 1.0,
    severe: 1.5,
  };

  const values = {
    injury: {
      minor: "$5K - $25K",
      moderate: "$25K - $100K",
      severe: "$100K - $500K",
    },
    property: {
      minor: "$2K - $15K",
      moderate: "$15K - $75K",
      severe: "$75K - $300K",
    },
    professional: {
      minor: "$10K - $50K",
      moderate: "$50K - $250K",
      severe: "$250K - $1M+",
    },
    vehicle: {
      minor: "$1K - $10K",
      moderate: "$10K - $50K",
      severe: "$50K - $200K",
    },
  };

  if (!claimType || !severity) {
    return {
      riskLevel: "low",
      approvalLikelihood: 0,
      estimatedValue: "$0",
      flags: [],
      recommendations: [],
    };
  }

  const risks = baseRisk[claimType];
  const multiplier = severityMultiplier[severity];

  let riskLevel;
  let approvalLikelihood;

  if (severity === "minor") {
    riskLevel = "low";
    approvalLikelihood = 85 + Math.random() * 10;
  } else if (severity === "moderate") {
    riskLevel = "medium";
    approvalLikelihood = 65 + Math.random() * 15;
  } else {
    riskLevel = "high";
    approvalLikelihood = 45 + Math.random() * 20;
  }

  const flags = [];
  const recommendations = [];

  if (severity === "severe") {
    flags.push("High exposure claim - Requires senior review");
    recommendations.push("Establish increased reserves");
  }
  if (claimType === "professional") {
    flags.push("Professional liability - E&O coverage verification needed");
    recommendations.push("Verify policy limits and exclusions");
  }
  if (claimType === "injury" && severity !== "minor") {
    flags.push("Medical documentation required");
    recommendations.push("Schedule independent medical examination");
  }

  recommendations.push("Complete documentation review");
  recommendations.push("Initiate claimant communication");

  return {
    riskLevel,
    approvalLikelihood: Math.round(approvalLikelihood),
    estimatedValue: values[claimType][severity],
    flags,
    recommendations,
  };
}

// Simple Button component using pure Tailwind
function Button({
  children,
  onClick,
  className = "",
  variant = "default",
  size = "default",
  disabled = false,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    default: "bg-green-600 text-white hover:bg-green-700",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    outline:
      "border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-900",
    ghost: "hover:bg-gray-100 text-gray-900",
    destructive: "bg-red-600 text-white hover:bg-red-700",
  };

  const sizes = {
    default: "h-10 py-2 px-4",
    sm: "h-8 px-3 text-sm",
    lg: "h-12 px-8",
    icon: "h-10 w-10",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className} rounded-md`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

export function ClaimsSimulator() {
  const [step, setStep] = useState(1);
  const [claimType, setClaimType] = useState(null);
  const [severity, setSeverity] = useState(null);
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const assessment = calculateAssessment(claimType, severity);
    setResult(assessment);
    setIsAnalyzing(false);
    setStep(4);
  };

  const resetSimulator = () => {
    setStep(1);
    setClaimType(null);
    setSeverity(null);
    setLocation("");
    setDate("");
    setResult(null);
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm overflow-hidden">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all
                ${
                  step >= s
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-400"
                }
              `}
            >
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            {s < 4 && (
              <div
                className={`
                  w-16 md:w-24 h-1 mx-2 rounded-full transition-all
                  ${step > s ? "bg-green-600" : "bg-gray-200"}
                `}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Claim Type */}
      {step === 1 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Select Claim Type
          </h3>
          <p className="text-gray-600 text-sm mb-6">
            What type of liability claim are you assessing?
          </p>

          <div className="grid grid-cols-2 gap-4">
            {claimTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setClaimType(type.id)}
                className={`
                  p-4 rounded-xl border-2 transition-all text-left
                  ${
                    claimType === type.id
                      ? "border-green-600 bg-green-50"
                      : "border-gray-200 hover:border-green-300 hover:bg-gray-50"
                  }
                `}
              >
                <span className="text-2xl mb-2 block">{type.icon}</span>
                <span className="font-medium text-gray-900">{type.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!claimType}
            className="inline-flex items-center justify-center w-full bg-green-600 text-white font-medium py-3 px-4 rounded-md hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:pointer-events-none mt-6"
          >
            Continue
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      )}

      {/* Step 2: Severity */}
      {step === 2 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Incident Severity
          </h3>
          <p className="text-gray-600 text-sm mb-6">
            How severe is the incident?
          </p>

          <div className="space-y-3">
            {severityLevels.map((level) => (
              <button
                key={level.id}
                onClick={() => setSeverity(level.id)}
                className={`
                  w-full p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between
                  ${
                    severity === level.id
                      ? "border-green-600 bg-green-50"
                      : "border-gray-200 hover:border-green-300 hover:bg-gray-50"
                  }
                `}
              >
                <div>
                  <span className="font-medium text-gray-900 block">
                    {level.label}
                  </span>
                  <span className="text-sm text-gray-600">
                    {level.description}
                  </span>
                </div>
                <div
                  className={`
                    w-4 h-4 rounded-full border-2
                    ${
                      severity === level.id
                        ? "border-green-600 bg-green-600"
                        : "border-gray-400"
                    }
                  `}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center justify-center flex-1 border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-900 font-medium py-2 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!severity}
              className="inline-flex items-center justify-center flex-1 bg-green-600 text-white font-medium py-2 px-4 rounded-md hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:pointer-events-none"
            >
              Continue
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Details */}
      {step === 3 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Incident Details
          </h3>
          <p className="text-gray-600 text-sm mb-6">
            Provide location and date information
          </p>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., San Francisco, CA"
                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                Incident Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center justify-center flex-1 border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-900 font-medium py-2 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Back
            </button>
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="inline-flex items-center justify-center flex-1 bg-green-600 text-white font-medium py-2 px-4 rounded-md hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:pointer-events-none"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze Claim
                  <TrendingUp className="w-4 h-4 ml-2" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Results */}
      {step === 4 && result && (
        <div>
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Risk Assessment Complete
            </h3>
            <p className="text-gray-600 text-sm">
              AI-powered analysis of your liability claim
            </p>
          </div>

          {/* Risk Level Card */}
          <div
            className={`
              p-6 rounded-xl mb-6 text-center border
              ${result.riskLevel === "low" && "bg-green-50/50 border-green-200"}
              ${
                result.riskLevel === "medium" &&
                "bg-yellow-50/50 border-yellow-200"
              }
              ${result.riskLevel === "high" && "bg-red-50/50 border-red-200"}
            `}
          >
            <span
              className={`
                text-4xl font-bold
                ${result.riskLevel === "low" && "text-green-600"}
                ${result.riskLevel === "medium" && "text-yellow-600"}
                ${result.riskLevel === "high" && "text-red-600"}
              `}
            >
              {result.riskLevel.toUpperCase()} RISK
            </span>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50/50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Approval Likelihood
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {result.approvalLikelihood}%
              </span>
            </div>
            <div className="bg-gray-50/50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Estimated Value
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {result.estimatedValue}
              </span>
            </div>
          </div>

          {/* Flags */}
          {result.flags.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-600" />
                Risk Flags
              </h4>
              <div className="space-y-2">
                {result.flags.map((flag, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50/50 rounded-lg p-3"
                  >
                    <FileWarning className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                    {flag}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-600" />
              Recommended Actions
            </h4>
            <div className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm text-gray-900"
                >
                  <ChevronRight className="w-4 h-4 text-green-600" />
                  {rec}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={resetSimulator}
            className="inline-flex items-center justify-center w-full border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-900 font-medium py-2 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            Analyze Another Claim
          </button>
        </div>
      )}
    </div>
  );
}
