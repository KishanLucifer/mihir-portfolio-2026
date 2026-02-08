import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">Category not found</h2>
      <Link href="/" className="underline">
        Back to HOME
      </Link>
    </div>
  );
}
