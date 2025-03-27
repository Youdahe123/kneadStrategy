import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { FcGoogle } from "react-icons/fc";
import { FaRocket, FaShieldAlt, FaChartLine } from "react-icons/fa";
import { useAuth } from "@/hooks/useAuth";
import { FirebaseAuthError } from "@/types/firebase";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const SignUpForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const { username, email, password } = formData;
    if (!username || !email || !password) {
      setError("Please fill out all fields");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await signUp(formData.email, formData.password, formData.username);
      setSuccess(true);
      setError("");
      setTimeout(() => {
        navigate({ to: "/login" });
      }, 2000);
    } catch (err) {
      console.error("Error signing up:", err);
      const firebaseError = err as FirebaseAuthError;

      if (firebaseError.code === "auth/email-already-in-use") {
        setError("Email is already in use");
      } else if (firebaseError.code === "auth/invalid-email") {
        setError("Invalid email address");
      } else {
        setError(
          firebaseError.message || "An error occurred. Please try again later."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full min-h-screen bg-background overflow-x-hidden md:flex-row flex-col">
      <div className="flex flex-1 justify-center items-center p-8">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-2 items-center text-center">
            <div className="flex justify-center mb-2">
              <img
                src="/assets/kneadlogo.jpeg"
                alt="Knead Logo"
                className="w-20 h-20 rounded-full shadow-md"
              />
            </div>
            <CardTitle className="text-2xl">Sign up to Knead</CardTitle>
            <CardDescription>
              We just need a few details to get you started
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success && (
              <Alert className="mb-6 bg-green-50 text-green-700 border-green-200">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                  Account created successfully. Redirecting to login...
                </AlertDescription>
              </Alert>
            )}
            {error && (
              <Alert className="mb-6 bg-destructive/15 text-destructive border-destructive/30">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  name="username"
                  placeholder="Enter your username"
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Creating Account..." : "Sign Up"}
              </Button>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-4 flex items-center gap-2"
                disabled={isLoading}
              >
                <FcGoogle className="h-5 w-5" />
                <span>Google</span>
              </Button>
            </div>

            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-primary hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
          <CardFooter className="text-xs text-muted-foreground text-center">
            <p className="text-xs text-muted-foreground">
              By logging in, you agree to our{" "}
              <Link to="/terms" className="underline hover:text-foreground">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="underline hover:text-foreground">
                Privacy Policy
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>

      <div className="flex-1 bg-muted/50 p-8 hidden md:flex flex-col justify-center">
        <div className="mx-auto max-w-xl space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">
              Transform Trades with Knead
            </h2>
            <p className="text-muted-foreground">
              The next generation platform for algorithmic trading strategies
            </p>
          </div>

          <div className="grid gap-6">
            <div className="flex gap-4 items-start rounded-lg border border-border bg-card p-4 shadow-sm transition-transform hover:translate-y-[-2px]">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <FaRocket className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Automate Your Trading Strategy</h3>
                <p className="text-sm text-muted-foreground">
                  Get started in minutes with our intuitive platform and
                  pre-built templates.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start rounded-lg border border-border bg-card p-4 shadow-sm transition-transform hover:translate-y-[-2px]">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <FaShieldAlt className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Bank-Level Security</h3>
                <p className="text-sm text-muted-foreground">
                  Your data is protected with AES-256 encryption and 2FA
                  support.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start rounded-lg border border-border bg-card p-4 shadow-sm transition-transform hover:translate-y-[-2px]">
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <FaChartLine className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Smart Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Real-time analytics and custom reports to optimize your
                  workflow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
