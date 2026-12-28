import './error-message.css';

type ErrorMessageProps = {
  message?: string;
  onRetry?: () => void;
};

const DEFAULT_ERROR_MESSAGE = 'Failed to load offers. Please try again.';

function ErrorMessage({
  message = DEFAULT_ERROR_MESSAGE,
  onRetry,
}: ErrorMessageProps): JSX.Element {
  return (
    <div className="error-screen" role="alert">
      <p className="error-screen__text">{message}</p>
      {onRetry && (
        <button
          className="button form__submit error-screen__button"
          type="button"
          onClick={onRetry}
        >
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
