"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary relative">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto">
        <div className="md:col-span-1">
          <span className="text-xl font-serif text-white mb-2 block">
            The Mindful Group
          </span>
          <p className="text-xs font-label uppercase tracking-widest text-primary-fixed/50 mb-4">
            Inc. &middot; 501(c)(3)
          </p>
          <p className="text-sm text-primary-fixed/70 leading-relaxed">
            Fostering economic growth in underserved communities through
            comprehensive supportive services and career opportunities.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-lg text-white mb-6">Programs</h4>
          <ul className="space-y-3">
            <li>
              <a href="#programs" className="text-sm text-primary-fixed/60 hover:text-white transition-colors">
                Construction Training
              </a>
            </li>
            <li>
              <a href="#programs" className="text-sm text-primary-fixed/60 hover:text-white transition-colors">
                CNA/CBRF Training
              </a>
            </li>
            <li>
              <a href="#programs" className="text-sm text-primary-fixed/60 hover:text-white transition-colors">
                Career Development
              </a>
            </li>
            <li>
              <a href="#programs" className="text-sm text-primary-fixed/60 hover:text-white transition-colors">
                Financial Literacy
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-white mb-6">Organization</h4>
          <ul className="space-y-3">
            <li>
              <a href="#about" className="text-sm text-primary-fixed/60 hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <Link href="/blog" className="text-sm text-primary-fixed/60 hover:text-white transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <a
                href="mailto:info@themindfulgroupinc.org"
                className="text-sm text-primary-fixed/60 hover:text-white transition-colors"
              >
                Contact Us
              </a>
            </li>
            <li>
              <a href="#get-involved" className="text-sm text-primary-fixed/60 hover:text-white transition-colors">
                Get Involved
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-white mb-6">
            Stay Connected
          </h4>
          <p className="text-sm text-primary-fixed/60 mb-4">
            info@themindfulgroupinc.org
          </p>
          <p className="text-sm text-primary-fixed/60 mb-6">
            Milwaukee, Wisconsin
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/TheMindfulGroupInc"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-primary-container/30 flex items-center justify-center hover:bg-secondary/30 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">
                public
              </span>
            </a>
            <a
              href="mailto:info@themindfulgroupinc.org"
              className="w-10 h-10 rounded-lg bg-primary-container/30 flex items-center justify-center hover:bg-secondary/30 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">mail</span>
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 pb-12">
        <div className="border-t border-primary-fixed/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-fixed/40">
            &copy; {new Date().getFullYear()} The Mindful Group Inc. All rights
            reserved.
          </p>
          <p className="text-xs text-primary-fixed/30 italic">
            Community First &mdash; Opportunity Always &mdash; Together We Build
            &mdash; Together We Rise
          </p>
        </div>
      </div>
    </footer>
  );
}
