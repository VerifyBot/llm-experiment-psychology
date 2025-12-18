# Testing Links for AI Experiment Platform

Use these links to test different experiment mode combinations. The `skip_questions=1` parameter allows quick testing by auto-filling questionnaires.
**Note:** All links now include dummy `PROLIFIC_PID`, `STUDY_ID`, and `SESSION_ID` parameters which are required for access due to strict parameter enforcement.

## Base URL
Replace `https://llm-experiment-psychology.web.app/` with your actual deployment URL when testing in production.

## Test Links with Auto-Fill (skip_questions=1)

### 1. No AI Mode
```
https://llm-experiment-psychology.web.app/?mode=no_ai&skip_questions=1&PROLIFIC_PID=test&STUDY_ID=test&SESSION_ID=test
```
Tests the baseline condition with no AI assistance.

### 2. Automated AI - ChatGPT Persona
```
https://llm-experiment-psychology.web.app/?mode=automated&persona=gpt&skip_questions=1&PROLIFIC_PID=test&STUDY_ID=test&SESSION_ID=test
```
Tests automated AI with familiar ChatGPT-style interface.

### 3. Automated AI - Generic Persona
```
https://llm-experiment-psychology.web.app/?mode=automated&persona=generic&skip_questions=1&PROLIFIC_PID=test&STUDY_ID=test&SESSION_ID=test
```
Tests automated AI with unfamiliar generic bot interface.

### 4. Tradeoff AI - ChatGPT Persona
```
https://llm-experiment-psychology.web.app/?mode=tradeoff&persona=gpt&skip_questions=1&PROLIFIC_PID=test&STUDY_ID=test&SESSION_ID=test
```
Tests AI with parameter tuning using familiar ChatGPT-style interface.

### 5. Tradeoff AI - Generic Persona
```
https://llm-experiment-psychology.web.app/?mode=tradeoff&persona=generic&skip_questions=1&PROLIFIC_PID=test&STUDY_ID=test&SESSION_ID=test
```
Tests AI with parameter tuning using unfamiliar generic bot interface.

## Prolific Integration Testing

To test Prolific integration with realistic IDs:

```
https://llm-experiment-psychology.web.app/?mode=tradeoff&persona=gpt&PROLIFIC_PID=TEST123&STUDY_ID=STUDY456&SESSION_ID=SESS789&skip_questions=1
```

After completing the experiment, the system will redirect to the Prolific completion URL (configured in `src/config.ts`).

## Notes

- The `skip_questions` parameter is for TESTING ONLY and must be removed before production deployment
- See `todo_before_production.md` for pre-deployment checklist
- Verify that all mode combinations work correctly before deploying to Prolific
