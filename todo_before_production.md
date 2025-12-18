# TODO Before Production Deployment

Critical items that MUST be completed before deploying this experiment to production with real participants.

## ⚠️ CRITICAL - Must Complete

### 1. Remove Skip Questions Parameter
- [ ] Remove `skip_questions` parameter support from `src/App.tsx`
- [ ] Delete or comment out the line: `const skipQuestions = urlParams.get(EXPERIMENT_CONFIG.TESTING_PARAMS.SKIP_QUESTIONS) === '1';`
- [ ] Remove the `skipQuestions` parameter from `initFromURL()` call
- [ ] Remove `TESTING_PARAMS` from `src/config.ts`
- [ ] Update `testing.md` to remove references to `skip_questions=1`

### 2. Verify Prolific Configuration
- [ ] Confirm Prolific completion URL in `src/config.ts` is correct
- [ ] Test that completion redirect works properly
- [ ] Verify completion code `C1S70B85` matches your Prolific study

### 3. Hide DevConfig in Production
- [ ] Ensure DevConfig is only shown when NO URL parameters are present
- [ ] Consider adding environment variable check to completely disable DevConfig in production
- [ ] Test that participants cannot access DevConfig page

### 4. Test All Experiment Modes
- [ ] Test `mode=no_ai` without skip_questions
- [ ] Test `mode=automated&persona=gpt` without skip_questions
- [ ] Test `mode=automated&persona=generic` without skip_questions
- [ ] Test `mode=tradeoff&persona=gpt` without skip_questions
- [ ] Test `mode=tradeoff&persona=generic` without skip_questions

### 5. Verify Firebase Rules
- [ ] Ensure Firebase security rules prevent unauthorized access
- [ ] Verify that write operations are properly secured
- [ ] Test admin panel access restrictions

### 6. Data Validation
- [ ] Verify all Prolific parameters are being saved correctly
- [ ] Check admin panel displays correct data
- [ ] Ensure time tracking shows positive values (not negative)

### 7. Admin Panel
- [ ] Verify article content is correctly displayed
- [ ] Ensure AI summary is working as expected
- [ ] Test CSV export functionality

## 🔍 Recommended Checks

### Performance
- [ ] Test with multiple concurrent users
- [ ] Verify Firebase usage is within limits
- [ ] Check page load times

### User Experience
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Verify mobile blocking works correctly
- [ ] Test all questionnaire sections
- [ ] Verify AI tab reveal mechanism works smoothly
- [ ] Test slider locking after first use

### Data Quality
- [ ] Review sample completed experiments in admin panel
- [ ] Verify all events are being logged correctly
- [ ] Check that tab timing data is accurate

## 📝 Documentation Updates
- [ ] Update README.md with deployment instructions
- [ ] Document Prolific integration setup
- [ ] Add troubleshooting guide for common issues

## ✅ Final Checklist
- [ ] All TODO items above completed
- [ ] Code reviewed by team member
- [ ] Firebase credentials secured (not in git)
- [ ] Backup of current database created
- [ ] Rollback plan prepared
- [ ] Support contact information ready for participants

---

**Last Updated**: [DATE]  
**Reviewed By**: [NAME]  
**Production Deployment Date**: [DATE]
