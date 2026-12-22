// Profile image with an overlapping frame. Pass `src` to use your photo.
// side: "right" (hero) or "left" (about) sets which way the frame is offset.
export default function Avatar({ src = '/profile1.webp', alt = 'Meng Chantrakboth', side = 'right' }) {
  const offset = side === 'left' ? 'before:-translate-x-[18px]' : 'before:translate-x-[18px]'

  return (
    <div className={`relative aspect-[4/5] w-[min(330px,76vw)] before:absolute before:inset-0 before:rounded-[26px] before:border-2 before:border-[rgba(139,147,255,0.55)] before:content-[''] before:-translate-y-[18px] ${offset}`}>
      <div className="relative grid h-full place-items-center overflow-hidden rounded-[26px] border border-line bg-[linear-gradient(160deg,var(--frame-grad-a),var(--frame-grad-b))] text-[5rem] font-bold text-silver shadow-soft">
        {src ? (
          <img src={src} alt={alt} width="900" height="935" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span>LK</span>
        )}
      </div>
    </div>
  )
}
