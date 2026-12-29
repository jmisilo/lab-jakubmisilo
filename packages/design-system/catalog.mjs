import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

import * as ts from 'typescript';

const packageRoot = dirname(fileURLToPath(import.meta.url));
const sourceRoot = join(packageRoot, 'src');
const indexPath = join(sourceRoot, 'index.ts');
const tsconfigPath = join(packageRoot, 'tsconfig.json');
const registryPath = join(packageRoot, 'registry.json');

const COMPONENT_DESCRIPTIONS = {
  LabText: 'Body copy with the Lab type role and native paragraph semantics.',
  LabSmallText: 'Compact metadata copy with the Lab small-text role.',
  LabLink: 'A named Lab destination that infers safe external-link behavior.',
  LabDivider: 'A semantic horizontal separator for Lab content sections.',
  LabProjectRow: 'A wrapping linked project row with optional metadata and description.',
  LabStatus: 'Named healthy, failed, and loading feedback with accessible status text.',
  LabStatusSkeleton: 'The loading-only Lab status state with an accessible busy marker.',
  LabExample: 'The source-shaped Lab composition with projects and all status states.',
  PortfolioProfile: 'A portfolio identity block with avatar, name, role, and content slot.',
  PortfolioLinks: 'Slash-separated profile destinations with safe external defaults.',
  PortfolioExperience: 'A portfolio experience section that owns heading and row semantics.',
  PortfolioExperienceRow: 'A responsive experience row with role, dates, and description.',
  PortfolioWorkTabs: 'Accessible Blog and Projects tabs with synchronized panels and focus.',
  Stack: 'A closed semantic layout primitive whose choices resolve only to JM tokens.',
};

const PROP_DESCRIPTIONS = {
  align: 'JM cross-axis alignment decision.',
  as: 'Semantic native element rendered by the primitive.',
  children: 'Content rendered inside the component.',
  defaultTab: 'Initially selected work tab.',
  description: 'Supporting copy rendered below the primary content.',
  direction: 'JM main-axis direction decision.',
  end: 'Ending date or label for the item.',
  external: 'Force or disable external-link behavior when inference is not desired.',
  gap: 'JM spacing decision between children.',
  href: 'Destination for the rendered link.',
  intro: 'Introductory content rendered below the example heading.',
  justify: 'JM main-axis distribution decision.',
  label: 'Accessible or visible label for the state or destination.',
  links: 'Caller-owned profile destinations.',
  name: 'Visible identity name.',
  note: 'Optional italic metadata shown in parentheses.',
  onTabChange: 'Callback invoked after a work tab changes.',
  position: 'Role held during the experience row.',
  projects: 'Caller-owned project rows or project work content.',
  role: 'Visible identity role or native status role.',
  statuses: 'Status states rendered by the example.',
  start: 'Starting date or label for the item.',
  surface: 'JM surface role behind the stack.',
  title: 'Heading or primary title for the component.',
  avatarAlt: 'Alternative text for the profile avatar.',
  avatarUrl: 'Image source for the profile avatar.',
  wrap: 'Whether children can continue on another line.',
  blog: 'Caller-owned Blog panel content.',
};

const TYPE_DESCRIPTIONS = {
  LabLinkProps: 'Props accepted by LabLink, including a required destination.',
  LabProjectRowProps: 'Props accepted by a linked Lab project row.',
  LabStatusValue: 'The supported Lab status state names.',
  LabStatusProps: 'Props accepted by the named Lab status primitive.',
  LabExampleProps: 'Props accepted by the source-shaped Lab composition.',
  PortfolioLink: 'A caller-owned portfolio destination descriptor.',
  WorkTab: 'The supported portfolio work tab names.',
  ExperienceRowProps: 'Props required to render a portfolio experience row.',
  StackElement: 'The closed semantic element set accepted by Stack.',
  StackGap: 'The JM spacing decisions accepted by Stack.',
  StackSurface: 'The JM surface roles accepted by Stack.',
  StackAlign: 'The cross-axis alignment decisions accepted by Stack.',
  StackJustify: 'The main-axis distribution decisions accepted by Stack.',
  StackDirection: 'The main-axis direction decisions accepted by Stack.',
  StackWrap: 'The child wrapping decisions accepted by Stack.',
  StackProps: 'Native semantic props and named JM layout decisions accepted by Stack.',
};

