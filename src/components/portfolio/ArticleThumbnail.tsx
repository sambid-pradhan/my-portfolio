import Image from "next/image";

type ArticleThumbnailProps = {
  title: string;
  tag?: string;
  src?: string;
  alt?: string;
  className?: string;
};

const CATEGORY_TONES = ["tangerine", "lilac", "mint", "plum"] as const;

function getCategoryTone(tag?: string) {
  if (!tag) return "plum";
  const value = [...tag].reduce((total, character) => total + character.charCodeAt(0), 0);
  return CATEGORY_TONES[value % CATEGORY_TONES.length];
}

export function ArticleThumbnail({ title, tag, src, alt, className }: ArticleThumbnailProps) {
  const classes = ["article-thumbnail", className].filter(Boolean).join(" ");

  if (src) {
    return (
      <div className={`${classes} article-thumbnail--image`}>
        <Image src={src} alt={alt ?? title} fill sizes="(max-width: 760px) 100vw, 40vw" />
      </div>
    );
  }

  const tone = getCategoryTone(tag);

  return (
    <div className={`${classes} article-thumbnail--${tone}`} aria-hidden="true">
      <span className="article-thumbnail__sheet" />
      <span className="article-thumbnail__pin" />
      <span className="article-thumbnail__line article-thumbnail__line--one" />
      <span className="article-thumbnail__line article-thumbnail__line--two" />
      <span className="article-thumbnail__spark article-thumbnail__spark--one" />
      <span className="article-thumbnail__spark article-thumbnail__spark--two" />
    </div>
  );
}
