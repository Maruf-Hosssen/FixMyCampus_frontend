import LottieAnimation from './LottieAnimation';

export default function EmptyState({
  title = 'Nothing here yet',
  message = 'There are no items to display.',
  actionLabel,
  onAction,
  lottieName = 'empty',
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <LottieAnimation name={lottieName} className="w-48 h-48" />
      <h3 className="text-lg font-semibold mt-4">{title}</h3>
      <p className="text-base-content/60 mt-1 max-w-sm">{message}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn btn-primary mt-4">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
