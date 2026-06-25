# Calculator Jesus

A simple web calculator built with vanilla HTML, CSS, and JavaScript — final practical project of [The Odin Project](https://www.theodinproject.com/lessons/foundations-calculator) Foundations course.

![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![HTML](https://img.shields.io/badge/HTML5-orange)
![CSS](https://img.shields.io/badge/CSS3-blue)

## Description

This calculator handles basic arithmetic the way a real calculator does — including chained operations and edge cases like dividing by zero.

### Features

- Basic arithmetic: `+`, `-`, `*`, `/`
- Chained operations (e.g. `12 + 7 - 1 =` evaluates step by step: `19`, then `18`)
- Decimal point input, with protection against multiple decimal points in the same number
- Long decimal results are rounded to avoid overflowing the display
- Clear (`C`) button resets the calculator completely
- Sarcastic error message when attempting to divide by zero (instead of crashing)

## Files

| File | Purpose |
|---|---|
| `index.html` | Calculator structure and button layout |
| `styles.css` | Visual styling (minimalist grid layout) |
| `script.js` | Calculator logic and state management |

## How to use

1. Clone or download this repository.
2. Open `index.html` in any browser.
3. Click number and operator buttons to build an operation.
4. Press `=` to calculate the result.
5. Press `C` to clear and start over.

## What I learned

This was the most challenging project of the Foundations course. The core difficulty wasn't the math — it was **managing state**: tracking the first number, the operator, and the second number across multiple user clicks, and correctly handling chained operations (deciding *when* to evaluate a pending operation before starting a new one).

Key concepts practiced:
- DOM manipulation and event listeners (`querySelectorAll`, `forEach`)
- State management with plain JavaScript variables
- String vs. number type handling (`Number()` conversion)
- Conditional logic for edge cases (division by zero, duplicate decimal points, decimal rounding with `toFixed()`)
- CSS Grid for layout

## Technologies

- HTML5
- CSS3 (Grid)
- JavaScript (Vanilla, no frameworks)

## Author

**Jesus David** — built as part of [The Odin Project](https://www.theodinproject.com/) curriculum.