const COMPONENT_STATES = {
  Stack: [
    'default choices',
    'semantic element',
    'row direction',
    'wrapped children',
    'surface role',
  ],
};

const GENERATED_KEYS = new Set([
  'catalogVersion',
  'description',
  'props',
  'ownProps',
  'inheritedProps',
  'inheritedNotes',
  'compoundProps',
  'tokens',
  'typeDetails',
]);

const INHERITED_PROP_NAMES = new Set([
  'aria-label',
  'aria-labelledby',
  'children',
  'className',
  'hidden',
  'id',
  'onClick',
  'onKeyDown',
  'rel',
  'role',
  'style',
  'tabIndex',
  'target',
  'title',
]);

const NATIVE_ELEMENTS = {
  LabText: 'p',
  LabSmallText: 'small',
  LabLink: 'a',
  LabDivider: 'hr',
  LabProjectRow: 'li',
  LabStatus: 'div',
  LabStatusSkeleton: 'div',
  LabExample: 'section',
};

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

export function readRegistry(filePath = registryPath) {
  return readJson(filePath);
}

function normalizePath(filePath) {
  return filePath.split('\\').join('/');
}

function relativeSourcePath(filePath) {
  return normalizePath(relative(packageRoot, filePath));
}

function isTypeSymbol(symbol) {
  const resolved = symbol.flags & ts.SymbolFlags.Alias ? undefined : symbol;
  const flags = resolved?.flags ?? symbol.flags;
  return Boolean(
    flags &
    (ts.SymbolFlags.TypeAlias |
      ts.SymbolFlags.Interface |
      ts.SymbolFlags.TypeParameter |
      ts.SymbolFlags.Class),
  );
}

function resolveSymbol(checker, symbol) {
  return symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
}

function createTypeModel() {
  const config = ts.readConfigFile(tsconfigPath, (filePath) => readFileSync(filePath, 'utf8'));
  if (config.error) {
    throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'));
  }
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, packageRoot);
  const program = ts.createProgram(parsed.fileNames, parsed.options);
  const checker = program.getTypeChecker();
  const indexSource = program.getSourceFile(indexPath);
  if (!indexSource) throw new Error(`Catalog source is missing: ${relativeSourcePath(indexPath)}`);
  const moduleSymbol = checker.getSymbolAtLocation(indexSource);
  if (!moduleSymbol)
    throw new Error(`Catalog source has no module symbol: ${relativeSourcePath(indexPath)}`);
  return { checker, indexSource, moduleSymbol, program };
}

function getPublicSymbols(model) {
  return model.checker.getExportsOfModule(model.moduleSymbol);
}

function getExport(model, name) {
  const exported = getPublicSymbols(model).find((symbol) => symbol.getName() === name);
  if (!exported) throw new Error(`Public export is missing from src/index.ts: ${name}`);
  return { exported, symbol: resolveSymbol(model.checker, exported) };
}

function getComponentType(model, name) {
  const { exported, symbol } = getExport(model, name);
  const type = model.checker.getTypeOfSymbolAtLocation(exported, model.indexSource);
  if (!type.getCallSignatures().length) {
    throw new Error(`Registry component is not callable: ${name}`);
  }
  return { exported, symbol, type };
}

function getDeclarationSource(declaration) {
  if (!declaration) return undefined;
  return declaration.getSourceFile().fileName;
}

function getSourceAnchor(declaration) {
  if (!declaration) return undefined;
  const source = declaration.getSourceFile();
  const line = source.getLineAndCharacterOfPosition(declaration.getStart(source)).line + 1;
  return `${relativeSourcePath(source.fileName)}#L${line}`;
}

