import HTTPBonfireManager from './bonfire.ts';
import HTTPCampsiteManager from './campsite.ts';
import HTTPCategoryManager from './category.ts';
import type { RequestConfig } from '../pds/PdsClient.ts';
import HTTPInviteManager from './invite.ts';
import HTTPMemberManager from './member.ts';
import HTTPMemberBanManager from './memberBan.ts';
import HTTPMessageManager from './message.ts';
import HTTPPermissionManager from './permission.ts';
import HTTPProfilePostManager from './profilePost.ts';
import HTTPRoleManager from './role.ts';
import HTTPTentManager from './tent.ts';
import HTTPProfileManager from './profile.ts';
import type { AuthContext } from '../../context/auth/context.svelte.ts';

export default class CdsClient {
	public profiles = new HTTPProfileManager(this);
	public profilePosts = new HTTPProfilePostManager(this);

	public campsites = new HTTPCampsiteManager(this);

	public members = new HTTPMemberManager(this);
	public roles = new HTTPRoleManager(this);
	public memberBans = new HTTPMemberBanManager(this);
	public invites = new HTTPInviteManager(this);

	public bonfires = new HTTPBonfireManager(this);
	public categories = new HTTPCategoryManager(this);
	public tents = new HTTPTentManager(this);

	public permissions = new HTTPPermissionManager(this);
	public messages = new HTTPMessageManager(this);

	constructor(
		public session: AuthContext,
		private _getBackendDomain: () => string,
	) {}

	public get domain(): string {
		return this._getBackendDomain();
	}
	public get atproto() {
		return this.session.atproto;
	}

	public get actorDid() {
		return this.atproto.actorDid;
	}

	public async fetchUnauthed<T>(request: RequestConfig) {
		return this.atproto.fetchProxiedUnauthed<T>(this.domain, request);
	}

	public async fetch<T>(request: RequestConfig) {
		return this.atproto.fetchProxied<T>(this.domain, request);
	}

	public get<T>(config: Omit<RequestConfig, 'method' | 'body'>) {
		return this.fetch<T>({ method: 'GET', ...config });
	}
	public post<T>(config: Omit<RequestConfig, 'method'>) {
		return this.fetch<T>({ method: 'POST', ...config });
	}

	public getUnauthed<T>(config: Omit<RequestConfig, 'method' | 'body'>) {
		return this.fetchUnauthed<T>({ method: 'GET', ...config });
	}
	public postAuthed<T>(config: Omit<RequestConfig, 'method'>) {
		return this.fetchUnauthed<T>({ method: 'POST', ...config });
	}

	public getServiceAuth(config: { exp?: number; lxm?: string }) {
		return this.atproto.getServiceAuth({ aud: this.domain.split('#', 1)[0], ...config });
	}

	public static getProxyFromDomain(backendDomain: string) {
		return `did:web:${backendDomain.replace(':', '%3A')}#campground_cds`;
	}
}
