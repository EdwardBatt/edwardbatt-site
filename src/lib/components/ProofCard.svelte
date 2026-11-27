<script lang="ts">
	import type { CaseStudy } from '$lib/content';
	import CaseViz from '$lib/viz/CaseViz.svelte';
	// A compact case-study card. Every fact comes from the case in content.ts; nothing is written here.
	// The diagram is shown on wider screens only (hidden by CSS below 760px).
	let { c, href, viz = true }: { c: CaseStudy; href: string; viz?: boolean } = $props();
	// The first sentence of the case's own problem statement.
	const problem = $derived(c.problem.split(/(?<=\.)\s/)[0]);
</script>

<article class="proof-card">
	<div class="proof-body">
		<div class="proof-main">
			<span class="chip ai">{c.kicker}</span>
			<h3><a {href}>{c.title}</a></h3>
			<p>{problem}</p>
		</div>
		<div class="proof-side">
			{#if c.outcomeFigure}
				<!-- The diagram's header already shows the figure, so with a diagram the card states the outcome
				     on wide screens and the figure only where the diagram is hidden. -->
				<p class="proof-result" class:fig-only-narrow={viz}><b>{c.outcomeFigure}</b> {c.outcomeLabel}</p>
			{/if}
			{#if !c.outcomeFigure || viz}
				<p class="proof-result" class:out-only-wide={c.outcomeFigure && viz}>{c.outcome}</p>
			{/if}
			<a class="more" {href}>Read the case study</a>
		</div>
	</div>
	{#if viz}<div class="proof-viz"><CaseViz variant={c.id} /></div>{/if}
</article>
