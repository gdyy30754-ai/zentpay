
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AuthPage() {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    if (mode === "signup" && password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
          },
        });

        if (error) throw error;

        if (data.session) {
          setMessage("Account created successfully. You are signed in.");
        } else {
          setShowOtp(true);
          setMessage("Check your email for your verification code.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        window.location.href = "/";
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  async function verifyEmail(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: "signup",
      });

      if (error) throw error;

      window.location.href = "/";
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Verification failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f4f8f6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "Arial, sans-serif"
    }}>
      <section style={{
        width: "100%",
        maxWidth: "420px",
        background: "#fff",
        padding: "32px",
        borderRadius: "18px",
        boxShadow: "0 8px 30px rgba(0,0,0,0.07)"
      }}>
        <h1 style={{
          color: "#087443",
          textAlign: "center",
          fontSize: "30px",
          marginBottom: "6px"
        }}>ZentPay</h1>

        <p style={{
          textAlign: "center",
          color: "#667085",
          marginBottom: "28px"
        }}>Your Digital World, One Platform.</p>

        <h2 style={{ color: "#172b22" }}>
          {showOtp
            ? "Verify your email"
            : mode === "signup"
            ? "Create your account"
            : "Welcome back"}
        </h2>

        {showOtp ? (
          <form onSubmit={verifyEmail}>
            <p style={{ color: "#667085", fontSize: "14px" }}>
              Enter the verification code sent to {email}.
            </p>

            <input
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit code"
              maxLength={6}
              style={inputStyle}
            />

            <button disabled={loading} style={buttonStyle}>
              {loading ? "Verifying..." : "Verify email"}
            </button>
          </form>
        ) : (
          <>
            <form onSubmit={handleSubmit}>
              {mode === "signup" && (
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  style={inputStyle}
                />
              )}

              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                style={inputStyle}
              />

              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (minimum 8 characters)"
                style={inputStyle}
              />

              {mode === "signup" && (
                <input
                  required
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  style={inputStyle}
                />
              )}

              <button disabled={loading} style={buttonStyle}>
                {loading
                  ? "Please wait..."
                  : mode === "signup"
                  ? "Create account"
                  : "Sign in"}
              </button>
            </form>

            <p style={{
              textAlign: "center",
              color: "#667085",
              fontSize: "14px",
              marginTop: "20px"
            }}>
              {mode === "signup"
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === "signup" ? "login" : "signup");
                  setMessage("");
                }}
                style={{
                  border: "none",
                  background: "none",
                  color: "#087443",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                {mode === "signup" ? "Sign in" : "Register"}
              </button>
            </p>
          </>
        )}

        {message && (
          <p style={{
            marginTop: "18px",
            textAlign: "center",
            color: "#087443",
            fontSize: "14px"
          }}>{message}</p>
        )}
      </section>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "14px",
  border: "1px solid #d5ded8",
  borderRadius: "9px",
  boxSizing: "border-box" as const,
  fontSize: "15px"
};

const buttonStyle = {
  width: "100%",
  padding: "15px",
  marginTop: "20px",
  background: "#087443",
  color: "#fff",
  border: "none",
  borderRadius: "9px",
  fontSize: "16px",
  fontWeight: "bold" as const,
  cursor: "pointer"
};
