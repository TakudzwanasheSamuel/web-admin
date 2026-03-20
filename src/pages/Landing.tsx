export default function Landing() {
  return (
    <div className="min-h-full bg-gray-950 text-white">
      {/* Hero */}
      <header className="border-b border-gray-900/80">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center">
              <span className="text-white text-sm font-black">K</span>
            </div>
            <div>
              <div className="text-sm font-bold">KeyStone Business Intelligence</div>
              <div className="text-[11px] text-emerald-400 uppercase tracking-wider">
                POS for Zimbabwean traders
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-16">
        {/* Hero section */}
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Sell faster. See everything.
              <span className="block text-emerald-400">
                Built for Zimbabwean small businesses.
              </span>
            </h1>
            <p className="text-gray-400 text-sm md:text-base mt-4 max-w-xl">
              KeyStone BI is an offline-first POS for tuckshops, salons, bottle stores
              and SMEs in Zimbabwe. Capture sales in USD &amp; ZiG, sync safely to the cloud,
              and understand your business from anywhere.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#download"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold transition"
              >
                Download the app
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-gray-700 text-sm font-semibold text-gray-300 hover:border-emerald-500 hover:text-emerald-300 transition"
              >
                View features
              </a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-xs text-gray-400">
              <div>
                <div className="text-white text-lg font-bold">Offline-first</div>
                <p>Works without internet, syncs when you&apos;re online.</p>
              </div>
              <div>
                <div className="text-white text-lg font-bold">Multi-device</div>
                <p>Owner + employees on different phones, same data.</p>
              </div>
              <div>
                <div className="text-white text-lg font-bold">Paynow-ready</div>
                <p>Mobile money payments via Paynow (EcoCash, OneMoney, etc.).</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-emerald-500/20 -z-10" />
            <div className="rounded-[32px] border border-gray-800 bg-gradient-to-b from-gray-900 to-gray-950 p-5 shadow-[0_0_40px_rgba(16,185,129,0.3)] max-w-sm mx-auto">
              <div className="rounded-3xl bg-black border border-gray-800 px-4 pt-4 pb-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-2xl bg-emerald-600 flex items-center justify-center">
                    <span className="text-xs font-black">K</span>
                  </div>
                  <div className="w-14 h-5 rounded-full bg-gray-900 border border-gray-800 flex items-center px-1">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Today&apos;s sales</div>
                  <div className="text-2xl font-bold text-white">$123.45</div>
                  <div className="text-[11px] text-emerald-400 mt-0.5">+18% vs yesterday</div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div className="bg-gray-900 rounded-xl p-2">
                    <div className="text-gray-500">USD</div>
                    <div className="text-white font-semibold">$89.20</div>
                  </div>
                  <div className="bg-gray-900 rounded-xl p-2">
                    <div className="text-gray-500">ZiG</div>
                    <div className="text-white font-semibold">ZiG 120.00</div>
                  </div>
                  <div className="bg-gray-900 rounded-xl p-2">
                    <div className="text-gray-500">Receipts</div>
                    <div className="text-white font-semibold">34</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="space-y-6">
          <h2 className="text-xl font-bold">Why traders choose KeyStone BI</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <FeatureCard
              title="Designed for Zimbabwe"
              body="Dual currency (USD & ZiG), local payment methods, and reports that make sense for ZIMRA and suppliers."
            />
            <FeatureCard
              title="Multi-employee, multi-device"
              body="Create a business once, share a join code with your staff. Everyone sells from their own phone, synced to the cloud."
            />
            <FeatureCard
              title="Smart insights"
              body="See your top products, daily revenue, and customer debts at a glance. Web dashboard for owners and accountants."
            />
          </div>
        </section>

        {/* Download section */}
        <section id="download" className="space-y-4">
          <h2 className="text-xl font-bold">Get the app</h2>
          <p className="text-gray-400 text-sm max-w-xl">
            KeyStone BI will be available on Google Play and as a direct APK download.
            For now, you can side-load the latest APK on Android.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="https://github.com/TakudzwanasheSamuel/web-admin/releases/download/v1.0.0/keystone-bi-latest.apk"
              download="keystone-bi-latest.apk"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-gray-900 border border-gray-800 text-sm font-semibold text-gray-200 hover:border-emerald-500 hover:text-emerald-300 transition"
            >
              <span className="text-xl">⬇️</span>
              <span>
                <span className="block text-[11px] uppercase tracking-wider text-gray-400">
                  Android APK
                </span>
                <span>Download latest build</span>
              </span>
            </a>

            <div className="text-xs text-gray-500">
              Looking for the admin dashboard?{" "}
              <span className="text-gray-600">
                (Authorised users can access it via a private link.)
              </span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-900/80 pt-6 pb-8 text-xs text-gray-600 flex flex-wrap gap-3 justify-between">
          <span>© {new Date().getFullYear()} KeyStone Business Intelligence</span>
          <span className="text-gray-700">
            Built for Zimbabwean SMEs • Offline-first • Secure sync
          </span>
        </footer>
      </main>
    </div>
  );
}

function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800">
      <h3 className="text-sm font-semibold mb-2">{title}</h3>
      <p className="text-xs text-gray-400 leading-relaxed">{body}</p>
    </div>
  );
}

