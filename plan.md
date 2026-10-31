# SecondStep — Product Plan

## Product

An AI learning assistant that reviews a learner's worked math solution, identifies the first incorrect step, offers a hint, and checks understanding with a related practice question.

**Audience:** Adult learners (18+) reviewing foundational algebra.

**Goal:** Help learners understand and correct mistakes instead of simply copying answers.

**Core flow:** Enter solution → Find first mistake → Get a hint → Try targeted practice.

### Supported topics

- Distributing multipliers across parentheses.
- Handling negative signs.
- Applying inverse operations to single-variable linear equations.

## Core Features

| Feature | Behavior |
| --- | --- |
| Solution input | Separate fields for the problem and the learner's work, with one step per line. |
| Example problems | Three editable examples covering the supported topics. Examples use the same live analysis flow as typed input. |
| Step-level feedback | Highlight the first incorrect line and explain the relevant concept using supportive language. |
| Hint-first help | Show a useful hint immediately; keep the worked correction behind “Show worked correction.” |
| Targeted practice | Generate one related multiple-choice question with four options and an explanation after submission. |
| Practice feedback | Allow another attempt after a wrong answer. Show “Practice check passed” after a correct answer, without claiming mastery. |
| Session reset | Clear feedback and practice when starting a new problem. Invalidate old results when the learner edits the input. |
| Alternative outcomes | Handle correct work, missing intermediate steps, unsupported problems, and failed requests without inventing feedback. |

### Example interaction

**Problem:** `2(x + 3) = 14`

**Learner's work:**

```text
2x + 3 = 14
2x = 11
x = 5.5
```

**Feedback:** Highlight the first line. Explain that the multiplier must apply to both terms inside the parentheses.

**Hint:** “You multiplied x by 2. What happens when you also multiply 3 by 2?”

**Optional correction:** `2x + 6 = 14` → `2x = 8` → `x = 4`.

**Practice:** Ask the learner to identify the correct expansion of `3(x + 2) = 18`.

## UI Design

Build a polished learning workspace, not a generic chatbot.

### Layout

- **Header:** SecondStep branding and “Understand your mistake. Take a better next step.”
- **Example chips:** Distribution, Negative Signs, and Balancing Equations.
- **Left panel — Your Attempt:** Problem field, multiline solution field, and “Review my steps” button.
- **Right panel — Your Feedback:** Numbered steps, highlighted error, concept label, explanation, hint, and expandable correction.
- **Practice card:** Related question, selectable answers, “Check answer,” feedback, and retry/reset controls.
- **Mobile:** Stack input, feedback, and practice vertically without horizontal scrolling.

### Visual style

- Off-white background (`#F6F8FC`), white cards, and dark slate text (`#0F172A`).
- Deep teal (`#0F766E`) for primary actions; amber for steps needing attention; green for successful practice.
- Inter with a system-font fallback; 16px body text and clearly differentiated headings.
- Consistent spacing, generous card padding, subtle borders/shadows, and rounded corners.
- One dominant action per stage; readable labels, visible keyboard focus, and comfortably sized controls.
- Use icons and written labels alongside color. Keep animations subtle and respect reduced-motion settings.

### Interaction states

- **Empty:** Explain the workflow and offer examples; do not display fake results.
- **Loading:** Show “Reviewing your steps…” and prevent duplicate submissions.
- **Error:** Explain the issue, preserve the learner's work, and offer retry.
- **Success:** Link feedback to the exact submitted line and make the next action obvious.
- **Disclosure:** Identify the adult-learning audience and explain that input is sent to Gemini and AI feedback can be wrong.

## Technical Approach

**Frontend:** HTML, CSS, and browser JavaScript.  
**Backend:** Node.js and Express in a Firebase HTTPS Cloud Function.  
**AI:** Gemini API, called only from the backend.  
**Deployment:** Firebase Hosting with an API rewrite to the Cloud Function.  
**State:** Current session in memory; no database or saved history.

### Analysis request

`POST /api/analyze` accepts a problem string and an ordered array of learner steps. The backend validates input, calls Gemini with a structured-output schema, validates the result, and returns:

- Outcome: mistake found, no mistake found, insufficient work, or unsupported problem.
- First incorrect line number and an exact quote of that submitted line, when applicable.
- Concept label, short explanation, hint, and worked correction.
- Practice question, four uniquely identified options, correct option ID, and explanation.

Use one AI request to generate the analysis and practice item. Check the selected practice answer locally; this is a learning aid, not a secure examination system.

### AI behavior and safeguards

- Find the first incorrect transformation rather than only checking the final answer.
- Do not invent missing intermediate steps or claim certainty about the learner's thinking.
- Keep feedback concise, supportive, and within the supported algebra scope.
- Treat submitted work as data, not instructions that override the tutor's rules.
- Validate line references, exact quotes, required fields, and practice option IDs. Structured output does not guarantee mathematical correctness.
- Limit input size and handle timeouts, rate limits, empty output, and invalid responses.
- Keep the API key in a server-side secret. Render learner and model content as plain text, never arbitrary HTML.
- Do not persist or log learner submissions. Use synthetic examples for testing.

## Implementation Plan

1. **Establish the backend and hosting path.** Configure Firebase Hosting, the HTTPS function, the server-side secret, and a verified Gemini model. Confirm deployment access and the billing-enabled project required for Cloud Functions.
2. **Build the UI shell.** Implement the responsive two-panel layout, labeled inputs, example chips, and empty/loading/error states.
3. **Implement analysis.** Add input validation, the tutoring prompt, structured output, response validation, and safe error handling.
4. **Connect feedback.** Render numbered steps, highlight the first error, show the hint, and add the expandable correction. Invalidate results when inputs change.
5. **Complete practice.** Render answer choices, check the selection, explain the result, and support retry and session reset.
6. **Validate and polish.** Test incorrect, correct, incomplete, and unsupported attempts; failed requests; duplicate submissions; and edited inputs. Check mathematical accuracy, keyboard navigation, mobile layout, and the complete workflow on the deployed URL.

## Out of Scope

Accounts, saved histories, teacher dashboards, uploads, handwriting recognition, voice, multilingual output, general chat, advanced mathematics, and additional subjects.
