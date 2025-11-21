import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
        <ul>
          <li>
            <h2 className="text-left text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              <a href="/dorker" className="font-medium text-zinc-950 dark:text-zinc-50" >Dorker</a>
            </h2>
            <p className="max-w-full text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Dorker is a tool that helps you find run dorks on a single domain.
            </p>
    
          </li>
        </ul>
      </div>
      <footer className="flex flex-col gap-4 text-base font-medium sm:flex-row">
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          My Tools for hunting. @<a href="https://github.com/anees0xdev" className="font-medium text-zinc-950 dark:text-zinc-50" >anees0xdev</a>
        </p>
      </footer>
    </>
  );
}
