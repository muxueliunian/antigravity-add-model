"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.effortEntryId = exports.effortGroupKey = exports.EFFORT_THINKING_LEVEL = exports.museFamilyId = void 0;
exports.musePickerEffort = musePickerEffort;
exports.expandMusePicker = expandMusePicker;
exports.catalogIconDetails = catalogIconDetails;
exports.musePickerGroup = musePickerGroup;
exports.legacyModelSlug = legacyModelSlug;
exports.localModelSlug = localModelSlug;
exports.catalogModelSlug = catalogModelSlug;
exports.effortGroupConflicts = effortGroupConflicts;
exports.matchesModelSlug = matchesModelSlug;
exports.fallbackModelDisplayName = fallbackModelDisplayName;
exports.catalogDisplayNames = catalogDisplayNames;
exports.mergeOrchestratorModelRoles = mergeOrchestratorModelRoles;
exports.mergeCloudCodeCatalog = mergeCloudCodeCatalog;
exports.withEffortGroups = withEffortGroups;
const node_crypto_1 = require("node:crypto");
const museName = 'models/opencode-go/muse-ember-1.1-free';
exports.museFamilyId = 'custom-opencode-go-muse-ember-1-1-free';
const museLevels = { low: 'Low', medium: 'Medium', high: 'High', xhigh: 'Extra High', max: 'Max' };
const effortSuffix = Symbol('pickerEffort');
exports.EFFORT_THINKING_LEVEL = { low: 1, medium: 2, high: 3, xhigh: 100 };
function musePickerEffort(model) {
    if (model.provider !== 'opencode-go' || model.externalModelName !== 'muse-ember-1.1-free' ||
        model.apiFormat !== 'responses')
        return undefined;
    return model.name === museName ? 'max' : model[effortSuffix];
}
// Publish one option per native suffix while keeping credentials and model settings in one saved entry.
function expandMusePicker(models, savedNames) {
    return models.flatMap(model => {
        if (musePickerEffort(model) !== 'max')
            return [model];
        const variants = [];
        for (const level of Object.keys(museLevels)) {
            const name = level === 'max' ? model.name : `${model.name}/thinking/${level}`;
            if (level !== 'max' && savedNames.has(name))
                continue;
            // The Muse family owns these picker entries, so a saved effortGroup must not publish a second row.
            const option = { ...model, name, reasoningEffort: level, [effortSuffix]: level, effortGroup: undefined,
                displayName: `${model.displayName} (${level})` };
            variants.push(option);
        }
        return variants;
    });
}
// Muse is Meta's model; this is the Meta mark (opencode's provider sprite) in Meta blue, legible on both themes.
const museIconUri = 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 3 34 34"><path fill="#0081FB" d="M27.1942 9.03509C24.4881 ' +
    '9.03509 22.3726 11.0731 20.4574 13.6623C17.8258 10.3114 15.6255 9.03509 12.9925 9.03509C7.62404 9.03509 3.51001 ' +
    '16.0234 3.51001 23.4181C3.51001 28.0453 5.74831 30.9649 9.49831 30.9649C12.1971 30.9649 14.1387 29.693 17.5904 ' +
    '23.6594C17.5904 23.6594 19.029 21.1199 20.0173 19.3699C20.3643 19.9293 20.7298 20.5327 21.1138 21.1798L22.7322 ' +
    '23.902C25.8843 29.1769 27.6416 30.9649 30.8229 30.9649C34.4778 30.9649 36.51 28.0058 36.51 23.2822C36.51 15.538 ' +
    '32.3039 9.03509 27.1942 9.03509ZM14.9574 22.0263C12.1606 26.4123 11.1928 27.3962 9.63574 27.3962C8.03194 27.3962 ' +
    '7.07872 25.9883 7.07872 23.4781C7.07872 18.1096 9.75562 12.6199 12.9471 12.6199C14.6752 12.6199 16.1197 13.617 ' +
    '18.3316 16.7836C16.2308 20.0058 14.9574 22.0263 14.9574 22.0263ZM25.5202 21.4751L23.5831 18.2456C23.0969 17.4514 ' +
    '22.5938 16.6676 22.0743 15.8947C23.8185 13.2032 25.2556 11.8611 26.9676 11.8611C30.5202 11.8611 33.3638 17.095 ' +
    '33.3638 23.5219C33.3638 25.9722 32.5612 27.3947 30.8989 27.3947C29.3053 27.3947 28.5451 26.3421 25.5188 21.4737"/></svg>').toString('base64');
