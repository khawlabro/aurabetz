import { useFirebaseAuth } from "@/hooks/useFirebaseAuth";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, RefreshCw, LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function VerifyEmail() {
  const { user, resendVerificationEmail, reloadUser, signOut } = useFirebaseAuth();
  const [isChecking, setIsChecking] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const handleCheckVerification = async () => {
    setIsChecking(true);
    try {
      const verified = await reloadUser();
      if (verified) {
        toast.success("Email verified! Redirecting...");
      } else {
        toast.error("Email not verified yet. Please check your inbox.");
      }
    } catch {
      toast.error("Failed to check verification status.");
    } finally {
      setIsChecking(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    try {
      await resendVerificationEmail();
      toast.success("Verification email sent! Check your inbox.");
    } catch {
      toast.error("Failed to send verification email. Please wait a moment and try again.");
    } finally {
      setIsResending(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch {
      toast.error("Failed to sign out.");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl"></div>
      </div>

      <main className="flex-1 flex flex-col relative z-10 justify-center items-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          {/* Mail Icon */}
          <div className="mx-auto w-20 h-20 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
            <Mail className="w-10 h-10 text-orange-500" />
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white">Verify your email</h1>
            <p className="text-gray-400">
              We sent a verification link to{" "}
              <span className="text-white font-medium">{user?.email}</span>.
              Click the link in the email to verify your account.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <Button
              onClick={handleCheckVerification}
              disabled={isChecking}
              className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg"
            >
              {isChecking ? (
                <>
                  <Loader2 className="animate-spin mr-2 w-5 h-5" />
                  Checking...
                </>
              ) : (
                "I've verified my email"
              )}
            </Button>

            <Button
              onClick={handleResend}
              disabled={isResending}
              variant="outline"
              className="w-full h-12 border-gray-700 text-gray-300 hover:bg-gray-800 rounded-lg"
            >
              {isResending ? (
                <>
                  <Loader2 className="animate-spin mr-2 w-4 h-4" />
                  Sending...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 w-4 h-4" />
                  Resend verification email
                </>
              )}
            </Button>

            <button
              onClick={handleSignOut}
              className="text-gray-500 hover:text-gray-300 text-sm flex items-center justify-center gap-1.5 mx-auto pt-2 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out and use a different account
            </button>
          </div>

          {/* Help text */}
          <p className="text-gray-500 text-xs">
            Didn't receive the email? Check your spam folder or try resending.
          </p>
        </div>
      </main>
    </div>
  );
}
