/***
 * @title Configuration
 *
 * Configures Paradox documentation generation for a package. This shape is accepted from a
 * validated `paradox.config.json` file or an existing TypeScript configuration module.
 *
 * @config
 * @readme
 */
export interface ParadoxConfig {
  /** Published JSON Schema URL used by editors to validate this configuration file. */
  $schema?: string;

  mode?: 'safe' | 'write';

  /** Enables linked GitHub contributor avatars in the generated README (enabled by default). */
  collaborators?: boolean;

  /** Enables GitHub Sponsors integration (defaults to @ankhorage, false disables it). */
  donation?:
    | false
    | {
        /** GitHub Sponsors account login used for the Sponsor button and Donation chapter. */
        account: string;
      };

  docs?: {
    title?: string;
    description?: string;
    /** Relative path to source-owned application or website documentation. */
    productSource?: string;
  };

  package?: {
    root?: string;
    entrypoints?: string[];
  };

  output?: {
    dir?: string;
  };
}
