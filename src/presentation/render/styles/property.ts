/**
 * Name of a custom property made by `createVar`. Styles use the variable as it comes,
 * `var(--name)`; code that sets the property on an element needs the bare name.
 */
export function propertyName(variable: string): string {
  return variable.slice("var(".length, -1);
}
