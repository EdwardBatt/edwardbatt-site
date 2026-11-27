<script lang="ts">
	// One numbered step in an ordered list. Render inside <ol class="stage-strip">.
	let { n, title, body }: { n: number; title: string; body?: string } = $props();
</script>

<li>
	<span class="num">{String(n).padStart(2, '0')}</span>
	<h3>{title}</h3>
	{#if body}<p>{body}</p>{/if}
</li>
