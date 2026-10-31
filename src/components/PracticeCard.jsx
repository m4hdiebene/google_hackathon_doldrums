import Icon from "./Icon.jsx";

export default function PracticeCard({ state, focusRefs, onSelect, onSubmit, onReset }) {
  const practice = state.analysis?.practice;
  const answered = state.practiceStatus !== "unanswered";
  const correct = state.practiceStatus === "correct";
  const description = practice
    ? "Apply the same algebraic rule to an independent problem."
    : state.analysis
      ? "Revise your steps above and re-run the check to unlock a follow-up exercise."
      : "A targeted verification problem will appear here after your derivation is checked.";
  return (
    <section className="card practice-card" id="practice-card" aria-labelledby="practice-title">
      <div className="practice-intro">
        <div>
          <p className="field-kicker">Follow-up verification</p>
          <h2 id="practice-title" tabIndex={-1} ref={(node) => { focusRefs.current.practice = node; }}>
            Practice problem
          </h2>
          <p id="practice-description">{description}</p>
        </div>
      </div>
      <div id="practice-locked" className="practice-locked" hidden={Boolean(practice)}>
        <span>Complete a step check above to generate</span>
      </div>
      <form id="practice-form" className="practice-form" hidden={!practice} onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
        <fieldset id="practice-fieldset" disabled={answered}>
          <legend id="practice-question">{practice?.question}</legend>
          <div id="practice-options" className="practice-options">
            {practice?.options.map((option, index) => (
              <label key={option.id} className="practice-option">
                <input
                  type="radio"
                  name="practice-answer"
                  id={`practice-option-${index}`}
                  value={option.id}
                  ref={index === 0 ? (node) => { focusRefs.current.firstOption = node; } : undefined}
                  checked={state.selectedAnswer === option.id}
                  onChange={() => onSelect(option.id)}
                />
                <span>{option.text}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="practice-actions">
          <button type="submit" id="check-answer-button" className="button button-primary" disabled={!state.selectedAnswer} hidden={correct}>
            {state.practiceStatus === "incorrect" ? "Select another option" : <>Verify answer <Icon name="arrow" /></>}
          </button>
          <button type="button" id="practice-reset-button" className="text-button" hidden={!correct} onClick={onReset} ref={(node) => { focusRefs.current.practiceReset = node; }}>
            New problem <Icon name="arrow" />
          </button>
        </div>
        <div id="practice-feedback" className={`practice-feedback${correct ? " is-success" : ""}`} role="status" aria-live="polite" aria-atomic="true" hidden={!answered}>
          <h3 id="practice-feedback-title">{answered ? (correct ? "Correct" : "Incorrect") : ""}</h3>
          <p id="practice-feedback-text">{answered ? practice?.explanation : ""}</p>
        </div>
      </form>
    </section>
  );
}
