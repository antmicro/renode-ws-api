// Copyright (c) 2026 Antmicro <www.antmicro.com>
//
// SPDX-License-Identifier: Apache-2.0

import { defineConfig } from 'tsdown';

const common = {
  minify: true,
  sourcemap: false,
  deps: { alwaysBundle: ['semver'] },
  outExtensions: () => ({ js: '.js', dts: '.d.ts' }),
};

export default defineConfig([
  {
    ...common,
    entry: { index: 'src/index.ts' },
    format: 'cjs',
    platform: 'node',
    dts: { generator: 'tsgo' },
  },
  {
    ...common,
    entry: { web: 'src/index.ts' },
    format: 'esm',
    platform: 'browser',
    dts: false,
    clean: false,
  },
]);
