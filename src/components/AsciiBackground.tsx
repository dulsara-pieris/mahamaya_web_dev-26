import GradientASCII from './GradientASCII';

const COLORS = ['#6e0039', '#2f2f2f', '#ff77b9', '#050003'];

export default function AsciiBackground() {
  return (
    <div className="background">
      <div className="background__ascii">
        <GradientASCII
          colors={COLORS}
          characters=" =+xX0S8#@"
          glyphOpacity={1}
          flicker={0.5}
          softness={0}
          scale={2.5}
          variation={11}
        />
      </div>
    </div>
  );
}
