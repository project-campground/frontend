import { defineMessages } from '@formatjs/svelte-intl';

export const appSessionMessages = defineMessages({
	you: { id: `app.session.you`, defaultMessage: `You`, description: `The current user` },
	logout: { id: 'app.session.logout', defaultMessage: 'Log out' },
});
