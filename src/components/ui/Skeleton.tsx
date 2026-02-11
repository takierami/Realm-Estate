import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-[var(--color-mist)] rounded',
        className
      )}
    />
  );
}

/**
 * Property Card Skeleton Loader
 */
export function PropertyCardSkeleton() {
  return (
    <div className="bg-white overflow-hidden shadow-sm">
      {/* Image Skeleton */}
      <Skeleton className="aspect-[4/3] w-full" />

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Price */}
        <Skeleton className="h-8 w-32" />

        {/* Title */}
        <Skeleton className="h-6 w-full" />

        {/* Location */}
        <Skeleton className="h-4 w-48" />

        {/* Features */}
        <div className="flex items-center gap-4 pt-4 border-t border-[var(--color-border)]">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  );
}

/**
 * Grid of Property Card Skeletons
 */
export function PropertyGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <PropertyCardSkeleton key={i} />
      ))}
    </div>
  );
}
