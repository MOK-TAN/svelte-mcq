<script>
	import { localQuizzes } from '$lib/stores/localQuizzes.svelte.js';
	import { validateQuizJson, SAMPLE_JSON } from '$lib/utils/validateQuiz.js';
	import QuizPlayer from '$lib/components/QuizPlayer.svelte';

	let title = $state('');
	let jsonRaw = $state('');
	let error = $state('');
	let success = $state('');
	let playingId = $state(null);
	let copyText = $state('COPY');

	const playingQuiz = $derived(playingId ? localQuizzes.get(playingId) : null);

	function handleSave() {
		error = '';
		success = '';
		if (!title.trim()) {
			error = 'Title required.';
			return;
		}
		if (!jsonRaw.trim()) {
			error = 'JSON required.';
			return;
		}

		const result = validateQuizJson(jsonRaw);
		if (!result.valid) {
			error = result.error;
			return;
		}

		localQuizzes.save(title, result.data);
		success = 'Saved.';
		title = '';
		jsonRaw = '';
		setTimeout(() => (success = ''), 2000);
	}

	function handleDelete(id) {
		if (confirm('Delete this saved quiz?')) {
			localQuizzes.remove(id);
		}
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
</script>

{#if playingQuiz}
	<section class="space-y-6">
		<button onclick={() => (playingId = null)} class="kicker hover:underline">
			← BACK TO LOCAL
		</button>
		<QuizPlayer questions={playingQuiz.questions} title={playingQuiz.title.toUpperCase()} />
	</section>
{:else}
	<section class="space-y-6">
		<div>
			<p class="kicker">005 / LOCAL</p>
			<h2 class="display-sm mt-2">SAVED LOCALLY</h2>
			<p class="lede mt-2">Quizzes stored on this device only. Won't sync.</p>
		</div>

		{#if localQuizzes.items.length > 0}
			<div class="space-y-3">
				{#each localQuizzes.items as quiz (quiz.id)}
					<div class="card">
						<div class="flex justify-between items-start gap-3 mb-3">
							<h3 class="text-lg uppercase" style="font-family: var(--font-display);">
								{quiz.title}
							</h3>
							<span class="badge">{quiz.questions.length}Q</span>
						</div>
						<p class="kicker mb-3">SAVED {new Date(quiz.savedAt).toLocaleDateString()}</p>
						<div class="flex gap-2">
							<button onclick={() => (playingId = quiz.id)} class="btn-primary">PLAY →</button>
							<button onclick={() => handleDelete(quiz.id)} class="btn-danger">DELETE</button>
						</div>
					</div>
				{/each}
			</div>
		{:else}
			<div class="card text-center" style="color: var(--muted);">
				<p>No saved quizzes yet. Add one below.</p>
			</div>
		{/if}

		<div class="card space-y-4">
			<p class="kicker">ADD NEW</p>

			{#if error}
				<div
					class="border-2 p-3 font-mono text-sm whitespace-pre-line"
					style="border-color: var(--accent); color: var(--accent);"
				>
					{error}
				</div>
			{/if}
			{#if success}
				<div
					class="border-2 p-3 font-mono text-sm"
					style="border-color: var(--success); color: var(--success);"
				>
					{success}
				</div>
			{/if}

			<div class="space-y-1">
				<label for="local-title" class="kicker">TITLE</label>
				<input id="local-title" type="text" bind:value={title} class="input-field" />
			</div>

			<details
				class="border-2 p-3"
				style="border-color: var(--text); background: var(--bg-alt);"
			>
				<summary class="kicker cursor-pointer">SHOW JSON FORMAT</summary>
				<div class="flex justify-end mt-2">
					<button type="button" onclick={copyFormat} class="badge cursor-pointer">{copyText}</button>
				</div>
				<pre class="text-xs overflow-x-auto font-mono mt-2">{SAMPLE_JSON}</pre>
			</details>

			<div class="space-y-1">
				<label for="local-json" class="kicker">JSON</label>
				<textarea
					id="local-json"
					rows="10"
					bind:value={jsonRaw}
					placeholder="[ ... paste here ... ]"
					class="input-field"
					spellcheck="false"
				></textarea>
			</div>

			<div class="flex justify-end">
				<button onclick={handleSave} class="btn-primary">SAVE LOCALLY →</button>
			</div>

			<p class="text-xs" style="color: var(--muted);">
				Want to share this set publicly? Use <a href="/submit" class="underline">submit</a> instead.
			</p>
		</div>
	</section>
{/if}