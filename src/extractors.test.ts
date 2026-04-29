import { JsonExtractor, TomlExtractor, TextExtractor } from './extractors.js';

describe('JsonExtractor', () => {
  const extractor = new JsonExtractor();
  it('extracts version from valid package.json', () => {
    const content = JSON.stringify({ version: '1.2.3' });
    expect(extractor.extract(content)).toBe('1.2.3');
  });

  it('throws error if version is missing', () => {
    const content = JSON.stringify({ name: 'test' });
    expect(() => extractor.extract(content)).toThrow(
      'Version field not found in JSON'
    );
  });
});

describe('TomlExtractor', () => {
  const extractor = new TomlExtractor();
  it('extracts version from pyproject.toml', () => {
    const content = '[project]\nversion = "2.0.0"';
    expect(extractor.extract(content)).toBe('2.0.0');
  });

  it('extracts version from Cargo.toml', () => {
    const content = '[package]\nversion = "0.1.0"';
    expect(extractor.extract(content)).toBe('0.1.0');
  });

  it('throws error if version is missing', () => {
    const content = '[other]\nversion = "1.0.0"';
    expect(() => extractor.extract(content)).toThrow(
      'Version field not found in TOML'
    );
  });
});

describe('TextExtractor', () => {
  const extractor = new TextExtractor();
  it('extracts version from plain text file', () => {
    const content = '3.4.5';
    expect(extractor.extract(content)).toBe('3.4.5');
  });

  it('extracts version from first line of file', () => {
    const content = '1.0.0\nSome other content';
    expect(extractor.extract(content)).toBe('1.0.0');
  });

  it('throws error if file is empty', () => {
    const content = '  ';
    expect(() => extractor.extract(content)).toThrow('Version file is empty');
  });
});
