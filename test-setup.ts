// Ensure the Angular JIT compiler is available in the test environment.
// This is required when some Angular internals or partially-compiled
// libraries attempt runtime compilation as a fallback.
import '@angular/compiler';

// Initialize Angular testing environment so TestBed can compile modules.
import { TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';

TestBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());

// Optionally setup globals used by Angular tests if needed.
// For example, provide a minimal platformLocation if tests expect one.
