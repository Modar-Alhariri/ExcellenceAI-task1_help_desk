import { strings } from "../../strings";
import "./States.css";

interface ErrorStateProps {
  onRetry: () => void;
}

function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <section className="state-container" role="alert">
      <p className="state-error-message">{strings.states.error}</p>

      <button type="button" className="state-retry-button" onClick={onRetry}>
        {strings.states.retry}
      </button>
    </section>
  );
}

export default ErrorState;
