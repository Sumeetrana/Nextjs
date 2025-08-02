import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="flex flex-col">
        Todo application
        <Link href="/auth/signin" className="my-4">
          Sign in to todo app
        </Link>
        <Link href="/auth/signin">Sign up to todo app</Link>
      </div>
    </div>
  );
}
