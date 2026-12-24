import Faulty from '../components/Fauly';
import HeroTitle from '../components/HeroTitle';
import Topography from '../components/Topography';

function Buy() {
  return (
    <>
      <Faulty />
      <div className="hero">
        <HeroTitle text="Buy" className="main-text" />
      </div>
    <div className='waitlist-box'>
        <div className="bg-wait">
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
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

        <div className="form-wait">
            <h1>Be first to know</h1>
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
                <button type='submit'>Join Waitlist</button>
            </form>
        </div>
    </div>
    </>
  );
}

export default Buy;
