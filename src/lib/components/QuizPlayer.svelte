<script>
	let {
		questions,
		title = '',
		onComplete = () => {},
		resultsExtra,
		backHref = '/library',
		backLabel = 'BACK TO LIBRARY →'
	} = $props();

	const LETTERS = ['A', 'B', 'C', 'D'];
	const pad2 = (n) => String(n).padStart(2, '0');

	let currentIndex = $state(0);
	let score = $state(0);
	let selectedAnswers = $state(new Array(questions.length).fill(null));
	let showResults = $state(false);

	const total = questions.length;
	const currentQ = $derived(questions[currentIndex]);
	const progressPct = $derived(((currentIndex + 1) / total) * 100);
	const isAnswered = $derived(selectedAnswers[currentIndex] !== null);
	const isLast = $derived(currentIndex === total - 1);

	const scoreMessage = $derived.by(() => {
		if (!showResults) return '';
		const pct = (score / total) * 100;
		if (pct === 100) return 'FLAWLESS. EVERY ANSWER CORRECT.';
		if (pct >= 75) return 'STRONG. WELL ABOVE THE LINE.';
		if (pct >= 50) return 'PASSABLE. ROOM TO GROW.';
		return 'TRY AGAIN. THE BAR IS HIGHER.';
	});

	function handleAnswer(i) {
		if (isAnswered) return;
		selectedAnswers[currentIndex] = i;
		if (i === currentQ.correctIndex) score++;
	}

	function handleNext() {
		if (isLast) {
			showResults = true;
			onComplete(score, total);
		} else {
			currentIndex++;
		}
	}

	function restart() {
		currentIndex = 0;
		score = 0;
		selectedAnswers = new Array(total).fill(null);
		showResults = false;
	}
</script>

{#if !showResults}
	<div class="card space-y-6">
		{#if title}
			<p class="kicker">{title}</p>
		{/if}

		<div class="space-y-2">
			<div class="flex justify-between items-center">
				<span class="kicker">QUESTION {pad2(currentIndex + 1)} / {pad2(total)}</span>
				<span class="kicker">{Math.round(progressPct)}%</span>
			</div>
			<div class="h-1 border" style="border-color: var(--text);">
				<div
					class="h-full transition-all"
					style="width: {progressPct}%; background: var(--text);"
				></div>
			</div>
		</div>

		<h2 class="text-xl md:text-2xl font-semibold leading-tight">
			{currentQ.question}
		</h2>

		<div class="space-y-2">
			{#each currentQ.options as opt, i}
				{@const selected = selectedAnswers[currentIndex]}
				{@const isCorrect = i === currentQ.correctIndex}
				{@const isSelected = i === selected}
				<button
					onclick={() => handleAnswer(i)}
					disabled={isAnswered}
					class="w-full text-left border-2 p-4 flex gap-3 transition-colors disabled:cursor-default"
					style="
						border-color: {isAnswered && isCorrect
						? 'var(--success)'
						: isAnswered && isSelected
							? 'var(--accent)'
							: 'var(--text)'};
						background: {isAnswered && isCorrect
						? 'var(--success)'
						: isAnswered && isSelected
							? 'var(--accent)'
							: 'var(--bg)'};
						color: {isAnswered && (isCorrect || isSelected) ? '#fff' : 'var(--text)'};
					"
				>
					<span class="font-mono font-bold">{LETTERS[i]}</span>
					<span>{opt}</span>
				</button>
			{/each}
		</div>

		{#if isAnswered}
			<div
				class="border-2 p-4 space-y-2"
				style="border-color: var(--text); background: var(--bg-alt);"
			>
				<span class="kicker">EXPLANATION</span>
				<p>{currentQ.explanation}</p>
			</div>
		{/if}

		<div class="flex justify-end">
			<button onclick={handleNext} disabled={!isAnswered} class="btn-primary">
				{isLast ? 'FINISH →' : 'NEXT →'}
			</button>
		</div>
	</div>
{:else}
	<div class="card space-y-6">
		<div class="text-center space-y-4">
			<p class="kicker">END / SCORE</p>
			<h2 class="display-sm">QUIZ COMPLETE.</h2>

			<div class="flex justify-center items-baseline gap-2 py-2">
				<span class="display">{pad2(score)}</span>
				<span class="display" style="color: var(--muted);">/</span>
				<span class="display">{pad2(total)}</span>
			</div>

			<p class="lede">{scoreMessage}</p>
		</div>

		{#if resultsExtra}
			{@render resultsExtra({ score, total, questions })}
		{/if}

		<div class="flex flex-col sm:flex-row gap-3 justify-center pt-4">
			<button onclick={restart} class="btn-secondary">RESTART</button>
			<a href={backHref} class="btn-primary">{backLabel}</a>
		</div>
	</div>
{/if}