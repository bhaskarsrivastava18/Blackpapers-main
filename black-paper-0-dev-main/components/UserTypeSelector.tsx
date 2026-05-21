"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Users2, LogIn as LoginIcon, X } from "lucide-react";
import LoginModal from "./ui/loginModal";
import RegisterModal from "./registerModal";
import { useRouter } from "next/navigation";

const userTypes = [
  {
    icon: Building2,
    title: "Business/NGO",
    description:
      "For organizations looking to register, raise capital, or manage compliance",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users2,
    title: "Sarthi (Professionals)",
    description:
      "For CA, CS, lawyers and other professionals to partner with us",
    gradient: "from-purple-500 to-pink-500",
  },
  //   {
  //     icon: LoginIcon,
  //     title: "Centers Login",
  //     description: "Access portal for registered centers and franchise partners",
  //     gradient: "from-green-500 to-emerald-500",
  //   },
];

export default function UserTypeSelector({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleLoginSuccess = (userId: string) => {
    console.log("User logged in:", userId);
    setShowLoginModal(false);
    onClose();
  };

  const handleRegisterSuccess = () => {
    console.log("User registered successfully");
    setShowRegisterModal(false);
    setShowLoginModal(true);
    onClose();
  };

  return (
    <>
      {/* Modal Overlay */}
      <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/60 p-4 animate-fadeIn">
        <div className="relative w-full max-w-5xl bg-background rounded-2xl shadow-2xl animate-scaleIn max-h-[90vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What are you <span className="text-gradient">looking for?</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose your path to get started with BlackPapers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {userTypes.map((type, index) => {
                const IconComponent = type.icon;
                return (
                  <Card
                    key={index}
                    className="card-shadow border-border hover:border-accent transition-all hover:-translate-y-2 group cursor-pointer bg-card"
                    onClick={() => {
                      if (type.title === "Business/NGO") {
                        router.push("/dashboard/client");
                      } else {
                        router.push("/dashboard/sarthi");
                      }
                      onClose();
                    }}
                  >
                    <CardContent className="p-8 text-center h-full flex flex-col">
                      <div
                        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${type.gradient} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-card-foreground mb-4 group-hover:text-accent transition-colors">
                        {type.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed flex-grow">
                        {type.description}
                      </p>
                      <div className="mt-6">
                        <span className="text-accent font-semibold group-hover:underline">
                          Get Started →
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground">
                Already Signed Up?{" "}
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="text-accent font-semibold hover:underline"
                >
                  Login Here
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLoginSuccess}
          onSwitchToRegister={() => {
            setShowLoginModal(false);
            setShowRegisterModal(true);
          }}
        />
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <RegisterModal
          onClose={() => setShowRegisterModal(false)}
          onRegisterSuccess={handleRegisterSuccess}
          onSwitchToLogin={() => {
            setShowRegisterModal(false);
            setShowLoginModal(true);
          }}
        />
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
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
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
