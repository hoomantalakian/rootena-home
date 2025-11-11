const FEATURES = [
	{
		title: "Healthy defaults",
		description:
			"Friction for addictive patterns and shortcuts for meaningful interactions.",
		icon: "/globe.svg",
	},
	{
		title: "Intentional feed",
		description:
			"Show what matters when you choose, not when the algorithm does.",
		icon: "/window.svg",
	},
	{
		title: "Privacy-first",
		description: "Your data is yours. Local-first where possible.",
		icon: "/vercel.svg",
	},
];

export default function Features() {
	return (
		<section id="features" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
			<header className="mb-10 md:mb-14">
				<h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
					Features
				</h2>
				<p className="mt-3 max-w-2xl text-pretty opacity-90">
					Designed to help you spend less time scrolling and more time living.
				</p>
			</header>
			<div className="grid gap-6 md:grid-cols-3">
				{FEATURES.map((f) => (
					<div
						key={f.title}
						className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm transition hover:bg-white/10"
					>
						<div className="flex items-center gap-3">
							<img
								src={f.icon}
								alt=""
								width={28}
								height={28}
								className="opacity-90"
							/>
							<h3 className="text-lg font-semibold">{f.title}</h3>
						</div>
						<p className="mt-3 text-sm opacity-90">{f.description}</p>
					</div>
				))}
			</div>
		</section>
	);
}


