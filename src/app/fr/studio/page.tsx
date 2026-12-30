import { StudioPage, studioMetadata, studioViewport } from "@/components/StudioPage";

export const metadata = studioMetadata("fr");
export const viewport = studioViewport;

export default function Page() {
  return <StudioPage lang="fr" />;
}
