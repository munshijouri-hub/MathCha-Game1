# MathCha – Spot the Mistake

A responsive static website MVP built with HTML, CSS, and JavaScript. Open `index.html` in a browser to play; no deployment or publishing is configured.

## Original artwork and page mapping

The original images remain in the repository root and are used as artwork:

- `MathCha-page-01.png`: Cover
- `MathCha-page-02.png`: Instructions
- `MathCha-page-03.png`: Number selection
- `MathCha-page-04.png`: Question 1
- `MathCha-page-05.png`: Question 2
- `MathCha-page-06.png`: Question 3
- `MathCha-page-07.png`: Question 4 content identified as the `3/4`, `1/4`, `4/7`, `1/5` set (shown as Question 5 per the requested correction)
- `MathCha-page-08.png`: Question 5 content identified as the `2/6`, `2/4`, `3/7`, `4/8` set (shown as Question 4 per the requested correction)
- `MathCha-page-09.png`: Question 6

The requested Question 4/5 swap is applied in the game configuration: Q4 uses image 08 and Q5 uses image 07. No page-10 image is referenced.

## Configured questions and confirmed answer key

1. Q1: `5/8`, `3/7`, `3/5`, `4/8` — correct: `5/8`
2. Q2: `3/4`, `2/6`, `5/9`, `4/6` — correct: `4/6`
3. Q3: `4/6`, `3/5`, `2/3`, `5/6` — correct: `2/3`
4. Q4: `2/6`, `2/4`, `3/7`, `4/8` — correct: `2/4`
5. Q5: `3/4`, `1/4`, `4/7`, `1/5` — correct: `1/5`
6. Q6: `2/6`, `3/5`, `3/7`, `4/7` — correct: `3/5`

Each question allows at most two selections. Correct answers display `Correct!`; incorrect answers display `Wrong! Try again.`. Questions do not auto-advance, attempts reset on reopen, and the matcha-icon `قائمة الأرقام` button returns to number selection.
