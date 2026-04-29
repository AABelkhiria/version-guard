export interface VersionExtractor {
    extract(content: string): string;
}
export declare class JsonExtractor implements VersionExtractor {
    extract(content: string): string;
}
export declare class TomlExtractor implements VersionExtractor {
    extract(content: string): string;
}
export declare class TextExtractor implements VersionExtractor {
    extract(content: string): string;
}
export declare function getExtractor(filename: string): VersionExtractor;
