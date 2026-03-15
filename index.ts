import AlivcPlayerRnModule from './src/AlivcPlayerRnModule';
import AlivcPlayerRnView from './src/AlivcPlayerRnView';

export const AliPlayer = {
  enableConsoleLog: (enable: boolean) => {
    AlivcPlayerRnModule.enableConsoleLog(enable);
  },
  setGlobalEnvironment: (env: string) => {
    AlivcPlayerRnModule.setGlobalEnvironment(env);
  }
};

export { AlivcPlayerRnView };
export * from './src/AlivcPlayerRn.types';
