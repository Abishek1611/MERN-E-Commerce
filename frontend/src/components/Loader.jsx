const Loader = ({ full = false }) => (
  <div className={full ? 'loader-wrap full' : 'loader-wrap'}>
    <div className="spinner" aria-label="Loading" />
  </div>
);

export default Loader;
