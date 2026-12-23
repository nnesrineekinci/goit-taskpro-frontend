import { Oval } from 'react-loader-spinner';
import { useSelector } from 'react-redux';
import { selectIsLoading } from '../redux/global/slice.js';

// Shown in the middle of the screen while async data is loading.
// It follows the global.isLoading flag of the redux store.
export default function Loader({ forced = false }) {
  const isLoading = useSelector(selectIsLoading);
  if (!isLoading && !forced) return null;

  return (
    <div className="loader" role="status" aria-label="Loading">
      <Oval height={70} width={70} color="var(--accent)" secondaryColor="var(--muted)" strokeWidth={4} visible />
    </div>
  );
}
