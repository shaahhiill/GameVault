import {defineTheme} from '@astryxdesign/core/theme';

/** Orange is too faint on white to mark the focused field. */
const focusRing = {base: {':focus-within': {borderColor: 'var(--focus-outline-color)', boxShadow: 'inset 0 0 0 1px var(--focus-outline-color)'}}};

/**
 * The single source of colour, type, size and radius for the whole site.
 * Pairs are [light, dark]. Run `npm run theme` after editing, which rebuilds
 * gamevault.css and gamevault.js next to this file.
 */
export const gamevaultTheme = defineTheme({
  name: 'gamevault',
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {family: 'Schibsted Grotesk Variable', fallbacks: '"Schibsted Fallback", system-ui, sans-serif'},
    heading: {family: 'Schibsted Grotesk Variable', fallbacks: '"Schibsted Fallback", system-ui, sans-serif', weight: '600'},
  },
  tokens: {
    '--color-background-body': ['#F4F5F7', '#121316'],
    '--color-background-surface': ['#FFFFFF', '#1B1D21'],
    '--color-background-card': ['#FFFFFF', '#1B1D21'],
    '--color-background-popover': ['#FFFFFF', '#23262B'],
    '--color-background-muted': ['#E9EBEF', '#23262B'],
    '--color-background-inverted': ['#15171A', '#F1F2F4'],
    '--color-neutral': ['#E4E7EB', '#2B2E34'],
    '--color-text-primary': ['#15171A', '#F1F2F4'],
    '--color-text-secondary': ['#5A6068', '#A3A8B0'],
    '--color-icon-primary': ['#15171A', '#F1F2F4'],
    '--color-icon-secondary': ['#5A6068', '#A3A8B0'],
    '--color-border': ['#15171A1A', '#F1F2F41F'],
    '--color-border-emphasized': ['#C9CED5', '#434851'],
    '--color-border-control': ['#868D96', '#747B86'],
    '--color-accent': ['#FF9800', '#FF9800'],
    '--color-on-accent': ['#15171A', '#15171A'],
    '--color-accent-muted': ['#FF980029', '#FF980033'],
    '--color-text-accent': ['#8F4A00', '#FFB04A'],
    '--color-icon-accent': ['#8F4A00', '#FFB04A'],
    '--focus-outline-color': ['#15171A', '#F1F2F4'],
    '--size-element-sm': '44px',
    '--size-element-md': '44px',
    '--size-element-lg': '52px',
    '--radius-inner': '6px',
    '--radius-element': '10px',
    '--radius-container': '16px',
    '--radius-page': '24px',
  },
  components: {
    'text-input': focusRing,
    selector: focusRing,
    'multi-selector': focusRing,
    button: {
      base: {
        fontWeight: '600',
        transition: 'transform 140ms cubic-bezier(0.23, 1, 0.32, 1), background-color 140ms ease',
        ':active': {transform: 'scale(0.97)'},
      },
      'size:md': {paddingInline: '16px'},
      'size:lg': {paddingInline: '24px'},
    },
    'collapsible-trigger': {base: {minHeight: '44px'}},
  },
});