function documentation(checker, symbol) {
  const text = ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim();
  return text.replace(/\s+/g, ' ');
}

function typeText(checker, type, location) {
  return checker
    .typeToString(
      type,
      location,
      ts.TypeFormatFlags.NoTruncation |
        ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope |
        ts.TypeFormatFlags.MultilineObjectLiterals,
    )
    .replace(/\s+/g, ' ')
    .trim();
}

function hasOwnSource(declarations) {
  return declarations.some((declaration) => {
    const filePath = declaration.getSourceFile().fileName;
    return filePath.startsWith(sourceRoot) && !filePath.endsWith('.d.ts');
  });
}

function propDescription(name, inherited, checker, symbol) {
  const docs = documentation(checker, symbol);
  if (docs) return docs;
  if (PROP_DESCRIPTIONS[name]) return PROP_DESCRIPTIONS[name];
  if (inherited) return `Native ${name} prop forwarded to the rendered element.`;
  return `Component ${name} prop.`;
}

function collectDefaults(sourceFile, componentName) {
  const defaults = new Map();
  const visited = new Set();

  function resolveDefault(node, seen = new Set()) {
    if (!node) return undefined;
    if (!ts.isIdentifier(node) || seen.has(node.text)) return node.getText(sourceFile);
    if (!/^DEFAULT_(GAP|SURFACE|ALIGN|JUSTIFY|DIRECTION|WRAP)$/.test(node.text)) {
      return node.getText(sourceFile);
    }
    seen.add(node.text);
    let resolved;
    const visit = (child) => {
      if (resolved) return;
      if (
        ts.isVariableDeclaration(child) &&
        ts.isIdentifier(child.name) &&
        child.name.text === node.text
      ) {
        resolved = child.initializer;
        return;
      }
      ts.forEachChild(child, visit);
    };
    visit(sourceFile);
    return resolved ? resolveDefault(resolved, seen) : node.getText(sourceFile);
  }

  function recordBinding(binding) {
    if (!binding || !ts.isObjectBindingPattern(binding)) return;
    for (const element of binding.elements) {
      if (!ts.isBindingElement(element) || !element.name || !ts.isIdentifier(element.name))
        continue;
      if (element.initializer) defaults.set(element.name.text, resolveDefault(element.initializer));
    }
  }

  function visitFunction(node) {
    if (node.parameters?.[0]) recordBinding(node.parameters[0].name);
  }

  function visitDeclaration(name) {
    if (visited.has(name)) return;
    visited.add(name);
    let found;
    const visit = (node) => {
      if (found) return;
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name) {
        found = node;
        return;
      }
      if (ts.isFunctionDeclaration(node) && node.name?.text === name) {
        found = node;
        return;
      }
      ts.forEachChild(node, visit);
    };
    visit(sourceFile);
    if (!found) return;
    if (ts.isFunctionDeclaration(found)) {
      visitFunction(found);
      return;
    }
    const initializer = found.initializer;
    if (!initializer) return;
    if (ts.isArrowFunction(initializer) || ts.isFunctionExpression(initializer)) {
      visitFunction(initializer);
    } else if (ts.isCallExpression(initializer)) {
      // LabStatus is Object.assign(LabStatusBase, { Skeleton: ... }). Its
      // defaults live on the callable base implementation.
      visitDeclaration(initializer.arguments[0]?.getText(sourceFile) ?? '');
    }
  }

  visitDeclaration(componentName);
  return defaults;
}

