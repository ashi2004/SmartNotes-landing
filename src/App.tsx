import './App.css'
import imageCard from './assets/image.png'

type FeatureItem = {
	title: string
	short: string
	detail: string
	tag: string
}

const starDrops = [
	{ x: 6, delay: 0, dur: 9.2 },
	{ x: 12, delay: 1.2, dur: 10.5 },
	{ x: 18, delay: 2.1, dur: 8.9 },
	{ x: 25, delay: 3.6, dur: 11.4 },
	{ x: 33, delay: 1.7, dur: 10.1 },
	{ x: 39, delay: 4.5, dur: 9.6 },
	{ x: 47, delay: 2.8, dur: 11.1 },
	{ x: 53, delay: 5.3, dur: 9.8 },
	{ x: 61, delay: 1.9, dur: 10.8 },
	{ x: 67, delay: 4.9, dur: 9.3 },
	{ x: 74, delay: 3.2, dur: 10.6 },
	{ x: 81, delay: 5.8, dur: 9.7 },
	{ x: 87, delay: 2.4, dur: 11.2 },
	{ x: 93, delay: 4.1, dur: 10.4 },
	{ x: 97, delay: 6.1, dur: 9.5 }
]

const features: FeatureItem[] = [
	{
		title: 'Knowledge Graph Tab',
		short: 'See linked notes as a visual map.',
		detail:
			'Connected markdown files are rendered as graph nodes and edges. Clicking a node opens that note instantly so context switching feels natural.',
		tag: 'Graph'
	},
	{
		title: 'AI Summary + Append',
		short: 'Summarize active note and write back.',
		detail:
			'Assistant can generate summary text for the current note, then append a clean AI Summary section into the editor content with one action.',
		tag: 'Assistant'
	},
	{
		title: 'Slash Commands',
		short: 'Fast insert for writing blocks.',
		detail:
			'Typing slash opens quick actions like highlight, code block, media placeholder, continue writing, and action-item extraction.',
		tag: 'Editor'
	},
	{
		title: 'Space Trigger Prompt',
		short: 'Open lightweight AI prompt in-place.',
		detail:
			'When cursor is on an empty line, pressing space can launch the compact quick-AI bar so prompting happens right where you write.',
		tag: 'Editor AI'
	},
	{
		title: 'Global Search With Cmd or Ctrl K',
		short: 'Unified search overlay and scoring.',
		detail:
			'A command-palette style search shows ranked results across notes, with snippets and semantic-style confidence scoring for fast navigation.',
		tag: 'Search'
	},
	{
		title: 'Workspace Import',
		short: 'Drop markdown or text into your vault.',
		detail:
			'Add Workspace lets you import local files into the Workspace folder and open them as editable tabs immediately.',
		tag: 'Files'
	},
	{
		title: 'Settings For Cloud + Local AI',
		short: 'Toggle providers with simple controls.',
		detail:
			'Settings panel supports practical configuration patterns including local mode, cloud provider selection, and API key setup when cloud is enabled.',
		tag: 'Settings'
	},
	{
		title: 'Source Aware Assistant Replies',
		short: 'Answers linked to note sources.',
		detail:
			'For key questions like what Smart Notes is, assistant responses include clickable source pills so users can jump back to originating notes.',
		tag: 'Trust'
	},
	{
		title: 'Note Options Menu',
		short: 'Three-dots actions near active note.',
		detail:
			'Current note includes practical quick actions like copy link, duplicate, move, import, and export in a compact contextual menu.',
		tag: 'Productivity'
	},
	{
		title: 'P2P Device Linking',
		short: 'Pair devices with secure local-first sync flow.',
		detail:
			'The app includes peer linking states and progress flow so notes can move across devices without depending on a cloud-only sync path.',
		tag: 'Sync'
	}
]

