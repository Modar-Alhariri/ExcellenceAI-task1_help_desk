import { strings } from "../../strings";
import "./States.css";

function EmptyState() {
  return (
    <section className="state-container">
      <h2>{strings.states.emptyTitle}</h2>

      <p>{strings.states.noTickets}</p>
    </section>
  );
}

export default EmptyState;
