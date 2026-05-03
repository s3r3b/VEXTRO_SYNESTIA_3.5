import * as React from 'react';

import { SynestiaSPenViewProps } from './SynestiaSPen.types';

export default function SynestiaSPenView(props: SynestiaSPenViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
