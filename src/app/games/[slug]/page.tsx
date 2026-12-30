import { GamePage, gameMetadata, gameStaticParams, gameViewport, type GameParams } from "@/components/games/GamePage";

type Props = { params: GameParams };

export const dynamicParams = false;
export const generateStaticParams = gameStaticParams;
export const generateMetadata = ({ params }: Props) => gameMetadata(params, "en");
export const generateViewport = ({ params }: Props) => gameViewport(params);

export default function Page({ params }: Props) {
  return <GamePage params={params} lang="en" />;
}
