import {
  Bot,
  FileSearch,
  BarChart3,
  Shield,
  Clock,
  CheckCircle,
} from "lucide-react";
import { ClaimsSimulator } from "./ClaimsSimulator";

const featureCards = [
  {
    icon: Bot,
    title: "AI Claims Assistant",
    description:
      "Natural language processing for instant claim analysis and risk assessment",
  },
  {
    icon: FileSearch,
    title: "Document Intelligence",
    description: "Automatic extraction and validation of claim documentation",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description: "ML-powered settlement predictions and exposure forecasting",
  },
  {
    icon: Shield,
    title: "Fraud Detection",
    description: "Real-time pattern recognition to identify suspicious claims",
  },
  {
    icon: Clock,
    title: "Automated Workflows",
    description: "Smart routing and task automation for faster resolution",
  },
  {
    icon: CheckCircle,
    title: "Compliance Engine",
    description: "Built-in regulatory compliance checks and audit trails",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background dots pattern using pure Tailwind */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #888 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-green-600 uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
            Intelligent Claims Processing
          </h2>
          <p className="text-gray-600">
            Experience the power of AI-driven liability management with tools
            designed for modern insurers
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Claims Simulator */}
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Try the Risk Assessment Simulator
              </h3>
              <p className="text-gray-600 text-sm">
                See how our AI instantly classifies claims and assesses risk
                levels
              </p>
            </div>
            <ClaimsSimulator />
          </div>

          {/* Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {featureCards.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 hover:bg-white/90 transition-all duration-300 shadow-sm hover:shadow-md group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
                  <feature.icon className="w-5 h-5 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
