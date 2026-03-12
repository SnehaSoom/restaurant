import React, { useState } from 'react';
import loginContent from '../constants/loginContent';

export default function Login({ onSubmit }) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!phone.match(/^\d{10}$/)) {
      setError(loginContent.errorMessages.invalidPhone);
      return;
    }
    setLoading(true);
    try {
      const form = new URLSearchParams();
      form.append('phone', phone);
      form.append('dial_code', '+91');
      const res = await fetch('https://staging.fastor.ai/v1/pwa/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form.toString(),
      });

      const data = await res.json();

      if (res.status === 200 && data.status === 'Success') {
        onSubmit(phone);
      } else {
        setError(data.message || loginContent.errorMessages.networkError);
      }
    } catch (err) {
      setError(loginContent.errorMessages.networkError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-[390px] min-h-screen bg-white flex flex-col items-center justify-center px-4 shadow-xl">
        <h1 className="font-bold text-[26px] leading-[130%] tracking-[-0.01em] font-['Urbanist'] mb-2">
          {loginContent.title}
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          {loginContent.subtitle}
        </p>
        <form className="w-full max-w-xs" onSubmit={handleSubmit}>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            placeholder={loginContent.placeholder}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4"
          />
          {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[rgba(255,109,106,1)] text-white py-2 rounded-lg hover:bg-[rgba(220,80,77,1)] transition-colors duration-300"
          >
            {loading ? loginContent.buttonLoadingText : loginContent.buttonText}
          </button>
        </form>
      </div>
    </div>
  );
}