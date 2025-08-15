import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import axios from "axios";
import googleAuth from "@/utils/googleAuth";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/types";
import { setUser } from "@/redux/slices/userSlice";

import loginbg from "@/assets/dog7.jpg"; // Use alias path for consistency

const SignupPage: React.FC = () => {
  const [formStatus, setFormStatus] = useState<"idle" | "busy">("idle");
  const [googleStatus, setGoogleStatus] = useState<"idle" | "busy">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (!user.isLoading && user.isAuth) {
      navigate("/chatwithai");
    }
  }, [user.isLoading, user.isAuth, navigate]);

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const username = form.username.value.trim();
    const emailId = form.email.value.trim();
    const password = form.password.value;

    if (!username || !emailId || !password) {
      setErrorMessage("All fields are required.");
      return;
    }

    try {
      setFormStatus("busy");
      await axios.post(`${import.meta.env.VITE_BACKEND_PATH}/api/signup`, {
        username,
        emailId,
        password,
      });

      form.reset();
      setErrorMessage("");
      navigate("/login");
    } catch (error: any) {
      console.error("Signup error:", error);
      setErrorMessage(error?.response?.data?.message || "Signup failed.");
    } finally {
      setFormStatus("idle");
    }
  };

  const handleGoogleAuth = async () => {
    setGoogleStatus("busy");

    try {
      const { data }: any = await googleAuth();

      if (data?.user?.emailId && data?.user?.name) {
        dispatch(setUser({ name: data.user.name, email: data.user.emailId }));
        navigate("/discover");
      } else {
        setErrorMessage("Google sign-in failed.");
      }
    } catch (error) {
      console.error("Google Auth Error:", error);
      setErrorMessage("Error during Google sign-in.");
    } finally {
      setGoogleStatus("idle");
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center px-4 relative"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      {/* ✅ Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <Card className="relative z-10 w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/10 border border-white/20">
        <CardHeader className="mb-6 p-0">
          <CardTitle className="text-3xl font-bold text-white mb-1">
            Signup
          </CardTitle>
          <CardDescription className="text-white/80">
            Create a new PetNest account
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <div className="space-y-5">
            <Button
              onClick={handleGoogleAuth}
              disabled={googleStatus === "busy"}
              variant="ghost"
              className="w-full flex items-center justify-center gap-3 border border-white/50 text-white py-3 rounded-lg hover:bg-white/10 backdrop-blur-sm transition duration-200"
            >
              <FaGoogle className="text-lg" />
              <span className="font-medium">Continue with Google</span>
            </Button>

            <div className="flex items-center justify-between">
              <hr className="flex-grow border-white/40" />
              <span className="px-2 text-white/70 text-sm">or</span>
              <hr className="flex-grow border-white/40" />
            </div>

            {errorMessage && (
              <div className="text-center text-sm text-red-400">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSignup} className="space-y-4">
              <Input
                id="name"
                name="username"
                placeholder="Name"
                type="text"
                className="w-full px-4 py-3 rounded-md bg-white/70 text-slate-900 placeholder-slate-700 focus:outline-none"
              />

              <Input
                id="email"
                name="email"
                placeholder="Email"
                type="email"
                className="w-full px-4 py-3 rounded-md bg-white/70 text-slate-900 placeholder-slate-700 focus:outline-none"
              />

              <Input
                id="password"
                name="password"
                placeholder="Password"
                type="password"
                className="w-full px-4 py-3 rounded-md bg-white/70 text-slate-900 placeholder-slate-700 focus:outline-none"
              />

              <Button
                type="submit"
                className="w-full bg-[#1A4B29] text-white py-3 rounded-md font-semibold hover:bg-[#13391f] transition"
                disabled={formStatus === "busy"}
              >
                {formStatus === "busy" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing up
                  </>
                ) : (
                  "Signup"
                )}
              </Button>
            </form>

            <div className="flex justify-between items-center mt-4 text-white/80 text-sm">
              <span>Already have an account?</span>
              <button
                className="underline hover:text-white"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignupPage;








