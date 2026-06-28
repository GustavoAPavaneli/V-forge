import Header from '@/app/components/Header';
import WeekOverview from '@/app/components/WeekOverview';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-14">
        <WeekOverview />
      </main>
    </>
  );
}
