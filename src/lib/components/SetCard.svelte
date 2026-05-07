<script>
	let { set } = $props();
</script>

<div class="relative card hover:translate-x-1 hover:-translate-y-1 transition-transform">
	<a
		href="/library/{set.id}"
		class="absolute inset-0 z-10"
		aria-label={set.title}
	></a>

	<div class="flex items-start justify-between gap-3 mb-3">
		<div class="flex-1">
			{#if set.is_pinned}
				<span class="kicker" style="color: var(--accent);">★ PINNED</span>
			{:else}
				<span class="kicker">
					{(set.category || 'general').toUpperCase()}
				</span>
			{/if}
		</div>

		<span class="badge">{set.questions.length}Q</span>
	</div>

	<h3
		class="text-lg leading-tight mb-3 uppercase"
		style="font-family: var(--font-display);"
	>
		{set.title}
	</h3>

	<div
		class="flex justify-between items-center text-xs font-mono uppercase tracking-widest"
		style="color: var(--muted);"
	>
		<span>BY {set.uploader_name}</span>
		<span>{set.play_count || 0} PLAYS</span>
	</div>
</div>