<script>
	import '../app.css';
	import Topbar from '$lib/components/Topbar.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children, data } = $props();
</script>

<div class="flex min-h-dvh flex-col">
	<Topbar user={data.user} />

	<main class="flex-1 px-4 py-8 md:px-8 md:py-12">
		<div class="mx-auto w-full max-w-3xl">
			{@render children()}
		</div>
	</main>

	<Footer />
</div>