import React from 'react';
import { CoralSquiggle } from '../components/KuroMascot';

export const LearnPathView: React.FC = () => {
  return (
    <div className="home-showcase">
      <video
        src="./cats/kuro-home.mp4"
        poster="./cats/kuro-home.jpg"
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        className="home-poster"
        style={{ pointerEvents: 'none' }}
        aria-label="Animated Kuro the black cat"
      />

      <div className="home-title-block">
        <span className="badge badge-primary">黒ねこ · KURO NIPPON</span>
        <h1
          style={{
            margin: 0,
            fontSize: 'clamp(36px, 5vw, 54px)',
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: '-0.03em'
          }}
        >
          Learn Japanese
          <br />
          with Kuro
        </h1>
        <div className="jp" style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>
          くろと楽しく日本語を学ぼう
        </div>
        <CoralSquiggle />
      </div>
    </div>
  );
};
