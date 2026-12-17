'use client';

import Bearing3DModel from './Bearing3DModel';

// Deep groove ball bearing 3D model (kept for existing imports).
export default function DgbbModel3D(props) {
  return <Bearing3DModel type="deep-groove-ball" {...props} />;
}
