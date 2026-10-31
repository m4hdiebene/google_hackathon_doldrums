import { EXAMPLES, LIMITS, splitSteps } from "../lib/review.mjs";
import Icon from "./Icon.jsx";
import ImageInput from "./ImageInput.jsx";
import TranscriptConfirm from "./TranscriptConfirm.jsx";

const symbols = {
  distribution: "2(x + 3) = 14",
  "negative-signs": "−3(x − 2) = 12",
  balancing: "4x + 5 = 21"
};

export default function AttemptForm({
  state,
  focusRefs,
  onChange,
  onExample,
  onReset,
  onSubmit,
  onSetInputMode,
  onImagePrepared,
  onImageRotated,
  onImageRemoved,
  onTranscribe,
  onConfirmAndReview,
  onSwitchToTyped,
  onTranscriptEdit
}) {
  const loading = state.view === "loading";

  if (state.isConfirmingTranscript && state.transcript) {
    return (
      <section className="card attempt-card attempt-card-confirm" aria-labelledby="attempt-title">
        <div className="card-heading">
          <div>
            <h2 id="attempt-title">Verify transcribed lines</h2>
            <p>Check the extracted text against your photo before running step analysis.</p>
          </div>
          <button
            type="button"
            id="reset-button"
            className="text-button reset-button"
            aria-label="Clear workspace"
            onClick={onReset}
          >
            <Icon name="reset" />
            <span>Clear</span>
          </button>
        </div>

        <TranscriptConfirm
          imageState={state.imageState}
          transcript={state.transcript}
          focusRefs={focusRefs}
          onDraftChange={onTranscriptEdit}
          onConfirmAndReview={onConfirmAndReview}
          onSwitchToTyped={onSwitchToTyped}
          onRetakePhoto={onImageRemoved}
          isReviewing={loading}
          reviewError={state.view === "error" ? state.requestError : null}
        />
      </section>
    );
  }

  return (
    <section className="card attempt-card" aria-labelledby="attempt-title">
      <div className="card-heading">
        <div>
          <h2 id="attempt-title">Worksheet</h2>
          <p>Enter a linear equation and each line of your derivation.</p>
        </div>
        <button
          type="button"
          id="reset-button"
          className="text-button reset-button"
          aria-label="Clear workspace"
          onClick={onReset}
        >
          <Icon name="reset" />
          <span>Clear</span>
        </button>
      </div>

      {/* Segmented input mode selector */}
      <div className="input-mode-tabs" role="tablist" aria-label="Input method">
        <button
          type="button"
          role="tab"
          id="mode-tab-typed"
          aria-selected={state.inputMode === "typed"}
          className={`mode-tab ${state.inputMode === "typed" ? "is-active" : ""}`}
          onClick={() => onSetInputMode("typed")}
        >
          <Icon name="pencil" />
          <span>Type lines</span>
        </button>
        <button
          type="button"
          role="tab"
          id="mode-tab-upload"
          aria-selected={state.inputMode === "upload"}
          className={`mode-tab ${state.inputMode === "upload" ? "is-active" : ""}`}
          onClick={() => onSetInputMode("upload")}
        >
          <Icon name="upload" />
          <span>Upload image</span>
        </button>
        <button
          type="button"
          role="tab"
          id="mode-tab-camera"
          aria-selected={state.inputMode === "camera"}
          className={`mode-tab ${state.inputMode === "camera" ? "is-active" : ""}`}
          onClick={() => onSetInputMode("camera")}
        >
          <Icon name="camera" />
          <span>Camera</span>
        </button>
      </div>

      {state.inputMode !== "typed" ? (
        <ImageInput
          inputMode={state.inputMode}
          onSetInputMode={onSetInputMode}
          imageState={state.imageState}
          onImagePrepared={onImagePrepared}
          onImageRotated={onImageRotated}
          onImageRemoved={onImageRemoved}
          onTranscribe={onTranscribe}
          isTranscribing={state.isTranscribing}
          transcriptionError={state.transcriptionError}
          typedProblem={state.problem}
          onTypedProblemChange={(val) => onChange("problem", val)}
        />
      ) : (
        <>
          <div className="examples">
            <span className="field-kicker">Load sample</span>
            <div className="example-chips" role="group" aria-label="Load sample problem">
              {Object.entries(EXAMPLES).map(([name, example]) => (
                <button
                  key={name}
                  type="button"
                  className="example-chip"
                  data-example={name}
                  aria-pressed={state.selectedExample === name}
                  onClick={() => onExample(name)}
                >
                  <span>{example.label}</span>
                  <code className="chip-symbol">{symbols[name]}</code>
                </button>
              ))}
            </div>
          </div>

          <form id="attempt-form" noValidate onSubmit={onSubmit}>
            <div className="field-group">
              <div className="label-row">
                <label htmlFor="problem-input">Equation</label>
                <span className="field-meta">Single-variable linear</span>
              </div>
              <input
                ref={(node) => {
                  focusRefs.current.problem = node;
                }}
                id="problem-input"
                name="problem"
                type="text"
                maxLength={LIMITS.problem}
                placeholder="e.g. 2(x + 3) = 14"
                autoComplete="off"
                spellCheck={false}
                aria-describedby="problem-error"
                aria-invalid={state.errors.problem ? true : undefined}
                value={state.problem}
                onChange={(event) => onChange("problem", event.target.value)}
                required
              />
              <p id="problem-error" className="field-error" hidden={!state.errors.problem}>
                {state.errors.problem}
              </p>
            </div>

            <div className="field-group">
              <div className="label-row">
                <label htmlFor="steps-input">Derivation steps</label>
                <span id="step-count" className="field-meta">
                  {splitSteps(state.work).length} / {LIMITS.steps} lines
                </span>
              </div>
              <textarea
                ref={(node) => {
                  focusRefs.current.steps = node;
                }}
                id="steps-input"
                name="steps"
                rows={7}
                maxLength={LIMITS.work}
                placeholder={"2x + 3 = 14\n2x = 11\nx = 5.5"}
                autoComplete="off"
                spellCheck={false}
                aria-describedby="steps-help steps-error"
                aria-invalid={state.errors.steps ? true : undefined}
                value={state.work}
                onChange={(event) => onChange("work", event.target.value)}
                required
              />
              <p id="steps-help" className="field-help">
                Enter one transformation per line.
              </p>
              <p id="steps-error" className="field-error" hidden={!state.errors.steps}>
                {state.errors.steps}
              </p>
            </div>

            <button
              type="submit"
              id="review-button"
              className="button button-primary review-button"
              disabled={loading}
            >
              <span id="review-label">{loading ? "Checking derivation…" : "Check steps"}</span>
              <Icon name="arrow" className="button-arrow" />
            </button>
          </form>
        </>
      )}
    </section>
  );
}
