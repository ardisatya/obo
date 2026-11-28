import path from 'node:path';
import {describe, expect, it} from 'vitest';
import {resolveProfilePath} from '../electron/profile-path';

describe('Obo data directory',()=>{
  const install=path.resolve('Installations','Obo');
  const options={packaged:true, platform:'win32' as const, executable:path.join(install,'Obo.exe'), explicit:'', development:''};

  it('uses a dedicated subdirectory beside the Windows executable',()=>{
    expect(resolveProfilePath(options)).toBe(path.join(install,'OboData'));
    expect(resolveProfilePath({...options,executable:path.resolve('Another','Obo.exe')})).toBe(path.resolve('Another','OboData'));
  });

  it('accepts a command-line profile and ignores the development override in packaged builds',()=>{
    expect(resolveProfilePath({...options,explicit:'Test Profile',development:'dev'})).toBe(path.resolve('Test Profile'));
    expect(resolveProfilePath({...options,development:'dev'})).toBe(path.join(install,'OboData'));
  });

  it('keeps development and other platforms on their existing defaults unless overridden',()=>{
    expect(resolveProfilePath({...options,packaged:false})).toBeUndefined();
    expect(resolveProfilePath({...options,platform:'linux'})).toBeUndefined();
    expect(resolveProfilePath({...options,packaged:false,development:'dev',explicit:'explicit'})).toBe(path.resolve('dev'));
  });
});
