import {
  User,
  Bot,
  ArrowRight,
  Clock,
  DollarSign,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const WorkflowColumn = ({
  title,
  icon,
  color,
  steps,
  totalTime,
  costReduction,
  errorRate,
}) => {
  const getColorClasses = (type) => {
    if (color === "automated") {
      return {
        container: "border-2 border-green-600/20 relative overflow-hidden",
        iconBg: "bg-green-100",
        iconColor: "text-green-600",
        stepIconBg: "bg-green-50",
        highlightText: "text-green-600",
        stepIcon: "text-green-600",
      };
    } else {
      return {
        container: "border border-gray-200",
        iconBg: "bg-gray-100",
        iconColor: "text-gray-600",
        stepIconBg: "bg-gray-100",
        highlightText: "text-gray-900",
        stepIcon: "text-gray-600",
      };
    }
  };

  const colors = getColorClasses(color);

  return (
    <div
      className={`
        bg-white rounded-xl shadow-sm p-6 flex-1 overflow-hidden
        ${colors.container}
      `}
    >
      {/* Automated badge */}
      {color === "automated" && (
        <div className="absolute top-0 right-0 bg-green-600 text-white text-xs font-medium px-3 py-1 rounded-bl-lg">
          RECOMMENDED
        </div>
      )}

      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors.iconBg}`}
        >
          <div className={colors.iconColor}>{icon}</div>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">
            {color === "manual" ? "Traditional Process" : "AI-Powered"}
          </p>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colors.stepIconBg}`}
            >
              <div className={colors.stepIcon}>{step.icon}</div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">{step.step}</p>
              <p className="text-xs text-gray-600">{step.duration}</p>
            </div>
            {index < steps.length - 1 && (
              <ArrowRight className="w-4 h-4 text-gray-400" />
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Total Time
          </span>
          <span className={`font-semibold ${colors.highlightText}`}>
            {totalTime}
          </span>
        </div>
        {costReduction && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Cost Savings
            </span>
            <span className="font-semibold text-green-600">
              {costReduction}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Error Rate
          </span>
          <span
            className={`font-semibold ${
              color === "automated" ? "text-green-600" : "text-yellow-600"
            }`}
          >
            {errorRate}
          </span>
        </div>
      </div>
    </div>
  );
};

export function WorkflowComparison() {
  const manualSteps = [
    {
      step: "Manual Claim Intake",
      duration: "2-4 hours",
      icon: <User className="w-4 h-4 text-gray-600" />,
    },
    {
      step: "Document Collection",
      duration: "3-5 days",
      icon: <User className="w-4 h-4 text-gray-600" />,
    },
    {
      step: "Risk Assessment",
      duration: "1-2 days",
      icon: <User className="w-4 h-4 text-gray-600" />,
    },
    {
      step: "Manager Review",
      duration: "1-3 days",
      icon: <User className="w-4 h-4 text-gray-600" />,
    },
    {
      step: "Settlement Processing",
      duration: "5-10 days",
      icon: <User className="w-4 h-4 text-gray-600" />,
    },
  ];

  const automatedSteps = [
    {
      step: "AI Claim Intake",
      duration: "5 minutes",
      icon: <Bot className="w-4 h-4 text-green-600" />,
    },
    {
      step: "Auto Document Analysis",
      duration: "< 1 hour",
      icon: <Bot className="w-4 h-4 text-green-600" />,
    },
    {
      step: "Instant Risk Scoring",
      duration: "Seconds",
      icon: <Bot className="w-4 h-4 text-green-600" />,
    },
    {
      step: "Smart Routing",
      duration: "Automatic",
      icon: <Bot className="w-4 h-4 text-green-600" />,
    },
    {
      step: "Expedited Settlement",
      duration: "1-3 days",
      icon: <CheckCircle2 className="w-4 h-4 text-green-600" />,
    },
  ];

  return (
    <div className="space-y-6 overflow-hidden">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Manual vs. Automated Workflow
        </h2>
        <p className="text-gray-600">
          See the dramatic difference between traditional claims processing and
          our AI-powered automation
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <WorkflowColumn
          title="Manual Process"
          icon={<User className="w-6 h-6 text-gray-600" />}
          color="manual"
          steps={manualSteps}
          totalTime="14-24 days"
          errorRate="8-12%"
        />
        <WorkflowColumn
          title="Automated Process"
          icon={<Bot className="w-6 h-6 text-green-600" />}
          color="automated"
          steps={automatedSteps}
          totalTime="1-4 days"
          costReduction="65%"
          errorRate="< 1%"
        />
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center">
          <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-green-600 bg-clip-text text-transparent">
            85%
          </span>
          <p className="text-sm text-gray-600 mt-2">Faster Resolution</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center">
          <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-green-600 bg-clip-text text-transparent">
            65%
          </span>
          <p className="text-sm text-gray-600 mt-2">Cost Reduction</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center">
          <span className="text-4xl font-bold bg-gradient-to-r from-green-600 to-green-600 bg-clip-text text-transparent">
            92%
          </span>
          <p className="text-sm text-gray-600 mt-2">Error Elimination</p>
        </div>
      </div>
    </div>
  );
}