function propertyMetadata(model, type, defaults = new Map(), componentName = 'component') {
  const { checker } = model;
  const properties = checker
    .getPropertiesOfType(type)
    .map((property) => {
      const declarations = property.getDeclarations() ?? [];
      const declaration = declarations[0];
      const propertyType = checker.getTypeOfSymbolAtLocation(
        property,
        declaration ?? model.indexSource,
      );
      const inherited = !hasOwnSource(declarations);
      const required = !(property.flags & ts.SymbolFlags.Optional);
      const entry = {
        name: property.getName(),
        type:
          componentName === 'Stack' && property.getName() === 'as'
            ? 'StackElement | undefined'
            : typeText(checker, propertyType, declaration ?? model.indexSource),
        required,
        description: propDescription(property.getName(), inherited, checker, property),
        inherited,
      };
      const defaultValue = defaults.get(property.getName());
      if (defaultValue !== undefined) entry.default = defaultValue;
      const source = getSourceAnchor(declaration);
      if (source && !inherited) entry.source = source;
      return entry;
    })
    .sort(
      (left, right) =>
        Number(left.inherited) - Number(right.inherited) || left.name.localeCompare(right.name),
    );
  const ownProps = properties.filter((property) => !property.inherited);
  const allInheritedProps = properties.filter((property) => property.inherited);
  const inheritedProps = allInheritedProps.filter((property) =>
    INHERITED_PROP_NAMES.has(property.name),
  );
  const nativeElement = NATIVE_ELEMENTS[componentName] ?? 'selected semantic element';
  const omittedNames = allInheritedProps
    .filter((property) => !INHERITED_PROP_NAMES.has(property.name))
    .map((property) => property.name);
  const inheritedNotes = [
    `Inherits ${allInheritedProps.length} native ${nativeElement} props; the catalog shows ${inheritedProps.length} common accessibility and interaction props plus ${omittedNames.length} additional native props.`,
  ];
  if (componentName === 'Stack') {
    inheritedNotes.push(
      'Stack forwards native props for the selected `as` element, while `className` and `style` remain intentionally omitted.',
    );
  }
  return {
    props: [
      ...ownProps,
      ...inheritedProps,
      {
        name: '[native props]',
        type: `ComponentPropsWithoutRef<${nativeElement === 'selected semantic element' ? 'StackElement' : `'${nativeElement}'`}>`,
        required: false,
        description: inheritedNotes[0],
        inherited: true,
      },
    ],
    ownProps,
    inheritedProps: [
      ...inheritedProps,
      {
        name: '[native props]',
        type: `ComponentPropsWithoutRef<${nativeElement === 'selected semantic element' ? 'StackElement' : `'${nativeElement}'`}>`,
        required: false,
        description: inheritedNotes[0],
        inherited: true,
      },
    ],
    inheritedNotes,
  };
}

function componentProps(model, componentName) {
  const { checker, indexSource } = model;
  const { type } = getComponentType(model, componentName);
  const signature = type.getCallSignatures()[0];
  const parameter = signature?.parameters[0];
  const propsType = parameter
    ? checker.getTypeOfSymbolAtLocation(parameter, parameter.valueDeclaration ?? indexSource)
    : checker.getTypeAtLocation(indexSource);
  const sourceFile = model.program.getSourceFile(
    join(
      sourceRoot,
      componentName.startsWith('Portfolio')
        ? 'portfolio.tsx'
        : componentName.startsWith('Lab')
          ? 'lab.tsx'
          : 'stack.tsx',
    ),
  );
  const defaults = sourceFile ? collectDefaults(sourceFile, componentName) : new Map();
  if (componentName === 'LabStatusSkeleton') {
    defaults.set('label', "'API status'");
    defaults.set('role', "'status'");
  }
  return propertyMetadata(model, propsType, defaults, componentName);
}

function compoundProps(model, componentName, memberName) {
  const { checker, indexSource } = model;
  const { type } = getComponentType(model, componentName);
  const member = checker.getPropertyOfType(type, memberName);
  if (!member) throw new Error(`Compound member is missing: ${componentName}.${memberName}`);
  const memberType = checker.getTypeOfSymbolAtLocation(member, indexSource);
  const signature = memberType.getCallSignatures()[0];
  if (!signature)
    throw new Error(`Compound member is not callable: ${componentName}.${memberName}`);
  const parameter = signature.parameters[0];
  const propsType = parameter
    ? checker.getTypeOfSymbolAtLocation(parameter, parameter.valueDeclaration ?? indexSource)
    : checker.getTypeAtLocation(indexSource);
  const sourceFile = model.program.getSourceFile(join(sourceRoot, 'lab.tsx'));
  const defaults = sourceFile ? collectDefaults(sourceFile, 'LabStatusBase') : new Map();
  return propertyMetadata(model, propsType, defaults, `${componentName}.${memberName}`);
}

