<script>
	import QuizPlayer from '$lib/components/QuizPlayer.svelte';
	import { validateQuizJson, SAMPLE_JSON } from '$lib/utils/validateQuiz.js';
	import { localQuizzes } from '$lib/stores/localQuizzes.svelte.js';
	import { enhance } from '$app/forms';

	let { form } = $props();

	let jsonRaw = $state('');
	let error = $state('');
	let copyText = $state('COPY');
	let questions = $state(null);

	let saveTitle = $state('');
	let saveStatus = $state('');

	function startQuiz() {
		error = '';
		if (!jsonRaw.trim()) {
			error = 'Paste your JSON first.';
			return;
		}
		const result = validateQuizJson(jsonRaw);
		if (!result.valid) {
			error = result.error;
			return;
		}
		questions = result.data;
	}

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

	function saveLocally() {
		if (!saveTitle.trim()) {
			saveStatus = 'need-title';
			return;
		}
		localQuizzes.save(saveTitle, questions);
		saveStatus = 'saved';
		saveTitle = '';
		setTimeout(() => (saveStatus = ''), 2500);
	}
</script>

{#if !questions}
	<section class="space-y-6">
		<div>
			<p class="kicker">LOAD / INPUT</p>
			<h2 class="display-sm mt-2">PASTE YOUR JSON</h2>
		</div>

		<div class="card space-y-4">
			{#if error}
				<div
					class="border-2 p-3 font-mono text-sm whitespace-pre-line"
					style="border-color: var(--accent); color: var(--accent);"
				>
					{error}
				</div>
			{/if}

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
				<label for="json" class="kicker">YOUR JSON</label>
				<textarea
					id="json"
					rows="10"
					bind:value={jsonRaw}
					placeholder="[ ... paste here ... ]"
					class="input-field"
					spellcheck="false"
				></textarea>
			</div>

			<div class="flex justify-end gap-2">
				<a href="/" class="btn-secondary">← BACK</a>
				<button onclick={startQuiz} class="btn-primary">START QUIZ →</button>
			</div>
		</div>
	</section>
{:else}
	<QuizPlayer {questions} backHref="/" backLabel="HOME →">
		{#snippet resultsExtra()}
			<div class="border-t-2 pt-6 space-y-5 text-left" style="border-color: var(--border);">
				<p class="kicker text-center">KEEP THIS QUIZ?</p>

				<!-- SAVE LOCALLY -->
				<div class="space-y-2">
					<p class="kicker">SAVE LOCALLY</p>
					<div class="flex flex-wrap gap-2">
						<input
							type="text"
							bind:value={saveTitle}
							placeholder="TITLE"
							class="input-field flex-1 min-w-[150px]"
						/>
						<button onclick={saveLocally} class="btn-secondary">SAVE</button>
					</div>
					{#if saveStatus === 'need-title'}
						<p class="text-xs" style="color: var(--accent);">Title required.</p>
					{:else if saveStatus === 'saved'}
						<p class="text-xs" style="color: var(--success);">✓ Saved to local.</p>
					{/if}
				</div>

				<!-- SUBMIT TO LIBRARY -->
				{#if form?.success}
					<div
						class="border-2 p-3 font-mono text-sm"
						style="border-color: var(--success); color: var(--success);"
					>
						✓ Submitted for admin review.
					</div>
				{:else}
					<form method="POST" use:enhance class="space-y-2">
						<p class="kicker">SUBMIT TO LIBRARY</p>
						{#if form?.error}
							<div
								class="border-2 p-2 font-mono text-xs"
								style="border-color: var(--accent); color: var(--accent);"
							>
								{form.error}
							</div>
						{/if}
						<input type="hidden" name="questions" value={JSON.stringify(questions)} />
						<input
							type="text"
							name="title"
							placeholder="TITLE"
							required
							value={form?.title ?? ''}
							class="input-field"
						/>
						<input
							type="text"
							name="uploader_name"
							placeholder="YOUR NAME"
							required
							value={form?.uploader_name ?? ''}
							class="input-field"
						/>
						<input
							type="text"
							name="category"
							placeholder="CATEGORY (optional)"
							value={form?.category ?? ''}
							class="input-field"
						/>
						<button type="submit" class="btn-primary w-full">SUBMIT FOR REVIEW →</button>
					</form>
				{/if}
			</div>
		{/snippet}
	</QuizPlayer>
{/if}