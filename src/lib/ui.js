// Shared Tailwind class compositions.

export const container =
  'mx-auto w-[min(1140px,100%-40px)] max-[760px]:w-[min(100%-32px,1140px)] max-[400px]:w-[calc(100%-28px)]'

export const section = 'py-24 max-[760px]:py-[68px]'

export const grad =
  'bg-[linear-gradient(110deg,var(--black)_0%,var(--accent)_55%,var(--accent-2)_100%)] bg-clip-text text-transparent'

export const badge =
  'inline-flex items-center gap-2 rounded-full border border-line bg-glass px-4 py-2 font-mono text-[0.8rem] font-medium tracking-[0.12em] text-muted backdrop-blur-md'

export const btn =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-7 py-3.5 font-mono text-[0.85rem] font-medium tracking-[0.05em] transition-[box-shadow,background,color,transform,border-color] duration-300 max-[760px]:px-[22px] max-[400px]:px-[18px] max-[400px]:py-3 max-[400px]:text-[0.78rem]'

export const btnPrimary = `${btn} border-transparent bg-[linear-gradient(135deg,#b7c0ff,var(--accent)_45%,var(--accent-2))] font-semibold text-[#07070b] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-12px_rgba(139,147,255,0.7)]`

export const btnGhost = `${btn} border-line-strong bg-glass backdrop-blur-md hover:border-accent hover:bg-glass-strong hover:text-ink`

export const btnRow = 'my-7 flex flex-wrap gap-3.5 max-[400px]:gap-2.5'
