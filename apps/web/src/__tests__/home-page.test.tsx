import { render, screen } from '@testing-library/react';
import HomePage from '../../app/page';

describe('HomePage', () => {
  it('renders the product name and sprint status', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { name: 'TutorEval Agent' })
    ).toBeInTheDocument();
    expect(screen.getByText('Sprint 0')).toBeInTheDocument();
  });
});
