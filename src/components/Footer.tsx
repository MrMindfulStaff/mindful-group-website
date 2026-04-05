"use client";

export default function Footer() {
  return (
    <footer className="bg-indigo-950 text-indigo-50 relative border-t-0">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto">
        <div className="md:col-span-1">
          <span className="text-xl font-serif text-white mb-4 block">
            The Mindful Group
          </span>
          <p className="text-sm font-body text-indigo-200/70 leading-relaxed">
            Crafting a sanctuary for human potential through luminous purpose and
            intentional action.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-lg text-white mb-6">Explore</h4>
          <ul className="space-y-4">
            <li>
              <a
                className="text-sm text-indigo-200/70 hover:text-white transition-colors"
                href="#"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                className="text-sm text-indigo-200/70 hover:text-white transition-colors"
                href="#"
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                className="text-sm text-indigo-200/70 hover:text-white transition-colors"
                href="#"
              >
                Annual Report
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-white mb-6">Organization</h4>
          <ul className="space-y-4">
            <li>
              <a
                className="text-sm text-indigo-200/70 hover:text-white transition-colors"
                href="#"
              >
                Contact Us
              </a>
            </li>
            <li>
              <a
                className="text-sm text-indigo-200/70 hover:text-white transition-colors"
                href="#"
              >
                Careers
              </a>
            </li>
            <li>
              <a
                className="text-sm text-indigo-200/70 hover:text-white transition-colors"
                href="#"
              >
                Press Kit
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-lg text-white mb-6">
            Stay Connected
          </h4>
          <p className="text-sm text-indigo-200/70 mb-6">
            Receive our seasonal reflections and impact updates.
          </p>
          <div className="flex gap-2">
            <input
              className="bg-white/5 border border-white/10 rounded px-4 py-2 text-sm w-full focus:outline-none focus:border-secondary transition-colors"
              placeholder="Email address"
              type="email"
            />
            <button className="bg-secondary text-on-secondary p-2 rounded hover:opacity-80 transition-all">
              <span className="material-symbols-outlined text-sm">mail</span>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 pb-12">
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-indigo-200/50 font-body">
            &copy; {new Date().getFullYear()} The Mindful Group. All rights
            reserved. Crafted for Luminous Purpose.
          </p>
          <div className="flex gap-6 opacity-60">
            <a href="#" className="hover:text-white transition-colors">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <span className="material-symbols-outlined">share</span>
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <span className="material-symbols-outlined">favorite</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
