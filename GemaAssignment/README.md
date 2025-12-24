# GEMA Language Assessment Report

A React + Vite application that displays language test scores and provides personalized feedback based on performance metrics across multiple assessment types.

## How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Where Scores Are Stored

All test data and scores are stored in [src/studentData.js](src/studentData.js). This file contains:

- Student information (name, date, ID)
- Test results for multiple assessment types: GEMA, CEFR, IELTS, PTE, TOEFL
- Individual skill scores for each test (pronunciation, fluency, vocabulary, grammar)
- Overall scores and maximum score values

To update a student's data, simply modify the values in `studentData.js`.

## How Feedback Logic Works

The feedback system in [src/App.jsx](src/App.jsx) generates contextual feedback based on three factors:

1. **Test Type:** Different feedback templates for CEFR (letter grades) vs numerical tests (percentage-based)
2. **Score Percentage:**
   - **85% and above:** Excellent/Advanced feedback
   - **60-84%:** Good/Intermediate feedback
   - **Below 60%:** Needs improvement/Beginner feedback
3. **Skill Category:** Custom feedback messages for Overall, Pronunciation, Fluency, Vocabulary, and Grammar

The `getFeedback()` function maps scores to specific feedback messages. The `getScoreColor()` function applies visual indicators (green/yellow/red) based on performance levels.
