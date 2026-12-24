import AsciiBackground from '../components/AsciiBackground';
import HeroTitle from '../components/HeroTitle';
import PhoneRevealModel from '../components/phone-reveal';
import { Preload } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import Topography from '../components/Topography';

function About() {
    return (
        <>
            <AsciiBackground />
            <div className="hero">
                <HeroTitle text="About US" className="main-text" />
                <p className="warning">WARNING: Only for Computer Nerds</p>
                {/* criminals choice too LOL */}
            </div>
            <div className="why">
                <h1>Why Open One</h1>
                <p>We don't have all answers but you do<br />
                    Open firmware, Open Hardware, Say no to Bloatware
                </p>
                <div className="why__canvas">
                    <Canvas camera={{ position: [0, 0, -0.5], fov: 50 }}>
                        <PhoneRevealModel />
                        <Preload all />
                    </Canvas>
                    <HeroTitle
                        text="100% your choice"
                        className="behind-3D-reveal"
                        fontWeight={300}
                    />
                </div>
            </div>
            <div className="contri">
                <div className="bg">
                    <div>
                            <Topography
                                color="#4f7cff"
                                lineCount={22}
                                lineWidth={1.2}
                                elevation={1}
                                foreground={0.2}
                                tilt={32}
                                speed={0.25}
                                direction="forward"
                                glow={0.6}
                                depthOfField={0.4}
                                fog={0.35}
                                hoverEffect="lift"
                                clickEffect="pulse"
                                majorLines
                                scale={1}
                                detail={0.35}
                                morph={0.2}
                                brightness={1}
                                markers="none"
                                glitch={0}
                                opacity={1}
                                mouseInteraction
                                mouseRadius={1}
                                mouseStrength={0.6}
                                trail={0.3}
                                parallax={0.5}
                                intro
                                lightMode={false}
                            />
                        </div>
                </div>
                <div className="not-bg">
                    <h1>200 success - dev found</h1>
                    <h1>Do you have something to add?</h1>
                    <form>
                        <label htmlFor="wait-name">Your Name</label>
                        <br />
                        <input type="text" placeholder='John Doe' />
                        <br />
                        <br />
                        <label htmlFor="wait-email">Your Email</label>
                        <br />
                        <input type='email' placeholder='you@example.com'/>
                        <br />
                        <br />
                        <label htmlFor='what-to-do'>What you can add?</label>
                        <br />
                        <textarea id='what-to-do' />
                        <br />
                        <br />
                        <button type='submit'>Help dev</button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default About;