import * as core from '@actions/core';
import * as github from '@actions/github';
import * as semver from 'semver';
import { getFileContent, getBaseAndHeadRefs } from './github.js';
import { getExtractor } from './extractors.js';
import * as fs from 'fs';

async function run(): Promise<void> {
  try {
    const token = core.getInput('github_token', { required: true });
    const octokit = github.getOctokit(token);

    let versionFilePath = core.getInput('version_file');

    // Auto-detection logic
    if (!versionFilePath) {
      const candidates = [
        'package.json',
        'pyproject.toml',
        'Cargo.toml',
        'VERSION',
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
          versionFilePath = candidate;
          core.info(`Auto-detected version file: ${versionFilePath}`);
          break;
        }
      }
    }

    if (!versionFilePath) {
      throw new Error('Could not find a version file and none was provided.');
    }

    const { base, head } = getBaseAndHeadRefs();
    core.info(
      `Comparing version in ${versionFilePath} between ${base} and ${head}`
    );

    const baseContent = await getFileContent(octokit, versionFilePath, base);
    const headContent = await getFileContent(octokit, versionFilePath, head);

    const extractor = getExtractor(versionFilePath);
    const baseVersion = extractor.extract(baseContent);
    const headVersion = extractor.extract(headContent);

    core.info(`Base version: ${baseVersion}`);
    core.info(`Head version: ${headVersion}`);

    if (semver.gt(headVersion, baseVersion)) {
      core.info('✅ Version incremented successfully.');
    } else if (semver.eq(headVersion, baseVersion)) {
      core.setFailed(`❌ Version ${headVersion} has not been incremented.`);
    } else {
      core.setFailed(
        `❌ Version has been downgraded from ${baseVersion} to ${headVersion}.`
      );
    }
  } catch (error) {
    if (error instanceof Error) {
      core.setFailed(error.message);
    } else {
      core.setFailed('An unknown error occurred');
    }
  }
}

run();
