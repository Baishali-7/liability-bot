import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  DollarSign,
  FileCheck,
  AlertTriangle,
  Filter,
} from "lucide-react";

const MetricCard = ({ title, value, change, icon, trend }) => {
  const getTrendClasses = () => {
    switch (trend) {
      case "up":
        return "bg-green-100 text-green-700";
      case "down":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg bg-green-100">{icon}</div>
        <div
          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${getTrendClasses()}`}
        >
          {trend === "up" && <TrendingUp className="w-3 h-3" />}
          {trend === "down" && <TrendingDown className="w-3 h-3" />}
          {change > 0 ? "+" : ""}
          {change}%
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-600 mt-1">{title}</p>
    </div>
  );
};

const ClaimRow = ({ id, type, status, risk, value, date }) => {
  const getStatusClasses = () => {
    switch (status) {
      case "open":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "resolved":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getRiskClasses = () => {
    switch (risk) {
      case "low":
        return "bg-green-100 text-green-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "high":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="flex items-center justify-between py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors overflow-hidden">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
          <FileCheck className="w-5 h-5 text-green-600" />
        </div>
        <div>
          <p className="font-medium text-gray-900 text-sm">{id}</p>
          <p className="text-xs text-gray-600">{type}</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusClasses()}`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium min-w-16 text-center ${getRiskClasses()}`}
        >
          {risk.charAt(0).toUpperCase() + risk.slice(1)}
        </span>
        <span className="text-sm font-medium text-gray-900 min-w-20 text-right">
          {value}
        </span>
        <span className="text-xs text-gray-600 min-w-20 text-right">
          {date}
        </span>
      </div>
    </div>
  );
};

const mockClaims = [
  {
    id: "CLM-2024-001",
    type: "Personal Injury",
    status: "open",
    risk: "high",
    value: "$185,000",
    date: "Jan 15, 2024",
  },
  {
    id: "CLM-2024-002",
    type: "Property Damage",
    status: "pending",
    risk: "medium",
    value: "$45,000",
    date: "Jan 18, 2024",
  },
  {
    id: "CLM-2024-003",
    type: "Vehicle Collision",
    status: "resolved",
    risk: "low",
    value: "$12,500",
    date: "Jan 20, 2024",
  },
  {
    id: "CLM-2024-004",
    type: "Professional Liability",
    status: "open",
    risk: "high",
    value: "$320,000",
    date: "Jan 22, 2024",
  },
  {
    id: "CLM-2024-005",
    type: "Property Damage",
    status: "pending",
    risk: "low",
    value: "$8,200",
    date: "Jan 25, 2024",
  },
];

const chartData = [
  { month: "Jul", resolved: 45, open: 12 },
  { month: "Aug", resolved: 52, open: 18 },
  { month: "Sep", resolved: 48, open: 15 },
  { month: "Oct", resolved: 61, open: 22 },
  { month: "Nov", resolved: 55, open: 19 },
  { month: "Dec", resolved: 67, open: 14 },
];

const maxValue = Math.max(...chartData.map((d) => d.resolved + d.open));

const Button = ({
  children,
  variant = "default",
  size = "md",
  className,
  onClick,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    default: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-600",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-300",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant] || variants.default} ${
        sizes[size] || sizes.md
      } ${className || ""}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export function Dashboard() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredClaims =
    activeFilter === "all"
      ? mockClaims
      : mockClaims.filter((c) => c.status === activeFilter);

  return (
    <div className="space-y-6">
      {/* Header */}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Liability Exposure"
          value="$2.4M"
          change={-12}
          icon={<DollarSign className="w-5 h-5 text-green-600" />}
          trend="up"
        />
        <MetricCard
          title="Open Claims"
          value="47"
          change={8}
          icon={<AlertTriangle className="w-5 h-5 text-green-600" />}
          trend="down"
        />
        <MetricCard
          title="Avg. Settlement"
          value="$34,500"
          change={-5}
          icon={<TrendingUp className="w-5 h-5 text-green-600" />}
          trend="up"
        />
        <MetricCard
          title="Avg. Resolution Time"
          value="18 days"
          change={-22}
          icon={<Clock className="w-5 h-5 text-green-600" />}
          trend="up"
        />
      </div>

      {/* Chart and Claims Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-1">Claims Trend</h3>
          <p className="text-sm text-gray-600 mb-6">Last 6 months</p>

          <div className="flex items-end justify-between h-48 gap-4">
            {chartData.map((data, index) => (
              <div
                key={data.month}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <div className="w-full flex flex-col gap-1 h-40">
                  <div
                    className="w-full bg-green-600 rounded-t-sm"
                    style={{
                      height: `${(data.resolved / maxValue) * 100}%`,
                      animationDelay: `${index * 100}ms`,
                    }}
                  />
                  <div
                    className="w-full bg-yellow-500/60 rounded-b-sm"
                    style={{
                      height: `${(data.open / maxValue) * 100}%`,
                      animationDelay: `${index * 100 + 50}ms`,
                    }}
                  />
                </div>
                <span className="text-xs text-gray-600">{data.month}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-green-600" />
              <span className="text-xs text-gray-600">Resolved</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-yellow-500/60" />
              <span className="text-xs text-gray-600">Open</span>
            </div>
          </div>
        </div>

        {/* Claims Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">Recent Claims</h3>
              <p className="text-sm text-gray-600">
                Click on a claim for details
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={activeFilter === "all" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveFilter("all")}
              >
                All
              </Button>
              <Button
                variant={activeFilter === "open" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveFilter("open")}
              >
                Open
              </Button>
              <Button
                variant={activeFilter === "pending" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveFilter("pending")}
              >
                Pending
              </Button>
              <Button
                variant={activeFilter === "resolved" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveFilter("resolved")}
              >
                Resolved
              </Button>
            </div>
          </div>

          <div className="space-y-1">
            {/* Table Header */}
            <div className="flex items-center justify-between py-2 px-4 text-xs text-gray-600 font-medium border-b border-gray-200">
              <span className="w-32">Claim ID</span>
              <span className="flex-1" />
              <span className="w-20 text-center">Status</span>
              <span className="w-20 text-center">Risk</span>
              <span className="w-20 text-right">Value</span>
              <span className="w-24 text-right">Date</span>
            </div>

            {filteredClaims.map((claim) => (
              <ClaimRow key={claim.id} {...claim} />
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats Header */}
      <div className="bg-gradient-to-r from-green-50 to-indigo-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-2">
          Performance Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">94%</p>
            <p className="text-sm text-gray-600">Satisfaction Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">85%</p>
            <p className="text-sm text-gray-600">Auto-Resolved</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">12%</p>
            <p className="text-sm text-gray-600">Under Review</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-600">3%</p>
            <p className="text-sm text-gray-600">Escalated</p>
          </div>
        </div>
      </div>
    </div>
  );
}
