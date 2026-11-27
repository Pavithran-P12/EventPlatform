import PageSkeleton from "@/components/page-skeleton";

export default function PublicEventsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-8">
      <PageSkeleton rows={4} />
    </div>
  );
}
