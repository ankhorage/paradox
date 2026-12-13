# Changelog

## 0.7.8

### Patch Changes

- 429d3d7: Update dependencies: `@ankhorage/rules-repository`.

## 0.7.7

### Patch Changes

- c7a4bb2: Update dependencies: `@ankhorage/contracts`.

## 0.7.6

### Patch Changes

- 45cdbe9: Update dependencies: `@ankhorage/utility`.

## 0.7.5

### Patch Changes

- 3bf5f79: Update dependencies: `@ankhorage/rules-repository`.

## 0.7.4

### Patch Changes

- ea4708e: Update dependencies: `@ankhorage/contracts`.

## 0.7.3

### Patch Changes

- 507282a: Update dependencies: `@ankhorage/contracts`.

## 0.7.2

### Patch Changes

- 863f8a3: Update dependencies: `@ankhorage/ankh`.

## 0.7.1

### Patch Changes

- 16df71e: Update dependencies: `@ankhorage/contracts`.

## 0.7.0

### Minor Changes

- 091ad9d: Support validated `paradox.config.json` files and publish the configuration JSON Schema.

## 0.6.2

### Patch Changes

- 2291cc2: Synchronize the managed Devtools toolchain and Bun runtime policy.
- a98c626: Preserve verified contributor identities when GitHub enrichment is unavailable.

## 0.6.1

### Patch Changes

- 3e52e1e: Render real linked GitHub contributor avatars during README generation and retire the separate Paradox-generated contributors workflow.

## 0.6.0

### Minor Changes

- 327df20: Add validated source-backed application and website documentation sections to generated README and Paradox output.

## 0.5.0

### Minor Changes

- 78b22c2: Use optional canonical repository metadata for generated introductions while preserving the existing
  configuration and package-description fallback for third-party consumers.

## 0.4.1

### Patch Changes

- c507e9d: Add canonical repository metadata for package discovery and generated documentation.

## 0.4.0

### Minor Changes

- bbd9955: Simplify generated README documentation into one configurable HTML entrypoint pointer, enable repository Contributors by default, and enable GitHub Sponsors output for the canonical `ankhorage` account by default. Explicit `false` can disable the individual community sections.

## 0.3.7

### Patch Changes

- 1e4050e: Only generate Ankh CLI documentation when the package exposes a valid command provider with declared commands.

## 0.3.6

### Patch Changes

- 26f1b68: Update Ankhorage dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 0.3.5

### Patch Changes

- be63189: Update Ankhorage dependencies: `@ankhorage/ankh`.

## 0.3.4

### Patch Changes

- fc7787f: Update Ankhorage dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 0.3.3

### Patch Changes

- 05e9f01: Consume the standalone Capability toolkit for catalog validation and the portable Capability contract.

## 0.3.2

### Patch Changes

- d799e3d: Update Ankhorage dependencies: `@ankhorage/ankh`.

## 0.3.1

### Patch Changes

- 8d8508b: Update Ankhorage dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 0.3.0

### Minor Changes

- ad8bd7a: Publish the canonical documentation-generation capability catalog.

## 0.2.28

### Patch Changes

- 7e11194: Require `@ankhorage/rules-documentation@^0.3.4` and project canonical `@performance` metadata through the Paradox tag registry.

## 0.2.27

### Patch Changes

- 7917382: Update dependencies

## 0.2.26

### Patch Changes

- 5990504: Replace direct @ankhorage/policy documentation and status consumption with @ankhorage/rules and
  @ankhorage/rules-documentation while preserving Paradox documentation behavior.

## 0.2.25

### Patch Changes

- 70d72a8: Stop rendering paradox.config.ts as the documented package's README configuration example; configuration docs now come only from the package-owned @config schema.

## 0.2.24

### Patch Changes

- 9c1050d: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.23

### Patch Changes

- 6037036: Only render a README configuration example when the analyzed package explicitly owns an @config + @readme package configuration contract.

## 0.2.22

### Patch Changes

- 2088665: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.21

### Patch Changes

- 022e2e3: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.20

### Patch Changes

- 7d0af79: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.19

