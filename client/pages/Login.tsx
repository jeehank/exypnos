import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, we'll just check if fields are not empty
    if (username && password) {
      // Store login state
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-night-950">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-[350px] p-6 bg-night-900/50 backdrop-blur-xl border-night-800">
          <div className="text-center mb-6">
            <div className="relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-night-900 shadow-[0_0_28px_rgba(104,196,255,0.35)] mx-auto mb-4">
              <span className="relative text-lg font-semibold tracking-widest text-sky-200">Æ</span>
              <span className="absolute inset-0 bg-[conic-gradient(from_120deg,_rgba(97,211,255,0.45),_rgba(232,121,249,0.25),_rgba(255,229,127,0.35),_rgba(97,211,255,0.55))] opacity-70 mix-blend-screen" />
            </div>
            <h2 className="text-2xl font-semibold text-night-50 mb-1">Welcome Back</h2>
            <p className="text-night-400">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-night-800/50"
              />
            </div>
            <div>
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-night-800/50"
              />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}