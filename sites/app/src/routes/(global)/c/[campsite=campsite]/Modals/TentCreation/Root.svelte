<script
	lang="ts"
	module
>
	const messages = defineMessages({
		type: {
			id: 'app.tents.type',
			defaultMessage: 'Tent type',
			description: "The type of the tent's content",
		},
	});
</script>

<script lang="ts">
	import { getCds } from '#lib/context/api.js';
	import type { TentType } from '#lib/types/campground/tent.js';

	import {
		Form,
		FieldControl,
		FieldError,
		FieldLabel,
		RadioField,
		SubmitButton,
		TextField,
	} from '@campground/form';
	import { LocaleMessage } from '@campground/locale';
	import { Dialog, Section, Grid, Stack, getModal } from '@campground/ui';
	import { defineMessages } from '@formatjs/svelte-intl';
	import { IconHash, IconListTree } from '@tabler/icons-svelte';
	import { getCampsiteContext } from '../../context.svelte.ts';
	import { localeStrings } from '#lib/locale/index.js';

	const appview = getCds();
	const campsiteContext = getCampsiteContext();
	const modal = getModal();
	const campsite = $derived(campsiteContext.campsite);
	const openBonfire = $derived(campsiteContext.openBonfire);

	async function onSubmit({ ...content }: Record<string, unknown>) {
		modal.closeModal();

		return createTent(content as { name: string; description: string; type: TentType });
	}
	async function createTent(value: { name: string; description: string; type: TentType }) {
		const tentPositionNearby =
			openBonfire?.tents.filter((x) => !x.parentId).map((x) => x.position) ?? [];
		const bottomTentPosition = tentPositionNearby.length ? Math.max(...tentPositionNearby) : -1;

		return appview.tents.create(campsite!.id, openBonfire!.id, {
			...value,
			position: bottomTentPosition + 1,
		});
	}
</script>

<Dialog.Root>
	<Dialog.Header>
		<LocaleMessage {...localeStrings.tents.create} />
	</Dialog.Header>
	<Form {onSubmit}>
		<Dialog.Content>
			<Stack gap={2}>
				<Section>
					<FieldControl
						key="name"
						required
					>
						<FieldLabel>
							<LocaleMessage {...localeStrings.content.name} />
						</FieldLabel>
						<TextField
							minlength={3}
							maxlength={48}
						/>
						<FieldError />
					</FieldControl>
					<FieldControl key="description">
						<FieldLabel>
							<LocaleMessage {...localeStrings.content.topic} />
						</FieldLabel>
						<TextField
							multirow
							minlength={0}
							maxlength={200}
						/>
						<FieldError />
					</FieldControl>
				</Section>
				<Section>
					<FieldControl
						key="type"
						defaultValue="chat.campground.tent.text"
						required
					>
						<FieldLabel>
							<LocaleMessage {...messages.type} />
						</FieldLabel>
						<RadioField.List>
							<Grid.Root
								columns={3}
								gap={0.5}
							>
								<Grid.Cell>
									<RadioField.Button value="chat.campground.tent.text">
										<IconHash />
										<LocaleMessage {...localeStrings.tents.text} />
									</RadioField.Button>
								</Grid.Cell>
								<Grid.Cell>
									<RadioField.Button value="chat.campground.tent.category">
										<IconListTree />
										<LocaleMessage {...localeStrings.tents.category} />
									</RadioField.Button>
								</Grid.Cell>
							</Grid.Root>
						</RadioField.List>
					</FieldControl>
				</Section>
			</Stack>
		</Dialog.Content>
		<Dialog.Footer>
			<SubmitButton>
				<LocaleMessage {...localeStrings.content.create} />
			</SubmitButton>
		</Dialog.Footer>
	</Form>
</Dialog.Root>
