import Link from "next/link";

const highlights = [
  { title: "Lightning Delivery", value: "20 mins avg", detail: "In dense city zones" },
  { title: "Live Rider Map", value: "Real-time", detail: "Every order tracked" },
  { title: "Trusted Kitchens", value: "500+ partners", detail: "Verified restaurants" },
];

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-6 py-12 text-[#2a211d]">
      <section className="relative w-full max-w-6xl overflow-hidden rounded-[2.5rem] border border-[#f0dcc4] bg-[#fffdf8]/85 p-6 shadow-[0_30px_80px_rgba(229,106,23,0.2)] backdrop-blur-sm sm:p-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ffcb86]/50 blur-3xl" aria-hidden />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#ffdca8]/70 blur-3xl" aria-hidden />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-7">
            <p className="inline-flex rounded-full border border-[#efcca3] bg-[#fff2df] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9a4306]">
              Flavor moves fast
            </p>

            <div className="space-y-5">
              <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                City food delivery designed for hungry nights.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#5d4c42] sm:text-lg">
                Discover trending menus, place one-tap orders, and watch riders move in real time.
                A bright new ordering experience for your Zomato-style app.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="rounded-2xl bg-[#e56a17] px-6 py-3 text-sm font-semibold text-white shadow-[0_15px_35px_rgba(229,106,23,0.35)] transition hover:-translate-y-0.5 hover:bg-[#bc4a00]"
              >
                Create account
              </Link>
              <Link
                href="/login"
                className="rounded-2xl border border-[#d7ba96] bg-white px-6 py-3 text-sm font-semibold text-[#3b2b22] transition hover:-translate-y-0.5 hover:bg-[#fff4e6]"
              >
                Sign in
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <article key={item.title} className="rounded-2xl border border-[#edd4b7] bg-[#fff6ea] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#8b5f3d]">{item.title}</p>
                  <p className="mt-1 text-lg font-bold text-[#3a2a1f]">{item.value}</p>
                  <p className="text-sm text-[#775e4f]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-3xl border border-[#ebd0b2] bg-linear-to-br from-[#fff2de] via-[#ffe4bf] to-[#ffd29a] p-6 sm:p-8">
            <div className="absolute right-0 top-0 h-40 w-40 translate-x-8 -translate-y-8 rounded-full bg-white/40 blur-2xl" aria-hidden />
            <p className="text-sm font-semibold uppercase tracking-widest text-[#955218]">Today in your city</p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-[#f0cda7] bg-white/80 p-4">
                <p className="text-sm text-[#875632]">Most ordered</p>
                <p className="text-xl font-bold text-[#412a1a]">Smoky Grill Bowl</p>
              </div>
              <div className="rounded-2xl border border-[#f0cda7] bg-white/80 p-4">
                <p className="text-sm text-[#875632]">Popular dessert</p>
                <p className="text-xl font-bold text-[#412a1a]">Caramel Churro Stack</p>
              </div>
              <div className="rounded-2xl border border-[#f0cda7] bg-white/80 p-4">
                <p className="text-sm text-[#875632]">Current delivery estimate</p>
                <p className="text-xl font-bold text-[#412a1a]">22-28 minutes</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}