const TOKEN_PURPOSES = {
  '--jm-color-white': 'Base white used by the default surface.',
  '--jm-color-black': 'Base black used for overlays and contrast calculations.',
  '--jm-color-red-500': 'Failure state color for visible error feedback.',
  '--jm-color-green-healthy': 'Healthy state color for visible success feedback.',
  '--jm-color-black-6': 'Low-opacity black overlay used by loading skeletons.',
  '--jm-color-zinc-200-70': 'Translucent zinc selection fill for interactive emphasis.',
  '--jm-color-zinc-300-70': 'Translucent zinc selection surface for active choices.',
  '--jm-font-family': 'Inter Display family used across the JM composition.',
  '--jm-font-weight-regular': 'Regular weight for body and metadata copy.',
  '--jm-font-weight-medium': 'Medium weight for headings and selected labels.',
  '--jm-font-size-sm': '14px compact role for metadata and small labels.',
  '--jm-font-size-body': '16px readable body-copy role.',
  '--jm-font-size-heading-lg': '18px section-heading role.',
  '--jm-font-size-heading-xl': '20px page-heading role.',
  '--jm-line-height-sm': '20px line rhythm for compact text.',
  '--jm-line-height-body': '24px line rhythm for body text.',
  '--jm-line-height-heading': '28px line rhythm for headings.',
  '--jm-space-5': '20px inline gutter used by the centered shell.',
  '--jm-space-4-75': '19px tab inline padding from the source interaction.',
  '--jm-space-13-5': '54px large section rhythm used by the reference shell.',
  '--jm-shell-max-width-mobile': '480px maximum content width below the first breakpoint.',
  '--jm-shell-max-width-sm': '560px maximum content width from 640px.',
  '--jm-shell-max-width-md': '608px maximum content width from 768px.',
  '--jm-duration-fast': '100ms quick feedback duration.',
  '--jm-duration-link': '125ms link color transition duration.',
  '--jm-duration-default': '150ms standard feedback duration.',
  '--jm-duration-tab': '200ms work-tab transition duration.',
  '--jm-duration-slow': '350ms long transition duration.',
  '--jm-ease-standard': 'Shared easing curve for ordinary transitions.',
  '--jm-ease-out': 'Easing curve for transitions settling into place.',
  '--jm-decoration-dotted-offset': '3.5px offset for dotted emphasis underlines.',
  '--jm-decoration-dotted-thickness': '8.5% dotted emphasis underline thickness.',
  '--jm-tab-padding-inline': 'Semantic inline inset for work-tab labels.',
  '--jm-tab-padding-block': 'Semantic block inset for work-tab labels.',
  '--jm-tab-indicator': 'Selection fill behind the active work tab.',
  '--jm-tab-radius': 'Full pill radius for the active work tab.',
  '--jm-tab-transition-duration': 'Motion duration for work-tab selection.',
  '--jm-tab-transition-easing': 'Easing curve for work-tab selection.',
  '--jm-tab-active-scale': 'Pressed scale feedback for work tabs.',
};

function tokenPurpose(name, value) {
  if (TOKEN_PURPOSES[name]) return TOKEN_PURPOSES[name];
  if (name.includes('-color-surface-'))
    return `Semantic surface role for ${name.replace('--jm-color-surface-', '')} content.`;
  if (name.includes('-color-text-'))
    return `Semantic text role for ${name.replace('--jm-color-text-', '')} copy.`;
  if (name.includes('-color-border-'))
    return `Semantic border role for ${name.replace('--jm-color-border-', '')} separators.`;
  if (name.includes('-color-status-'))
    return `Semantic status role for ${name.replace('--jm-color-status-', '')} feedback.`;
  if (name.includes('-color-zinc-')) return 'Zinc palette primitive shared by JM semantic aliases.';
  if (name.includes('-color-')) return 'JM color primitive used to compose semantic roles.';
  if (name.includes('-space-')) return 'Spacing primitive for the JM rhythm scale.';
  if (name.includes('-radius-')) return 'Shape primitive for JM corner treatment.';
  if (name.includes('-duration-') || name.includes('-ease-'))
    return 'Motion primitive for consistent JM feedback.';
  return `JM foundation value (${value}) retained for the documented reference.`;
}

