import { notFound } from 'next/navigation';
import Header from '@/app/components/Header';
import DayView from '@/app/components/DayView';
import { treino } from '@/app/data/treino';

export default async function DiaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const diaNum = parseInt(id, 10);
  const dia = treino.find((d) => d.dia === diaNum);

  if (!dia) notFound();

  return (
    <>
      <Header />
      <main className="flex-1 pt-14">
        <DayView dia={dia} />
      </main>
    </>
  );
}

export function generateStaticParams() {
  return treino.map((d) => ({ id: String(d.dia) }));
}
