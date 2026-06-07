import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import ReportCard from "@/components/ReportCard";

interface Props {
  params: { id: string };
}

export default async function ResultPage({ params }: Props) {
  const validation = await prisma.validation.findUnique({
    where: { id: params.id },
  });

  if (!validation) notFound();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <ReportCard
        report={validation.report as Parameters<typeof ReportCard>[0]["report"]}
        idea={validation.idea}
      />
    </div>
  );
}
