import React, { useState, useRef, useEffect } from "react";
import { IoChevronBack } from 'react-icons/io5';
import otpContent from "../constants/otpContent";
import { useUser } from "../context/UserContext";
import { saveToCookie } from "../utils/auth";

export default function OtpVerification({ phone, onSuccess, onBack }) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [blockTimer, setBlockTimer] = useState(0);
  const inputsRef = useRef([]);
  const { setUser } = useUser();

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (blockTimer > 0) {
      const timer = setTimeout(() => setBlockTimer(blockTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else if (blocked && blockTimer === 0) {
      setBlocked(false);
      setAttempts(0);
    }
  }, [blockTimer, blocked]);

  const handleChange = (idx, val) => {
    if (!/^[0-9]?$/.test(val)) return;
    const newDigits = [...digits];
    newDigits[idx] = val;
    setDigits(newDigits);
    if (val && idx < 5) inputsRef.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Enter") {
      handleVerify(e);
      return;
    }
    if (e.key === "Backspace") {
      if (digits[idx] === "") {
        if (idx > 0) inputsRef.current[idx - 1]?.focus();
      } else {
        const newDigits = [...digits];
        newDigits[idx] = "";
        setDigits(newDigits);
      }
    }
  };

  const handleResend = async () => {
    setLoading(true);
    setError(null);
    try {
      const form = new URLSearchParams();
      form.append("phone", phone);
      form.append("dial_code", "+91");

      const res = await fetch(
        "https://staging.fastor.ai/v1/pwa/user/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: form.toString(),
        },
      );

      const data = await res.json();

      if (res.status === 200 && data.status === "Success") {
        setDigits(["", "", "", "", "", ""]);
        setAttempts(0);
        setBlocked(false);
        setBlockTimer(0);
        setError(null);
        inputsRef.current[0]?.focus();
      } else {
        setError(data.message || "Failed to resend OTP. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(paste)) {
      setDigits(paste.split(""));
      inputsRef.current[5]?.focus();
    }
    e.preventDefault();
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    if (blocked) {
      setError(`Too many attempts. Please wait ${blockTimer} seconds.`);
      return;
    }

    const code = digits.join("");
    if (code.length < 6) {
      setError("Please enter a complete 6 digit OTP.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const otpForm = new URLSearchParams();
      otpForm.append("phone", phone);
      otpForm.append("dial_code", "+91");
      otpForm.append("otp", code);

      const otpRes = await fetch(
        "https://staging.fastor.ai/v1/pwa/user/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: otpForm.toString(),
        },
      );

      const otpData = await otpRes.json();

      if (otpData.status !== "Success" || otpData.status_code !== 200) {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        if (newAttempts >= 3) {
          setBlocked(true);
          setBlockTimer(30);
          setError("Too many incorrect attempts. Please wait 30 seconds.");
        } else {
          setError(
            `Incorrect OTP. ${3 - newAttempts} attempt${3 - newAttempts === 1 ? "" : "s"} remaining.`,
          );
        }
        return;
      }

      const token = otpData?.data?.token || otpData?.token;

      saveToCookie("auth_token", token, 7);

      const userDataToSave = {
        user_id: otpData.data.user_id,
        user_name: otpData.data.user_name,
        user_mobile: otpData.data.user_mobile,
        user_image: otpData.data.user_image,
        token: token,
      };
      localStorage.setItem("user_data", JSON.stringify(userDataToSave));

      setUser({ ...otpData.data });

      const restRes = await fetch(
        "https://staging.fastor.ai/v1/m/restaurant?city_id=118&&",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const restData = await restRes.json();
      onSuccess(token, restData);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      
      <div className="w-[390px] min-h-screen bg-white flex flex-col items-center justify-center px-4 shadow-xl" style={{ position: "relative" }}>
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-white p-2 rounded-lg  shadow-md"
        >
          <IoChevronBack size={20} />
      </button>
        <h1 className="text-2xl font-bold mb-2">{otpContent.title}</h1>
        <p className="text-sm text-gray-500 mb-6">{otpContent.subtitle}</p>

        <form onSubmit={handleVerify} className="flex space-x-2 mb-6">
          {digits.map((d, idx) => (
            <input
              key={idx}
              type="text"
              maxLength="1"
              value={d}
              ref={(el) => (inputsRef.current[idx] = el)}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              disabled={blocked}
              className={`w-12 h-12 text-center border rounded-lg text-xl focus:outline-none ${
                blocked ? "bg-gray-100 cursor-not-allowed" : ""
              }`}
            />
          ))}
          <button type="submit" className="hidden" />
        </form>

        {blocked && (
          <p className="text-orange-500 text-sm mb-2 font-medium">
            ⏳ Please wait {blockTimer} seconds before trying again.
          </p>
        )}

        {error && <p className="text-red-500 text-xs mb-2">{error}</p>}

        <button
          type="button"
          onClick={handleVerify}
          disabled={loading || blocked}
          className={`w-full max-w-xs text-white py-2 rounded-lg transition-colors duration-300 ${
            blocked
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-[rgba(255,109,106,1)] hover:bg-[rgba(220,80,77,1)]"
          }`}
        >
          {loading
            ? "Verifying..."
            : blocked
              ? `Wait ${blockTimer}s`
              : otpContent.buttonText}
        </button>

        <p className="text-sm text-gray-500 mt-4">
          {otpContent.resendText}{" "}
          <button
            type="button"
            className="text-blue-800 text-sm font-medium hover:text-blue-600"
            onClick={handleResend}
            disabled={loading || blocked}
          >
            {otpContent.resendButtonText}
          </button>
        </p>
      </div>
    </div>
  );
}
