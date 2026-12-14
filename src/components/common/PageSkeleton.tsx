import { cn } from '@/utils/cn';

function SkeletonBox({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-editorial bg-gradient-to-r from-ivory-warm via-gold/20 to-ivory-warm',
        className
      )}
    />
  );
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-editorial border border-gold/25 bg-ivory-pure">
      <SkeletonBox className="aspect-[3/4] w-full rounded-none" />
      <div className="p-5 space-y-3">
        <SkeletonBox className="h-3 w-24" />
        <SkeletonBox className="h-6 w-3/4" />
        <SkeletonBox className="h-3.5 w-full" />
        <SkeletonBox className="h-3.5 w-5/6" />
        <div className="pt-2 flex gap-2">
          <SkeletonBox className="h-9 flex-1" />
          <SkeletonBox className="h-9 w-20" />
        </div>
      </div>
    </div>
  );
}

export function PageSkeleton({ pathname = '/' }: { pathname?: string }) {
  // Home Skeleton
  if (pathname === '/') {
    return (
      <div className="min-h-screen bg-ivory">
        {/* Hero Skeleton */}
        <div className="bg-[#090608] min-h-[82vh] flex items-center px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="h-3 w-52 animate-pulse rounded bg-gold/25" />
              <div className="h-12 w-full max-w-md animate-pulse rounded bg-ivory/15" />
              <div className="h-12 w-4/5 max-w-sm animate-pulse rounded bg-ivory/15" />
              <div className="h-4 w-full max-w-lg animate-pulse rounded bg-ivory/10" />
              <div className="h-4 w-3/4 max-w-md animate-pulse rounded bg-ivory/10" />
              <div className="flex gap-4 pt-3">
                <div className="h-12 w-44 animate-pulse rounded bg-gold/30" />
                <div className="h-12 w-52 animate-pulse rounded bg-emerald-700/40" />
              </div>
            </div>
            <div className="lg:col-span-6 hidden md:block">
              <div className="aspect-[16/10] w-full animate-pulse rounded-editorial bg-ivory/10" />
            </div>
          </div>
        </div>

        {/* Brand Intro + Featured Cards Skeleton */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <SkeletonBox className="lg:col-span-5 aspect-[4/5] w-full" />
            <div className="lg:col-span-7 space-y-4">
              <SkeletonBox className="h-3 w-36" />
              <SkeletonBox className="h-10 w-4/5" />
              <SkeletonBox className="h-4 w-full" />
              <SkeletonBox className="h-4 w-11/12" />
              <SkeletonBox className="h-4 w-3/4" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      </div>
    );
  }

  // Product Detail Skeleton
  if (pathname.startsWith('/collections/') && pathname !== '/collections/') {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <SkeletonBox className="h-4 w-56" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <SkeletonBox className="aspect-[4/5] w-full" />
            <div className="grid grid-cols-4 gap-3">
              <SkeletonBox className="aspect-square" />
              <SkeletonBox className="aspect-square" />
            </div>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <SkeletonBox className="h-3 w-32" />
            <SkeletonBox className="h-10 w-5/6" />
            <SkeletonBox className="h-20 w-full" />
            <SkeletonBox className="h-24 w-full" />
            <SkeletonBox className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  // Collections / Gallery / Services / Editorial Page Skeleton
  return (
    <div className="min-h-screen bg-ivory">
      <div className="bg-atelier-silk py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="mx-auto h-3 w-32 animate-pulse rounded bg-gold/30" />
          <div className="mx-auto h-10 w-64 animate-pulse rounded bg-ivory/20" />
          <div className="mx-auto h-4 w-96 max-w-full animate-pulse rounded bg-ivory/15" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          <SkeletonBox className="h-8 w-28 rounded-full" />
          <SkeletonBox className="h-8 w-36 rounded-full" />
          <SkeletonBox className="h-8 w-32 rounded-full" />
          <SkeletonBox className="h-8 w-28 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  );
}
