<script>
	let { data } = $props();
	const allOk = $derived(data.checks.every((c) => c.ok));
</script>

<section class="space-y-4">
	<div>
		<p class="kicker">DEBUG / SUPABASE</p>
		<h2 class="display-sm mt-2" style="color: {allOk ? 'var(--success)' : 'var(--accent)'};">
			{allOk ? 'ALL GREEN.' : 'PROBLEMS FOUND.'}
		</h2>
	</div>

	<div class="card space-y-2">
		{#each data.checks as check}
			<div
				class="flex justify-between items-start gap-3 border-b py-2"
				style="border-color: var(--border);"
			>
				<div class="min-w-0">
					<p class="font-mono text-sm">
						{check.ok ? '✓' : '✗'}
						{check.name}
					</p>
					<p class="text-xs mt-1 break-all" style="color: var(--muted);">{check.detail}</p>
				</div>
				<span
					class="badge whitespace-nowrap"
					style="color: {check.ok ? 'var(--success)' : 'var(--accent)'}; border-color: {check.ok
						? 'var(--success)'
						: 'var(--accent)'};"
				>
					{check.ok ? 'OK' : 'FAIL'}
				</span>
			</div>
		{/each}
	</div>

	<p class="text-xs" style="color: var(--muted);">
		Delete <code>src/routes/test/</code> once verified.
	</p>
</section>