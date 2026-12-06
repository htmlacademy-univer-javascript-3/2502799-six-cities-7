import './spinner.css';

function Spinner(): JSX.Element {
  return (
    <div className="spinner-overlay">
      <div className="spinner" aria-label="Loading"></div>
      <p className="spinner-text">Loading offers...</p>
    </div>
  );
}

export default Spinner;
