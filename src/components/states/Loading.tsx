import { strings } from "../../strings";
import "./States.css";

function LoadingState() {
  return (
    <section className="state-container" role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />

      <p>{strings.states.loading}</p>
    </section>
  );
}

export default LoadingState;
