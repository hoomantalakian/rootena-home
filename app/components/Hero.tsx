import Image from "next/image";

export default function Hero() {
	return (
		<section className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-6 py-20 md:py-28">
			{/* playful gradient background */}
			<div className="pointer-events-none absolute inset-0 -z-10">
				<div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-400/30 blur-3xl" />
				<div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-sky-400/30 blur-3xl" />
				<div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[40%] bg-lime-400/25 blur-3xl" />
				<div className="absolute inset-0 bg-gradient-to-br from-pink-200/10 via-sky-200/10 to-lime-200/10" />
			</div>

			<div className="grid items-center gap-10 md:grid-cols-2">
				<div>
					<h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
						Rootena Family
					</h1>
					<p className="mt-4 text-balance text-lg opacity-90 md:text-xl">
						A safe, joyful space for kids and families to connect, share, and
						build healthy digital habits together.
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-3">
						<a
							href="#features"
							className="rounded-lg bg-yellow-300 px-5 py-3 text-sm font-semibold text-black transition hover:brightness-95"
						>
							See family features
						</a>
						<a
							href="/pitch-deck"
							className="rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
						>
							View pitch deck
						</a>
					</div>
				</div>
				<div className="relative">
					<div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm">
						<div className="relative h-full w-full">
							<Image
								src="/family-illustration.svg"
								alt="Happy family using a safe social app together"
								fill
								priority
								sizes="(min-width: 768px) 600px, 100vw"
								className="object-cover object-center"
							/>
						</div>
					</div>
					{/* floating shapes */}
					<div className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 rotate-12 rounded-xl bg-pink-300/60 blur-md md:h-20 md:w-20" />
					<div className="pointer-events-none absolute -left-4 bottom-6 h-14 w-14 -rotate-6 rounded-full bg-sky-300/60 blur-md md:h-16 md:w-16" />
					<div className="pointer-events-none absolute right-10 -bottom-4 h-12 w-24 -skew-y-6 rounded-2xl bg-lime-300/60 blur-md md:h-14 md:w-28" />
				</div>
			</div>
		</section>
	);
}


