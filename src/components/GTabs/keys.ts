import type { InjectionKey, Ref } from "vue";

export const tabAnchorKey = Symbol() as InjectionKey<string>;
export const modelValueKey = Symbol() as InjectionKey<Ref<string | undefined>>;
export const selectTabKey = Symbol() as InjectionKey<(value: string) => void>;
