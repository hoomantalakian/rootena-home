export default function Hero() {
	return (
		<section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
			<div className="grid items-center gap-10 md:grid-cols-2">
				<div>
					<h1 className="text-4xl font-bold tracking-tight md:text-6xl">
						Rootena
					</h1>
					<p className="mt-4 text-balance text-lg opacity-90 md:text-xl">
						Social media against itself. Build healthier habits and reclaim your
						attention with an app that works for you.
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-3">
						<a
							href="#features"
							className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
						>
							See features
						</a>
						<a
							href="#pitch-deck"
							className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
						>
							View pitch deck
						</a>
					</div>
				</div>
				<div className="relative">
					<div className="aspect-[4/3] w-full rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm" />
				</div>
			</div>
		</section>
	);
}


