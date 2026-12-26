import {partTypes, type Part, type PartType} from '@/data/products';
import {bySlug, descriptor, parts} from './catalogue';
import {createStore} from './storage';

/** One product slug per kind of part. */
export type Build = Partial<Record<PartType, string>>;

/** The order people usually choose in: each choice narrows the next. */
export const buildOrder = ['Processors', 'Motherboards', 'Memory', 'Graphics cards', 'Storage'] as const satisfies readonly PartType[];

export type Issue = {status: 'error' | 'warning'; types: PartType[]; title: string; description: string};

const spec = (part: Part | undefined, label: string) => part?.specs.find(([name]) => name === label)?.[1];

export function partIn(build: Build, type: PartType): Part | undefined {
  const product = bySlug.get(build[type] ?? '');
  return product?.category === 'part' && product.type === type ? product : undefined;
}

export const buildParts = (build: Build): Part[] => buildOrder.flatMap((type) => partIn(build, type) ?? []);
export const buildTotal = (build: Build) => buildParts(build).reduce((sum, part) => sum + (part.price ?? 0), 0);

export function parseBuild(raw: unknown): Build {
  if (typeof raw !== 'object' || raw === null) return {};
  return Object.fromEntries(partTypes.flatMap((type) => (partIn(raw as Build, type) ? [[type, (raw as Build)[type]]] : [])));
}

/** Errors mean two parts cannot work together. Warnings are things to sort out before buying. */
export function buildIssues(build: Build): Issue[] {
  const processor = partIn(build, 'Processors');
  const board = partIn(build, 'Motherboards');
  const memory = partIn(build, 'Memory');
  const socket = spec(board, 'Socket');
  const boardMemory = spec(board, 'Memory');
  const memoryType = spec(memory, 'Type');
  const issues: Issue[] = [];

  if (processor && board && spec(processor, 'Socket') !== socket) {
    issues.push({
      status: 'error',
      types: ['Processors', 'Motherboards'],
      title: 'The processor does not fit the motherboard',
      description: `${processor.name} needs an ${spec(processor, 'Socket')} board. ${board.name} has an ${socket} socket.`,
    });
  }
  if (board && !processor && !parts.some((part) => part.type === 'Processors' && spec(part, 'Socket') === socket)) {
    issues.push({
      status: 'warning',
      types: ['Motherboards'],
      title: `We do not list an ${socket} processor`,
      description: `${board.name} suits an upgrade if you already own one. For a new PC, choose another motherboard.`,
    });
  }
  if (board && memory && boardMemory && boardMemory !== memoryType) {
    issues.push({
      status: 'error',
      types: ['Memory', 'Motherboards'],
      title: 'The memory does not fit the motherboard',
      description: `${board.name} takes ${boardMemory}, and this memory is ${memoryType}.`,
    });
  }
  if (board && !boardMemory) {
    issues.push({
      status: 'warning',
      types: ['Motherboards'],
      title: 'Check the memory type with a store',
      description: `Our listing for ${board.name} does not say whether it takes DDR4 or DDR5.`,
    });
  }
  if (spec(processor, 'Built-in graphics') === 'No' && !partIn(build, 'Graphics cards')) {
    issues.push({
      status: 'warning',
      types: ['Processors'],
      title: 'This processor needs a graphics card',
      description: `${processor!.name} has no graphics of its own, so a screen will stay blank without one.`,
    });
  }
  return issues;
}

/** Says which chosen part rules this one out, or null when it fits. */
export function whyNot(part: Part, build: Build): string | null {
  const clash = buildIssues({...build, [part.type]: part.slug}).find(({status, types}) => status === 'error' && types.includes(part.type));
  const other = clash && partIn(build, clash.types.find((type) => type !== part.type)!);
  return other ? `Does not fit your ${descriptor(other).toLowerCase()}` : null;
}

/** Parts for one place in the build. Those that fit come first. */
export const choicesFor = (type: PartType, build: Build) =>
  parts
    .filter((part) => part.type === type)
    .map((part) => ({part, reason: whyNot(part, build)}))
    .toSorted((a, b) => Number(a.reason !== null) - Number(b.reason !== null));

export const buildStore = createStore<Build>('gamevault:build', {}, parseBuild);
