export default function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-[#F2ECE4] w-full mb-3" />
      <div className="h-2.5 bg-[#E5DDD3] w-1/3 mb-2" />
      <div className="h-4 bg-[#E5DDD3] w-3/4 mb-2" />
      <div className="h-3.5 bg-[#E5DDD3] w-1/4" />
    </div>
  );
}
