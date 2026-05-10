export default function LoadingSpinner({ size = 'md' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex items-center justify-center w-full py-12">
      <div
        className={`${sizes[size]} rounded-full animate-spin`}
        style={{
          border: '2px solid var(--border-color)',
          borderTopColor: '#008080',
        }}
      />
    </div>
  );
}
