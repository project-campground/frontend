<script lang="ts">
	import type { TentView } from '#lib/types/campground/tent.js';
	import { getLocale } from '@campground/locale';
	import { getSettings } from '../Settings/context.svelte.ts';
	import { localeStrings } from '#lib/locale/index.js';
	import { getCds } from '#lib/context/api.js';
	import { DeleteSettings } from '../CommonSettings/index.ts';

	const locale = getLocale();
	const appview = getCds();
	const { value } = getSettings<TentView>();

	async function doDelete() {
		return appview.tents.delete(value.id);
	}
</script>

<DeleteSettings
	name={value.name}
	accusative={locale.formatMessage(localeStrings.tents.accusative)}
	onDelete={doDelete}
/>
