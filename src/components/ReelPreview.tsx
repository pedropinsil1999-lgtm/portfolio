/**
 * A few silent seconds of a real piece, framed like a phone screen.
 * An animated image, not a <video>: browsers (Opera, Edge) lay their own
 * pop-out and skip buttons over any playing video, and those never belong
 * on a preview. People who asked for less motion get the still.
 */
export default function ReelPreview({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <div className="group/preview relative aspect-[9/16] w-[min(30vw,13rem,56cqh)] overflow-hidden rounded-[1.4rem] border border-branco/15 bg-preto shadow-[0_24px_50px_-20px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-[var(--ease-cine)] group-hover/preview:-translate-y-1 xl:w-[min(14vw,13rem,56cqh)]">
      <picture>
        <source srcSet={poster} media="(prefers-reduced-motion: reduce)" />
        <img
          src={src}
          alt={label}
          decoding="async"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ background: `center / cover url(${poster})` }}
        />
      </picture>
    </div>
  );
}
