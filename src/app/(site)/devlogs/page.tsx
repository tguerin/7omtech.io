import type { Metadata } from "next";
import { DevlogGrid } from "@/components/DevlogGrid";
import { PageHeader } from "@/components/PageHeader";
import { getPostMetas } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Devlogs",
  description: "Posts about Flutter, creative code, and the making of Solitaire and Itchy Trigger.",
  alternates: { canonical: "/devlogs/" },
};

export default function DevlogsPage() {
  return (
    <div className="page">
      <PageHeader title="Devlogs">Code, game design and the odd detour. Everything since 2023.</PageHeader>
      <DevlogGrid posts={getPostMetas()} headingLevel="h2" />
    </div>
  );
}
