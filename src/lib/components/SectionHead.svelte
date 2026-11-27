<script lang="ts">
	import type { Snippet } from 'svelte';
	// The heading block that opens a section: an h2, then an optional lead paragraph or richer copy.
	let {
		title,
		lead,
		center = true,
		children
	}: { title: string; lead?: string; center?: boolean; children?: Snippet } = $props();
</script>

<div class="section-head" class:center>
	<h2 class="h2">{title}</h2>
	{#if lead}<p class="lead">{lead}</p>{/if}
	{@render children?.()}
</div>
