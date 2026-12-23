const base = import.meta.env.BASE_URL;

// Background picture of the board. The browser loads only the file that fits
// the screen: mobile, tablet or desktop, in 1x or 2x (retina).
export default function BoardBackground({ background }) {
  if (!background || background === 'none') return null;
  const file = (size, scale = '') => `${base}backgrounds/${background}-${size}${scale}.webp`;

  return (
    <picture className="screens__bg">
      <source media="(min-width: 1440px)" srcSet={`${file('desktop')} 1x, ${file('desktop', '@2x')} 2x`} />
      <source media="(min-width: 768px)" srcSet={`${file('tablet')} 1x, ${file('tablet', '@2x')} 2x`} />
      <img src={file('mobile')} srcSet={`${file('mobile')} 1x, ${file('mobile', '@2x')} 2x`} alt="" decoding="async" />
    </picture>
  );
}
