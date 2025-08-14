import { pathsToModuleNameMapper } from 'ts-jest';
import { readFileSync } from 'fs';
import JSON5 from 'json5';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const tsconfig = JSON5.parse(readFileSync(path.resolve(__dirname, './tsconfig.json'), 'utf8'));

export default {
  preset: 'jest-preset-angular',

  testMatch: ['**/+(*.)+(spec).+(ts)'],

  transform: {
    '^.+\\.(ts|js|mjs|cjs|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.json',

        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ],
  },

  transformIgnorePatterns: ['node_modules/(?!.*\\.mjs$)'],

  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  moduleFileExtensions: ['ts', 'html', 'js', 'json', 'mjs'],
  collectCoverage: true,
  coverageReporters: ['html', 'text', 'lcov'],
  coverageDirectory: 'coverage',
  moduleNameMapper: pathsToModuleNameMapper(tsconfig.compilerOptions.paths || {}, {
    prefix: '<rootDir>/'
  }),
};
