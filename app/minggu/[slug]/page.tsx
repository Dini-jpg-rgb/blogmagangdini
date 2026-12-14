import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EditorialLoadingState } from "@/components/EditorialLoadingState";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WeeklyDetailView } from "@/components/WeeklyDetailView";
import { getWeekOrdinal } from "@/lib/i18n";
import { getAllWeekSlugs, getWeekBySlug } from "@/lib/logbook";

export async function generateStaticParams() {
  const slugs = await getAllWeekSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getWeekBySlug(slug);
  if (!entry) {
    return {
      title: "Laporan Tidak Ditemukan",
      description: "Lembar laporan mingguan yang diminta tidak ditemukan.",
    };
  }
  const weekOrdinal = getWeekOrdinal(entry.week, "id");
  return {
    title: `${weekOrdinal}: ${entry.title}`,
    description: entry.summary,
  };
}

async function WeeklyReportSheet({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const entry = await getWeekBySlug(slug);

  if (!entry) {
    notFound();
  }

  const isDev = process.env.NODE_ENV === "development";

  return <WeeklyDetailView entry={entry} isDev={isDev} />;
}

export default function WeeklyDetailPage(props: PageProps<"/minggu/[slug]">) {
  return (
    <>
      <Navbar />
      <main id="konten-utama" className="flex-1">
        <Suspense fallback={<EditorialLoadingState variant="detail" />}>
          <WeeklyReportSheet paramsPromise={props.params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
