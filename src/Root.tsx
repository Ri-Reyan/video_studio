import React from 'react';
import { Composition } from 'remotion';
import { EditorialKineticVideo } from './compositions/EditorialKineticVideo';
import { EPISODE_01_CONFIG } from './data/ep01';
import { EPISODE_02_CONFIG } from './data/ep02.template';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Episode 01: Final Production Master Archive */}
      <Composition
        id="Episode01"
        component={EditorialKineticVideo}
        durationInFrames={EPISODE_01_CONFIG.durationInFrames}
        fps={EPISODE_01_CONFIG.fps}
        width={EPISODE_01_CONFIG.width}
        height={EPISODE_01_CONFIG.height}
        defaultProps={{
          config: EPISODE_01_CONFIG,
        }}
      />

      {/* Episode 01 Backwards-Compatible Alias */}
      <Composition
        id="Episode01Editorial"
        component={EditorialKineticVideo}
        durationInFrames={EPISODE_01_CONFIG.durationInFrames}
        fps={EPISODE_01_CONFIG.fps}
        width={EPISODE_01_CONFIG.width}
        height={EPISODE_01_CONFIG.height}
        defaultProps={{
          config: EPISODE_01_CONFIG,
        }}
      />

      {/* Episode 02: Plug-and-Play Template Scaffold */}
      <Composition
        id="Episode02"
        component={EditorialKineticVideo}
        durationInFrames={EPISODE_02_CONFIG.durationInFrames}
        fps={EPISODE_02_CONFIG.fps}
        width={EPISODE_02_CONFIG.width}
        height={EPISODE_02_CONFIG.height}
        defaultProps={{
          config: EPISODE_02_CONFIG,
        }}
      />
    </>
  );
};
