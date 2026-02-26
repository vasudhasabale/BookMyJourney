"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="accent-border-left p-5 bg-paper-dark/50">
        <p className="font-display text-lg font-semibold text-ink">Thanks.</p>
        <p className="mt-2 text-mute text-sm">
          We’ll get back to you within a day or two.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-ink mb-1">
          What’s this about?
        </label>
        <select
          id="subject"
          name="subject"
          className="w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none"
        >
          <option value="trip">Trip enquiry</option>
          <option value="general">General question</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="w-full border border-ink/20 bg-paper px-3 py-2.5 text-ink text-sm focus:border-accent focus:outline-none resize-y"
          placeholder="Where you’re thinking of going, dates, group size—whatever helps."
        />
      </div>
      <button
        type="submit"
        className="border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper"
      >
        Send
      </button>
    </form>
  );
}
