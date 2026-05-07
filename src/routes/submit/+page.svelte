<script>
	import { enhance } from '$app/forms';
	import { SAMPLE_JSON } from '$lib/utils/validateQuiz.js';

	let { form } = $props();
	let submitting = $state(false);
	let copyText = $state('COPY');

	function copyFormat() {
		if (navigator.clipboard) {
			navigator.clipboard
				.writeText(SAMPLE_JSON)
				.then(() => {
					copyText = 'COPIED';
					setTimeout(() => (copyText = 'COPY'), 1400);
				})
				.catch(() => {});
		}
	}
</script>

<section class="space-y-6">
	<div>
		<p class="kicker">004 / SUBMIT</p>
		<h2 class="display-sm mt-2">CONTRIBUTE</h2>
		<p class="lede mt-2">Your set goes to admin review before appearing in the library.</p>
	</div>

	{#if form?.success}
		<div class="card space-y-4" style="border-color: var(--success);">
			<p class="kicker" style="color: var(--success);">SUBMITTED</p>
			<p>Thanks. Your set is now pending admin review.</p>
			<div class="flex gap-3">
				<a href="/" class="btn-secondary">HOME</a>
				<a href="/submit" class="btn-primary">SUBMIT ANOTHER</a>
			</div>
		</div>
	{:else}
		<form
			method="POST"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			}}
			class="card space-y-4"
		>
			{#if form?.error}
				<div
					class="border-2 p-3 font-mono text-sm whitespace-pre-line"
					style="border-color: var(--accent); color: var(--accent);"
				>
					{form.error}
				</div>
			{/if}

			<div class="space-y-1">
				<label for="title" class="kicker">TITLE</label>
				<input
					id="title"
					name="title"
					type="text"
					required
					value={form?.title ?? ''}
					class="input-field"
				/>
			</div>

			<div class="space-y-1">
				<label for="uploader_name" class="kicker">YOUR NAME</label>
				<input
					id="uploader_name"
					name="uploader_name"
					type="text"
					required
					value={form?.uploader_name ?? ''}
					class="input-field"
				/>
			</div>

			<div class="space-y-1">
				<label for="category" class="kicker">CATEGORY (OPTIONAL)</label>
				<input
					id="category"
					name="category"
					type="text"
					placeholder="general"
					value={form?.category ?? ''}
					class="input-field"
				/>
			</div>

			<div class="space-y-2">
				<div class="flex justify-between items-center">
					<span class="kicker">FORMAT</span>
					<button type="button" onclick={copyFormat} class="badge cursor-pointer">{copyText}</button>
				</div>
				<pre
					class="border-2 p-3 text-xs overflow-x-auto font-mono"
					style="border-color: var(--text); background: var(--bg-alt);">{SAMPLE_JSON}</pre>
			</div>

			<div class="space-y-1">
				<label for="questions" class="kicker">YOUR JSON</label>
				<textarea
					id="questions"
					name="questions"
					rows="12"
					required
					spellcheck="false"
					placeholder="[ ... paste here ... ]"
					class="input-field">{form?.jsonRaw ?? ''}</textarea>
			</div>

			<div class="flex justify-end">
				<button type="submit" disabled={submitting} class="btn-primary">
					{submitting ? 'SUBMITTING...' : 'SUBMIT FOR REVIEW →'}
				</button>
			</div>
		</form>
	{/if}
</section>