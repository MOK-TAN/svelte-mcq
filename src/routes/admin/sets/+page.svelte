<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	let filter = $state('all');
	let search = $state('');

	const filtered = $derived(
		data.sets.filter((s) => {
			const statusMatch = filter === 'all' || s.status === filter;
			const searchMatch =
				!search ||
				s.title.toLowerCase().includes(search.toLowerCase()) ||
				s.uploader_name.toLowerCase().includes(search.toLowerCase());
			return statusMatch && searchMatch;
		})
	);

	function confirmDelete({ cancel }) {
		if (!confirm('Delete this set permanently?')) cancel();
	}
</script>

<section class="space-y-4">
	<div>
		<p class="kicker">ADMIN / SETS</p>
		<h2 class="display-sm mt-2">ALL SETS</h2>
		<p class="lede mt-2">{data.sets.length} total.</p>
	</div>

	{#if form?.success}
		<div
			class="border-2 p-3 font-mono text-sm"
			style="border-color: var(--success); color: var(--success);"
		>
			{form.success}
		</div>
	{/if}
	{#if form?.error}
		<div
			class="border-2 p-3 font-mono text-sm"
			style="border-color: var(--accent); color: var(--accent);"
		>
			{form.error}
		</div>
	{/if}

	<div class="space-y-2">
		<input type="text" bind:value={search} placeholder="SEARCH..." class="input-field" />
		<div class="flex flex-wrap gap-2">
			{#each ['all', 'approved', 'pending', 'rejected'] as f}
				<button
					onclick={() => (filter = f)}
					class="badge cursor-pointer"
					style="background: {filter === f
						? 'var(--text)'
						: 'transparent'}; color: {filter === f ? 'var(--bg)' : 'var(--text)'};"
				>
					{f.toUpperCase()}
				</button>
			{/each}
		</div>
	</div>

	{#if filtered.length === 0}
		<div class="card text-center" style="color: var(--muted);">No matches.</div>
	{:else}
		{#each filtered as set (set.id)}
			<div class="card space-y-2">
				<div class="flex justify-between items-start gap-3">
					<div class="flex-1 min-w-0">
						<div class="flex items-center gap-2 mb-1">
							{#if set.is_pinned}
								<span class="kicker" style="color: var(--accent);">★</span>
							{/if}
							<h3 class="text-lg uppercase truncate" style="font-family: var(--font-display);">
								{set.title}
							</h3>
						</div>
						<p class="kicker">
							BY {set.uploader_name} • {(set.category || 'general').toUpperCase()} • {set.play_count}
							PLAYS
						</p>
					</div>
					<span class="badge badge-{set.status}">{set.status.toUpperCase()}</span>
				</div>

				<div class="flex flex-wrap gap-2 pt-2 border-t-2" style="border-color: var(--border);">
					{#if set.status === 'approved'}
						<a href="/library/{set.id}" class="btn-secondary">VIEW</a>
						<form method="POST" action="?/togglePin" use:enhance class="contents">
							<input type="hidden" name="id" value={set.id} />
							<input type="hidden" name="pinned" value={set.is_pinned} />
							<button type="submit" class="btn-secondary">
								{set.is_pinned ? '★ UNPIN' : '☆ PIN'}
							</button>
						</form>
					{/if}
					<form method="POST" action="?/delete" use:enhance={confirmDelete} class="contents">
						<input type="hidden" name="id" value={set.id} />
						<button type="submit" class="btn-danger">DELETE</button>
					</form>
				</div>
			</div>
		{/each}
	{/if}
</section>