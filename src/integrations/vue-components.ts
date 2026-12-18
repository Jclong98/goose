/**
 * Structural stand-in for `unplugin-vue-components`' `ComponentResolverFunction`.
 *
 * Declared locally on purpose: `unplugin-vue-components` is a dev-only tool,
 * and importing its types here would leak a type dependency into the
 * published declarations that every consumer (and the playground's language
 * service) then has to resolve.
 */
interface ComponentResolverInfo {
  name: string;
  from?: string;
  as?: string;
}

type ComponentResolverFunction = (name: string) => ComponentResolverInfo | undefined | void;

/**
 * A component resolver for `@jclong98/goose` components
 *
 * To be used with `unplugin-vue-components`
 *
 * - https://github.com/unplugin/unplugin-vue-components
 */
export const GooseVueComponentsResolver: ComponentResolverFunction = (componentName) => {
  if (componentName.startsWith("G")) {
    return {
      name: componentName,
      from: "@jclong98/goose/components",
    };
  }
};
