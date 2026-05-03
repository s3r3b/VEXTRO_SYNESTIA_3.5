import { requireNativeView } from 'expo';
import * as React from 'react';

import { SynestiaSPenViewProps } from './SynestiaSPen.types';

const NativeView: React.ComponentType<SynestiaSPenViewProps> =
  requireNativeView('SynestiaSPen');

export default function SynestiaSPenView(props: SynestiaSPenViewProps) {
  return <NativeView {...props} />;
}
