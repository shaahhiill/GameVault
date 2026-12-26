import coreWebVitals from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const config = [
  ...coreWebVitals,
  ...typescript,
  {ignores: ['.next/', '.wrangler/', 'out/', 'node_modules/', 'next-env.d.ts', 'src/theme/gamevault.js', 'src/theme/*.d.ts', 'test-results/', 'playwright-report/']},
];

export default config;
