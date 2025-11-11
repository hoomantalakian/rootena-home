import Hero from "./components/Hero";
import Features from "./components/Features";
import PitchDeck from "./components/PitchDeck";
import CTA from "./components/CTA";

export default function Home() {
	return (
		<main>
			<Hero />
			<Features />
			<PitchDeck />
			<CTA />
		</main>
	);
}
