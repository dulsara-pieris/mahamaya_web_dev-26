import FaultyTerminal from "./FaultyTerminal";

export default function Faulty() {
  return (
    <div className="background">
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
        <FaultyTerminal
            tint="#3b123f"
            glyphs="blocks"
            scale={1.5}
            digitSize={1.2}
            timeScale={0.5}
            brightness={0.75}
            glow={0.5}
            persistence={0.5}
            mouseStrength={0.5}
            mouseGlow={0.6}
            curvature={0.1}
            vignette={0.25}
            clickEffect="glitch"
            scramble={0.5}
            scanlineIntensity={0.5}
            glitchAmount={1}
            flickerAmount={1}
            noiseAmp={1}
            chromaticAberration={0}
            mouseReact
            pageLoadAnimation
            pause={false}
            lightMode={false}
        />
        </div>
      </div>
  );
}
