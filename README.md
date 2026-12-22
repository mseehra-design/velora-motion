# Velora Motion

An early-stage collection of deterministic, composable motion primitives for React and Remotion. Build expressive titles, wipes, translucent panels and animated gradient backgrounds without rewriting the same animation math for every composition.

## Try it locally

Requires Node.js 22.13+.

```sh
git clone https://github.com/mseehra-design/velora-motion.git
cd velora-motion
npm ci
npm run dev
```

Open the address printed by Vite. The playground includes a scrubbable Remotion player, editable headline, three animation modes and three color palettes.

## Use the components

This project currently distributes source code, not an npm release. Copy the `src/` directory into a compatible Remotion project and install matching versions of React and Remotion. Then import components from your copied directory:

```tsx
import {AbsoluteFill} from 'remotion';
import {GradientField, GlassPanel, WordReveal} from './velora-motion';

export function Title() {
  return (
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', color:'white'}}>
      <GradientField period={8} />
      <GlassPanel style={{position:'relative'}}>
        <WordReveal text="Make every frame count." style={{fontSize:64}} />
      </GlassPanel>
    </AbsoluteFill>
  );
}
```

All animated components must be rendered within a Remotion composition or Player. Times are in frames unless stated otherwise.

## Components

| Component | Purpose | Options |
| --- | --- | --- |
| Reveal | Fade and translate content | start, duration, distance |
| WordReveal | Stagger words independently | text, start, duration, stagger, distance |
| Wipe | Directional clip reveal | start, duration, direction |
| GradientField | Loopable ambient background | colors (3), period (seconds) |
| GlassPanel | Translucent static container | children, style |

All five accept a style override. Timing helpers are separately available from `src/timing.ts` and do not require React.

## Development

```sh
npm ci
npm test
npm run typecheck
npm run build
```

Tests cover timing bounds, easing monotonicity, interpolation, staggering, and invalid input rejection. Components use the current composition frame rather than timers, which keeps scrubbing deterministic.

## Project status

Initial 0.1.0 source release. This is an independent project, not affiliated with Remotion. No npm publication, adoption statistics or hosted demo are claimed. The React playground is provided for local use. Future work may include image-based transitions, more composition examples, visual regression testing and a packaged distribution.

Contributions and reproducible issue reports are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT for the original Velora Motion code. Third-party dependencies, including Remotion, remain subject to their own license terms. Review those terms for your intended use.
