import * as github from '@actions/github';
export declare function getFileContent(octokit: ReturnType<typeof github.getOctokit>, path: string, ref: string): Promise<string>;
export declare function getBaseAndHeadRefs(): {
    base: string;
    head: string;
};
