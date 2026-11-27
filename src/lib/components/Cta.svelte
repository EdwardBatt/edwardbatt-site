<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';
	import { EMAIL, LINKEDIN_URL, bookingHref, BOOKING_URL } from '$lib/site';
	let {
		title = 'Let’s discuss your business challenges.',
		lead = 'A free 20-minute conversation about where your business is losing time and money, and what it would take to fix it. If I can’t help, I’ll say so.',
		// The second button: LinkedIn by default, or an email link.
		secondary = 'linkedin'
	}: { title?: string; lead?: string; secondary?: 'linkedin' | 'email' } = $props();
	const bookingTarget = BOOKING_URL ? '_blank' : undefined;
</script>

<section class="section contact" id="contact">
	<div class="wrap contact-grid">
		<div>
			<h2 class="h2">{title}</h2>
			<p class="lead">{lead}</p>
			<div class="hero-cta">
				<a class="btn" href={bookingHref} target={bookingTarget} rel="noopener">Book a free 20-minute call</a>
				{#if secondary === 'email'}
					<a class="btn ghost" href={`mailto:${EMAIL}`}>Email me</a>
				{:else}
					<a class="btn ghost" href={LINKEDIN_URL} target="_blank" rel="noopener">LinkedIn<ArrowUpRight aria-hidden="true" /></a>
				{/if}
			</div>
		</div>
		<div class="contact-lines">
			<img class="portrait small" src="/edward-batt.jpg" alt="" width="72" height="72" />
			<div><span class="k">Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
			<div><span class="k">Working with</span>Asia-Pacific, the Middle East and Europe, remote or on site</div>
			<div><span class="k">Based in</span>Indonesia (UTC+7)</div>
		</div>
	</div>
</section>
