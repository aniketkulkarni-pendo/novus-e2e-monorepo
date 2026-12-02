type PendoMetadataValue = string | number | boolean | string[];

interface PendoMetadata {
  id: string;
  [key: string]: PendoMetadataValue;
}

interface PendoOptions {
  visitor: PendoMetadata;
  account?: PendoMetadata;
}

interface PendoAgent {
  initialize(options: PendoOptions & { buildId?: string }): void;
  identify(options: PendoOptions): void;
  clearSession?: () => void;
}

declare var pendo: PendoAgent;
