import AnalysisClient from '../AnalysisClient';
import { ALL_ANALYSIS_SLUGS } from '../data';

// output: "export" でビルド時に全URLを生成するために必須
export function generateStaticParams() {
  return ALL_ANALYSIS_SLUGS.map((slug) => ({ slug }));
}

export default async function AnalysisSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <AnalysisClient initialSlug={slug} />;
}