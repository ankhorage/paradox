# Public API

## defineParadoxConfig

Kind: `function`
Module: `src/config/defineParadoxConfig.ts`
Source: `src/config/defineParadoxConfig.ts:8:1`

Defines a Paradox configuration object without changing its shape.

### Signatures

- `(config: ParadoxConfig) => ParadoxConfig`
  - config: `ParadoxConfig`
  - returns: `ParadoxConfig`

## getParadoxDocTag

Kind: `function`
Module: `src/doc-tags/registry.ts`
Source: `src/doc-tags/registry.ts:48:1`

Looks up documentation tag metadata by tag name.

### Signatures

- `(name: string) => ParadoxDocTag | null`
  - name: `string`
  - returns: `ParadoxDocTag | null`

## isParadoxDocTagName

Kind: `function`
Module: `src/doc-tags/registry.ts`
Source: `src/doc-tags/registry.ts:55:1`

Checks whether a string is a supported Paradox documentation tag name.

### Signatures

- `(name: string) => boolean`
  - name: `string`
  - returns: `boolean`

## packageMetadata

Kind: `value`
Module: `src/packageMetadata.ts`
Source: `src/packageMetadata.ts:1:14`

## PARADOX_DOC_TAGS

Kind: `value`
Module: `src/doc-tags/registry.ts`
Source: `src/doc-tags/registry.ts:33:14`

Supported Paradox documentation tags projected from the canonical documentation Rules provider.

## Configuration

Symbol: `ParadoxConfig`

Kind: `type`
Module: `src/types/config.ts`
Source: `src/types/config.ts:10:1`

Configures Paradox documentation generation for a package. This shape is accepted from a
validated `paradox.config.json` file or an existing TypeScript configuration module.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| $schema | property | `string \| undefined` | no |  |
| collaborators | property | `boolean \| undefined` | no |  |
| docs | property | `{ title?: string; description?: string; productSource?: string; } \| undefined` | no |  |
| donation | property | `false \| { account: string; } \| undefined` | no |  |
| mode | property | `"safe" \| "write" \| undefined` | no |  |
| output | property | `{ dir?: string; } \| undefined` | no |  |
| package | property | `{ root?: string; entrypoints?: string[]; } \| undefined` | no |  |

## ParadoxDocTagHandlerId

Kind: `unknown`
Module: `src/doc-tags/registry.ts`
Source: `src/doc-tags/registry.ts:43:1`

## ParadoxDocTagName

Kind: `unknown`
Module: `src/doc-tags/registry.ts`
Source: `src/doc-tags/registry.ts:42:1`
