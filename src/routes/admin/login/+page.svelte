
<script>
	import { enhance } from '$app/forms';

	let { form } = $props();
	let submitting = $state(false);
</script>

<section class="space-y-6 max-w-md mx-auto">
	<div>
		<p class="kicker">ADMIN / LOGIN</p>
		<h2 class="display-sm mt-2">RESTRICTED.</h2>
		<p class="lede mt-2">Authorized personnel only.</p>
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
				class="border-2 p-3 font-mono text-sm"
				style="border-color: var(--accent); color: var(--accent);"
			>
				{form.error}
			</div>
		{/if}

		<div class="space-y-1">
			<label for="email" class="kicker">EMAIL</label>
			<input
				id="email"
				name="email"
				type="email"
				required
				value={form?.email ?? ''}
				class="input-field"
			/>
		</div>

		<div class="space-y-1">
			<label for="password" class="kicker">PASSWORD</label>
			<input id="password" name="password" type="password" required class="input-field" />
		</div>

		<button type="submit" disabled={submitting} class="btn-primary w-full">
			{submitting ? 'SIGNING IN...' : 'SIGN IN →'}
		</button>
	</form>
</section>