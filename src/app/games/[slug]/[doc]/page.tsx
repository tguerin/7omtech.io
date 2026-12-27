import { LegalPage, legalMetadata, legalStaticParams, type LegalParams } from "@/components/games/LegalPage";

type Props = { params: LegalParams };

export const dynamicParams = false;
export const generateStaticParams = legalStaticParams;
export const generateMetadata = ({ params }: Props) => legalMetadata(params, "en");

export default function Page({ params }: Props) {
  return <LegalPage params={params} lang="en" />;
}
