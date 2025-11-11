type Props = {
	embedUrl?: string;
	externalUrl?: string;
};

export default function PitchDeck({
	embedUrl = "/pitch-deck.pdf",
	externalUrl = "https://example.com/pitch-deck.pdf",
}: Props) {
	return (
		<section id="pitch-deck" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
			<header className="mb-6 md:mb-8">
				<h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
					Pitch deck
				</h2>
				<p className="mt-3 max-w-2xl opacity-90">
					Explore the vision, problem, and roadmap behind Rootena.
				</p>
			</header>
			<div className="rounded-xl border border-white/20 bg-white/5 p-4">
				<div className="aspect-[16/10] w-full overflow-hidden rounded-lg">
					<iframe
						title="Pitch deck"
						src={embedUrl}
						className="h-full w-full"
					/>
				</div>
				<div className="mt-4">
					<a
						href={externalUrl}
						target="_blank"
						rel="noreferrer"
						className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:opacity-90"
					>
						Open full-screen
					</a>
				</div>
			</div>
			<p className="mt-3 text-xs opacity-70">
				If the embedded PDF does not load, use the button above.
			</p>
		</section>
	);
}


