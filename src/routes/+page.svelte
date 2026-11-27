<script lang="ts">
	import { SITE_URL, EMAIL, bookingHref, BOOKING_URL } from '$lib/site';
	import { stages, extras, cases, testimonials, pricing } from '$lib/content';
	import { casePages } from '$lib/pages';
	import Seo from '$lib/components/Seo.svelte';
	import HeroMap from '$lib/components/HeroMap.svelte';
	import SectionHead from '$lib/components/SectionHead.svelte';
	import ProcessStep from '$lib/components/ProcessStep.svelte';
	import ServiceCard from '$lib/components/ServiceCard.svelte';
	import ProofCard from '$lib/components/ProofCard.svelte';
	import Cta from '$lib/components/Cta.svelte';

	const bookingTarget = BOOKING_URL ? '_blank' : undefined;
	const service = {
		'@type': 'ProfessionalService',
		'@id': `${SITE_URL}#service`,
		name: 'Edward Batt — Digital Transformation',
		url: SITE_URL,
		email: EMAIL,
		founder: { '@id': `${SITE_URL}#edward-batt` },
		areaServed: ['Asia-Pacific', 'Southeast Asia', 'Australia', 'New Zealand', 'Europe', 'United Kingdom', 'Middle East'],
		description:
			'End-to-end digital transformation: process and systems mapping, solution design and architecture, custom software development, systems integration, workflow automation and AI implementation, designed and built by one person who has run operations for 30 years.',
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'Digital transformation services',
			itemListElement: [...stages, ...extras].map((s: any) => ({
				'@type': 'Offer',
				itemOffered: { '@type': 'Service', name: s.name ?? s.title, description: s.happens ?? s.body }
			}))
		}
	};
	const slugFor = (id: string) => casePages.find((p) => p.id === id)?.slug ?? '';
	const proof = ['agency', 'esports', 'keystone', 'ap'].map((id) => cases.find((c) => c.id === id)!);

	const signs = [
		'Delivery slips despite everyone being busy',
		'Important work depends on someone remembering the next step',
		'Handoffs, approvals, and follow-ups are manual',
		'Status updates require chasing people',
		'Systems do not reflect how the business actually works',
		'Tools have been added, but the work has not become simpler'
	];
	const steps = [
		'Understand the business and constraints',
		'Map the actual workflow',
		'Identify the bottleneck',
		'Build and embed the fix'
	];
	// One line each, condensed from `stages`, `extras` and `capabilities` in content.ts.
	const services = [
		{
			title: 'Discovery and mapping',
			body: 'How work actually flows today across people, systems and handovers, and where each one stalls.',
			href: '/services/#stages'
		},
		{
			title: 'Custom software and integrations',
			body: 'Applications built from your requirements, and the systems you already run connected without retyping.',
			href: '/services/#custom-software-development'
		},
		{
			title: 'Automation and workflow systems',
			body: 'For work that follows rules: APIs, job queues and bots that remove manual handovers.',
			href: '/services/#capabilities'
		},
		{
			title: 'Practical AI',
			body: 'AI on specific tasks such as reading, matching and drafting, with human checkpoints around every consequential decision.',
			href: '/services/#ai-implementation'
		}
	];
	const both = [
		'I have run operations, contracts, and procurement in complex environments',
		'I know what a process looks like from inside it',
		'I understand what people will and will not adopt',
		'I design and build the software myself',
		'I choose the technology to fit the problem, not the other way around',
		'Fixed prices are agreed before work starts',
		'Everything built is yours, documented, and handed over'
	];
</script>

<Seo
	title="Edward Batt | Operational requirements, turned into working systems"
	description="I help businesses understand how work actually happens, identify what is breaking down, then design and build the system that fixes it. Process, software, integration, automation, and practical AI."
	path="/"
	jsonld={[service]}
/>

<section class="hero">
	<div class="wrap">
		<h1>Operational requirements, turned into working systems.</h1>
		<p class="lead">
			I take a business problem from analysis and design through to a working system: process,
			software, integration, automation, and practical AI.
		</p>
		<p class="hero-cred">
			Former CTO &amp; COO. 30+ years across Asia-Pacific, the Middle East, Africa and beyond. I
			analyse the business and build the solution myself.
		</p>
		<div class="hero-cta">
			<a class="btn" href={bookingHref} target={bookingTarget} rel="noopener">Book a free 20-minute call</a>
			<a class="btn ghost" href="/work/">See the work</a>
		</div>
	</div>
