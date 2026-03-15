import type { StyleProp, ViewStyle } from 'react-native';

export type ErrorEventPayload = {
  code: string;
  message: string;
};

export type PlayerEventPayload = {};

export type ChangeEventPayload = {
  value: string;
};


export type AlivcPlayerRnModuleEvents = {
};

export type AlivcPlayerRnViewProps = {
  url?: string;
  onPrepared?: (event: { nativeEvent: PlayerEventPayload }) => void;
  onRenderingStart?: (event: { nativeEvent: PlayerEventPayload }) => void;
  onCompletion?: (event: { nativeEvent: PlayerEventPayload }) => void;
  onError?: (event: { nativeEvent: ErrorEventPayload }) => void;
  onLoad?: (event: { nativeEvent: { url?: string } }) => void;
  style?: StyleProp<ViewStyle>;

};
