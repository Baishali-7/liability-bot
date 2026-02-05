import { useState } from "react";
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  User,
  MessageSquare,
  Building,
  ArrowRight,
  Shield,
  Sparkles,
} from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    interest: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeField, setActiveField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
        interest: "",
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: "Email",
      details: ["support@liabilityai.com", "sales@liabilityai.com"],
      gradient: "from-green-500 to-cyan-500",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Office",
      details: ["123 Innovation Drive", "San Francisco, CA 94107"],
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Hours",
      details: ["Mon-Fri: 9am-6pm EST", "24/7 Support Available"],
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  const interestOptions = [
    "Enterprise Solution",
    "Small Business",
    "Insurance Partner",
    "Integration API",
    "Custom Development",
    "Demo Request",
  ];

  return (
    <div className="relative overflow-hidden" id="contact">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 via-white to-green-50/50" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-green-400/10 to-green-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-100 to-green-100 border border-green-200/50 mb-6">
            <Shield className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-700">
              Get in Touch
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Transform Your Claims Process
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-600">
              Let's Build the Future Together
            </span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Schedule a personalized demo or speak with our liability automation
            experts. See how our AI can streamline your claims processing and
            reduce costs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Why Choose Liability AI?
                  </h3>
                  <p className="text-sm text-gray-600">
                    Industry-leading automation solutions
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-white transition-all duration-300 group"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <div className="text-white">{item.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h4>
                      {item.details.map((detail, idx) => (
                        <p
                          key={idx}
                          className="text-sm text-gray-600 leading-relaxed"
                        >
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
                <div className="text-3xl font-bold mb-1">24/7</div>
                <div className="text-sm opacity-90">Support Response</div>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
                <div className="text-3xl font-bold mb-1">30 min</div>
                <div className="text-sm opacity-90">Avg. Response Time</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8 relative overflow-hidden">
              {/* Success Message */}
              {isSubmitted && (
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center z-10 animate-fade-in">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-gray-600 mb-6">
                      We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Send Message
                  </h3>
                  <p className="text-gray-600">We'll respond within 24 hours</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Full Name
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-300 ${
                        activeField === "name"
                          ? "ring-2 ring-green-500 ring-offset-2"
                          : "hover:ring-1 hover:ring-green-200"
                      }`}
                    >
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setActiveField("name")}
                        onBlur={() => setActiveField(null)}
                        required
                        className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-500 focus:outline-none transition-all duration-300"
                        placeholder="John Smith"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Address
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-300 ${
                        activeField === "email"
                          ? "ring-2 ring-green-500 ring-offset-2"
                          : "hover:ring-1 hover:ring-green-200"
                      }`}
                    >
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setActiveField("email")}
                        onBlur={() => setActiveField(null)}
                        required
                        className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-500 focus:outline-none transition-all duration-300"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      Company
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-300 ${
                        activeField === "company"
                          ? "ring-2 ring-green-500 ring-offset-2"
                          : "hover:ring-1 hover:ring-green-200"
                      }`}
                    >
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        onFocus={() => setActiveField("company")}
                        onBlur={() => setActiveField(null)}
                        className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-500 focus:outline-none transition-all duration-300"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone (Optional)
                    </label>
                    <div
                      className={`relative rounded-xl transition-all duration-300 ${
                        activeField === "phone"
                          ? "ring-2 ring-green-500 ring-offset-2"
                          : "hover:ring-1 hover:ring-green-200"
                      }`}
                    >
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => setActiveField("phone")}
                        onBlur={() => setActiveField(null)}
                        className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-500 focus:outline-none transition-all duration-300"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    What are you interested in?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {interestOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            interest: option,
                          }))
                        }
                        className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                          formData.interest === option
                            ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                            : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-sm"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Your Message
                  </label>
                  <div
                    className={`relative rounded-xl transition-all duration-300 ${
                      activeField === "message"
                        ? "ring-2 ring-green-500 ring-offset-2"
                        : "hover:ring-1 hover:ring-green-200"
                    }`}
                  >
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setActiveField("message")}
                      onBlur={() => setActiveField(null)}
                      required
                      rows="4"
                      className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder:text-gray-500 focus:outline-none transition-all duration-300 resize-none"
                      placeholder="Tell us about your claims processing challenges..."
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="text-xs text-gray-500">
                    By submitting, you agree to our{" "}
                    <a
                      href="#"
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      Privacy Policy
                    </a>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-green-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-green-400/20 to-green-400/20 rounded-full blur-2xl" />
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-600 rounded-2xl p-8 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3">
              Ready to Transform Your Claims Process?
            </h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Join 500+ insurance companies and legal firms using Liability AI
              to automate their claims processing.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
                Schedule Demo
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
