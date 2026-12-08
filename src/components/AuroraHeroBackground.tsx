import React from 'react';

export const AuroraHeroBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      style={{
        maskImage: 'radial-gradient(ellipse 95% 75% at 50% 35%, black 45%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 95% 75% at 50% 35%, black 45%, transparent 100%)',
      }}
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-5%,rgba(99,102,241,0.11),transparent_75%)]"
      />

      <div
        className="absolute -top-[8%] sm:-top-[10%] lg:-top-[12%] left-[5%] sm:left-[18%] lg:left-auto lg:right-[2%] w-[420px] sm:w-[560px] lg:w-[680px] h-[420px] sm:h-[540px] lg:h-[620px] rounded-full blur-[85px] sm:blur-[110px] lg:blur-[140px] opacity-60
        bg-gradient-to-tr from-indigo-600/[0.18] via-violet-600/[0.14] to-slate-600/10"
      />

      <div
        className="absolute top-[20%] sm:top-[12%] lg:top-[8%] -left-[20%] sm:-left-[10%] lg:-left-[4%] w-[380px] sm:w-[500px] lg:w-[620px] h-[380px] sm:h-[480px] lg:h-[540px] rounded-full blur-[80px] sm:blur-[105px] lg:blur-[130px] opacity-50
        bg-gradient-to-br from-slate-700/[0.16] via-indigo-600/[0.14] to-violet-700/[0.08]"
      />

      <div
        className="absolute top-[45%] sm:top-[35%] lg:top-[30%] left-[8%] sm:left-[20%] lg:left-[32%] w-[320px] sm:w-[440px] lg:w-[520px] h-[300px] sm:h-[380px] lg:h-[420px] rounded-full blur-[75px] sm:blur-[100px] lg:blur-[120px] opacity-45
        bg-gradient-to-r from-violet-600/[0.12] via-indigo-600/[0.12] to-blue-600/[0.08]"
      />

      <div
        className="hidden lg:block absolute top-[18%] right-[8%] lg:right-[14%] w-[240px] sm:w-[300px] h-[240px] sm:h-[300px] rounded-full bg-indigo-400/[0.14] blur-[60px]"
      />
    </div>
  );
};
