"use client";

import Link from "next/link";

export default function Home() {
    const handleWhatsAppClick = () => {
        const decodedNumber = atob("OTE3OTgwNDQ5NTkz");
        const message = encodeURIComponent("Yo!!");
        window.open(`https://wa.me/${decodedNumber}?text=${message}`, "_blank", "noopener,noreferrer");
    };

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-neutral-950 text-neutral-100 px-6 text-center selection:bg-emerald-500/30">
            <div className="max-w-md space-y-6">
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">Why are you here????</h1>

                <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed">
                    You shouldn&apos;t be here. Since you are here i am guessing that you missed me or in your language
                    &ldquo;majhe majhe just...&rdquo; Is that so then you don&apos;t have to make things complicated.
                    You know where to find me.
                </p>

                {/* <div className="pt-4 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleWhatsAppClick}
            aria-label="Send a WhatsApp message"
            className="group inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 hover:scale-110 hover:bg-[#20bd5a] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <svg
              viewBox="0 0 32 32"
              className="w-8 h-8 fill-current"
              aria-hidden="true"
            >
              <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.564-1.722A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.467c-2.13 0-4.216-.573-6.038-1.656l-.433-.257-3.895 1.022 1.04-3.797-.282-.449a10.623 10.623 0 0 1-1.631-5.663c0-5.882 4.785-10.667 10.667-10.667 5.882 0 10.667 4.785 10.667 10.667 0 5.882-4.785 10.667-10.667 10.667zm5.852-7.988c-.32-.16-1.898-.937-2.192-1.044-.294-.107-.508-.16-.722.16-.214.32-.829 1.044-1.016 1.258-.187.214-.374.241-.695.08-.32-.16-1.353-.499-2.577-1.591-.953-.85-1.596-1.899-1.783-2.22-.187-.32-.02-.493.14-.653.144-.144.32-.374.481-.561.16-.187.214-.32.32-.534.107-.214.054-.401-.027-.561-.08-.16-.722-1.739-.989-2.381-.26-.625-.525-.54-.722-.55l-.615-.011c-.214 0-.561.08-.855.401-.294.32-1.122 1.097-1.122 2.675 0 1.578 1.149 3.103 1.309 3.317.16.214 2.261 3.452 5.478 4.841.765.33 1.362.528 1.828.675.768.244 1.467.21 2.02.127.616-.092 1.898-.776 2.165-1.525.267-.749.267-1.391.187-1.525-.08-.134-.294-.214-.615-.374z" />
            </svg>
          </button>
          <span className="text-xs text-neutral-500">Tap to send &ldquo;Yo!!&rdquo;</span>
        </div> */}
            </div>

            <footer className="fixed bottom-6 text-xs text-neutral-600 hover:text-neutral-400 transition-colors">
                <Link href="/archive">View archive</Link>
            </footer>
        </main>
    );
}
