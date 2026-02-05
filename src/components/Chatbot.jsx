import { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  Shield,
  Clock,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const suggestedQuestions = [
  "Assess liability risk for a slip and fall claim",
  "Is this vehicle collision claim likely to be approved?",
  "What documents are required for a property damage claim?",
  "Estimate settlement exposure for a workplace injury",
];

const botResponses = {
  "assess liability risk": {
    id: "",
    role: "bot",
    content:
      "Based on the preliminary assessment, I've analyzed the liability factors for this slip and fall claim:\n\n**Risk Assessment: MEDIUM**\n\nKey factors identified:\n• Incident occurred on commercial property\n• Wet floor signage status unclear\n• Witness statements available\n• Medical documentation pending\n\nThe liability exposure is estimated at $45,000 - $85,000 based on comparable cases.",
    riskLevel: "medium",
    metadata: {
      estimatedTime: "14-21 days",
      documents: [
        "Incident Report",
        "Medical Records",
        "Witness Statements",
        "Security Footage",
      ],
      actions: [
        "Request additional witness statements",
        "Verify signage compliance",
        "Schedule medical evaluation",
      ],
    },
  },
  "vehicle collision": {
    id: "",
    role: "bot",
    content:
      "I've processed the vehicle collision claim details:\n\n**Claim Status: LIKELY APPROVED**\n\nAnalysis indicates:\n• Clear fault determination (rear-end collision)\n• Police report supports claim\n• Damage assessment aligns with impact\n• No policy exclusions triggered\n\nRecommendation: Fast-track for settlement authorization.",
    riskLevel: "low",
    metadata: {
      estimatedTime: "7-10 days",
      documents: [
        "Police Report",
        "Photos of Damage",
        "Repair Estimate",
        "Driver Statement",
      ],
      actions: [
        "Authorize repair estimate",
        "Issue settlement offer",
        "Close claim",
      ],
    },
  },
  documents: {
    id: "",
    role: "bot",
    content:
      "For a property damage claim, the following documentation is required:\n\n**Essential Documents:**\n1. Proof of ownership/lease agreement\n2. Photos of damage (before and after if available)\n3. Police/fire department report\n4. Contractor repair estimates (minimum 2)\n5. Inventory of damaged items with values\n\n**Supporting Documents:**\n• Insurance policy declarations page\n• Previous inspection reports\n• Maintenance records",
    riskLevel: undefined,
    metadata: {
      estimatedTime: "Upon document completion",
      documents: [
        "Proof of Ownership",
        "Damage Photos",
        "Official Reports",
        "Repair Estimates",
      ],
      actions: ["Upload documents to portal", "Schedule property inspection"],
    },
  },
  "settlement exposure": {
    id: "",
    role: "bot",
    content:
      "**Settlement Exposure Analysis - Workplace Injury**\n\nBased on similar cases and current factors:\n\n**High Risk Assessment**\n\n• Severity: Moderate to severe injury reported\n• Lost wages claim: Likely\n• Medical expenses: Ongoing treatment expected\n• Potential litigation: 40% probability\n\n**Estimated Exposure Range:**\nConservative: $125,000\nModerate: $185,000\nAggressive: $250,000+\n\nReserve recommendation: $200,000",
    riskLevel: "high",
    metadata: {
      estimatedTime: "45-90 days",
      documents: [
        "Medical Records",
        "Employment Records",
        "OSHA Report",
        "Expert Opinions",
      ],
      actions: ["Establish reserves", "Engage legal counsel", "Schedule IME"],
    },
  },
};

function getBotResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase();

  if (
    lowerMessage.includes("assess") ||
    lowerMessage.includes("slip") ||
    lowerMessage.includes("fall")
  ) {
    return {
      ...botResponses["assess liability risk"],
      id: Date.now().toString(),
    };
  }
  if (
    lowerMessage.includes("vehicle") ||
    lowerMessage.includes("collision") ||
    lowerMessage.includes("approved")
  ) {
    return { ...botResponses["vehicle collision"], id: Date.now().toString() };
  }
  if (
    lowerMessage.includes("document") ||
    lowerMessage.includes("required") ||
    lowerMessage.includes("property")
  ) {
    return { ...botResponses["documents"], id: Date.now().toString() };
  }
  if (
    lowerMessage.includes("settlement") ||
    lowerMessage.includes("exposure") ||
    lowerMessage.includes("workplace")
  ) {
    return {
      ...botResponses["settlement exposure"],
      id: Date.now().toString(),
    };
  }

  return {
    id: Date.now().toString(),
    role: "bot",
    content:
      "I can help you with liability claims assessment. Try asking me to:\n\n• Assess liability risk for a specific claim\n• Determine approval likelihood\n• Check required documentation\n• Estimate settlement exposure\n\nPlease provide more details about your claim for a comprehensive analysis.",
    metadata: {
      actions: [
        "Provide claim details",
        "Upload documentation",
        "Schedule consultation",
      ],
    },
  };
}

