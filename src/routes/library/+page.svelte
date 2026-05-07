<script>
	import SetCard from '$lib/components/SetCard.svelte';

	let { data } = $props();

	let searchTerm = $state('');
	let selectedCategory = $state('all');

	const categories = $derived([
		'all',
		...new Set(data.sets.map((s) => s.category || 'general'))
	]);

	const filtered = $derived(
		data.sets.filter((s) => {
			const matchesSearch =
				!searchTerm ||
				s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
				s.uploader_name.toLowerCase().includes(searchTerm.toLowerCase());
			const matchesCat = selectedCategory === 'all' || s.category === selectedCategory;
			return matchesSearch && matchesCat;
		})
	);
</script>

<section class="space-y-6">
	<div>
		<p class="kicker">003 / LIBRARY</p>
		<h2 class="display-sm mt-2">PUBLIC SETS</h2>
		<p class="lede mt-2">{data.sets.length} approved set{data.sets.length === 1 ? '' : 's'}.</p>
	</div>

	{#if data.error}
		<div class="card" style="border-color: var(--accent); color: var(--accent);">
			ERROR: {data.error}
		</div>
	{:else if data.sets.length === 0}
		<div class="card text-center space-y-4">
			<p class="kicker">EMPTY</p>
			<p class="lede">No sets yet. Be the first to submit one.</p>
			<a href="/submit" class="btn-primary inline-block">SUBMIT MCQ →</a>
		</div>
	{:else}
		<div class="space-y-3">
			<input
				type="text"
				bind:value={searchTerm}
				placeholder="SEARCH TITLE OR UPLOADER..."
				class="input-field"
			/>

			<div class="flex flex-wrap gap-2">
				{#each categories as cat}
					<button
						onclick={() => (selectedCategory = cat)}
						class="badge cursor-pointer"
						style="
							background: {selectedCategory === cat ? 'var(--text)' : 'transparent'};
							color: {selectedCategory === cat ? 'var(--bg)' : 'var(--text)'};
						"
					>
						{cat.toUpperCase()}
					</button>
				{/each}
			</div>
		</div>

		<div class="grid gap-4 md:grid-cols-2">
			{#each filtered as set (set.id)}
				<SetCard {set} />
			{/each}
		</div>

		{#if filtered.length === 0}
			<p class="text-center" style="color: var(--muted);">No matches.</p>
		{/if}
	{/if}
</section>