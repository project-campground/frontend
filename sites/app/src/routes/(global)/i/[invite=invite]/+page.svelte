<script lang="ts">
	import { Card } from '@campground/ui';
	import type { PageProps } from './$types.ts';
	import ErrorPlaceholder from '#lib/components/ErrorPlaceholder.svelte';
	import InvitePage from './InvitePage.svelte';
	import CdsClient from '#lib/api/cds/CdsClient.js';
	import { getAuth } from '#lib/context/auth/context.svelte.js';
	import { setCds } from '#lib/context/api.js';
	import InvitePageSkeleton from './InvitePageSkeleton.svelte';
	import { getLocale, siteLocale } from '@campground/locale';
	import { localeStrings } from '#lib/locale/index.js';

	const { params }: PageProps = $props();
	const [id, domain] = $derived(params.invite.split('@'));

	const locale = getLocale();
	const session = getAuth();
	const cds = new CdsClient(session, () => domain);

	setCds(cds);
</script>

<svelte:head>
	{const description = $derived(locale.formatMessage(siteLocale.description))}
	<meta
		name="description"
		content={description}
	/>
	<meta
		property="og:description"
		content={description}
	/>
</svelte:head>

<div class="page">
	<div class="card">
		<Card.Root size="lg" overflow="visible" scrollSnap="start">
			<Card.Content gap="xl" flex={1} overflow="visible">
				<svelte:boundary>
					{#snippet pending()}
					<InvitePageSkeleton />
					{/snippet}
					{#snippet failed(errorObject)}
					{#if (errorObject as { error?: unknown }).error}
					{const { error } = $derived(errorObject as { error?: unknown })}
					<ErrorPlaceholder {error} />
					{:else}
					<ErrorPlaceholder error={errorObject} />
					{/if}
					{/snippet}
					<InvitePage {id} {domain} />
				</svelte:boundary>
			</Card.Content>
		</Card.Root>
	</div>
</div>

<style lang="scss">
	@use '@campground/ui' as *;

	.page {
		display: flex;
		flex-direction: column;
		align-items: center;
		box-sizing: border-box;

		padding: 1rem 0.25rem;

		@include tablet-only {
			padding-inline: 2rem;
		}
		@include desktop-sm-up {
			padding-block: 8rem;
			padding-inline: 8rem;
			.card {
				min-width: 32rem;
			}
		}
	}
</style>