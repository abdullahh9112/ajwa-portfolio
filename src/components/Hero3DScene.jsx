import { useRef } from 'react';

const Leaf = ({ size, fill }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M10 90 C10 40 40 10 90 10 C90 60 60 90 10 90Z" fill={fill} stroke="#F1F4E4" strokeWidth="3" strokeLinejoin="round" />
    <path d="M10 90 L70 30" stroke="#F1F4E4" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);
const Citrus = ({ size, fill }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M10 80 A45 45 0 0 1 90 80 Z" fill={fill} stroke="#F1F4E4" strokeWidth="3" strokeLinejoin="round" />
    <path d="M50 80 L50 40 M50 80 L22 52 M50 80 L78 52" stroke="#F1F4E4" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

export default function Hero3DScene({ sceneRef }) {
  return (
    <div className="hero-scene-wrap" aria-hidden="true">
      <div className="scene-scale">
        <div className="scene" ref={sceneRef}>
          <div className="orbit" />
          <div className="arch-body" />

          <div className="fl float" style={{ left: 60, top: 150, '--z': '80px', '--r': '-20deg' }}><Leaf size={150} fill="#7FA35E" /></div>
          <div className="fl float" style={{ right: 50, top: 230, animationDelay: '-2s', '--z': '120px', '--r': '30deg' }}><Leaf size={130} fill="#5C8A3A" /></div>
          <div className="fl float" style={{ left: 190, top: 70, animationDelay: '-1s', '--z': '150px', '--r': '-10deg' }}><Citrus size={96} fill="#B9CC8E" /></div>
          <div className="fl float bubble" style={{ left: 40, top: 60, width: 34, height: 34, animationDelay: '-3s', '--z': '60px' }} />
          <div className="fl float bubble" style={{ right: 90, bottom: 70, width: 22, height: 22, animationDelay: '-4s', '--z': '100px' }} />

          <div className="fl float" style={{ left: -40, bottom: 30, '--z': '140px' }}>
            <div className="info-card tilt"><small>FOR MUMS &amp; LITTLE ONES</small><b>Plates you’ll actually love</b></div>
          </div>
          <div className="fl float" style={{ right: -30, top: 10, animationDelay: '-2s', '--z': '160px' }}>
            <div className="info-card dark tilt"><small>AHPC LICENSED</small><b>Nutritionist · Dietitian</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}
