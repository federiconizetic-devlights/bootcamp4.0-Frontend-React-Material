export default function ProductLoading() {
  return (
    <div className="animate-pulse flex gap-4 w-5xl">
      <div className="h-[400px] w-[400px] bg-gray-200 rounded-md" />
      <div className="flex flex-col gap-3">
        <div className="h-[20px] w-[200px] bg-gray-200 rounded-md" />
        <div className="h-[20px] w-[400px] bg-gray-200 rounded-md" />
        <div className="h-[20px] w-[300px] bg-gray-200 rounded-md" />
      </div>
    </div>
  );
}
