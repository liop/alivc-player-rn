import { AlivcPlayerRnViewProps } from './AlivcPlayerRn.types';


export default function AlivcPlayerRnView(props: AlivcPlayerRnViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad?.({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}

