import arafah from '@/assets/hajj/arafah.webp';
import haram from '@/assets/hajj/haram.webp';
import mina from '@/assets/hajj/mina.webp';
import minaDay from '@/assets/hajj/mina-day.webp';
import miqat from '@/assets/hajj/miqat.webp';
import type { Scene } from '@/lib/hajj';

// The app's own drawings. Each stands at the foot of its sky and fades into it.
const SKIES: Record<Scene, { sky: string; image?: string; width?: string }> = {
  haram: { sky: 'linear-gradient(#0A1233, #192444 45%, #1D2441)', image: haram },
  arafah: { sky: 'linear-gradient(#1B2459, #5B4468 40%, #A06A6C 62%, #C98A62 80%, #694632 81%)', image: arafah, width: '165%' },
  mina: { sky: 'linear-gradient(#1A2250, #4C4377 40%, #866885)', image: mina },
  'mina-day': { sky: 'linear-gradient(#1F5C94, #4883BA 60%)', image: minaDay },
  miqat: { sky: 'linear-gradient(#1C2450, #57456B 45%, #896473 70%, #251F48 90%)', image: miqat, width: '170%' },
  muzdalifah: { sky: 'linear-gradient(#050A1E, #101C4A 60%, #24346F 80%)' },
};

const STARS = [[8, 12], [17, 30], [25, 9], [33, 42], [41, 20], [52, 36], [58, 8], [67, 26], [74, 44], [81, 14], [90, 33], [95, 7], [12, 50], [63, 52], [46, 55], [86, 55]];

const HajjScene = ({ scene }: { scene: Scene }) => {
  const { sky, image, width = '100%' } = SKIES[scene];
  return (
    <div aria-hidden="true" className="absolute inset-0" style={{ background: sky }}>
      {image ? (
        <img
          src={image}
          alt=""
          className="absolute bottom-0 left-1/2 h-auto max-w-none -translate-x-1/2 [mask-image:linear-gradient(transparent,#000_14%)]"
          style={{ width }}
        />
      ) : (
        <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          {STARS.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 0.25 : 0.42} fill="#FFF1C9" opacity={i % 2 ? 0.9 : 0.6} />)}
          <path d="M0 62C12 50 22 52 32 59 44 46 58 46 68 58 78 51 90 51 100 60V80H0Z" fill="#141F4C" />
          <path d="M0 70C20 62 40 65 52 70 68 61 86 62 100 69V80H0Z" fill="#0B1433" />
          {[6, 13, 19, 27, 34, 38, 45, 51, 57, 62, 70, 76, 83, 88, 94].map((x, i) => <circle key={x} cx={x} cy={72 + ((i * 5) % 6)} r=".55" fill="#F5C978" />)}
        </svg>
      )}
    </div>
  );
};

export default HajjScene;
