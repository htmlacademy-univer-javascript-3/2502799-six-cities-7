import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorMessage from './error-message.tsx';

describe('Component: ErrorMessage', () => {
  it('should render default message without retry button when onRetry is omitted', () => {
    render(<ErrorMessage />);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Failed to load offers. Please try again.')).toBeInTheDocument();
    expect(screen.queryByRole('button', {name: 'Try again'})).not.toBeInTheDocument();
  });

  it('should render custom message and call onRetry when retry button is clicked', async () => {
    const handleRetry = vi.fn();
    render(<ErrorMessage message="Server unavailable" onRetry={handleRetry} />);

    expect(screen.getByText('Server unavailable')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', {name: 'Try again'}));
    expect(handleRetry).toHaveBeenCalledTimes(1);
  });
});
