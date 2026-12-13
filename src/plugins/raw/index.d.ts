import type {} from './locale/keys.js'
/**
 * Create the immutable Raw HTML v2 definition with instance-local preview state.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{ html: string }>}
 */
export function createRawPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    html: string;
}>;
