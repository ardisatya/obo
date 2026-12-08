import path from 'node:path';

export type ProfilePathInput =
  | string
  | {
      packaged: boolean;
      platform: NodeJS.Platform;
      executable: string;
      explicit?: string;
      development?: string;
    };

export function resolveProfilePath(input: ProfilePathInput): string | undefined {
  if (typeof input === 'string') {
    const custom = process.env.OBO_PROFILE_PATH?.trim();
    return custom ? path.resolve(custom) : input;
  }
  if (input.explicit?.trim()) return path.resolve(input.explicit.trim());
  if (!input.packaged && input.development?.trim()) return path.resolve(input.development.trim());
  const custom = process.env.OBO_PROFILE_PATH?.trim();
  if (custom) return path.resolve(custom);
  return undefined;
}
