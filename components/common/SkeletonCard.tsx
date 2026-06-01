export default function SkeletonCard() {
  return (
    <div className="border rounded-xl p-6 animate-pulse">
      <div className="h-6 bg-gray-400 rounded w-1/2 mb-4" />
      <div className="h-32 bg-gray-300 rounded" />
    </div>
  );
}