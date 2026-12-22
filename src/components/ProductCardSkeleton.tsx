export function ProductCardSkeleton() {
  return (
    <div className="bg-[#fffdf9] rounded-2xl border border-[#e6ddd0] overflow-hidden animate-pulse">
      <div className="aspect-[4/5] w-full bg-[#efe8dc]" />
      <div className="p-4 sm:p-5 space-y-3">
        <div className="flex justify-between">
          <div className="h-3 w-20 bg-[#efe8dc] rounded" />
          <div className="h-4 w-12 bg-[#efe8dc] rounded-full" />
        </div>
        <div className="h-5 w-4/5 bg-[#efe8dc] rounded" />
        <div className="h-4 w-28 bg-[#efe8dc] rounded" />
        <div className="h-9 w-full bg-[#efe8dc] rounded-lg mt-2" />
      </div>
    </div>
  )
}
