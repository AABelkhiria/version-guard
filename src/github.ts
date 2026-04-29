import * as github from '@actions/github';

export async function getFileContent(
  octokit: ReturnType<typeof github.getOctokit>,
  path: string,
  ref: string
): Promise<string> {
  const { data } = await octokit.rest.repos.getContent({
    owner: github.context.repo.owner,
    repo: github.context.repo.repo,
    path,
    ref,
  });

  if ('content' in data && !Array.isArray(data)) {
    return Buffer.from(data.content, 'base64').toString('utf8');
  }

  throw new Error(`Could not get content for ${path} at ${ref}`);
}

export function getBaseAndHeadRefs(): { base: string; head: string } {
  const pullRequest = github.context.payload.pull_request;
  if (!pullRequest) {
    throw new Error('This action only works on pull_request events');
  }

  return {
    base: pullRequest.base.sha,
    head: pullRequest.head.sha,
  };
}
