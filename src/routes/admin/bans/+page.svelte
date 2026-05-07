<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();
</script>

<section class="space-y-6">
	<div>
		<p class="kicker">ADMIN / BANS</p>
		<h2 class="display-sm mt-2">UPLOADER MODERATION</h2>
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

	<div class="card space-y-4">
		<div>
			<p class="kicker" style="color: var(--accent);">BANNED ({data.bans.length})</p>
			<p class="lede text-sm mt-1">Banned names cannot submit new sets.</p>
		</div>

		<form method="POST" action="?/ban" use:enhance class="flex flex-wrap gap-2">
			<input
				type="text"
				name="name"
				placeholder="UPLOADER NAME"
				required
				class="input-field flex-1 min-w-[150px]"
			/>
			<input
				type="text"
				name="reason"
				placeholder="REASON (optional)"
				class="input-field flex-1 min-w-[150px]"
			/>
			<button type="submit" class="btn-danger">BAN</button>
		</form>

		{#if data.bans.length === 0}
			<p style="color: var(--muted);">No banned uploaders.</p>
		{:else}
			<ul class="space-y-2">
				{#each data.bans as ban (ban.id)}
					<li
						class="flex justify-between items-center border-b-2 py-2 gap-3"
						style="border-color: var(--border);"
					>
						<div class="min-w-0">
							<span class="font-mono uppercase">{ban.name}</span>
							{#if ban.reason}<span class="kicker ml-2">— {ban.reason}</span>{/if}
						</div>
						<form method="POST" action="?/unban" use:enhance class="contents">
							<input type="hidden" name="id" value={ban.id} />
							<button type="submit" class="btn-secondary !text-xs !px-3 !py-1">UNBAN</button>
						</form>
					</li>
				{/each}
			</ul>
		{/if}
	</div>

	<div class="card space-y-4">
		<div>
			<p class="kicker" style="color: var(--warn);">FLAGGED ({data.flags.length})</p>
			<p class="lede text-sm mt-1">Flagged names can still submit but show a warning in the queue.</p>
		</div>

		<form method="POST" action="?/flag" use:enhance class="flex flex-wrap gap-2">
			<input
				type="text"
				name="name"
				placeholder="UPLOADER NAME"
				required
				class="input-field flex-1 min-w-[150px]"
			/>
			<input
				type="text"
				name="reason"
				placeholder="REASON (optional)"
				class="input-field flex-1 min-w-[150px]"
			/>
			<button type="submit" class="btn-secondary">FLAG</button>
		</form>

		{#if data.flags.length === 0}
			<p style="color: var(--muted);">No flagged uploaders.</p>
		{:else}
			<ul class="space-y-2">
				{#each data.flags as flag (flag.id)}
					<li
						class="flex justify-between items-center border-b-2 py-2 gap-3"
						style="border-color: var(--border);"
					>
						<div class="min-w-0">
							<span class="font-mono uppercase">{flag.name}</span>
							{#if flag.reason}<span class="kicker ml-2">— {flag.reason}</span>{/if}
						</div>
						<form method="POST" action="?/unflag" use:enhance class="contents">
							<input type="hidden" name="id" value={flag.id} />
							<button type="submit" class="btn-secondary !text-xs !px-3 !py-1">UNFLAG</button>
						</form>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</section>