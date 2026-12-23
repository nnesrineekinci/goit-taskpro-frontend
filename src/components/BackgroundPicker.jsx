import { BACKGROUNDS } from '../utils/constants.js';
import Icon from './Icon.jsx';

const base = import.meta.env.BASE_URL;

// Radio buttons: "no background" + 15 small pictures
export default function BackgroundPicker({ value, onChange, name = 'background' }) {
  return (
    <fieldset className="picker">
      <legend className="picker__legend">Background</legend>
      <div className="picker__list">
        {['none', ...BACKGROUNDS].map((id) => (
          <label className="picker__item" key={id}>
            <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} />
            <span className="picker__box">
              {id === 'none' ? (
                <Icon name="icon-image-off" size={14} />
              ) : (
                <img
                  src={`${base}backgrounds/${id}-thumb.webp`}
                  srcSet={`${base}backgrounds/${id}-thumb.webp 1x, ${base}backgrounds/${id}-thumb@2x.webp 2x`}
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                />
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
