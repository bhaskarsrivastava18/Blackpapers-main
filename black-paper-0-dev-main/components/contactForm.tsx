// app/components/ContactForm.tsx
'use client';

import { useState } from 'react';

interface ContactFormProps {
  onClose?: () => void;
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    business: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Form Data:', formData);
    setLoading(false);
    setSubmitted(true);

    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', business: '' });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-purple-500 rounded-2xl p-8 shadow-2xl shadow-purple-500/20 relative">
      {/* Form Header */}
      <div className="mb-6">
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        )}
        <p className="text-sm text-gray-300 mb-2">
          Hurry!! Your <span className="font-semibold">Content</span> is facing
        </p>
        <h3 className="text-xl font-bold mb-1 text-white">
          any issues? Contact our
        </h3>
        <p className="text-purple-400 font-semibold">
          Professional experts for <span className="text-white">Free</span>
        </p>
      </div>

      {/* Success Message */}
      {submitted && (
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center animate-pulse">
          ✓ Form submitted successfully!
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold mb-2 text-white">
            Name:
          </label>
          <input 
            id="name"
            name="name"
            type="text" 
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold mb-2 text-white">
            Phone Number:
          </label>
          <input 
            id="phone"
            name="phone"
            type="tel" 
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500"
            placeholder="Enter phone number"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-2 text-white">
            Email:
          </label>
          <input 
            id="email"
            name="email"
            type="email" 
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500"
            placeholder="Enter email address"
          />
        </div>

        <div>
          <label htmlFor="business" className="block text-sm font-semibold mb-2 text-white">
            NGO/Business:
          </label>
          <input 
            id="business"
            name="business"
            type="text" 
            value={formData.business}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500"
            placeholder="Enter NGO/Business name"
          />
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 mt-6 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          style={{ background: 'linear-gradient(135deg, #9522ed, #1b4965)' }}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Submitting...
            </span>
          ) : (
            'Submit'
          )}
        </button>
      </form>
    </div>
  );
}