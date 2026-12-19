import { ArrowRight, ShieldCheck, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/contants";

 
const Footer = () => {
    return (
        <div>
             <footer className="relative overflow-hidden bg-neutral text-neutral-content">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, hsl(var(--p)) 0%, transparent 40%), radial-gradient(circle at 85% 80%, hsl(var(--s)) 0%, transparent 40%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 pt-14 md:pt-16 pb-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30">
                  <Wrench className="w-5 h-5 text-white" />
                </div>
                <span className="font-extrabold text-xl tracking-tight">FixMyCampus</span>
              </div>
              <p className="text-sm leading-relaxed text-neutral-content/60 max-w-sm">
                University Complaint and Maintenance Management System — one
                platform for students, admins, and maintenance staff to keep
                campus facilities running smoothly.
              </p>
              <div className="flex items-center gap-2 mt-5 text-xs text-neutral-content/40">
                <ShieldCheck className="w-3.5 h-3.5" />
                Software Engineering Project · Dept. of CSE, Eastern University
              </div>
            </div>

            {/* Links */}
            <div className="md:col-span-2">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-neutral-content/40 mb-4">
                Platform
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link to={ROUTES.LOGIN} className="link-hover text-neutral-content/70 hover:text-primary">For Students</Link></li>
                <li><Link to={ROUTES.LOGIN} className="link-hover text-neutral-content/70 hover:text-primary">For Admins</Link></li>
                <li><Link to={ROUTES.LOGIN} className="link-hover text-neutral-content/70 hover:text-primary">For Staff</Link></li>
                <li><a href="#how-it-works" className="link-hover text-neutral-content/70 hover:text-primary">How It Works</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-neutral-content/40 mb-4">
                Categories
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><span className="text-neutral-content/70">Electrical</span></li>
                <li><span className="text-neutral-content/70">Plumbing</span></li>
                <li><span className="text-neutral-content/70">Cleaning</span></li>
                <li><span className="text-neutral-content/70">Furniture</span></li>
              </ul>
            </div>

            {/* CTA */}
            <div className="md:col-span-3">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-neutral-content/40 mb-4">
                Get Started
              </h3>
              <p className="text-sm text-neutral-content/60 mb-4">
                Ready to report your first campus issue?
              </p>
              <Link
                to={ROUTES.LOGIN}
                className="btn btn-primary gap-2 shadow-lg shadow-primary/25 hover:-translate-y-0.5 transition-all"
              >
                Login Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-neutral-content/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-neutral-content/40">
              © {new Date().getFullYear()} FixMyCampus. All rights reserved.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-neutral-content/40">
              <span>Built for better campus living</span>
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            </div>
          </div>
        </div>
      </footer>
        </div>
    );
};

export default Footer;