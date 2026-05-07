<script>
	import { enhance } from '$app/forms';
	import { SAMPLE_JSON } from '$lib/utils/validateQuiz.js';

	let { form } = $props();
	let submitting = $state(false);
</script>

<section class="space-y-4">
	<div>
		<p class="kicker">ADMIN / UPLOAD</p>
		<h2 class="display-sm mt-2">DIRECT UPLOAD</h2>
		<p class="lede mt-2">Auto-approves. Skips the review queue.</p>
	</div>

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

		<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
			<div class="space-y-1">
				<label for="category" class="kicker">CATEGORY</label>
				<input
					id="category"
					name="category"
					type="text"
					placeholder="general"
					value={form?.category ?? ''}
					class="input-field"
				/>
			</div>
			<div class="space-y-1">
				<label for="uploader_name" class="kicker">UPLOADER NAME</label>
				<input
					id="uploader_name"
					name="uploader_name"
					type="text"
					placeholder="Admin"
					value={form?.uploader_name ?? ''}
					class="input-field"
				/>
			</div>
		</div>

		<details class="border-2 p-3" style="border-color: var(--text); background: var(--bg-alt);">
			<summary class="kicker cursor-pointer">SHOW JSON FORMAT</summary>
			<pre class="text-xs overflow-x-auto font-mono mt-2">{SAMPLE_JSON}</pre>
		</details>

		<div class="space-y-1">
			<label for="questions" class="kicker">JSON</label>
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
				{submitting ? 'UPLOADING...' : 'UPLOAD →'}
			</button>
		</div>
	</form>
</section>