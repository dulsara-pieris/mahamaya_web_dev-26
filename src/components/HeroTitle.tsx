import TechText from './TechText';

type HeroTitleProps = {
  text: string;
  className?: string;
  fontWeight?: number;
};

export default function HeroTitle({ text, className, fontWeight = 100 }: HeroTitleProps) {
  return (
    <div className="hero__title">
       <TechText
         className={className}
        text={text}
        fontFamily="Halftone"
        fontWeight={fontWeight}
         specks={50}
        color="#fff"
      />
    </div>
  );
}
