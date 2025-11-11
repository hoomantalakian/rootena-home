import Image from "next/image";

export default function PitchDeckPage() {
	return (
		<section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
			<header className="mb-10 md:mb-14">
				<h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
					Pitch Deck
				</h1>
				<p className="mt-3 max-w-2xl opacity-90">
					This is a placeholder preview. Replace with your real deck (PDF, link,
					or embed) when ready.
				</p>
			</header>

			<div className="grid gap-6 md:grid-cols-3">
				<div className="md:col-span-2">
					<div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/20 bg-white/5 p-4 backdrop-blur-sm">
						<a href="#slides" className="group block h-full w-full rounded-xl">
							<div className="relative h-full w-full overflow-hidden rounded-xl">
								<Image
									src="/family-illustration.svg"
									alt="Pitch deck preview placeholder"
									fill
									sizes="(min-width: 768px) 66vw, 100vw"
									className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
									priority
								/>
								<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/0" />
								<div className="absolute left-4 top-4 rounded-full bg-yellow-300 px-3 py-1 text-xs font-semibold text-black">
									Coming soon
								</div>
								<div className="absolute bottom-4 left-4 rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur">
									Preview mock
								</div>
							</div>
						</a>
					</div>
					<div className="mt-4 flex flex-wrap gap-3">
						<a
							href="#slides"
							className="rounded-lg bg-yellow-300 px-4 py-2 text-sm font-semibold text-black transition hover:brightness-95"
							role="button"
						>
							View slide summaries
						</a>
						<a
							href="#slides"
							className="rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
						>
							Replace with PDF embed later
						</a>
					</div>
				</div>
				<aside className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
					<h2 className="text-base font-semibold">At a glance</h2>
					<ul className="mt-3 space-y-2 text-sm opacity-90">
						<li>• Problem: Healthier social for kids & families</li>
						<li>• Solution: Safe circles, mindful sharing</li>
						<li>• Value: Trust, wellbeing, connection</li>
						<li>• Stage: Prototype visuals</li>
					</ul>
				</aside>
			</div>

			<div id="slides" className="mt-12 grid gap-4 md:grid-cols-3">
				{["Vision", "Product", "Safety", "Market", "Roadmap", "Team"].map(
					(title) => (
						<div
							key={title}
							className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
						>
							<div className="flex items-center gap-3">
								<div className="h-8 w-8 rounded-lg bg-gradient-to-br from-pink-300 to-sky-300" />
								<h3 className="text-sm font-semibold">{title}</h3>
							</div>
							<p className="mt-2 text-xs opacity-80">
								Placeholder summary text for the {title} slide.
							</p>
						</div>
					),
				)}
			</div>
		</section>
	);
}


