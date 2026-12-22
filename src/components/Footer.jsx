import React from 'react'
import { profile, social } from '../content'

const iconMap = {
  GitHub: (
    <svg 
        viewBox="0 0 20 20" 
        xmlns="http://www.w3.org/2000/svg" 
        fill="currentColor" 
        className="w-5 h-5"
    >
        <g transform="translate(-140.000000, -7559.000000)">
            <g transform="translate(56.000000, 160.000000)">
                <path d="M94,7399 C99.523,7399 104,7403.59 104,7409.253 C104,7413.782 101.138,7417.624 97.167,7418.981 C96.66,7419.082 96.48,7418.762 96.48,7418.489 C96.48,7418.151 96.492,7417.047 96.492,7415.675 C96.492,7414.719 96.172,7414.095 95.813,7413.777 C98.04,7413.523 100.38,7412.656 100.38,7408.718 C100.38,7407.598 99.992,7406.684 99.35,7405.966 C99.454,7405.707 99.797,7404.664 99.252,7403.252 C99.252,7403.252 98.414,7402.977 96.505,7404.303 C95.706,7404.076 94.85,7403.962 94,7403.958 C93.15,7403.962 92.295,7404.076 91.497,7404.303 C89.586,7402.977 88.746,7403.252 88.746,7403.252 C88.203,7404.664 88.546,7405.707 88.649,7405.966 C88.01,7406.684 87.619,7407.598 87.619,7408.718 C87.619,7412.646 89.954,7413.526 92.175,7413.785 C91.889,7414.041 91.63,7414.493 91.54,7415.156 C90.97,7415.418 89.522,7415.871 88.63,7414.304 C88.63,7414.304 88.101,7413.319 87.097,7413.247 C87.097,7413.247 86.122,7413.234 87.029,7413.87 C87.029,7413.87 87.684,7414.185 88.139,7415.37 C88.139,7415.37 88.726,7417.2 91.508,7416.58 C91.513,7417.437 91.522,7418.245 91.522,7418.489 C91.522,7418.76 91.338,7419.077 90.839,7418.982 C86.865,7417.627 84,7413.783 84,7409.253 C84,7403.59 88.478,7399 94,7399" id="github-[#142]"></path>
            </g>
        </g>
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5 h-5">
        <path
        d="M116.504,500.219V170.654H6.975v329.564H116.504L116.504,500.219z
            M61.751,125.674c38.183,0,61.968-25.328,61.968-56.953c-0.722-32.328-23.785-56.941-61.252-56.941
            C24.994,11.781,0.5,36.394,0.5,68.722c0,31.625,23.772,56.953,60.53,56.953H61.751L61.751,125.674z
            M177.124,500.219c0,0,1.437-298.643,0-329.564H286.67v47.794h-0.727c14.404-22.49,40.354-55.533,99.44-55.533
            c72.085,0,126.116,47.103,126.116,148.333v188.971H401.971V323.912c0-44.301-15.848-74.531-55.497-74.531
            c-30.254,0-48.284,20.38-56.202,40.08c-2.897,7.012-3.602,16.861-3.602,26.711v184.047H177.124L177.124,500.219z"
        />
    </svg>
),
  Instagram: (
    <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5 h-5">
        <path 
        d="M12.7 10c0-1.5-1.2-2.7-2.7-2.7S7.3 8.5 7.3 10s1.2 2.7 2.7 2.7c1.5 0 2.7-1.2 2.7-2.7zm1.4 0c0 2.3-1.8 4.1-4.1 4.1S5.9 12.3 5.9 10 7.7 5.9 10 5.9s4.1 1.8 4.1 4.1zm1.1-4.3c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .5 1 1zM10 3.4c-1.2 0-3.7-.1-4.7.3-.7.3-1.3.9-1.5 1.6-.4 1-.3 3.5-.3 4.7s-.1 3.7.3 4.7c.2.7.8 1.3 1.5 1.5 1 .4 3.6.3 4.7.3s3.7.1 4.7-.3c.7-.3 1.2-.8 1.5-1.5.4-1.1.3-3.6.3-4.7s.1-3.7-.3-4.7c-.2-.7-.8-1.3-1.5-1.5-1-.5-3.5-.4-4.7-.4zm8 6.6v3.3c0 1.2-.4 2.4-1.3 3.4-.9.9-2.1 1.3-3.4 1.3H6.7c-1.2 0-2.4-.4-3.4-1.3-.8-.9-1.3-2.1-1.3-3.4V10 6.7c0-1.3.5-2.5 1.3-3.4C4.3 2.5 5.5 2 6.7 2h6.6c1.2 0 2.4.4 3.4 1.3.8.9 1.3 2.1 1.3 3.4V10z"
        /> 
    </svg>
  )
};

