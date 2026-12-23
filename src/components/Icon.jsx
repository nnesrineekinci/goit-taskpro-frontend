// All icons come from one sprite file (public/sprite.svg)
export default function Icon({ name, size = 16, className }) {
  return (
    <svg className={className} width={size} height={size} aria-hidden="true">
      <use href={`${import.meta.env.BASE_URL}sprite.svg#${name}`} />
    </svg>
  );
}
