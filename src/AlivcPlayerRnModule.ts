import { NativeModule, requireNativeModule } from 'expo';

import { AlivcPlayerRnModuleEvents } from './AlivcPlayerRn.types';

declare class AlivcPlayerRnModule extends NativeModule<AlivcPlayerRnModuleEvents> {
  enableConsoleLog(enable: boolean): void;
  setGlobalEnvironment(env: string): void;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<AlivcPlayerRnModule>('AlivcPlayerRn');
