import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WifiOff } from "lucide-react";

export const metadata = {
  title: "Offline — ReadQuest",
};

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-kid-bg px-6 text-center">
      <div className="rounded-[2rem] bg-white p-10 shadow-kid dark:bg-card">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-kid-primary/10">
          <WifiOff className="size-10 text-kid-primary" />
        </div>
        <h1 className="mt-6 font-heading text-3xl font-bold text-kid-text">
          You&apos;re Offline
        </h1>
        <p className="mt-3 max-w-sm text-kid-text/70">
          No internet right now — but you can still read your downloaded books!
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild className="font-button rounded-2xl bg-kid-primary font-bold">
            <Link href="/downloads">Offline Books</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-2xl">
            <Link href="/home">Go Home</Link>
          </Button>
        </div>
      </div>
      <p className="mt-8 text-sm text-kid-text/50">
        📚 Downloaded stories are saved on your device
      </p>
    </div>
  );
}
