import { useState, type ElementType, type SVGProps } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  Copy,
  Check,
  Send,
} from "lucide-react";

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface ContactChannel {
  id: string;
  label: string;
  handle: string;
  description: string;
  href: string;
  icon: ElementType<SVGProps<SVGSVGElement>>;
  copyValue?: string;
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "+234 81X XXXX XXXX",
    description: "Fastest way to reach me for projects, collaborations, or quick chats.",
    href: "https://wa.me/2348156227462",
    icon: MessageCircle,
  },
  {
    id: "email",
    label: "Email",
    handle: "frankkator05@gmail.com",
    description: "Send over project briefs, internship opportunities, or detailed inquiries.",
    href: "mailto:frankkator05@gmail.com",
    icon: Mail,
    copyValue: "frankkator05@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@Frankkator",
    description: "Explore my repositories, full-stack builds, and open-source code.",
    href: "https://github.com/Frankkator",
    icon: GithubIcon,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@frankkator",
    description: "Follow behind-the-scenes updates, design snapshots, and daily life.",
    href: "https://instagram.com/frankkator",
    icon: InstagramIcon,
  },
];

export default function ContactInfo() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#f0e68c] px-4 py-20 sm:px-6 lg:px-8 border-t border-amber-500/40"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/60 bg-amber-500/15 px-3.5 py-1 font-frank text-xs font-bold uppercase tracking-wider text-amber-950">
            <Send className="h-3.5 w-3.5 text-amber-700" />
            <span>Contact</span>
          </span>
          <h2 className="mt-3 font-frank text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Let&apos;s Build Something Together
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-stone-800/85 sm:text-base">
            Available for freelance web development, backend engineering, and collaborations. Reach out on any platform below.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {CONTACT_CHANNELS.map((channel, index) => {
            const Icon = channel.icon;
            const isCopied = copiedId === channel.id;

            return (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="flex flex-col justify-between rounded-2xl border border-amber-500/60 bg-[#fffdf2]/90 p-6 shadow-md hover:border-amber-600 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/70 bg-amber-100/85 text-amber-800">
                      <Icon className="h-5 w-5" />
                    </div>

                    {channel.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopy(channel.id, channel.copyValue!)}
                        aria-label={`Copy ${channel.label}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/70 bg-amber-100/70 px-2.5 py-1 font-frank text-xs font-bold text-amber-950 hover:bg-amber-200/80 transition cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-amber-700" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <h3 className="mt-4 font-frank text-xl font-bold text-stone-900">
                    {channel.label}
                  </h3>
                  <p className="mt-0.5 font-frank text-sm font-semibold text-amber-800">
                    {channel.handle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-amber-300/70">
                  <a
                    href={channel.href}
                    target={channel.id === "email" ? undefined : "_blank"}
                    rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-1.5 font-frank text-sm font-bold text-amber-900 hover:text-amber-700 hover:underline"
                  >
                    <span>
                      {channel.id === "whatsapp"
                        ? "Chat on WhatsApp"
                        : channel.id === "email"
                        ? "Send an Email"
                        : `Visit ${channel.label}`}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