export function parseTokens(css = readFileSync(join(sourceRoot, 'tokens.css'), 'utf8')) {
  const tokens = [];
  let section = 'JM foundation token.';
  for (const line of css.split(/\r?\n/)) {
    const comment = line.match(/^\s*\/\*\s*(.*?)\s*\*\//);
    if (comment?.[1]) section = comment[1].replace(/\s+/g, ' ').trim();
    const declaration = line.match(/^\s*(--jm-[\w-]+)\s*:\s*([^;]+);/);
    if (!declaration) continue;
    const [, name, value] = declaration;
    const semantic = value.includes('var(--jm-') || /^--jm-(tab-|decoration-)/.test(name);
    tokens.push({
      name,
      value: value.trim(),
      purpose: tokenPurpose(name, value.trim()),
      semantic,
    });
  }
  if (!tokens.length) throw new Error('No --jm-* tokens found in src/tokens.css');
  return tokens;
}

function publicRuntimeExports(model) {
  return getPublicSymbols(model)
    .filter((symbol) => !isTypeSymbol(resolveSymbol(model.checker, symbol)))
    .map((symbol) => symbol.getName())
    .filter((name) => name !== 'default')
    .sort();
}

function publicType(model, name) {
  const { checker } = model;
  const { symbol } = getExport(model, name);
  const declaration = symbol.declarations?.[0] ?? model.indexSource;
  const type = checker.getDeclaredTypeOfSymbol(symbol);
  return {
    name,
    type: typeText(checker, type, declaration),
    description:
      documentation(checker, symbol) || TYPE_DESCRIPTIONS[name] || `Public type ${name}.`,
  };
}

function validateFile(filePath, message) {
  const absolute = isAbsolute(filePath) ? filePath : resolve(packageRoot, filePath);
  if (!existsSync(absolute)) throw new Error(`${message}: ${filePath}`);
}

function validateRegistryShape(model, registry) {
  if (!registry.exports?.react) throw new Error('Registry is missing exports.react.');
  const declaredRuntime = [...registry.exports.react.components].sort();
  const actualRuntime = publicRuntimeExports(model);
  if (JSON.stringify(declaredRuntime) !== JSON.stringify(actualRuntime)) {
    throw new Error(
      `Registry component exports drifted. Registry: ${declaredRuntime.join(', ')}. Source: ${actualRuntime.join(', ')}.`,
    );
  }

  const componentNames = registry.components?.map((component) => component.name).sort() ?? [];
  if (JSON.stringify(componentNames) !== JSON.stringify(actualRuntime)) {
    throw new Error(
      `Registry components are missing or invalid. Registry: ${componentNames.join(', ')}. Source: ${actualRuntime.join(', ')}.`,
    );
  }

  const declaredTypes = registry.exports.react.types ?? [];
  for (const name of declaredTypes) {
    const { symbol } = getExport(model, name);
    if (!isTypeSymbol(symbol)) throw new Error(`Registry type is not a type export: ${name}`);
  }

  for (const component of registry.components) {
    if (component.export !== component.name) {
      throw new Error(`Component export/name mismatch: ${component.name} -> ${component.export}`);
    }
    getComponentType(model, component.export);
    validateFile(component.docs, `Component docs are missing for ${component.name}`);
    const sourcePath = component.source.split('#')[0];
    validateFile(sourcePath, `Component source is missing for ${component.name}`);
  }

  for (const member of registry.exports.react.compoundMembers ?? []) {
    const [componentName, memberName] = member.split('.');
    if (!componentName || !memberName) throw new Error(`Invalid compound member name: ${member}`);
    const { type } = getComponentType(model, componentName);
    if (!model.checker.getPropertyOfType(type, memberName)) {
      throw new Error(`Registry compound member is missing from source: ${member}`);
    }
  }
}

function componentDescription(model, entry) {
  const { symbol } = getExport(model, entry.export);
  return (
    entry.description ||
    documentation(model.checker, symbol) ||
    COMPONENT_DESCRIPTIONS[entry.name] ||
    `JM ${entry.name} component.`
  );
}

function generatedComponent(model, entry, registry) {
  const props = componentProps(model, entry.export);
  const component = {
    ...Object.fromEntries(Object.entries(entry).filter(([key]) => !GENERATED_KEYS.has(key))),
    description: componentDescription(model, entry),
    ...props,
  };
  if (COMPONENT_STATES[entry.name]) component.states = COMPONENT_STATES[entry.name];
  const compoundMembers =
    entry.compoundMembers ??
    (registry.exports.react.compoundMembers ?? []).filter((member) =>
      member.startsWith(`${entry.name}.`),
    );
  if (compoundMembers.length) {
    component.compoundMembers = compoundMembers;
    component.compoundProps = Object.fromEntries(
      compoundMembers.map((member) => {
        const [componentName, memberName] = member.split('.');
        return [member, compoundProps(model, componentName, memberName).props];
      }),
    );
  }
  return component;
}

export function deriveCatalog(registry = readRegistry()) {
  const model = createTypeModel();
  validateRegistryShape(model, registry);
  const components = registry.components.map((entry) => generatedComponent(model, entry, registry));
  const typeDetails = (registry.exports.react.types ?? []).map((name) => publicType(model, name));
  return {
    ...registry,
    catalogVersion: 1,
    components,
    tokens: parseTokens(),
    typeDetails,
  };
}

export function assertCatalog(catalog, registry = catalog) {
  if (catalog.catalogVersion !== 1) throw new Error('Unsupported JM catalog version.');
  if (catalog.components.length === 0) throw new Error('Catalog contains no components.');
  if (catalog.tokens.length === 0) throw new Error('Catalog contains no tokens.');
  for (const component of catalog.components) {
    if (
      !component.description ||
      !component.props ||
      !component.ownProps ||
      !component.inheritedProps
    ) {
      throw new Error(`Catalog metadata is incomplete for ${component.name}.`);
    }
    if (
      !component.props.every(
        (prop) => prop.name && prop.type && prop.description && typeof prop.required === 'boolean',
      )
    ) {
      throw new Error(`Catalog props are incomplete for ${component.name}.`);
    }
  }
  const expectedTokens = parseTokens();
  if (!isDeepStrictEqual(catalog.tokens, expectedTokens)) {
    throw new Error('Catalog token inventory drifted from src/tokens.css.');
  }
  if (registry !== catalog && registry.components?.length !== catalog.components.length) {
    throw new Error('Catalog component inventory drifted from registry.json.');
  }
  return catalog;
}

function writeCatalog(catalog, filePath = registryPath) {
  writeFileSync(filePath, `${JSON.stringify(catalog, null, 2)}\n`);
}

const isEntryPoint =
  process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isEntryPoint) {
  const registryArgument = process.argv.includes('--registry')
    ? process.argv[process.argv.indexOf('--registry') + 1]
    : registryPath;
  const outputArgument = process.argv.includes('--out')
    ? process.argv[process.argv.indexOf('--out') + 1]
    : undefined;
  const registry = readRegistry(registryArgument);
  const catalog = deriveCatalog(registry);
  assertCatalog(catalog, registry);
  if (outputArgument) {
    writeCatalog(catalog, outputArgument);
    console.log(`Generated ${relativeSourcePath(outputArgument)}`);
  } else {
    console.log(
      `Catalog check passed: ${catalog.components.length} components, ${catalog.tokens.length} tokens.`,
    );
  }
}