### Patch Changes

- 6bd0a86: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.18

### Patch Changes

- 12fcb0f: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.17

### Patch Changes

- ea45cc3: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.16

### Patch Changes

- b238785: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.15

### Patch Changes

- a6a0542: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.14

### Patch Changes

- 177ee92: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.13

### Patch Changes

- 5dd6164: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.12

### Patch Changes

- a5640bf: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.11

### Patch Changes

- 4dc8ef3: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.10

### Patch Changes

- 7c9ee56: Update Ankhorage dependencies: `@ankhorage/utility`.

## 0.2.9

### Patch Changes

- cd67330: Update Ankhorage dependencies: `@ankhorage/policy`, `@ankhorage/utility`.

## 0.2.8

### Patch Changes

- c7ab2c1: Update dependencies from Renovate pull request #144.

## 0.2.7

### Patch Changes

- d9ff9c8: Update dependencies from Renovate pull request #143.

## 0.2.6

### Patch Changes

- 492d6fc: Update Ankhorage dependencies: `@ankhorage/policy`.

## 0.2.5

### Patch Changes

- 0c09385: Consume the complete Policy-owned README usage contract, including capability-aware rendering and canonical section ordering.

## 0.2.4

### Patch Changes

- 77bf26a: Reuse the fixed canonical portable-path conversion from @ankhorage/utility and require Utility 1.8.1 or newer.

## 0.2.3

### Patch Changes

- 46f8fae: Update Ankhorage dependencies: `@ankhorage/policy`.

## 0.2.2

### Patch Changes

- 336ea72: Respect capability-aware documentation policy so packages without programmatic usage or
  configuration surfaces do not require fake README examples or config schemas.

## 0.2.1

### Patch Changes

- f556df5: Update Ankhorage dependencies: `@ankhorage/policy`.

## 0.2.0

### Minor Changes

- 9fe93b9: Adopt the canonical Ankhorage documentation policy: fixed usage and config locations, source-backed
  examples, explicit titles, validated external and security references, policy-derived status
  badges, and hard failures for invalid documentation contracts.

## 0.1.27

### Patch Changes

- ef42af1: Reuse the canonical Utility ASCII slugifier for generated HTML anchor ids.

## 0.1.26

### Patch Changes

- 8020432: Use package metadata as the default Paradox documentation title and description.

## 0.1.25

### Patch Changes

- e377b70: Update docs & add changeset

## 0.1.24

### Patch Changes

- 95b08c8: Add opt-in Collaborators README and managed workflow generation through the root-level `collaborators` configuration.

## 0.1.23

### Patch Changes

- 9c401e8: Sync the package with the current Ankhorage Devtools, Bun, Node 24, TypeScript, and CI baseline.

## 0.1.22

### Patch Changes

- 125eac9: Add opt-in GitHub Sponsors support from a single root-level `donation.account` config, including generated Donation documentation and `.github/FUNDING.yml` handling.

## 0.1.21

### Patch Changes

- b7cd8b9: Normalize package-local absolute import types emitted through React component prop analysis by carrying the analyzed package root into the existing type-text normalizer.

## 0.1.20

### Patch Changes

- 112f1f0: Normalize absolute TypeScript import-type paths to deterministic package or package-relative specifiers in generated documentation.

## 0.1.19

### Patch Changes

- 5f6a40f: Generate the README CLI chapter from the canonical `src/cli/index.ts` `@readme` opt-in, keep executable commands under CLI instead of Installation, and declare the required Node.js types dependency.

## 0.1.18

### Patch Changes

- eaa56ad: Render README Configuration examples from the actual tagged Paradox config file instead of synthesized boilerplate.

## 0.1.17

### Patch Changes

- 8eac93d: Support section-level README Usage prose through `docs.usage.description` without requiring a source-backed usage example.

## 0.1.16

### Patch Changes

- 5bbc16a: Move the standalone executable into the canonical `src/cli/` folder while keeping the provider export at `src/cli/index.ts`.

## 0.1.15

### Patch Changes

- 7d54020: Expose the package command provider.

