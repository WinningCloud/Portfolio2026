

import React from 'react';

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
    <path d="M1 0h2v1h1v1h1V1h1V0h2v1h1v2H8v1H7v1H6v1H5v1H4V6H3V5H2V4H1V3H0V1h1V0z" fill="#000" />
    <path d="M1 1h2v1h1v1h1V2h1V1h2v2H8v1H7v1H6v1H5v1H4V5H3V4H2V3H1V1z" fill="#DA0000" />
    <path d="M1 1h1v1H1V1z M2 1h1v1H2V1z M1 2h1v1H1V2z" fill="#ff7575" />
  </svg>
);
const HungerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
    <path fill="#000000" d="M2 0h2v1h-2zM1 1h1v1h-1zM4 1h1v1h-1zM0 2h1v1h-1zM5 2h1v1h-1zM0 3h1v1h-1zM6 3h1v1h-1zM1 4h1v1h-1zM6 4h1v1h-1zM2 5h1v1h-1zM6 5h1v1h-1zM3 6h3v1h-3zM7 6h2v1h-2zM6 7h1v1h-1zM8 7h1v1h-1zM6 8h2v1h-2z" />
    <path fill="#CF3736" d="M2 1h1v1h-1zM1 2h1v1h-1z" />
    <path fill="#B61C1C" d="M3 1h1v1h-1zM1 3h1v1h-1z" />
    <path fill="#FF8A80" d="M2 2h1v1h-1z" />
    <path fill="#D50100" d="M3 2h1v1h-1zM2 3h1v1h-1z" />
    <path fill="#B67000" d="M4 2h1v1h-1zM3 3h1v1h-1zM5 3h1v1h-1z" />
    <path fill="#9C6900" d="M4 3h1v1h-1zM4 4h2v1h-2z" />
    <path fill="#684600" d="M2 4h1v1h-1zM3 5h1v1h-1z" />
    <path fill="#855900" d="M3 4h1v1h-1zM4 5h2v1h-2z" />
    <path fill="#FFFFFF" d="M6 6h1v1h-1zM7 7h1v1h-1zM8 8h1v1h-1z" />
  </svg>
);

const MinecraftHUD = () => {
  return (
    <div className="w-full flex flex-col gap-1 mb-[2px]">
      <div className="flex justify-between items-end px-1 w-full hidden md:flex">
        {/* Hearts Row */}
        <div className="flex gap-[1px]">
          {Array(10).fill(0).map((_, i) => <HeartIcon key={`heart-${i}`} />)}
        </div>

        {/* Hunger Row */}
        <div className="flex gap-[1px]">
          {Array(10).fill(0).map((_, i) => <HungerIcon key={`hunger-${i}`} />)}
        </div>
      </div>

      {/* XP Bar */}
      <div className="w-full h-[5px] bg-[#222222] border-t-2 border-b-6 border-[#111] relative">
        <div className="absolute top-0 left-0 bottom-0 bg-[#80FF20] w-[68%] border-t border-[#B3FF66]"></div>
      </div>
    </div>
  );
};

export default MinecraftHUD;
