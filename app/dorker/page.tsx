'use client'
import { useEffect, useState } from "react";
import { dorks } from './dorks'


const DEFAULT_DORKS = dorks;

export default function Dorker() {
  const [domain, setDomain] = useState("");
  const [dorks, setDorks] = useState(DEFAULT_DORKS);
  const [newDork, setNewDork] = useState("");
  const [openedDorks, setOpenedDorks] = useState<number[]>([]);


  // load saved dorks on mount
  useEffect(() => {
    const saved = localStorage.getItem("dorker:dorks");
    if (saved) setDorks(JSON.parse(saved));
  }, []);

  // persist dorks
  useEffect(() => {
    localStorage.setItem("dorker:dorks", JSON.stringify(dorks));
  }, [dorks]);

  const addDork = () => {
    if (!newDork.trim()) return;
    setDorks([...dorks, newDork.trim()]);
    setNewDork("");
  };

  const removeDork = (i: number) => {
    setDorks(dorks.filter((_, idx) => idx !== i));
  };

  const resetToDefaults = () => setDorks(DEFAULT_DORKS);

  const makeLink = (dork: string) => {
    const text = dork.replace(/{domain}/g, domain || "{domain}");
    const url = "https://www.google.com/search?q=" + encodeURIComponent(text);
    return { text, url };
  };
  
  const handleOpen = (i: number, url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  
    setOpenedDorks((prev: number[]) =>
      prev.includes(i) ? prev : [...prev, i]
    );
  };
  

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-2xl font-bold mb-6 text-left">Google Dork Launcher</h2>

        {/* TOP INPUT + SIDEBAR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          {/* Domain Input */}
          <div className="md:col-span-1">
            <label className="block mb-2 text-gray-300 text-sm">Target Domain</label>
            <input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="example.com"
              className="w-full p-3 bg-gray-900 text-white border border-gray-700 rounded-xl"
            />
          </div>

          {/* Add/Reset Dorks */}
          <div className="md:col-span-1 bg-gray-900 border border-gray-700 rounded-xl p-4 space-y-3">
            <div className="text-sm text-gray-400">Add / Remove Dorks</div>

            <div className="flex gap-2">
              <input
                value={newDork}
                onChange={(e) => setNewDork(e.target.value)}
                placeholder='site:{domain} "password"'
                className="flex-1 p-2 bg-black border border-gray-700 rounded-lg text-sm"
              />
              <button
                onClick={addDork}
                className="px-3 bg-indigo-600 rounded-lg text-sm"
              >
                Add
              </button>
            </div>

            <button
              onClick={resetToDefaults}
              className="w-full p-2 bg-gray-800 rounded-lg text-sm"
            >
              Reset to Defaults
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(JSON.stringify(dorks, null, 2));
                alert("Copied!");
              }}
              className="w-full p-2 bg-green-900 rounded-lg text-sm text-green-200"
            >
              Copy JSON
            </button>
          </div>
        </div>

        {/* DORK LIST */}
        <div className="mb-3 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Dork List</h2>
          <span className="text-gray-400 text-sm">{dorks.length} dorks</span>
        </div>

        {/* TWO COLUMN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dorks.map((d, i) => {
            const { text, url } = makeLink(d);

            return (
              <div
                key={i}
                className="bg-gray-900 border border-gray-700 p-4 rounded-xl flex flex-col gap-3"
              >
                <div className="text-gray-200 text-sm">{text}</div>

                <div className="flex gap-2">
                  {/* OPEN DORK BUTTON */}
                  <button
                    onClick={() => handleOpen(i, url)}
                    className={`p-2 rounded-md border ${
                      openedDorks.includes(i)
                        ? "bg-green-800 border-green-500 text-green-200 cursor-pointer"
                        : "bg-gray-800 border-gray-600 text-white cursor-pointer"
                    }`}
                  >
                    {openedDorks.includes(i) ? "Opened ✓" : "Open Dork"}
                  </button>

                  {/* REMOVE BUTTON */}
                  <button
                    onClick={() => removeDork(i)}
                    className="px-3 py-2 bg-red-900 text-red-200 rounded-lg text-sm cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-gray-500 text-sm mt-6">
          Click “Open Dork” to open each Google search manually.
        </div>
      </div>
    </div>
  );
}
