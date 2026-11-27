<script lang="ts">
	// A short engagement card that links into the matching section of /services/.
	let { title, body, href }: { title: string; body: string; href: string } = $props();
</script>

<a class="service-card" {href}>
	<h3>{title}</h3>
	<p>{body}</p>
	<span class="more" aria-hidden="true">In detail</span>
</a>
