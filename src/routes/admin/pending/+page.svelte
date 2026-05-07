<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	let openId = $state(null);

	function toggle(id) {
		openId = openId === id ? null : id;
	}
</script>

<section class="space-y-4">
	<div>
		<p class="kicker">ADMIN / PENDING</p>
		<h2 class="display-sm mt-2">REVIEW QUEUE</h2>
		<p class="lede mt-2">
			{data.pending.length} submission{data.pending.length === 1 ? '' : 's'} awaiting review.
		</p>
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

	{#if data.pending.length === 0}
		<div class="card text-center" style="color: var(--muted);">
			<p>Queue is clear.</p>
		</div>
	{:else}
		{#each data.pending as sub (sub.id)}
			<div class="card space-y-3">
				<div class="flex justify-between items-start gap-3">
					<div>
						<h3 class="text-lg uppercase" style="font-family: var(--font-display);">{sub.title}</h3>
						<p class="kicker mt-1">
							BY {sub.uploader_name}
							{#if sub.uploader_flagged}
								<span class="ml-2" style="color: var(--warn);">⚠ FLAGGED</span>
							{/if}
						</p>
					</div>
					<span class="badge">{sub.questions.length}Q</span>
				</div>

				<p class="text-xs font-mono" style="color: var(--muted);">
					{(sub.category || 'general').toUpperCase()} • SUBMITTED {new Date(
						sub.created_at
					).toLocaleString()}
				</p>

				<button onclick={() => toggle(sub.id)} class="kicker hover:underline text-left">
					{openId === sub.id ? '▼ HIDE' : '▶ PREVIEW'} QUESTIONS
				</button>

				{#if openId === sub.id}
					<pre
						class="border-2 p-3 text-xs overflow-auto font-mono"
						style="border-color: var(--text); background: var(--bg-alt); max-height: 400px;">{JSON.stringify(
							sub.questions,
							null,
							2
						)}</pre>
				{/if}

				<div class="flex flex-wrap gap-2 pt-2 border-t-2" style="border-color: var(--border);">
					<form method="POST" action="?/approve" use:enhance class="contents">
						<input type="hidden" name="id" value={sub.id} />
						<button type="submit" class="btn-primary">✓ APPROVE</button>
					</form>

					<form method="POST" action="?/reject" use:enhance class="flex gap-2 flex-1 min-w-0">
						<input type="hidden" name="id" value={sub.id} />
						<input
							type="text"
							name="reason"
							placeholder="REJECT REASON (optional)"
							class="input-field flex-1 min-w-0"
						/>
						<button type="submit" class="btn-danger">✗ REJECT</button>
					</form>
				</div>
			</div>
		{/each}
	{/if}
</section>