function App(): React.JSX.Element {
	return (
		<div className="landing-root">
			<section className="hero-section">
				<div className="hero-glow" aria-hidden="true" />
				<div className="hero-stars" aria-hidden="true">
					{starDrops.map((star, index) => (
						<span
							key={`star-${index}`}
							className="star"
							style={
								{
									'--x': `${star.x}%`,
									'--delay': `${star.delay}s`,
									'--dur': `${star.dur}s`
								} as React.CSSProperties
							}
						/>
					))}
				</div>

				<div className="hero-copy">
					<div className="hero-top-lines" aria-hidden="true">
						<span />
						<span />
					</div>
					<h1>Work smarter with SmartNotes,</h1>
					<p>
						Organize ideas, tasks, and context in one focused workspace.
					</p>
					<div className="hero-cta-row">
						<button type="button" className="hero-primary-btn">
							Getting Started
						</button>
						<a href="#features" className="hero-secondary-btn">
							View Features
						</a>
					</div>
				</div>

				<div className="hero-stage" aria-hidden="true">
					<div className="hero-device">
						<img src={imageCard} alt="SmartNotes workspace" className="hero-attached-image" />
					</div>
				</div>
			</section>

			<section className="features-section" id="features">
				<div className="features-heading-wrap">
					<p className="features-kicker">WHAT IS ALREADY BUILT</p>
					<h2>Features</h2>
				</div>

				<div className="feature-link-map">
					<svg viewBox="0 0 1200 2010" className="feature-links" aria-hidden="true">
						<path id="link-a" d="M238 162 C420 180 650 242 868 306" />
						<path id="link-b" d="M868 306 C744 402 556 488 372 556" />
						<path id="link-c" d="M372 556 C604 590 742 646 896 686" />
						<path id="link-d" d="M896 686 C686 792 510 884 246 948" />
						<path id="link-e" d="M246 948 C470 1008 682 1064 846 1092" />
						<path id="link-f" d="M846 1092 C706 1178 556 1278 408 1346" />
						<path id="link-g" d="M408 1346 C588 1372 760 1428 896 1476" />
						<path id="link-h" d="M896 1476 C706 1578 538 1662 246 1718" />
						<path id="link-i" d="M246 1718 C502 1776 696 1818 848 1844" />
						<path id="link-j" d="M238 162 C420 380 684 712 846 1092" />
						<path id="link-k" d="M868 306 C786 748 632 1268 246 1718" />

						<circle r="3" className="spark-orb">
							<animateMotion dur="6.8s" repeatCount="indefinite">
								<mpath href="#link-a" />
							</animateMotion>
						</circle>
						<circle r="2.5" className="spark-orb spark-orb-soft">
							<animateMotion dur="8.4s" repeatCount="indefinite">
								<mpath href="#link-c" />
							</animateMotion>
						</circle>
						<circle r="3" className="spark-orb">
							<animateMotion dur="9.3s" repeatCount="indefinite">
								<mpath href="#link-k" />
							</animateMotion>
						</circle>
						<circle r="2.3" className="spark-orb spark-orb-soft">
							<animateMotion dur="7.2s" repeatCount="indefinite">
								<mpath href="#link-i" />
							</animateMotion>
						</circle>
						<circle r="2.6" className="spark-orb spark-orb-soft">
							<animateMotion dur="8.8s" repeatCount="indefinite">
								<mpath href="#link-j" />
							</animateMotion>
						</circle>
					</svg>

					<div className="features-grid">
					{features.map((feature) => (
						<article key={feature.title} className="feature-card">
							<span className="feature-tag">{feature.tag}</span>
							<h3>{feature.title}</h3>
							<p className="feature-short">{feature.short}</p>
							<p className="feature-detail">{feature.detail}</p>
						</article>
					))}
					</div>
				</div>
			</section>

			<section className="closing-section">
				<div className="hero-top-lines" aria-hidden="true">
					<span />
					<span />
				</div>
				<h2>Think clearer with SmartNotes.</h2>
				<p>Capture fast, connect context automatically, and ship ideas without losing flow.</p>
				<button type="button" className="hero-primary-btn">
					Get The App
				</button>
			</section>
		</div>
	)
}

export default App
