type Props = { nome: string; larguras: readonly [number, number]; alt: string; sizes: string; className?: string; posicao?: string };

const conjunto = (nome: string, larguras: readonly number[], ext: string) => larguras.map((w) => `/img/${nome}-${w}.${ext} ${w}w`).join(', ');

/** Foto em AVIF (com WebP de reserva), duas larguras, carregada só quando se aproxima da tela. */
export function Foto({ nome, larguras, alt, sizes, className = '', posicao }: Props) {
  return (
    <picture>
      <source type="image/avif" srcSet={conjunto(nome, larguras, 'avif')} sizes={sizes} />
      <img
        src={`/img/${nome}-${larguras[1]}.webp`}
        srcSet={conjunto(nome, larguras, 'webp')}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`foto h-full w-full object-cover ${className}`}
        style={posicao ? { objectPosition: posicao } : undefined}
      />
    </picture>
  );
}
