import { getServerSession } from "next-auth";

export default function Home() {
  return <RealHome />;
}

async function RealHome() {
  const session = await getServerSession();

  

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      {JSON.stringify(session)}
    </div>
  );
}
