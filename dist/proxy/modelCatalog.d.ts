import type { CustomModel } from '../proxy';
export declare const museFamilyId = "custom-opencode-go-muse-ember-1-1-free";
declare const museLevels: {
    readonly low: "Low";
    readonly medium: "Medium";
    readonly high: "High";
    readonly xhigh: "Extra High";
    readonly max: "Max";
};
type MuseEffort = keyof typeof museLevels;
declare const effortSuffix: unique symbol;
export interface CatalogIdentity {
    name: string;
    externalModelName?: string;
    displayName?: string;
    provider?: string;
    apiFormat?: string;
    [effortSuffix]?: MuseEffort;
}
export declare function musePickerEffort(model: CatalogIdentity): MuseEffort | undefined;
export declare function expandMusePicker(models: CustomModel[], savedNames: Set<string>): CustomModel[];
/** Cloud Code ModelDetails.iconDetails: the native picker renders it beside the row label. */
export declare function catalogIconDetails(model: CatalogIdentity): {
    uri: string;
} | undefined;
export declare function musePickerGroup(models: CustomModel[], published: Set<string>): {
    displayName: string;
    defaultThinkingSuffix: string;
    supportedThinkingLevels: {
        thinkingSuffix: string;
        thinkingDisplayName: "Low" | "Medium" | "High" | "Extra High" | "Max";
    }[];
};
export declare function legacyModelSlug(model: CatalogIdentity): string;
/** An always-available routing alias tied to the saved model, including its effort settings. */
export declare function localModelSlug(model: CatalogIdentity): string;
export declare function catalogModelSlug(model: CatalogIdentity, models: CatalogIdentity[]): string;
export declare function matchesModelSlug(model: CatalogIdentity, value: string, models: CatalogIdentity[]): boolean;
export declare function fallbackModelDisplayName(model: CatalogIdentity): string;
/** The native IDE resolves sorted options by label, so display labels must also be unique. */
export declare function catalogDisplayNames(models: CatalogIdentity[], upstream?: unknown): Map<string, string>;
export interface CatalogEntry {
    slug: string;
    mapEntry: Record<string, unknown>;
    listEntry: Record<string, unknown>;
}
export type NativeModelRole = 'orchestrator' | 'executor';
export interface OrchestratorRoleIds {
    orchestrators: string[];
    executors: string[];
}
/**
 * Append opted-in custom catalog IDs to the `orchestrator-model-roles` flag in a
 * Cloud Code `ListExperimentsResponse` without touching any other flag or order.
 */
export declare function mergeOrchestratorModelRoles(upstream: unknown, roles: OrchestratorRoleIds): {
    changed: boolean;
    payload: unknown;
};
/** Preserve native metadata while advertising only configured custom models in every response shape. */
export declare function mergeCloudCodeCatalog(upstream: unknown, entries: CatalogEntry[]): Record<string, unknown>;
export {};
//# sourceMappingURL=modelCatalog.d.ts.map