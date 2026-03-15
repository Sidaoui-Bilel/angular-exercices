# Exercise 1: Fix DI Bug

## Objective
Find and fix dependency injection errors.

## Background

Common DI mistakes:
1. Missing `@Injectable()` decorator
2. Wrong `providedIn` value
3. Not importing `inject` from `@angular/core`
4. Circular dependencies

## Your Task

The `StockDashboard` component has DI errors. Find and fix them:

1. The service is missing something
2. The component isn't injecting correctly
3. There's a typo in the injection

## Run Tests

```bash
npm test -- exercises/chapter-05-services/exercise-01-fix-di
```
