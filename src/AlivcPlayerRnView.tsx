import { requireNativeView } from 'expo';
import { forwardRef, useRef, useImperativeHandle } from 'react';

import { AlivcPlayerRnViewProps } from './AlivcPlayerRn.types';


const NativeView = requireNativeView<AlivcPlayerRnViewProps>('AlivcPlayerRn');

export type AlivcPlayerRnViewRef = {
  start: () => void;
  pause: () => void;
  stop: () => void;
  release: () => void;
};

const AlivcPlayerRnView = forwardRef<AlivcPlayerRnViewRef, AlivcPlayerRnViewProps>(
  (props, ref) => {
    const nativeRef = useRef(null);

    useImperativeHandle(ref, () => ({

      start: () => {
        // @ts-ignore
        nativeRef.current?.start();
      },
      pause: () => {
        // @ts-ignore
        nativeRef.current?.pause();
      },
      stop: () => {
        // @ts-ignore
        nativeRef.current?.stop();
      },
      release: () => {
        // @ts-ignore
        nativeRef.current?.release();
      },
    }));

    // @ts-expect-error: NativeView is missing ref in its props but it works at runtime
    return <NativeView ref={nativeRef} {...props} />;

  }
);

export default AlivcPlayerRnView;
