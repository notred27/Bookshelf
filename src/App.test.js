import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the heading and the bookshelf', () => {
  render(<App />);
  expect(screen.getByText(/like books\?/i)).toBeInTheDocument();
  expect(screen.getByText('Neuromancer')).toBeInTheDocument();
});
