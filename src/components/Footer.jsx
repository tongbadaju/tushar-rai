import React, { useState } from 'react';
import { profile, social } from '../content';
import { SocialIcon } from './SocialIcons';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = profile.email;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="w-full bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-t border-[var(--border-hairline)] pt-12 sm:pt-20 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 reveal min-w-0">
              <p className="text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
                (004) CONTACT
              </p>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl font-extrabold uppercase leading-[0.96] tracking-[-0.03em] text-[var(--ink-primary)] text-balance break-words">
                HAVE A PROJECT IN MIND? LET&apos;S WORK TOGETHER.
              </h2>
            </div>

            <div className="lg:col-span-4 flex flex-col lg:items-end gap-5 reveal min-w-0">
              <div className="flex flex-wrap items-center gap-3 max-w-full">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[var(--ink-primary)] px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] active:scale-95 break-all sm:break-normal max-w-full"
                >
                  <span role="status" aria-live="polite">
                    {copied ? 'Copied to clipboard' : profile.email}
                  </span>
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="group w-11 h-11 rounded-full border border-[var(--ink-primary)] flex items-center justify-center text-sm text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] active:scale-95"
                >
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                {social.map(({ name, link }) => (
                  <a
                    key={name}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Single-row bottom bar */}
        <div className="border-t border-[var(--border-hairline)] py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>{profile.location}, India</p>
        </div>
      </div>
    </footer>
  );
}
