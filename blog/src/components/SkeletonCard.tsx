export function SkeletonCard() {
  return (
    <div className="h-full flex flex-col bg-white rounded-lg border-l-4 border-l-gray-200 shadow-md">
      <div className="relative">
        <div className="w-full h-48 bg-gray-200 rounded-t-lg animate-shimmer" />
        <div className="absolute top-3 left-3 bg-gray-300 w-16 h-6 rounded-full animate-shimmer" />
      </div>
      
      <div className="flex-1 p-6">
        <div className="mb-3">
          <div className="h-6 bg-gray-200 rounded animate-shimmer mb-2" />
          <div className="h-6 bg-gray-200 rounded w-3/4 animate-shimmer" />
        </div>
        <div className="mb-4">
          <div className="h-4 bg-gray-200 rounded animate-shimmer mb-2" />
          <div className="h-4 bg-gray-200 rounded animate-shimmer mb-2" />
          <div className="h-4 bg-gray-200 rounded w-2/3 animate-shimmer" />
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="h-6 bg-gray-200 rounded-full w-16 animate-shimmer" />
          <div className="h-6 bg-gray-200 rounded-full w-20 animate-shimmer" />
          <div className="h-6 bg-gray-200 rounded-full w-12 animate-shimmer" />
        </div>
      </div>
      
      <div className="p-6 pt-0">
        <div className="w-full h-10 bg-gray-300 rounded animate-shimmer" />
      </div>
    </div>
  );
}