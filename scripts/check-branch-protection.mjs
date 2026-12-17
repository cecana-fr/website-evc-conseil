// Checks that `main` is protected as described in CONTRIBUTING.md.
// Needs an admin token: run it locally with the GitHub CLI (`gh auth login`), not in CI.
//   npm run check:branch-protection
import { execFileSync } from 'node:child_process';

const repo = process.env.GITHUB_REPOSITORY ?? 'cecana-fr/website-evc-conseil';
const requiredChecks = ['Types, lint, build, HTML, dependencies', 'Playwright and axe', 'Workflows and secrets'];

let protection;
try {
  protection = JSON.parse(
    execFileSync('gh', ['api', `repos/${repo}/branches/main/protection`], { encoding: 'utf8', stdio: 'pipe' }),
  );
} catch (error) {
  const message = String(error.stderr || error.message);
  if (message.includes('Branch not protected')) console.error(`main is not protected on ${repo}.`);
  else if (message.includes('Upgrade to GitHub Pro')) {
    console.error(
      `Branch protection is not available for this private repository on the current GitHub plan (${repo}).`,
    );
  } else console.error(message.trim());
  process.exit(1);
}

const problems = [];
const checks = protection.required_status_checks;
if (!checks) problems.push('status checks are not required');
else {
  if (!checks.strict) problems.push('branches must be up to date before merging');
  for (const name of requiredChecks)
    if (!checks.contexts.includes(name)) problems.push(`check "${name}" is not required`);
}
if (!protection.required_pull_request_reviews) problems.push('changes must go through a pull request');
if (protection.allow_force_pushes?.enabled) problems.push('force pushes must be blocked');
if (protection.allow_deletions?.enabled) problems.push('deleting main must be blocked');
if (!protection.required_conversation_resolution?.enabled)
  problems.push('conversations must be resolved before merging');

if (problems.length) {
  console.error(`main on ${repo}:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`OK: main is protected on ${repo}.`);