export default function Footer() {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback for older browsers / restricted contexts
            const textArea = document.createElement('textarea');
            textArea.value = profile.email;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <footer className="relative">
            {/* Gradient separator */}
            <div className="gradient-separator" />
            
            {/* CTA Section */}
            <section className="py-20 md:py-28 lg:py-32">
                <div id="contact" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Big CTA Heading */}
                    <div className="reveal">
                        <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold heading-text leading-none tracking-tight">
                            LET'S WORK
                        </h2>
                        <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold heading-text leading-none tracking-tight mt-2">
                            TOGET<span className="text-[var(--color-primary)]">HER</span>
                        </h2>
                    </div>

                    {/* Email + Copy */}
                    <div className="reveal mt-10 md:mt-12" style={{ transitionDelay: '100ms' }}>
                        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                            <a 
                                href={`mailto:${profile.email}`}
                                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold break-all sm:break-normal hover:text-[var(--color-primary)] transition-colors duration-300"
                            >
                                {profile.email}
                            </a>

                            <div className="group relative">
                                <button 
                                    onClick={handleCopy} 
                                    aria-label="Copy Email"
                                    className="cursor-pointer p-2.5 rounded-xl hover:bg-white/5 active:scale-90 transition-all duration-200"
                                >
                                    {copied ? (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="w-5 h-5 md:w-6 md:h-6 text-[var(--color-primary)]"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    ) : (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="w-5 h-5 md:w-6 md:h-6 text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-colors"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                        </svg>
                                    )}
                                </button>
                                <span className={`absolute -top-10 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xl transition-all duration-300 pointer-events-none whitespace-nowrap ${
                                    copied 
                                        ? 'bg-[var(--color-primary)] text-black opacity-100 scale-100 shadow-[0_0_15px_rgba(211,233,122,0.4)]' 
                                        : 'bg-white text-black opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100'
                                }`}>
                                    {copied ? '✓ Copied to clipboard!' : 'Copy email'}
                                </span>
                            </div>  
                        </div>
                    </div>

                    {/* Availability Indicator */}
                    <div className="reveal mt-8" style={{ transitionDelay: '200ms' }}>
                        <div className="flex items-center gap-3">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                            <span className="text-sm text-[var(--text-secondary)]">
                                Available for new projects
                            </span>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="reveal mt-12" style={{ transitionDelay: '300ms' }}>
                        <div className="flex items-center gap-2">
                            {social.map(({ name, link }, idx) => (
                                <a
                                    key={idx}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-11 h-11 flex justify-center items-center rounded-full text-[var(--text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-all duration-300"
                                    aria-label={name}
                                >
                                    {iconMap[name]}
                                </a>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Bottom Bar */}
            <div className="gradient-separator" />
            <section className="py-6">
                <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                    <p className="text-xs text-[var(--text-muted)]">
                        © {new Date().getFullYear()} Tushar Rai. All rights reserved.
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                        Built with React
                    </p>
                </div>
            </section>
        </footer>
    )
}
