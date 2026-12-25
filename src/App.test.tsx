import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('boots to the signup screen', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'AuraWheel' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Sign Up' })).toBeTruthy();
  });
});
