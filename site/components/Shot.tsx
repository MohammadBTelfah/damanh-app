/** A real screen from the app, inside a plain phone outline. */
export function Shot({ name, lang, alt }: { name: "estimate" | "offers" | "progress"; lang: string; alt: string }) {
  const src = (w: number) => `/screens/${name}-${lang}-${w}.webp`;
  return (
    <figure className="phone">
      <img src={src(400)} srcSet={`${src(400)} 400w, ${src(800)} 800w`} sizes="(min-width: 1024px) 300px, 260px" width={400} height={840} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}
