export default function EventDetailLoading() {
  return (
    <div className="animate-pulse">
      <div className="w-full aspect-video bg-gray-200 mb-8" />
      <div className="max-w-4xl mx-auto px-4 space-y-4">
        <div className="h-8 bg-gray-200 rounded w-2/3" />
        <div className="h-4 bg-gray-200 rounded w-1/3" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-3/4" />
      </div>
    </div>
  );
}
