# Exercise 1: Fix the Bug

## Objective
Find and fix the errors in a broken Angular component.

## Background

A junior developer wrote a `StockCard` component but made several mistakes. Your job is to fix them!

## Common Component Errors

1. **Missing decorator** - Components need `@Component()`
2. **Wrong import** - Using wrong Angular imports
3. **Template syntax** - Incorrect interpolation or binding
4. **Selector naming** - Should use kebab-case with prefix

## Your Task

Open `exercise.ts` and find **4 bugs** to fix:

1. The `@Component` decorator is missing something
2. The template has a syntax error
3. An import is incorrect
4. A method has a bug

## Hints

- Look at the `@Component` decorator carefully
- Check the template interpolation syntax `{{ }}`
- Verify the imports at the top
- Test the `getFormattedChange()` method logic

## Run Tests

```bash
npm test -- exercises/chapter-02-components/exercise-01-fix-bug
```
