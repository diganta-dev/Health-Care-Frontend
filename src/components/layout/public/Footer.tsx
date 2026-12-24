import { Activity, Heart, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-gradient-to-b from-white to-slate-50/80 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl border border-blue-500/20 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary">
                <Activity className="size-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-slate-900">
                  PH HealthCare
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                  Verified Telemedicine Network
                </span>
              </div>
            </Link>

            <p className="text-xs leading-relaxed text-slate-600 max-w-sm">
              Providing patient-centered, certified healthcare with instant
              appointment booking, secure bKash transactions, and licensed
              specialist consultations.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <div className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 shadow-skeuo-sm">
                <ShieldCheck className="size-3.5 text-teal-600" />
                BMDC Verified Doctors
              </div>
              <div className="flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800 shadow-skeuo-sm">
                <Activity className="size-3.5 text-blue-600" />
                bKash Tokenized
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/doctors"
                  className="hover:text-blue-600 transition-colors"
                >
                  Find Doctors
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-blue-600 transition-colors"
                >
                  Medical Services
                </Link>
              </li>
              <li>
                <Link
                  href="/departments"
                  className="hover:text-blue-600 transition-colors"
                >
                  Departments
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-blue-600 transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-blue-600 transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Patient & Help */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Support & Access
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/faq"
                  className="hover:text-blue-600 transition-colors"
                >
                  FAQ & Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-600 transition-colors"
                >
                  Contact Support
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-blue-600 transition-colors"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="hover:text-blue-600 transition-colors"
                >
                  Patient Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/apply"
                  className="hover:text-blue-600 transition-colors"
                >
                  Join as Doctor
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinical Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider text-slate-900 uppercase">
              Contact Desk
            </h4>
            <div className="space-y-2 text-xs text-slate-600">
              <p className="flex items-center gap-2">
                <Phone className="size-3.5 text-blue-600 shrink-0" />
                <span>+880 1800 123 456</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-3.5 text-teal-600 shrink-0" />
                <span>care@ph-healthcare.com</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="size-3.5 text-slate-500 shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-slate-200/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} PH HealthCare Management System.
            All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Built with <Heart className="size-3 text-red-500 fill-red-500" />{" "}
            for accessible digital healthcare
          </p>
        </div>
      </div>
    </footer>
  );
}
