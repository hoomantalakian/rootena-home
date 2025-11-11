export default function CTA() {
	return (
		<section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
			<div className="rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-8 text-center backdrop-blur-sm md:p-12">
				<h3 className="text-2xl font-semibold md:text-3xl">
					Ready to try Rootena?
				</h3>
				<p className="mx-auto mt-3 max-w-2xl opacity-90">
					Join the waitlist to get early access and help shape the future of
					healthy social media.
				</p>
				<div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-3 sm:flex-row">
					<input
						type="email"
						placeholder="you@example.com"
						className="h-11 w-full rounded-lg border border-white/30 bg-white/5 px-4 outline-none placeholder:opacity-60"
					/>
					<button className="h-11 w-full rounded-lg bg-white px-5 text-sm font-semibold text-black transition hover:opacity-90 sm:w-auto">
						Join waitlist
					</button>
				</div>
			</div>
			<footer className="mt-10 flex items-center justify-between text-xs opacity-70">
				<p>© {new Date().getFullYear()} Rootena</p>
				<nav className="flex gap-4">
					<a href="#" className="hover:opacity-100 opacity-80">
						Privacy
					</a>
					<a href="#" className="hover:opacity-100 opacity-80">
						Terms
					</a>
				</nav>
			</footer>
		</section>
	);
}


