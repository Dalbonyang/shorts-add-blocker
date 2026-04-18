<script lang="ts">
	import Layout from './lib/components/Layout.svelte'
	import { Play, Pause } from 'lucide-svelte'
	import { isPlaying } from './lib/stores'

	function togglePlay() {
		isPlaying.update(value => !value)
	}
</script>

<Layout>
	<div class="w-full h-full flex flex-col items-center justify-between p-3">
		<div class="w-full text-center">
			<div class="w-full h-10"></div>
		</div>

		<div class="w-full">
			<button
				onclick={togglePlay}
				class="w-full h-10 px-4 rounded-md flex items-center justify-center gap-2 text-base font-semibold text-white transition
	{$isPlaying
					? 'bg-sky-500 hover:bg-sky-600 active:bg-sky-700'
					: 'bg-gray-500 hover:bg-gray-600 active:bg-gray-700'}"
			>
				{#if $isPlaying}
					<Pause class="w-5 h-5" />
					Pause
				{:else}
					<Play class="w-5 h-5" />
					Play
				{/if}
			</button>
		</div>
	</div>
</Layout>
