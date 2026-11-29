import type {MockResource} from '../src/mock-shared';
export declare const MOCK_CONTENT_VERSION: string;
export declare function compileMockLevel(level: 'n5' | 'n4'): Promise<{id: MockResource; en: MockResource}>;
export declare function buildMock(outputRoot?: string): Promise<void>;