## 0.1.14

### Patch Changes

- 63a2f91: Add execution handlers to the docs command surface.

## 0.1.13

### Patch Changes

- df28363: Expose docs command surface metadata for Ankh discovery.

## 0.1.12

### Patch Changes

- 088286e: Expose package-level surface metadata.

## 0.1.11

### Patch Changes

- c090033: Add Ankh package metadata for the Paradox command boundary.

## 0.1.10

### Patch Changes

- 47b7ced: Add generated README usage support from real source examples marked through configured usage entrypoints, while keeping existing package command usage intact.

## 0.1.9

### Patch Changes

- 9b43e55: Keep generated README files compact by linking diagram artifacts from the generated documentation section instead of embedding the architecture preview inline.

## 0.1.8

### Patch Changes

- adb5c26: Regenerate generated README, docs, and badges during Changesets version PR creation so release version bumps stay in sync with committed documentation.

## 0.1.7

### Patch Changes

- 8a9c0ab: Update DEVTOOLS

## 0.1.6

### Patch Changes

- 8ba8f5c: Remove the hardcoded Path resolution section from generated README output so consumer documentation only contains analyzed package content.

## 0.1.5

### Patch Changes

- fd606af: Move documentation tag metadata into a typed registry, stop rendering Paradox tag docs by default in consumer READMEs, and add structured table rendering for documented const array exports.

## 0.1.4

### Patch Changes

- 0255235: Full documentation of repo

## 0.1.3

### Patch Changes

- 919d454: Render README CLI entries as per-command accordions and show sequence diagrams directly inside the expanded command section.

## 0.1.2

### Patch Changes

- 9dc0fd2: Add sequence diagram of bin script to README.md

## 0.1.1

### Patch Changes

- 3a7c982: Render sequence diagrams from call flow instead of import topology.

## 0.1.0

### Minor Changes

- dd41897: Generate compact README docs from `@readme` symbols.

## 0.0.10

### Patch Changes

- 46bc15e: Add a reusable semantic TypeScript analysis foundation for exports, props, type members, and graph metadata.

## 0.0.9

### Patch Changes

- 8904673: Handle exports and type members without declaration nodes defensively during analysis.

## 0.0.8

### Patch Changes

- 46fd38d: Render Mermaid diagrams visually in the generated static documentation app.

  The generated `paradox/index.html` now loads Mermaid in the browser, renders diagram blocks visually, and keeps the raw Mermaid source available in a collapsible section for offline fallback, copying, and debugging.

## 0.0.7

### Patch Changes

- 5246138: Generate deterministic README quality badges from local repository metadata.

  Paradox now computes README badge metadata from local package, TypeScript, linting, formatting, workflow, test, coverage, and documentation signals, then renders stable local SVG badge assets under `paradox/badges/` and includes them in generated README output without relying on external badge services.

## 0.0.6

### Patch Changes

- 1a836cf: Generate a deterministic static documentation app with computed API metadata and Mermaid diagrams.

  Paradox now emits an offline `paradox/index.html` documentation app, diagram artifacts, richer export metadata, function signature details, parameter and return descriptions, related symbols, and README links to the generated documentation outputs.

## 0.0.5

### Patch Changes

- 859c537: Standardize CI/release workflow files and update the Bun tooling baseline.

## 0.0.4

### Patch Changes

- f5b89ce: Stabilize Paradox config discovery and output path resolution so generated artifacts are written under the resolved package output directory.

## 0.0.3

### Patch Changes

- d9fb959: Stabilize usage metadata, documentation model serialization, deterministic output ordering, and package entrypoint exports.

## 0.0.1

### Patch Changes

- 17729fb: Add generated README usage and configuration sections from package metadata and `@config` doc tags.

## 0.0.0

### Initial Changes

- Bootstrap Paradox with a TypeScript documentation pipeline: analyze, model, render, and write.
- Add generated README and package export artifacts under `paradox/`.
- Add repository config, CI validation, linting, formatting, typechecking, and bun tests.

All notable changes to this project will be documented in this file.

The format is based on Changesets and the package changelog generated during release.
