import * as toml from 'toml';

export interface VersionExtractor {
  extract(content: string): string;
}

export class JsonExtractor implements VersionExtractor {
  extract(content: string): string {
    const data = JSON.parse(content);
    if (!data.version) {
      throw new Error('Version field not found in JSON');
    }
    return data.version;
  }
}

export class TomlExtractor implements VersionExtractor {
  extract(content: string): string {
    const data = toml.parse(content);
    // Support [project].version (pyproject.toml) and [package].version (Cargo.toml)
    const version = data.project?.version || data.package?.version;
    if (!version) {
      throw new Error(
        'Version field not found in TOML (checked [project] and [package] sections)'
      );
    }
    return version;
  }
}

export class TextExtractor implements VersionExtractor {
  extract(content: string): string {
    const lines = content.trim().split('\n');
    const firstLine = lines[0];
    if (!firstLine) {
      throw new Error('Version file is empty');
    }
    const version = firstLine.trim();
    if (!version) {
      throw new Error('Version file is empty');
    }
    return version;
  }
}

export function getExtractor(filename: string): VersionExtractor {
  if (filename.endsWith('.json')) {
    return new JsonExtractor();
  } else if (filename.endsWith('.toml')) {
    return new TomlExtractor();
  } else {
    return new TextExtractor();
  }
}
