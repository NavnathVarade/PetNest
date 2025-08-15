import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaGoogle } from "react-icons/fa";
import { Loader2 } from "lucide-react";
import axios from "axios";

import type { RootState } from "@/redux/types"; 
import { setUser } from "@/redux/slices/userSlice";
import googleAuth from "@/utils/googleAuth";

// Assets
import login_bg_img from "../assets/dog7.jpg";

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.user);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const [loginStatus, setLoginStatus] = useState<"idle" | "busy">("idle");
  const [googleStatus, setGoogleStatus] = useState<"idle" | "busy">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!user.isLoading && user.isAuth) {
      navigate("/chatwithai");
    }
  }, [user.isAuth, user.isLoading, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const emailId = emailRef.current?.value.trim() ?? "";
    const password = passwordRef.current?.value ?? "";

    if (!emailId || !password) {
      setErrorMsg("Email and password are required.");
      return;
    }

    try {
      setLoginStatus("busy");
      setErrorMsg("");

      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_PATH}/api/login`,
        { emailId, password },
        { withCredentials: true }
      );

      const userData = response.data?.data?.user;

      if (userData?.emailId && userData?.name) {
        dispatch(setUser({ name: userData.name, email: userData.emailId }));
        navigate("/chatwithai");
      } else {
        throw new Error("Invalid user data received.");
      }
    } catch (err: any) {
      console.error("Login Error:", err);
      const message =
        err?.response?.data?.message || "Login failed. Please try again.";
      setErrorMsg(message);
    } finally {
      setLoginStatus("idle");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleStatus("busy");
      setErrorMsg("");

      const { data } = await googleAuth();
      const userData = data?.data?.user; 

      if (userData?.emailId && userData?.name) {
        dispatch(setUser({ name: userData.name, email: userData.emailId }));
        navigate("/discover");
      } else {
        throw new Error("Invalid Google auth response.");
      }
    } catch (err) {
      console.error("Google Auth Error:", err);
      setErrorMsg("Error signing in with Google.");
    } finally {
      setGoogleStatus("idle");
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center px-4 relative"
      style={{ backgroundImage: `url(${login_bg_img})` }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <Card className="relative z-10 w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/10 border border-white/20">
        <CardHeader className="mb-6 p-0">
          <CardTitle className="text-3xl font-bold text-white mb-1">Login</CardTitle>
          <CardDescription className="text-white/80">
            Login to your PetNest account
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <div className="space-y-4">
            <Button
              className="w-full flex items-center justify-center gap-3 border border-white/50 text-white py-3 rounded-lg hover:bg-white/10 backdrop-blur-sm transition duration-200"
              variant="ghost"
              onClick={handleGoogleLogin}
              disabled={googleStatus === "busy"}
            >
              <FaGoogle className="text-lg" />
              <span className="font-medium">Continue with Google</span>
            </Button>

            <div className="flex items-center justify-between mt-6">
              <hr className="flex-grow border-white/40" />
              <span className="px-2 text-white/70 text-sm">or</span>
              <hr className="flex-grow border-white/40" />
            </div>

            {errorMsg && (
              <div className="text-center text-sm text-red-400">{errorMsg}</div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-md bg-white/70 text-slate-900 placeholder-slate-700 focus:outline-none"
              />
              <Input
                ref={passwordRef}
                id="password"
                name="password"
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-md bg-white/70 text-slate-900 placeholder-slate-700 focus:outline-none"
              />
              <Button
                type="submit"
                disabled={loginStatus === "busy"}
                className="w-full bg-[#1A4B29] text-white py-3 rounded-md font-semibold hover:bg-[#13391f] transition"
              >
                {loginStatus === "busy" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Logging in
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </form>

            <div className="flex justify-between items-center mt-4 text-white/80 text-sm">
              <button className="underline hover:text-white">Forgot Password?</button>
              <button
                className="underline hover:text-white"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;



