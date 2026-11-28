// Pre-commit secret scan. `vp staged` appends the staged file names as arguments; gitleaks
// scans the staged changes itself, so the arguments are ignored on purpose.
import { spawnSync } from 'node:child_process';

const result = spawnSync('gitleaks', ['git', '--staged', '--redact', '--no-banner'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.error || result.status === null) {
  console.error(
    'gitleaks is not installed, so the commit was stopped. Install it (see docs/SETUP.md) and try again.',
  );
  process.exit(1);
}
process.exit(result.status);
