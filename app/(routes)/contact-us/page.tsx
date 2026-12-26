"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Code2, Globe, Mail, MapPin, MessageSquare, Send } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    toast.success("Thanks for reaching out! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          Contact <span className="text-amber-400">Support</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
          Have a question about a course, bug report, or feedback? Send us a note and we&apos;ll
          respond as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Contact Form */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8 lg:col-span-3">
          <h2 className="text-xl font-semibold text-zinc-100">Send a Message</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-zinc-300"
                >
                  Name <span className="text-red-400">*</span>
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="h-10 border-zinc-800 bg-zinc-950 text-sm focus-visible:border-amber-400"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-zinc-300"
                >
                  Email <span className="text-red-400">*</span>
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="h-10 border-zinc-800 bg-zinc-950 text-sm focus-visible:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium text-zinc-300"
              >
                Subject
              </label>
              <Input
                id="contact-subject"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                className="h-10 border-zinc-800 bg-zinc-950 text-sm focus-visible:border-amber-400"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-zinc-300"
              >
                Message <span className="text-red-400">*</span>
              </label>
              <Textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="resize-none border-zinc-800 bg-zinc-950 text-sm focus-visible:border-amber-400"
              />
            </div>

            <Button type="submit" variant="brand" size="lg" disabled={loading}>
              {loading ? (
                "Sending..."
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Send className="size-4" />
                  Send Message
                </span>
              )}
            </Button>
          </form>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="text-lg font-semibold text-zinc-100">Get in Touch</h2>
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-amber-400">
                  <Mail className="size-4" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-zinc-200">Email</h3>
                  <a
                    href="mailto:support@devarcade.com"
                    className="text-sm text-zinc-400 hover:text-zinc-200"
                  >
                    support@devarcade.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-amber-400">
                  <MessageSquare className="size-4" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-zinc-200">Community</h3>
                  <p className="text-sm text-zinc-400">Peer help &amp; coding discussions</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-amber-400">
                  <MapPin className="size-4" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-zinc-200">Availability</h3>
                  <p className="text-sm text-zinc-400">Remote — Worldwide</p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Developer Links
              </p>
              <div className="flex gap-2.5">
                <a
                  href="https://github.com/shubham79a"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex size-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <Code2 className="size-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/shubham-kumar-894799290"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex size-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <Globe className="size-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="text-lg font-semibold text-zinc-100">Quick Answers</h2>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className="text-sm font-medium text-amber-400">
                  How do I enroll in a course?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Sign up, open any course, and click &ldquo;Enroll Now&rdquo; to start solving
                  exercises right away.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-amber-400">Is there a free plan?</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Yes — the first 2 chapters of every course are completely free for enrolled
                  users.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-amber-400">How do I upgrade to Pro?</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Visit the Pricing page to subscribe to the Unlimited plan and unlock all chapters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
