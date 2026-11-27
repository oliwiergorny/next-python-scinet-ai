import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O nas",
  description: "Poznaj nasz zespół i to, czym się zajmujemy.",
};

export default function ONas() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col gap-10 py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          O nas
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Jesteśmy niewielkim zespołem pasjonatów nauki i technologii. Od kilku
          lat tworzymy narzędzia, które pomagają badaczom szybciej docierać do
          wiedzy i dzielić się wynikami swojej pracy.
        </p>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Łączymy nowoczesny frontend w Next.js z backendem w Pythonie oraz
          rozwiązaniami opartymi na sztucznej inteligencji. Stawiamy na prostotę,
          otwartość i współpracę.
        </p>
        <ul className="flex flex-col gap-3 text-base text-zinc-600 dark:text-zinc-400">
          <li>
            <span className="font-medium text-zinc-950 dark:text-zinc-50">Misja:</span>{" "}
            ułatwiać dostęp do rzetelnej wiedzy naukowej.
          </li>
          <li>
            <span className="font-medium text-zinc-950 dark:text-zinc-50">Wartości:</span>{" "}
            przejrzystość, ciekawość i odpowiedzialność.
          </li>
          <li>
            <span className="font-medium text-zinc-950 dark:text-zinc-50">Zespół:</span>{" "}
            programiści, analitycy danych i naukowcy.
          </li>
        </ul>
      </main>
    </div>
  );
}
