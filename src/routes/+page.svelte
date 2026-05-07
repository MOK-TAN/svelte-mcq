<script>
	import SetCard from '$lib/components/SetCard.svelte';
	import { localQuizzes } from '$lib/stores/localQuizzes.svelte.js';

	let { data } = $props();

	const previewLocal = $derived(localQuizzes.items.slice(0, 4));
</script>

<section class="space-y-10">
	<!-- 001 / START -->
	<div class="card space-y-4">
		<p class="kicker">001 / START</p>
		<h2 class="display">PASTE.<br /><span style="color: var(--muted);">ANSWER.</span><br />SCORE.</h2>
		<p class="lede">A no-frills MCQ engine. Load your own JSON or browse the library below.</p>
		<div class="flex flex-col sm:flex-row gap-3 pt-2">
			<a href="/load" class="btn-primary">LOAD MCQ →</a>
			<a href="/submit" class="btn-secondary">SUBMIT MCQ</a>
		</div>
	</div>

	<!-- 002 / LIBRARY (inline preview) -->
	<div class="space-y-4">
		<div class="flex justify-between items-end gap-4">
			<div>
				<p class="kicker">002 / LIBRARY</p>
				<h2 class="display-sm mt-2">PUBLIC SETS</h2>
			</div>
			<a href="/library" class="kicker hover:underline whitespace-nowrap">SEE MORE →</a>
		</div>

		{#if data.previewSets.length === 0}
			<div class="card text-center" style="color: var(--muted);">
				No sets yet. <a href="/submit" class="underline">Submit one</a>.
			</div>
		{:else}
			<div class="grid gap-4 md:grid-cols-2">
				{#each data.previewSets as set (set.id)}
					<SetCard {set} />
				{/each}
			</div>
		{/if}
	</div>

	<!-- 003 / LOCAL -->
	<div class="space-y-4">
		<div class="flex justify-between items-end gap-4">
			<div>
				<p class="kicker">003 / LOCAL</p>
				<h2 class="display-sm mt-2">SAVED LOCALLY</h2>
			</div>
			<a href="/local" class="kicker hover:underline whitespace-nowrap">SEE MORE →</a>
		</div>

		{#if previewLocal.length === 0}
			<div class="card text-center" style="color: var(--muted);">
				No local quizzes yet. <a href="/local" class="underline">Add one</a>.
			</div>
		{:else}
			<div class="grid gap-4 md:grid-cols-2">
				{#each previewLocal as quiz (quiz.id)}
					<div class="card">
						<div class="flex justify-between items-start gap-3 mb-3">
							<h3 class="text-lg uppercase" style="font-family: var(--font-display);">
								{quiz.title}
							</h3>
							<span class="badge">{quiz.questions.length}Q</span>
						</div>
						<p class="kicker mb-3">SAVED {new Date(quiz.savedAt).toLocaleDateString()}</p>
						<a href="/local" class="btn-primary">PLAY →</a>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>