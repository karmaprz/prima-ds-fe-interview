import { render, screen } from '@testing-library/react';
import { Badge } from '../components/Badge/Badge';

describe('Badge component', () => {
  it('renders the label text', () => {
    render(<Badge label="New" />);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('applies the default neutral variant class', () => {
    render(<Badge label="Default" />);
    const badge = screen.getByText('Default');
    expect(badge).toHaveClass('badge', 'badge--neutral');
  });

  it('applies the positive variant class', () => {
    render(<Badge label="Success" variant="positive" />);
    const badge = screen.getByText('Success');
    expect(badge).toHaveClass('badge', 'badge--positive');
  });

  it('applies the negative variant class', () => {
    render(<Badge label="Error" variant="negative" />);
    const badge = screen.getByText('Error');
    expect(badge).toHaveClass('badge', 'badge--negative');
  });
});
