import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <main data-world="day" className="page min-h-svh">
      <PageHeader title="This town is empty.">The page you are after has left, or never existed.</PageHeader>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Back to Home</Link>
        <Link href="/devlogs/" className="btn btn-ghost">Read the Devlogs</Link>
      </div>
    </main>
  );
}
