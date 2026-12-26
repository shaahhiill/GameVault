'use client';

import {useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Drawer, DrawerHeader} from '@astryxdesign/core/Drawer';
import {HStack} from '@astryxdesign/core/HStack';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Plus, ShoppingBag} from 'lucide-react';
import Link from 'next/link';
import type {Part, PartType} from '@/data/products';
import {buildIssues, buildOrder, buildParts, buildStore, buildTotal, choicesFor, partIn, whyNot, type Build} from '@/lib/builder';
import {cartStore, withAll} from '@/lib/cart';
import {formatPrice} from '@/lib/format';
import {useIsReady, useStore} from '@/lib/useStore';
import {BagThumbnail, useBagDrawer} from '../cart/BagDrawer';
import {Price} from '../product/Price';
import styles from './PcBuilder.module.css';

const choose: Record<PartType, string> = {
  Processors: 'Choose a processor',
  Motherboards: 'Choose a motherboard',
  Memory: 'Choose memory',
  'Graphics cards': 'Choose a graphics card',
  Storage: 'Choose storage',
};
const single: Record<PartType, string> = {Processors: 'Processor', Motherboards: 'Motherboard', Memory: 'Memory', 'Graphics cards': 'Graphics card', Storage: 'Storage'};

/** The details that decide whether parts fit, or how they differ at a glance. */
const keySpecs: Record<PartType, string[]> = {
  Processors: ['Cores', 'Socket'],
  Motherboards: ['Socket', 'Memory', 'Form factor'],
  Memory: ['Capacity', 'Type', 'Speed'],
  'Graphics cards': ['Memory'],
  Storage: ['Capacity', 'Type'],
};
const specLine = (part: Part) =>
  part.specs
    .filter(([label]) => keySpecs[part.type].includes(label))
    .map(([label, value]) => (label === 'Cores' ? `${parseInt(value)} cores` : value))
    .join(', ');

const setPart = (type: PartType, slug?: string) => {
  const next = {...buildStore.get()};
  if (slug) next[type] = slug;
  else delete next[type];
  buildStore.set(next);
};

export function PcBuilder() {
  const isReady = useIsReady();
  const build = useStore(buildStore);
  const openBag = useBagDrawer();
  const [picking, setPicking] = useState<PartType>('Processors');
  const [isPicking, setIsPicking] = useState(false);

  const chosen = buildParts(build);
  const issues = buildIssues(build);
  const hasClash = issues.some(({status}) => status === 'error');
  const left = buildOrder.length - chosen.length;
  const pick = (type: PartType) => {
    setPicking(type);
    setIsPicking(true);
  };

  return (
    <section className={styles.builder} aria-label="Your build">
      <ol className={styles.slots}>
        {buildOrder.map((type) => (
          <Slot key={type} type={type} build={build} onPick={() => pick(type)} />
        ))}
      </ol>

      <aside className={styles.summary} aria-labelledby="build-total">
        <h2 id="build-total" className={styles.heading}>
          Build total
        </h2>
        <output className={styles.total}>{formatPrice(buildTotal(build))}</output>
        <section className={styles.issues} role="status">
          {issues.map(({status, title, description}) => (
            <Banner key={title} status={status} title={title} description={description} />
          ))}
          {isReady && !hasClash && (
            <p className="muted">
              {left === buildOrder.length
                ? 'Start with a processor. Each choice puts the parts that fit it first.'
                : left > 0
                  ? `${left} of ${buildOrder.length} parts left to choose.`
                  : issues.length === 0 && 'These five parts work together.'}
            </p>
          )}
        </section>
        <Button
          label="Add build to bag"
          variant="primary"
          size="lg"
          width="100%"
          icon={<ShoppingBag size={20} aria-hidden />}
          isDisabled={chosen.length === 0 || hasClash}
          onClick={() => {
            cartStore.set(withAll(cartStore.get(), chosen.map(({slug}) => slug)));
            openBag();
          }}
        />
        {hasClash && <p className="muted">Swap one of the parts that do not fit, then add the build.</p>}
        {chosen.length > 0 && <Button label="Start again" variant="ghost" width="100%" onClick={() => buildStore.set({})} />}
        <p className={styles.note}>You also need a case, a power supply and, for most processors, a cooler. We do not list those, so ask either store before you buy.</p>
      </aside>

      <Drawer isOpen={isPicking} onOpenChange={setIsPicking} label={choose[picking]} width={480} experimental={{isFullWidthOnMobile: true}}>
        <Layout
          header={<DrawerHeader title={choose[picking]} onOpenChange={setIsPicking} hasDivider />}
          content={
            <LayoutContent>
              <Choices
                type={picking}
                build={build}
                onChoose={(slug) => {
                  setPart(picking, slug);
                  setIsPicking(false);
                }}
              />
            </LayoutContent>
          }
        />
      </Drawer>
    </section>
  );
}

function Slot({type, build, onPick}: {type: PartType; build: Build; onPick: () => void}) {
  const part = partIn(build, type);
  const reason = part && whyNot(part, build);

  return (
    <li className={styles.slot}>
      {part ? <BagThumbnail image={part.image} isPhoto /> : <Plus className={styles.empty} size={24} strokeWidth={1.5} aria-hidden />}
      <section className={styles.slotBody} aria-label={single[type]}>
        <h2 className={styles.type}>{single[type]}</h2>
        {part ? (
          <>
            <Link className={styles.name} href={`/product/${part.slug}/`}>
              {part.name}
            </Link>
            <p className={styles.specs}>{specLine(part)}</p>
            {reason && <p className={styles.reason}>{reason}</p>}
          </>
        ) : (
          <p className={styles.specs}>Nothing chosen yet</p>
        )}
      </section>
      {part && <Price product={part} className={styles.price} />}
      <HStack className={styles.slotActions}>
        <Button label={part ? 'Change' : 'Choose'} aria-label={part ? `Change ${single[type].toLowerCase()}` : choose[type]} onClick={onPick} />
        {part && <Button label="Remove" variant="ghost" aria-label={`Remove ${part.name}`} onClick={() => setPart(type)} />}
      </HStack>
    </li>
  );
}

function Choices({type, build, onChoose}: {type: PartType; build: Build; onChoose: (slug: string) => void}) {
  return (
    <ul className={styles.choices}>
      {choicesFor(type, build).map(({part, reason}) => (
        <li key={part.slug}>
          <button type="button" className={styles.choice} aria-pressed={build[type] === part.slug} onClick={() => onChoose(part.slug)}>
            <BagThumbnail image={part.image} isPhoto />
            <strong className={styles.choiceName}>{part.name}</strong>
            <small className={styles.specs}>{specLine(part)}</small>
            {reason && <em className={styles.reason}>{reason}</em>}
            <b className={styles.choicePrice}>{formatPrice(part.price ?? 0)}</b>
          </button>
        </li>
      ))}
    </ul>
  );
}
