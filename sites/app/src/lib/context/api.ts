import { createContext } from 'svelte';
import type CdsClient from '#lib/api/cds/CdsClient.js';

export const [getCds, setCds] = createContext<CdsClient>();
