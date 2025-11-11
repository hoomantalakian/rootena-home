const FEATURES = [
	{
		title: "Kid-safe spaces",
		description:
			"Guardrails by default: friendly interactions, no public comments, and family controls.",
		accent: "from-pink-300 to-rose-300",
		emoji: "🧸",
	},
	{
		title: "Family circles",
		description:
			"Private groups for parents, kids, and close friends to share safely.",
		accent: "from-sky-300 to-cyan-300",
		emoji: "👨‍👩‍👧‍👦",
	},
	{
		title: "Healthy habits",
		description:
			"Gentle reminders, time well-spent insights, and mindful sharing prompts.",
		accent: "from-lime-300 to-emerald-300",
		emoji: "🌱",
	},
];

export default function Features() {
	return (
		<section id="features" className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
			{/* soft background shapes */}
			<div className="pointer-events-none absolute inset-0 -z-10">
				<div className="absolute -left-16 top-10 h-40 w-40 rounded-full bg-pink-300/20 blur-2xl" />
				<div className="absolute right-4 bottom-6 h-48 w-48 rounded-[40%] bg-sky-300/20 blur-2xl" />
			</div>

			<header className="mb-10 md:mb-14">
				<h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
					Made for kids & families
				</h2>
				<p className="mt-3 max-w-2xl text-pretty opacity-90">
					Playful, safe, and intentional—so sharing feels joyful and protected.
				</p>
			</header>
			<div className="grid gap-6 md:grid-cols-3">
				{FEATURES.map((f) => (
					<div
						key={f.title}
						className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:bg-white/10"
					>
						<div className="flex items-center gap-3">
							<div
								className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${f.accent}`}
								aria-hidden="true"
							>
								<span className="text-lg">{f.emoji}</span>
							</div>
							<h3 className="text-lg font-semibold">{f.title}</h3>
						</div>
						<p className="mt-3 text-sm opacity-90">{f.description}</p>
					</div>
				))}
			</div>
		</section>
	);
}


