import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    // Replicating body and :root styles
    // bg-[#242424] matches the original dark background
    // text-white/87 matches rgba(255, 255, 255, 0.87)
    <div className="flex min-h-screen w-full flex-col place-items-center justify-center bg-[#242424] font-sans text-white/87 antialiased selection:bg-cyan-500 selection:text-white">
      {/* Replicating #root max-width and centering */}
      <div className="mx-auto max-w-[1280px] p-8 text-center">
        {/* Logo Container */}
        <div className="mb-8 flex justify-center gap-4 sm:gap-8">
          <a
            href="https://vite.dev"
            target="_blank"
            rel="noreferrer"
            className="group"
          >
            <img
              src="https://vitejs.dev/logo.svg"
              className="transition-filter h-24 p-6 duration-300 group-hover:drop-shadow-[0_0_2em_#646cffaa]"
              alt="Vite logo"
            />
          </a>
          <a
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
            className="group"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
              className="transition-filter h-24 p-6 duration-300 group-hover:drop-shadow-[0_0_2em_#61dafbaa] motion-safe:animate-[spin_20s_linear_infinite]"
              alt="React logo"
            />
          </a>
        </div>

        {/* H1 Styling */}
        <h1 className="mb-8 text-[3.2em] leading-[1.1] font-bold">Vite + React</h1>

        {/* Card Styling */}
        <div className="p-8">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="cursor-pointer rounded-lg border border-transparent bg-[#1a1a1a] px-[1.2em] py-[0.6em] text-[1em] font-medium transition-colors duration-250 hover:border-[#646cff] focus:outline-4 focus:outline-blue-500"
          >
            count is {count}
          </button>

          <p className="mt-4">
            Edit <code className="rounded bg-white/5 px-1 py-0.5 font-mono">src/App.jsx</code> and
            save to test HMR
          </p>
        </div>

        <p className="text-[#888]">Click on the Vite and React logos to learn more</p>
      </div>
    </div>
  );
}
