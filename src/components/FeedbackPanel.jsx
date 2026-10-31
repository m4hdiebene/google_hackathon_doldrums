import { getOutcome } from "../lib/session.mjs";
import Icon from "./Icon.jsx";

const CATEGORY_LABELS = {
  distribution: "Distribution",
  sign_error: "Sign handling",
  inverse_operation: "Inverse operation",
  arithmetic_slip: "Arithmetic",
  copying_error: "Transcription",
  other: "Algebraic rule"
};

export default function FeedbackPanel({
  state,
  focusRefs,
  onRetry,
  onPractice,
  onRevealNextHint,
  onEditFlaggedStep
}) {
  const { view, analysis, revealedHintCount = 1 } = state;
  const outcome = getOutcome(analysis);

  const availableHints =
    analysis?.hints && analysis.hints.length > 0
      ? analysis.hints
      : analysis?.hint
        ? [analysis.hint]
        : [];
  const visibleHints = availableHints.slice(0, revealedHintCount);
  const hasMoreHints = revealedHintCount < availableHints.length;

  return (
    <section
      className="card feedback-card"
      aria-labelledby="feedback-title"
      id="feedback-panel"
      aria-busy={view === "loading"}
    >
      <div className="card-heading">
        <div>
          <h2
            id="feedback-title"
            tabIndex={-1}
            ref={(node) => {
              focusRefs.current.feedback = node;
            }}
          >
            Step inspection
          </h2>
          <p>Line-by-line equivalence check.</p>
        </div>
        <span id="feedback-badge" className="small-badge">
          {
            {
              empty: "Waiting for input",
              loading: "Checking…",
              error: "Error",
              result: "Complete"
            }[view]
          }
        </span>
      </div>

      {/* Empty State */}
      <div id="feedback-empty" className="feedback-empty" hidden={view !== "empty"}>
        <div className="empty-buddy-pic" aria-hidden="true">
          <svg viewBox="0 0 180 110" width="160" height="98">
            <rect x="10" y="10" width="160" height="90" rx="22" fill="#E8F5E9" />
            <circle cx="52" cy="55" r="24" fill="#FFF3B0" stroke="#2A9D8F" strokeWidth="2.5" />
            <circle cx="45" cy="50" r="3" fill="#2B2D42" />
            <circle cx="59" cy="50" r="3" fill="#2B2D42" />
            <path d="M45 60 Q52 66 59 60" stroke="#2B2D42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <rect x="88" y="32" width="64" height="14" rx="7" fill="#FFFDF9" stroke="#81C784" strokeWidth="2" />
            <rect x="88" y="52" width="52" height="14" rx="7" fill="#FFF3CD" stroke="#F4A261" strokeWidth="2" />
            <rect x="88" y="72" width="60" height="12" rx="6" fill="#EDE7F6" />
          </svg>
        </div>
        <div className="empty-ledger-preview" aria-hidden="true">
          <div className="ledger-row is-valid">
            <span className="ledger-num">1</span>
            <code>2(x + 3) = 14</code>
            <span className="ledger-tag">✓ Great start</span>
          </div>
          <div className="ledger-row is-flagged">
            <span className="ledger-num">2</span>
            <code>2x + 3 = 14</code>
            <span className="ledger-tag">💡 Check multiplying 2 × 3</span>
          </div>
        </div>
        <h3>Ready when you are!</h3>
        <p>
          Type your steps or upload a photo on the left. We’ll celebrate what’s working and gently show you where to adjust.
        </p>
      </div>

      {/* Loading State */}
      <div id="feedback-loading" className="feedback-state" hidden={view !== "loading"}>
        <span className="loading-spinner" aria-hidden="true" />
        <h3>Checking each transition…</h3>
        <p>Verifying algebraic equivalence line by line.</p>
      </div>

      {/* Error State */}
      <div id="feedback-error" className="feedback-state" hidden={view !== "error"}>
        <span className="state-icon error-icon" aria-hidden="true">
          !
        </span>
        <h3>Could not complete check</h3>
        <p id="request-error-message">{state.requestError}</p>
        <button type="button" id="retry-button" className="button button-secondary" onClick={onRetry}>
          <Icon name="reset" />
          Retry check
        </button>
      </div>

      {/* Results State */}
      <div id="feedback-result" className="feedback-result" hidden={view !== "result"}>
        <div id="outcome-banner" className={`outcome-banner ${outcome.style}`}>
          <span id="outcome-icon" className="outcome-icon" aria-hidden="true">
            {outcome.icon}
          </span>
          <div>
            <h3 id="outcome-title">{outcome.title}</h3>
            <p id="outcome-description">{analysis?.explanation}</p>
          </div>
        </div>

        {/* Reviewed steps list */}
        <div className="reviewed-work">
          <div className="reviewed-work-header">
            <h3 className="field-kicker">Submitted lines</h3>
            {analysis?.firstIncorrectStep && (
              <button
                type="button"
                className="text-button focus-error-step-btn"
                onClick={onEditFlaggedStep}
                title="Jump to edit this line"
              >
                <Icon name="pencil" />
                <span>Edit line {analysis.firstIncorrectStep}</span>
              </button>
            )}
          </div>
          <ol id="reviewed-steps" className="reviewed-steps">
            {analysis &&
              state.submittedSteps.map((step, index) => {
                const stepNum = index + 1;
                const isFirstError = stepNum === analysis.firstIncorrectStep;
                const isAfterError =
                  Boolean(analysis.firstIncorrectStep) && stepNum > analysis.firstIncorrectStep;

                return (
                  <li
                    key={index}
                    className={
                      isFirstError
                        ? "step-needs-attention"
                        : isAfterError
                          ? "step-not-checked"
                          : "step-verified"
                    }
                  >
                    <span className="step-text">{step}</span>
                    {isFirstError && (
                      <span className="step-label">First invalid transition</span>
                    )}
                    {isAfterError && (
                      <span className="step-label step-label-muted">
                        Skipped (follows line {analysis.firstIncorrectStep})
                      </span>
                    )}
                  </li>
                );
              })}
          </ol>
        </div>

        {/* Concept tag & category pill */}
        {(analysis?.concept || analysis?.category) && (
          <div className="concept-and-category-row">
            {analysis?.concept && (
              <div id="concept-section" className="concept-section">
                <span id="concept-label" className="concept-label">
                  {analysis.concept}
                </span>
              </div>
            )}
            {analysis?.category && (
              <span className="category-pill">
                {CATEGORY_LABELS[analysis.category] || analysis.category}
              </span>
            )}
          </div>
        )}

        {/* Progressive Hints */}
        {visibleHints.length > 0 && (
          <div className="hints-container">
            {visibleHints.map((hintText, index) => (
              <div key={index} id={index === 0 ? "hint-card" : undefined} className="hint-card">
                <div>
                  <h3>{availableHints.length > 1 ? `Hint ${index + 1} of ${availableHints.length}` : "Diagnostic hint"}</h3>
                  <p id={index === 0 ? "hint-text" : undefined}>{hintText}</p>
                </div>
              </div>
            ))}

            {hasMoreHints && (
              <button
                type="button"
                className="button button-secondary next-hint-btn"
                onClick={onRevealNextHint}
              >
                <span>
                  Show hint {revealedHintCount + 1} of {availableHints.length}
                </span>
              </button>
            )}
          </div>
        )}

        {/* Correction disclosure */}
        <details
          key={state.revision}
          id="correction-details"
          className="correction-details"
          hidden={!analysis?.workedCorrection?.length}
        >
          <summary>
            View full reference derivation <Icon name="chevron" />
          </summary>
          <ol id="correction-steps" className="correction-steps">
            {analysis?.workedCorrection?.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </details>

        {/* Practice link */}
        <a
          id="practice-link"
          className="practice-link"
          href="#practice-card"
          hidden={!analysis?.practice}
          onClick={onPractice}
        >
          Try follow-up practice problem <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
