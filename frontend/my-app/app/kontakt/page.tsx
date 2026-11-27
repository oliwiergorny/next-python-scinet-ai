import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Skontaktuj się z nami.",
};

export default function Kontakt() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col gap-10 py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Kontakt
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Masz pytanie, pomysł na współpracę albo chcesz po prostu porozmawiać?
          Napisz lub zadzwoń — odpowiadamy zwykle w ciągu jednego dnia roboczego.
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-base text-zinc-600 dark:text-zinc-400">
          <dt className="font-medium text-zinc-950 dark:text-zinc-50">E-mail</dt>
          <dd>
            <a href="mailto:kontakt@example.com" className="hover:underline">
              kontakt@example.com
            </a>
          </dd>
          <dt className="font-medium text-zinc-950 dark:text-zinc-50">Telefon</dt>
          <dd>+48 123 456 789</dd>
          <dt className="font-medium text-zinc-950 dark:text-zinc-50">Adres</dt>
          <dd>ul. Przykładowa 1, 00-001 Warszawa</dd>
          <dt className="font-medium text-zinc-950 dark:text-zinc-50">Godziny</dt>
          <dd>pon.–pt., 9:00–17:00</dd>
        </dl>
        <a
          className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
          href="mailto:kontakt@example.com"
        >
          Napisz do nas
        </a>
      </main>
    </div>
  );
}