</section>

<section class="section" id="problem">
	<div class="wrap split">
		<div>
			<h2 class="h2">Most operational problems are not people problems.</h2>
			<p class="lead">
				Teams are often working hard, but work still gets stuck. A handoff is missed. An approval
				waits. The same information is copied between tools. Nobody is sure who owns the next step.
			</p>
			<p class="lead">That is usually not a motivation problem. It is an operating-system problem.</p>
		</div>
		<ul class="ticks" aria-label="Signs of an operating-system problem">
			{#each signs as s}<li>{s}</li>{/each}
		</ul>
	</div>
</section>

<section class="section alt" id="approach">
	<div class="wrap">
		<SectionHead title="I start with how the work actually happens.">
			<p class="lead">
				Before recommending software, automation, or AI, I map the real workflow: who does what,
				what triggers it, where it gets stuck, and what people need to make decisions.
			</p>
			<p class="lead">
				Then I look for the smallest practical change that makes the biggest difference. Sometimes
				that is a better process. Sometimes it is automation. Sometimes it is AI. Often it is simply
				making ownership and sequence clear.
			</p>
		</SectionHead>
		<ol class="stage-strip four">
			{#each steps as s, i}<ProcessStep n={i + 1} title={s} />{/each}
		</ol>
		<div class="approach-map"><HeroMap /></div>
	</div>
</section>

<section class="section" id="services">
	<div class="wrap">
		<SectionHead
			title="Engage me for the part you need."
			lead="You can start at the beginning with discovery and mapping, or bring me in for a specific problem: a custom build, an integration, a technical review, automation, or AI applied to a defined task."
		/>
		<div class="service-grid">
			{#each services as s}<ServiceCard {...s} />{/each}
		</div>
		<p class="center-link"><a class="btn ghost" href="/services/">See the full lifecycle</a></p>
	</div>
</section>

<section class="section alt" id="results">
	<div class="wrap">
		<SectionHead title="Built, not just recommended." />
		<div class="proof-grid">
			{#each proof as c}<ProofCard {c} href={`/work/${slugFor(c.id)}/`} />{/each}
		</div>
		<p class="problem-close">I designed and built every one of these.</p>
		<p class="center-link"><a class="btn ghost" href="/work/">All work</a></p>
	</div>
</section>

<section class="section" id="both">
	<div class="wrap split">
		<div>
			<h2 class="h2">I do both halves.</h2>
			<p class="lead">
				Digital transformation has two halves: understanding how a business really operates, and
				building the technology that changes it. Most people do one. I do both, and I do them
				myself.
			</p>
			<p class="lead"><a href="/about/">More about me</a></p>
		</div>
		<ul class="ticks">
			{#each both as b}<li>{b}</li>{/each}
		</ul>
	</div>
</section>

<section class="section alt" id="pricing">
	<div class="wrap pricing">
		<div>
			<h2 class="h2">A fixed price before anything starts.</h2>
			<div class="prices">
				{#each pricing as p}
					<div class="price"><span class="rg">{p.region}</span><span class="amt">{p.range}</span><span class="nt">{p.note}</span></div>
				{/each}
			</div>
		</div>
		<div>
			<p class="lead">Every engagement is scoped and priced before it starts, whether that is a mapping exercise, a custom build, an integration or a technical review. You know the full cost before you commit.</p>
			<p class="lead"><a href="/services/#questions">Common questions</a> about how I work, your data and code, and whether you have to start with mapping.</p>
		</div>
	</div>
</section>

<section class="section" id="testimonials">
	<div class="wrap">
		<SectionHead title="What clients say." />
		<div class="quotes">
			{#each testimonials as t}
				<figure class="quote">
					<blockquote><p>{t.quote}</p></blockquote>
					<figcaption><span class="qn">{t.name}</span><span class="qr">{t.role}</span></figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<Cta
	title="Let’s discuss what’s getting in the way."
	lead="Book a free 20-minute call. We’ll talk about your business, what’s getting in the way, and what it would take to fix it. If I can’t help, I’ll say so."
	secondary="email"
/>
