// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ledgerlantern title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ledgerlantern/i);
    expect(titleElement).toBeInTheDocument();
});
