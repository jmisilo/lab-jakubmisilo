interface JMCatalogProp {
  name: string;
  type: string;
  required: boolean;
  default?: string;
  description: string;
  inherited: boolean;
  source?: string;
}

interface JMCatalogComponent {
  name: string;
  export: string;
  description: string;
  source: string;
  docs: string;
  usage: string;
  states: readonly string[];
  props: readonly JMCatalogProp[];
  ownProps: readonly JMCatalogProp[];
  inheritedProps: readonly JMCatalogProp[];
  inheritedNotes?: readonly string[];
  compoundMembers?: readonly string[];
  compoundProps?: Readonly<Record<string, readonly JMCatalogProp[]>>;
}

interface JMCatalogToken {
  name: string;
  value: string;
  purpose: string;
  semantic: boolean;
}

interface JMCatalog {
  catalogVersion: number;
  name: string;
  version: string;
  description: string;
  exports: {
    react: {
      entry: string;
      components: readonly string[];
      types: readonly string[];
      compoundMembers: readonly string[];
    };
    styles: { entry: string; import: string; includes: readonly string[] };
    tokens: { entry: string; import: string };
  };
  components: readonly JMCatalogComponent[];
  tokens: readonly JMCatalogToken[];
  typeDetails?: readonly { name: string; type: string; description: string }[];
  provenance: Record<string, unknown>;
  settings: Record<string, unknown>;
  verification: Record<string, unknown>;
}

/** Source-derived component and token data injected by the showcase build. */
declare const __JM_CATALOG__: JMCatalog;

declare module '*.tsx?raw' {
  const source: string;
  export default source;
}

declare module '*.ts?raw' {
  const source: string;
  export default source;
}

declare module '*?raw' {
  const source: string;
  export default source;
}
