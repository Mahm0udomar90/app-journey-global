import { Lantern } from '@/components/SeasonArt';

const BULBS = [[18, 13], [54, 28], [90, 36], [126, 37], [162, 30], [198, 15]];
const COLORS = ['#FFD66B', '#FF8A5C', '#7FE0C3', '#FFD66B', '#FF9FB2', '#8FC7FF'];
const GLASS = ['#D8433A', '#1F9E86', '#E09A1C', '#4C6FD8'];

/** Festive lights under the menu and lanterns at both sides, on every page during Ramadan */
const RamadanDecor = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[72px] z-10 h-64 overflow-hidden" dir="ltr">
    <div className="absolute left-1/2 top-0 flex -translate-x-1/2">
      {[...Array(12)].map((_, tile) => (
        <svg key={tile} viewBox="0 0 216 48" className="h-8 w-36 shrink-0 sm:h-12 sm:w-[216px]">
          <path d="M0 0Q108 76 216 0" fill="none" stroke="#D9B24A" strokeOpacity=".55" strokeWidth="1.2" />
          {BULBS.map(([x, y], i) => (
            <g key={x} className="season-bulb" style={{ animationDelay: `${((tile * 6 + i) % 5) * 0.45}s` }}>
              <circle cx={x} cy={y + 5} r="8" fill={COLORS[(i + tile) % 6]} opacity=".22" />
              <circle cx={x} cy={y + 5} r="3.2" fill={COLORS[(i + tile) % 6]} />
            </g>
          ))}
        </svg>
      ))}
    </div>
    <Lantern glass={GLASS[0]} chain={26} className="absolute left-1 top-0 w-8 sm:left-6 sm:w-14 xl:left-10 xl:w-16" />
    <Lantern glass={GLASS[1]} chain={60} className="absolute left-32 top-0 hidden w-11 xl:block" />
    <Lantern glass={GLASS[2]} chain={26} className="absolute right-1 top-0 w-8 sm:right-6 sm:w-14 xl:right-10 xl:w-16" />
    <Lantern glass={GLASS[3]} chain={60} className="absolute right-32 top-0 hidden w-11 xl:block" />
  </div>
);

export default RamadanDecor;