/** Cloud Code ModelDetails.iconDetails: the native picker renders it beside the row label. */
function catalogIconDetails(model) {
    return /^muse-/i.test(model.externalModelName || '') ? { uri: museIconUri } : undefined;
}
function musePickerGroup(models, published) {
    const base = models.find(model => model.name === museName && musePickerEffort(model) === 'max');
    if (!base || !published.has(exports.museFamilyId + '-max'))
        return undefined;
    return {
        displayName: base.displayName.replace(/ \(max\)$/, ''),
        defaultThinkingSuffix: 'max',
        supportedThinkingLevels: Object.entries(museLevels)
            .filter(([level]) => published.has(`${exports.museFamilyId}-${level}`))
            .map(([thinkingSuffix, thinkingDisplayName]) => ({ thinkingSuffix, thinkingDisplayName })),
    };
}
const slugPart = (value) => value
    .replace(/^models\//, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
function legacyModelSlug(model) {
    return 'custom-' + slugPart(model.externalModelName || model.name);
}
/** An always-available routing alias tied to the saved model, including its effort settings. */
function localModelSlug(model) {
    return `custom-${slugPart(model.name)}-${(0, node_crypto_1.createHash)('sha256').update(model.name).digest('hex').slice(0, 12)}`;
}
/** Picker row key of an effort group. The `custom-` prefix keeps it apart from native IDs. */
const effortGroupKey = (group) => `custom-${group.id}`;
exports.effortGroupKey = effortGroupKey;
/** Catalog ID of one effort level inside a group. */
const effortEntryId = (group) => `${(0, exports.effortGroupKey)(group)}-${group.suffix}`;
exports.effortEntryId = effortEntryId;
const effortGroupIds = (models) => new Set(models.flatMap((item) => (item.effortGroup ? [(0, exports.effortGroupKey)(item.effortGroup), (0, exports.effortEntryId)(item.effortGroup)] : [])));
function catalogModelSlug(model, models) {
    const effort = musePickerEffort(model);
    if (effort)
        return `${exports.museFamilyId}-${effort}`;
    if (model.effortGroup)
        return (0, exports.effortEntryId)(model.effortGroup);
    const legacy = legacyModelSlug(model);
    return models.filter((item) => !item.effortGroup && legacyModelSlug(item) === legacy).length === 1 &&
        !effortGroupIds(models).has(legacy) &&
        !models.some((item) => item.name !== model.name && localModelSlug(item) === legacy)
        ? legacy
        : localModelSlug(model);
}
/**
 * Effort-group IDs that two saved models would share, or that equal another model's catalog ID.
 * Each conflict names the models involved so callers can reject the list or drop those groups.
 */
function effortGroupConflicts(models) {
    const conflicts = [];
    const owners = new Map();
    for (const model of models) {
        if (model.effortGroup)
            owners.set((0, exports.effortEntryId)(model.effortGroup), [...(owners.get((0, exports.effortEntryId)(model.effortGroup)) || []), model.name]);
    }
    for (const [id, names] of owners) {
        if (names.length > 1)
            conflicts.push({ names, error: `effortGroup ${id} is used by more than one model: ${names.join(', ')}` });
    }
    for (const model of models) {
        if (!model.effortGroup)
            continue;
        const ids = [(0, exports.effortGroupKey)(model.effortGroup), (0, exports.effortEntryId)(model.effortGroup)];
        const other = models.find((item) => item.name !== model.name &&
            (ids.includes(localModelSlug(item)) || (!item.effortGroup && ids.includes(legacyModelSlug(item)))));
        if (other)
            conflicts.push({ names: [model.name], error: `effortGroup ${ids[1]} of ${model.name} equals the catalog ID of ${other.name}` });
    }
    return conflicts;
}
function matchesModelSlug(model, value, models) {
    const id = value.replace(/^models\//, '');
    return id === localModelSlug(model) || id === catalogModelSlug(model, models);
}
function fallbackModelDisplayName(model) {
    if (model.effortGroup)
        return `${model.effortGroup.displayName} (${model.effortGroup.label})`;
    const display = typeof model.displayName === 'string' ? model.displayName.trim() : '';
    if (display)
        return display;
    const external = typeof model.externalModelName === 'string' ? model.externalModelName.trim() : '';
    if (external)
        return external;
    return (String(model.name || '')
        .replace(/^models\//, '')
        .trim() || String(model.name || ''));
}
/** The native IDE resolves sorted options by label, so display labels must also be unique. */
function catalogDisplayNames(models, upstream = {}) {
    const used = new Set();
    if (upstream && typeof upstream === 'object') {
        for (const key of ['models', 'availableModels', 'available_models']) {
            const collection = upstream[key];
            if (!collection || typeof collection !== 'object')
                continue;
            for (const entry of Object.values(collection)) {
                if (typeof entry?.displayName === 'string')
                    used.add(entry.displayName);
            }
        }
    }
    const counts = new Map();
    for (const model of models) {
        const label = fallbackModelDisplayName(model);
        counts.set(label, (counts.get(label) || 0) + 1);
    }
    const labels = new Map();
    for (const model of [...models].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
        const base = fallbackModelDisplayName(model);
        let label = base;
        if (counts.get(base) > 1 || used.has(label))
            label = `${base} (${model.name.replace(/^models\//, '')})`;
        let suffix = 2;
        while (used.has(label))
            label = `${base} (${model.name.replace(/^models\//, '')} #${suffix++})`;
        used.add(label);
        labels.set(model.name, label);
    }
    return labels;
}
/**
 * Append opted-in custom catalog IDs to the `orchestrator-model-roles` flag in a
 * Cloud Code `ListExperimentsResponse` without touching any other flag or order.
 */
function mergeOrchestratorModelRoles(upstream, roles) {
    if (!roles.orchestrators.length && !roles.executors.length)
        return { changed: false, payload: upstream };
    if (!upstream || typeof upstream !== 'object' || Array.isArray(upstream)) {
        return { changed: false, payload: upstream };
    }
    const root = upstream;
    if (!Array.isArray(root.flags))
        return { changed: false, payload: upstream };
    const flagIndex = root.flags.findIndex((entry) => Boolean(entry) &&
        typeof entry === 'object' &&
        !Array.isArray(entry) &&
        entry.name === 'orchestrator-model-roles');
    if (flagIndex < 0)
        return { changed: false, payload: upstream };
    const flag = root.flags[flagIndex];
    const valueKey = typeof flag.stringValue === 'string'
        ? 'stringValue'
        : typeof flag.string_value === 'string'
            ? 'string_value'
            : null;
    if (!valueKey)
        return { changed: false, payload: upstream };
    let decoded;
    try {
        decoded = JSON.parse(flag[valueKey]);
    }
    catch {
        return { changed: false, payload: upstream };
    }
    if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded)) {
        return { changed: false, payload: upstream };
    }
    const roleMap = decoded;
    if (!Array.isArray(roleMap.orchestrators) || !Array.isArray(roleMap.executors)) {
        return { changed: false, payload: upstream };
    }
    const appendUnique = (existing, additions) => {
        const seen = new Set(existing);
        const next = [...existing];
        let added = false;
        for (const id of additions) {
            if (!id || seen.has(id))
                continue;
            seen.add(id);
            next.push(id);
            added = true;
        }
        return { next, added };
    };
    const orchestrators = appendUnique(roleMap.orchestrators, roles.orchestrators);
    const executors = appendUnique(roleMap.executors, roles.executors);
    if (!orchestrators.added && !executors.added)
        return { changed: false, payload: upstream };
    const updatedFlag = {
        ...flag,
        [valueKey]: JSON.stringify({
            ...roleMap,
            orchestrators: orchestrators.next,
            executors: executors.next,
        }),
    };
    return {
        changed: true,
        payload: {
            ...root,
            flags: root.flags.map((entry, index) => (index === flagIndex ? updatedFlag : entry)),
        },
    };
}
/**
 * Remove hidden native model IDs from the picker groups only. Their catalog entries
 * and role flags stay, so routing and conversations that already use them keep
 * working (#122). A group emptied by hiding is dropped; custom IDs are never hidden.
 */
function hideNativeModelIds(sorts, hidden, custom) {
    return sorts.map((sort) => {
        if (!sort || typeof sort !== 'object' || !Array.isArray(sort.groups))
            return sort;
        const original = sort;
        const groups = original.groups.flatMap((group) => {
            if (!group || typeof group !== 'object')
                return [group];
            const entry = group;
            if (!Array.isArray(entry.modelIds))
                return [group];
            const ids = entry.modelIds.filter((id) => typeof id !== 'string' || custom.has(id) || !hidden.has(id));
            if (ids.length === entry.modelIds.length)
                return [group];
            return ids.length ? [{ ...entry, modelIds: ids }] : [];
        });
        return { ...original, groups };
    });
}
/** Preserve native metadata while advertising only configured custom models in every response shape. */
function mergeCloudCodeCatalog(upstream, entries, hiddenNativeIds = []) {
    const result = upstream && typeof upstream === 'object' && !Array.isArray(upstream)
        ? { ...upstream }
        : {};
    let merged = false;
    for (const key of ['models', 'availableModels', 'available_models']) {
        const value = result[key];
        if (Array.isArray(value)) {
            const customNames = new Set(entries.map((entry) => entry.listEntry.name));
            result[key] = [
                ...entries.map((entry) => ({ ...entry.listEntry })),
                ...value.filter((item) => !customNames.has(item?.name)),
            ];
            merged = true;
        }
        else if (value && typeof value === 'object') {
            result[key] = {
                ...value,
                ...Object.fromEntries(entries.map((entry) => [entry.slug, { ...entry.mapEntry }])),
            };
            merged = true;
        }
    }
    if (!merged)
        result.models = Object.fromEntries(entries.map((entry) => [entry.slug, { ...entry.mapEntry }]));
    const ids = [...new Set(entries.map((entry) => entry.slug))];
    if (hiddenNativeIds.length && Array.isArray(result.agentModelSorts))
        result.agentModelSorts = hideNativeModelIds(result.agentModelSorts, new Set(hiddenNativeIds), new Set(ids));
    if (!entries.length)
        return result;
    const sorts = Array.isArray(result.agentModelSorts) ? result.agentModelSorts : [];
    let attached = false;
    result.agentModelSorts = sorts.map((sort) => {
        if (!sort || typeof sort !== 'object' || !Array.isArray(sort.groups))
            return sort;
        return {
            ...sort,
            groups: sort.groups.map((group) => {
                if (!group || typeof group !== 'object')
                    return group;
                const original = group;
                if (!Array.isArray(original.modelIds))
                    return group;
                attached = true;
                return { ...original, modelIds: [...new Set([...original.modelIds, ...ids])] };
            }),
        };
    });
    if (!attached)
        result.agentModelSorts.push({ displayName: 'Custom models', groups: [{ modelIds: ids }] });
    return result;
}
/** Declare the picker rows whose entries differ only by thinking level, mirroring native `groupedModels`. */
function withEffortGroups(catalog, models) {
    var _a;
    const groups = {};
    for (const model of models) {
        const group = model.effortGroup;
        if (!group)
            continue;
        const entry = (groups[_a = (0, exports.effortGroupKey)(group)] ?? (groups[_a] = { displayName: group.displayName, supportedThinkingLevels: [] }));
        entry.supportedThinkingLevels.push({ thinkingSuffix: group.suffix, thinkingDisplayName: group.label });
    }
    const order = Object.keys(exports.EFFORT_THINKING_LEVEL);
    for (const entry of Object.values(groups))
        entry.supportedThinkingLevels.sort((a, b) => order.indexOf(a.thinkingSuffix) - order.indexOf(b.thinkingSuffix));
    if (!Object.keys(groups).length)
        return catalog;
    const existing = catalog.groupedModels && typeof catalog.groupedModels === 'object' ? catalog.groupedModels : {};
    return { ...catalog, groupedModels: { ...existing, ...groups } };
}
//# sourceMappingURL=modelCatalog.js.map