function RiskBadge({ level }) {
  const config = {
    low: {
      label: "Low Risk",
      icon: CheckCircle2,
      bgColor: "bg-gradient-to-r from-green-50 to-emerald-50",
      textColor: "text-emerald-700",
      borderColor: "border-emerald-200",
      iconColor: "text-emerald-600",
    },
    medium: {
      label: "Medium Risk",
      icon: AlertTriangle,
      bgColor: "bg-gradient-to-r from-amber-50 to-yellow-50",
      textColor: "text-amber-700",
      borderColor: "border-amber-200",
      iconColor: "text-amber-600",
    },
    high: {
      label: "High Risk",
      icon: Shield,
      bgColor: "bg-gradient-to-r from-red-50 to-rose-50",
      textColor: "text-rose-700",
      borderColor: "border-rose-200",
      iconColor: "text-rose-600",
    },
  };

  const {
    label,
    icon: Icon,
    bgColor,
    textColor,
    borderColor,
    iconColor,
  } = config[level];

  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg ${bgColor} ${textColor} ${borderColor} border shadow-sm`}
    >
      <Icon className={`w-4 h-4 ${iconColor}`} />
      <span className="text-sm font-semibold tracking-wide">{label}</span>
    </span>
  );
}

export function LiabilityBot() {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "bot",
      content:
        "Hello! I'm your AI Liability Assistant. I can help you assess claim risks, estimate settlement exposure, and identify required documentation. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const handleSend = async (messageText) => {
    const text = messageText || input;
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate bot thinking
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const botResponse = getBotResponse(text);
    setMessages((prev) => [...prev, botResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 overflow-hidden"
      id="chat"
    >
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-50 to-green-50 border border-green-100 text-sm font-medium text-green-700 mb-6">
          <Sparkles className="w-4 h-4" />
          Live AI Assistant
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Get{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-600">
            Instant Liability Guidance
          </span>
        </h1>

        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          Ask complex accounting questions in plain English and get clear,
          accurate responses with ASC citations
        </p>
      </div>
      <div className="flex justify-center">
        <div className="flex flex-col justify-center  items-center h-[600px] w-[700px] bg-gradient-to-br from-white to-gray-50 border border-gray-200/80 rounded-xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-4 p-5 border-b border-gray-200/60 bg-gradient-to-r from-white via-green-50/30 to-white">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-md">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center">
                <Sparkles className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                Liability Assistant
              </h3>
              <p className="text-xs text-gray-600 font-medium bg-gradient-to-r from-green-100/50 to-transparent inline-block px-2 py-0.5 rounded-full">
                AI-Powered Claims Analysis
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Online</span>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-5 space-y-5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  } animate-slide-up`}
                >
                  {/* Avatar */}
                  <div
                    className={`
                  flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-sm
                  ${
                    message.role === "user"
                      ? "bg-gradient-to-br from-green-500 to-green-600 shadow-green-200"
                      : "bg-gradient-to-br from-gray-100 to-gray-200"
                  }
                `}
                  >
                    {message.role === "user" ? (
                      <User className="w-4.5 h-4.5 text-white" />
                    ) : (
                      <Bot className="w-4.5 h-4.5 text-gray-700" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`
                  flex-1 max-w-[85%] rounded-2xl px-5 py-4 shadow-sm
                  ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-green-600 to-green-700 text-white rounded-br-sm"
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm"
                  }
                `}
                  >
                    {/* Risk Badge */}
                    {message.riskLevel && (
                      <div className="mb-3 -mt-1">
                        <RiskBadge level={message.riskLevel} />
                      </div>
                    )}

                    {/* Message Content */}
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed whitespace-pre-line">
                        {message.content}
                      </p>

                      {/* Metadata */}
                      {message.metadata && (
                        <div className="pt-3 border-t border-gray-300/30 space-y-3">
                          {message.metadata.estimatedTime && (
                            <div className="flex items-center gap-2.5 text-xs">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                                <Clock className="w-3.5 h-3.5 text-green-600" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-500">
                                  Estimated Resolution
                                </div>
                                <div className="text-sm font-semibold text-gray-900">
                                  {message.metadata.estimatedTime}
                                </div>
                              </div>
                            </div>
                          )}

                          {message.metadata.documents && (
                            <div className="flex items-start gap-2.5 text-sm">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
                                <FileText className="w-3.5 h-3.5 text-amber-600" />
                              </div>
                              <div className="flex-1">
                                <div className="font-medium text-gray-500 mb-1.5">
                                  Required Documents
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {message.metadata.documents.map(
                                    (doc, idx) => (
                                      <span
                                        key={idx}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg text-xs font-medium text-gray-700"
                                      >
                                        <ChevronRight className="w-3 h-3 text-gray-500" />
                                        {doc}
                                      </span>
                                    )
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-4 animate-slide-up">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-sm">
                    <Bot className="w-4.5 h-4.5 text-gray-700" />
                  </div>
                  <div className="flex-1 max-w-[85%] bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="typing-indicator flex gap-1.5">
                        <div
                          className="w-2 h-2 bg-gradient-to-br from-green-400 to-green-500 rounded-full animate-pulse"
                          style={{ animationDelay: "0ms" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gradient-to-br from-green-400 to-green-500 rounded-full animate-pulse"
                          style={{ animationDelay: "200ms" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gradient-to-br from-green-400 to-green-500 rounded-full animate-pulse"
                          style={{ animationDelay: "400ms" }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-gray-600">
                        Analyzing claim details...
                      </span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div className="px-5 pb-4 border-t border-gray-200/60 bg-gradient-to-b from-white to-gray-50/50">
              <p className="text-xs font-semibold text-gray-600 mb-3 tracking-wide uppercase">
                Try asking about:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSend(question)}
                    className="group flex items-center justify-between text-left p-3 bg-gradient-to-r from-green-50/60 to-green-50/30 hover:from-green-100/60 hover:to-green-100/30 border border-green-200/50 rounded-xl transition-all duration-200 hover:shadow-sm hover:border-green-300/60 active:scale-[0.98]"
                  >
                    <span className="text-xs font-medium text-gray-800 pr-2">
                      {question}
                    </span>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Send className="w-3 h-3 text-white" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200/60 bg-gradient-to-b from-white to-gray-50/80">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about liability claims, risk assessment, or documentation..."
                  className="w-full bg-white/80 backdrop-blur-sm border border-gray-300/60 rounded-xl px-5 py-3.5 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500/50 transition-all duration-200 shadow-sm"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">
                  Enter ↵
                </div>
              </div>
              <button
                onClick={() => handleSend()}
                id="comparison"
                disabled={!input.trim() || isTyping}
                className="relative inline-flex items-center justify-center h-[54px] w-[54px] bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500/50 disabled:opacity-50 disabled:pointer-events-none shadow-md hover:shadow-lg active:shadow-md active:scale-95 group"
              >
                <Send className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                {!input.trim() && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 animate-pulse"></div>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
