"use client";
import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  CheckCircle,
  AlertCircle,
  X,
  EyeOff,
  Eye,
} from "lucide-react";
import toast from "react-hot-toast";

export default function RegisterModal({
  onClose,
  onRegisterSuccess,
  onSwitchToLogin,
}: {
  onClose: () => void;
  onRegisterSuccess: () => void;
  onSwitchToLogin?: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("error");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      setMessage("All fields are required.");
      setMessageType("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("userId", data?.user?.id);
        setMessage("Registration successful!");
        setMessageType("success");
        toast.success("Registration successful 🎉");
        setFormData({ name: "", email: "", password: "" });

        setTimeout(() => {
          onRegisterSuccess();
        }, 1500);
      } else {
        setMessage(data.message || "Something went wrong.");
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Error during registration.");
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setMessage(""), 5000);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
      <div className="relative w-full max-w-md bg-card rounded-2xl shadow-2xl animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          <h1 className="text-3xl font-bold text-center text-accent mb-2">
            Create Account
          </h1>
          <p className="text-center text-muted-foreground text-sm mb-6">
            Register to get started with BlackPapers
          </p>

          {message && (
            <div className="mb-4">
              <div
                className={`p-4 rounded-xl flex items-center gap-2 ${
                  messageType === "error"
                    ? "bg-red-100 text-red-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {messageType === "error" ? (
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                ) : (
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                )}
                <span className="text-sm font-medium">{message}</span>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute top-1/2 -translate-y-1/2 left-3 w-5 h-5 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-muted/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute top-1/2 -translate-y-1/2 left-3 w-5 h-5 text-muted-foreground pointer-events-none" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-muted/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute top-1/2 -translate-y-1/2 left-3 w-5 h-5 text-muted-foreground pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                  className="w-full pl-10 pr-10 py-3 border border-border rounded-lg bg-muted/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 -translate-y-1/2 right-3 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full py-3 bg-gradient-to-r from-accent to-secondary text-white text-lg font-semibold rounded-lg hover:opacity-90 focus:ring-2 focus:ring-accent transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>
              Already have an account?{" "}
              <button
                onClick={() => {
                  onClose();
                  onSwitchToLogin?.();
                }}
                className="text-accent font-medium cursor-pointer hover:underline"
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
