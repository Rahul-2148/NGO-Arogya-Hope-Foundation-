"use client"

import Link from "next/link"
import { Heart, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40 backdrop-blur">
      {/* Main Footer Content */}
      <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-brand grid size-8 place-content-center rounded-2xl text-xs font-bold text-primary-foreground">
                AH
              </div>
              <div>
                <p className="text-sm font-semibold">Aarogya Hope</p>
                <p className="text-xs text-muted-foreground">Transparent. Fast. Impactful.</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building a healthier India through verified donations, real-time impact tracking, and community trust.
            </p>

            {/* Quick Contact */}
            <div className="pt-2 space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="size-4" />
                <a href="tel:+911143123700">+91-11-4312-3700</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="size-4" />
                <a href="mailto:info@aarasyahope.org">info@aarogyhope.org</a>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="space-y-4">
            <h3 className="font-bold tracking-tight">About</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/impact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Impact Reports
                </Link>
              </li>
              <li>
                <Link href="/our-team" className="text-muted-foreground hover:text-foreground transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/board" className="text-muted-foreground hover:text-foreground transition-colors">
                  Board of Trustees
                </Link>
              </li>
              <li>
                <Link href="/awards" className="text-muted-foreground hover:text-foreground transition-colors">
                  Awards & Recognition
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div className="space-y-4">
            <h3 className="font-bold tracking-tight">Get Involved</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/donate" className="text-muted-foreground hover:text-foreground transition-colors">
                  Donate Now
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="text-muted-foreground hover:text-foreground transition-colors">
                  Active Campaigns
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="text-muted-foreground hover:text-foreground transition-colors">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link href="/corporate-partners" className="text-muted-foreground hover:text-foreground transition-colors">
                  Corporate Partnerships
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-muted-foreground hover:text-foreground transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-bold tracking-tight">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                  Blog & News
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-muted-foreground hover:text-foreground transition-colors">
                  Gallery & Videos
                </Link>
              </li>
              <li>
                <Link href="/stories" className="text-muted-foreground hover:text-foreground transition-colors">
                  Impact Stories
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-border" />

        {/* Payment & QR Section */}
        <div className="grid gap-8 md:grid-cols-2 mb-12">
          {/* Payment Methods */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Direct Payment Options</h3>
            <div className="space-y-2">
              <p className="text-sm font-semibold">UPI: aarogyhope@upi</p>
              <p className="text-xs text-muted-foreground">
                Pay directly via UPI app. Instant & secure. Open any UPI app and scan below QR code.
              </p>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="inline-block px-3 py-1.5 rounded-full bg-muted text-muted-foreground">Cards</span>
              <span className="inline-block px-3 py-1.5 rounded-full bg-muted text-muted-foreground">Net Banking</span>
              <span className="inline-block px-3 py-1.5 rounded-full bg-muted text-muted-foreground">Wallets</span>
              <span className="inline-block px-3 py-1.5 rounded-full bg-muted text-muted-foreground">NEFT</span>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex items-center justify-center md:justify-end">
            <div className="space-y-3 text-center">
              <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <div className="grid h-32 w-32 grid-cols-3 gap-1 rounded-lg bg-white p-3 text-[color:var(--brand)] shadow-inner dark:bg-zinc-100">
                  <div className="rounded-sm bg-current" />
                  <div className="rounded-sm bg-transparent" />
                  <div className="rounded-sm bg-current" />
                  <div className="rounded-sm bg-current" />
                  <div className="rounded-sm bg-transparent" />
                  <div className="rounded-sm bg-current" />
                  <div className="rounded-sm bg-transparent" />
                  <div className="rounded-sm bg-current" />
                  <div className="rounded-sm bg-current" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground font-medium">Scan to Donate via UPI</p>
            </div>
          </div>
        </div>

        {/* Trust & Compliance */}
        <div className="rounded-xl border border-border bg-muted/50 p-6 space-y-4">
          <h3 className="font-bold text-sm">Transparency & Trust</h3>
          <div className="grid gap-4 md:grid-cols-2 text-sm">
            <div>
              <p className="font-semibold text-foreground">Registered Under</p>
              <p className="text-muted-foreground text-xs">
                80G compliant • FCRA approved • Registered under Societies Act
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Charity ID: AAATT6468P</p>
              <p className="text-muted-foreground text-xs">
                Annual Audit • Real-time Tracking • Public Impact Dashboard
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Accreditations</p>
              <p className="text-muted-foreground text-xs">
                GiveIndia Verified • Charity Navigator • EaseOfLiving Partner
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Security</p>
              <p className="text-muted-foreground text-xs">
                SSL Certified • PCI DSS Compliant • Razorpay + Stripe verified
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-background/50 backdrop-blur-sm">
        <div className="mx-auto w-full max-w-7xl px-6 py-6 md:px-10">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row text-xs text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Aarogya Hope Foundation. All rights reserved. Designed with{" "}
              <Heart className="inline size-3 text-[color:var(--brand-warm)]" /> for impact.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="/disclaimer" className="hover:text-foreground transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
