import { existsSync } from 'node:fs';
import { join } from 'node:path';
import util from 'node:util';

import { jest } from '@jest/globals';
import { ConstraintError } from 'helpful-errors';

import { useTestdbPortOverride } from './src/.test/assets/database/useTestdbPortOverride';

jest.setTimeout(90000); // we're calling downstream apis

// set console.log to not truncate nested objects
util.inspect.defaultOptions.depth = 5;

/**
 * .what = verify that we're running from a valid project directory; otherwise, fail fast
 * .why = prevent confusion and hard-to-debug errors from running tests in the wrong directory
 */
if (!existsSync(join(process.cwd(), 'package.json')))
  throw new ConstraintError(
    'no package.json found in cwd — run the acceptance suite from the git root',
    { cwd: process.cwd() },
  );

/**
 * .what = read the run's access; never write ACCESS or CONFIG here.
 * .why = this repo IS sdk-environment: its suites set ACCESS, CONFIG, and NODE_ENV per test to
 *        exercise the parser. a harness that pins CONFIG for every worker overrides the signal a
 *        test sets, and the parser then reads a config the test never declared.
 * .note = keyrack is sourced once per run in jest.acceptance.prepare.ts, not here.
 */
const access = process.env.ACCESS ?? 'test';

/**
 * .what = declare this checkout's testdb port as TESTDB_PORT, for an in-process run with test access.
 * .why = an in-process run opens the local testdb from this worker; a worktree's testdb binds a port
 *        of its own, which the app dials only under test access. prep and prod access never read it.
 */
if (access === 'test') useTestdbPortOverride();
