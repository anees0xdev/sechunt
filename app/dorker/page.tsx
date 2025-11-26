'use client'
import { useEffect, useState, useRef } from "react";
import { dorks as DEFAULT_DORKS } from './dorks'

type Dork = {
  category: string;
  value: string;
  description?: string;
}

export default function Dorker() {
  const [domain, setDomain] = useState("");
  const [dorks, setDorks] = useState<Dork[]>(DEFAULT_DORKS);
  const [newDork, setNewDork] = useState("");
  const [newDorkCategory, setNewDorkCategory] = useState("Custom");
  const [openedDorks, setOpenedDorks] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isOpening, setIsOpening] = useState(false);
  const stopOpeningRef = useRef(false);

  // load saved dorks on mount
  useEffect(() => {
    const saved = localStorage.getItem("dorker:dorks");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Simple migration check: if it's an array of strings, reset to defaults
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'string') {
          console.log("Old dork format detected, resetting to defaults");
          setDorks(DEFAULT_DORKS);
        } else {
          setDorks(parsed);
        }
      } catch (e) {
        console.error("Failed to parse saved dorks", e);
      }
    }
  }, []);

  // persist dorks
  useEffect(() => {
    localStorage.setItem("dorker:dorks", JSON.stringify(dorks));
  }, [dorks]);

  const addDork = () => {
    if (!newDork.trim()) return;
    setDorks([...dorks, { category: newDorkCategory, value: newDork.trim() }]);
    setNewDork("");
  };

  const removeDork = (indexToRemove: number) => {
    setDorks(dorks.filter((_, idx) => idx !== indexToRemove));
  };

  const resetToDefaults = () => setDorks(DEFAULT_DORKS);

  const makeLink = (dorkValue: string) => {
    const text = dorkValue.replace(/{domain}/g, domain || "{domain}");
    const url = "https://www.google.com/search?q=" + encodeURIComponent(text);
    return { text, url };
  };

  const handleOpen = (index: number, url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    markAsOpened(index);
  };

  const markAsOpened = (index: number) => {
    setOpenedDorks((prev) =>
      prev.includes(index) ? prev : [...prev, index]
    );
  };

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(dorks.map(d => d.category)))];

  // Filter dorks based on active category
  const filteredDorks = dorks.map((d, i) => ({ ...d, originalIndex: i }))
    .filter(d => activeCategory === "All" || d.category === activeCategory);

  const openAllVisible = async (onlyUnopened = false) => {
    if (isOpening) return;
    setIsOpening(true);
    stopOpeningRef.current = false;

    const dorksToOpen = filteredDorks.filter(d => {
      if (onlyUnopened) return !openedDorks.includes(d.originalIndex);
      return true;
    });

    if (dorksToOpen.length === 0) {
      alert("No dorks to open!");
      setIsOpening(false);
      return;
    }

    if (!confirm(`About to open ${dorksToOpen.length} tabs. Ensure your browser allows popups. Continue?`)) {
      setIsOpening(false);
      return;
    }

    for (const item of dorksToOpen) {
      if (stopOpeningRef.current) break;

      const { url } = makeLink(item.value);
      window.open(url, "_blank", "noopener,noreferrer");
      markAsOpened(item.originalIndex);

      // Wait 1.5 seconds between opens to avoid rate limits/blocking
      await new Promise(r => setTimeout(r, 1500));
    }

    setIsOpening(false);
  };

  const stopOpening = () => {
    stopOpeningRef.current = true;
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-left bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          Google Dork Launcher
        </h2>

        {/* CONTROLS AREA */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

          {/* 1. Target Domain */}
          <div className="lg:col-span-1 bg-gray-900/50 border border-gray-800 p-5 rounded-2xl">
            <label className="block mb-3 text-gray-400 text-sm font-medium uppercase tracking-wider">Target Domain</label>
            <input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="example.com"
              className="w-full p-3 bg-black border border-gray-700 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
            />
            <div className="mt-4 text-xs text-gray-500">
              Enter a domain to replace <code>{`{domain}`}</code> in dorks.
            </div>
          </div>

          {/* 2. Bulk Actions */}
          <div className="lg:col-span-1 bg-gray-900/50 border border-gray-800 p-5 rounded-2xl flex flex-col justify-between">
            <div className="mb-3 text-gray-400 text-sm font-medium uppercase tracking-wider">Automation</div>

            <div className="space-y-3">
              {!isOpening ? (
                <>
                  <button
                    onClick={() => openAllVisible(false)}
                    className="w-full p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Open All in View</span>
                  </button>
                  <button
                    onClick={() => openAllVisible(true)}
                    className="w-full p-3 bg-gray-800 hover:bg-gray-700 text-indigo-200 border border-indigo-900/50 rounded-xl font-medium transition-colors"
                  >
                    Open Unopened Only
                  </button>
                </>
              ) : (
                <button
                  onClick={stopOpening}
                  className="w-full p-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium animate-pulse"
                >
                  Stop Opening
                </button>
              )}
            </div>
          </div>

          {/* 3. Manage Dorks */}
          <div className="lg:col-span-1 bg-gray-900/50 border border-gray-800 p-5 rounded-2xl">
            <div className="mb-3 text-gray-400 text-sm font-medium uppercase tracking-wider">Add Custom Dork</div>
            <div className="flex flex-col gap-3">
              <input
                value={newDork}
                onChange={(e) => setNewDork(e.target.value)}
                placeholder='site:{domain} "password"'
                className="p-2 bg-black border border-gray-700 rounded-lg text-sm"
              />
              <div className="flex gap-2">
                <input
                  value={newDorkCategory}
                  onChange={(e) => setNewDorkCategory(e.target.value)}
                  placeholder="Category"
                  className="w-1/3 p-2 bg-black border border-gray-700 rounded-lg text-sm"
                />
                <button
                  onClick={addDork}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm"
                >
                  Add
                </button>
              </div>
              <div className="flex gap-2 mt-2">
                <button onClick={resetToDefaults} className="text-xs text-gray-500 hover:text-gray-300 underline">Reset Defaults</button>
                <button onClick={() => { navigator.clipboard.writeText(JSON.stringify(dorks, null, 2)); alert("Copied!"); }} className="text-xs text-gray-500 hover:text-gray-300 underline">Copy JSON</button>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT: SIDEBAR + GRID */}
        <div className="flex flex-col md:flex-row gap-8">

          {/* SIDEBAR CATEGORIES */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-6 space-y-1">
              <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3 px-2">Categories</h3>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${activeCategory === cat
                    ? "bg-indigo-600 text-white font-medium"
                    : "text-gray-400 hover:bg-gray-900 hover:text-gray-200"
                    }`}
                >
                  {cat}
                  {cat !== "All" && (
                    <span className="float-right opacity-50 text-xs mt-0.5">
                      {dorks.filter(d => d.category === cat).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* DORK GRID */}
          <div className="flex-1">
            <div className="mb-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white">{activeCategory} Dorks</h2>
              <span className="text-gray-500 text-sm">{filteredDorks.length} results</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDorks.map((item) => {
                const { text, url } = makeLink(item.value);
                const isOpened = openedDorks.includes(item.originalIndex);

                return (
                  <div
                    key={item.originalIndex}
                    className={`group border p-4 rounded-xl flex flex-col gap-3 transition-all ${isOpened
                      ? "bg-gray-900/30 border-gray-800 opacity-75"
                      : "bg-gray-900 border-gray-700 hover:border-gray-600"
                      }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="text-gray-300 text-sm font-mono break-all leading-relaxed">
                        {text}
                      </div>
                      <button
                        onClick={() => removeDork(item.originalIndex)}
                        className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="mt-auto pt-2">
                      <button
                        onClick={() => handleOpen(item.originalIndex, url)}
                        className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${isOpened
                          ? "bg-green-900/20 text-green-400 border border-green-900/50"
                          : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-600"
                          }`}
                      >
                        {isOpened ? "Opened ✓" : "Open Search"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
