// // import { useEffect, useState } from "react";
// // import { AnimatePresence, motion } from "framer-motion";
// // import { Menu, X } from "lucide-react";
// // import { MagneticLink } from "./primitives";
// // import { cn } from "@/lib/utils";

// // const links = [
// //   { href: "#about", label: "Society" },
// //   { href: "#conference", label: "Conference" },
// //   { href: "#past-conferences", label: "Past Conferences" },
// //   { href: "#speakers", label: "Speakers" },
// //   { href: "#workshops", label: "Workshops" },
// // ];

// // export function Nav() {
// //   const [scrolled, setScrolled] = useState(false);
// //   const [open, setOpen] = useState(false);

// //   useEffect(() => {
// //     const onScroll = () => setScrolled(window.scrollY > 40);
// //     onScroll();
// //     window.addEventListener("scroll", onScroll, { passive: true });
// //     return () => window.removeEventListener("scroll", onScroll);
// //   }, []);

// //   return (
// //     <header
// //       className={cn(
// //         "fixed inset-x-0 top-0 z-[60] transition-all duration-700 ease-[var(--ease-luxe)]",
// //         scrolled ? "py-3" : "py-6",
// //       )}
// //     >
// //       <nav
// //         aria-label="Primary"
// //         className={cn(
// //           "mx-auto flex w-[min(94vw,80rem)] items-center justify-between rounded-full border border-slate-200 bg-white/90 px-5 py-3 transition-all duration-300",
// //           scrolled ? "shadow-sm" : "border-transparent bg-transparent",
// //         )}
// //       >
// //         <a href="#top" className="group flex items-center gap-2.5" aria-label="Home">
// //           <img
// //             src={sdfLogo}
// //             alt="SDF logo"
// //             className="h-10 w-10 rounded-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-12 sm:w-12"
// //           />
// //           <span className="font-display text-[11px] font-medium tracking-[-0.02em] sm:text-sm md:text-base">
// //             <span className="hidden sm:inline">Society For Digital Forensics</span>
// //           </span>
// //         </a>

// //         <ul className="hidden items-center gap-1 lg:flex">
// //           {links.map((l) => (
// //             <li key={l.href}>
// //               <a
// //                 href={l.href}
// //                 className="group relative rounded-full px-4 py-2 text-[13px] text-muted-foreground transition-colors duration-300 hover:text-foreground"
// //               >
// //                 {l.label}
// //                 <span className="absolute inset-x-4 -bottom-0.5 h-px scale-x-0 bg-primary/70 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:scale-x-100" />
// //               </a>
// //             </li>
// //           ))}
// //         </ul>

// //         <div className="flex items-center gap-2">
// //           <MagneticLink
// //             href="#join"
// //             className="hidden px-5 py-2.5 text-[13px] sm:inline-flex"
// //           >
// //             Contact Us
// //           </MagneticLink>
// //           <button
// //             type="button"
// //             onClick={() => setOpen((v) => !v)}
// //             aria-label={open ? "Close menu" : "Open menu"}
// //             aria-expanded={open}
// //             className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground lg:hidden"
// //           >
// //             {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
// //           </button>
// //         </div>
// //       </nav>

// //       <AnimatePresence>
// //         {open ? (
// //           <motion.div
// //             initial={{ opacity: 0, y: -12 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             exit={{ opacity: 0, y: -12 }}
// //             transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
// //             className="mx-auto mt-3 w-[min(94vw,80rem)] rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:hidden"
// //           >
// //             <ul className="flex flex-col">
// //               {links.map((l) => (
// //                 <li key={l.href}>
// //                   <a
// //                     href={l.href}
// //                     onClick={() => setOpen(false)}
// //                     className="block border-b border-border/60 py-3.5 font-display text-lg tracking-tight last:border-0"
// //                   >
// //                     {l.label}
// //                   </a>
// //                 </li>
// //               ))}
// //             </ul>
// //           </motion.div>
// //         ) : null}
// //       </AnimatePresence>
// //     </header>
// //   );
// // }



// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Menu, X } from "lucide-react";
// import { MagneticLink } from "./primitives";
// import { cn } from "@/lib/utils";

// const links = [
//   { href: "#about", label: "About Society" },
//   { href: "#membership", label: "Membership" },
//   { href: "#events", label: "Events" },
//   { href: "#join", label: "Contact Us" },
// ];

// export function Nav() {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);

//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });

//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <header
//       className={cn(
//         "fixed inset-x-0 top-0 z-[60] transition-all duration-700 ease-[var(--ease-luxe)]",
//         scrolled ? "py-3" : "py-6",
//       )}
//     >
//       <nav
//         aria-label="Primary"
//         className={cn(
//           "mx-auto flex w-[min(94vw,80rem)] items-center justify-between rounded-full border border-slate-200 bg-white/90 px-5 py-3 transition-all duration-300",
//           scrolled ? "shadow-sm" : "border-transparent bg-transparent",
//         )}
//       >
//         {/* Logo */}
//         <a
//           href="#top"
//           className="group flex items-center gap-2.5"
//           aria-label="Home"
//         >
//           <img
//             src={sdfLogo}
//             alt="SDF logo"
//             className="h-10 w-10 rounded-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-12 sm:w-12"
//           />

//           <span className="font-display text-[11px] font-medium tracking-[-0.02em] sm:text-sm md:text-base">
//             <span className="hidden sm:inline">
//               Society For Digital Forensics
//             </span>
//           </span>
//         </a>

//         {/* Desktop Navigation */}
//         <ul className="hidden items-center gap-1 lg:flex">
//           {links.map((link) => (
//             <li key={link.href}>
//               <a
//                 href={link.href}
//                 className="group relative rounded-full px-4 py-2 text-[13px] text-muted-foreground transition-colors duration-300 hover:text-foreground"
//               >
//                 {link.label}

//                 <span className="absolute inset-x-4 -bottom-0.5 h-px scale-x-0 bg-primary/70 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:scale-x-100" />
//               </a>
//             </li>
//           ))}
//         </ul>

//         {/* Right Side */}
//         <div className="flex items-center gap-2">
//           {/* Contact Us - Desktop */}
//           <MagneticLink
//             href="#join"
//             className="hidden px-5 py-2.5 text-[13px] sm:inline-flex"
//           >
//             Contact Us
//           </MagneticLink>

//           {/* Mobile Menu Button */}
//           <button
//             type="button"
//             onClick={() => setOpen((value) => !value)}
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//             className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground lg:hidden"
//           >
//             {open ? (
//               <X className="h-4 w-4" />
//             ) : (
//               <Menu className="h-4 w-4" />
//             )}
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Navigation */}
//       <AnimatePresence>
//         {open ? (
//           <motion.div
//             initial={{ opacity: 0, y: -12 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -12 }}
//             transition={{
//               duration: 0.45,
//               ease: [0.19, 1, 0.22, 1],
//             }}
//             className="mx-auto mt-3 w-[min(94vw,80rem)] rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:hidden"
//           >
//             <ul className="flex flex-col">
//               {links.map((link) => (
//                 <li key={link.href}>
//                   <a
//                     href={link.href}
//                     onClick={() => setOpen(false)}
//                     className="block border-b border-border/60 py-3.5 font-display text-lg tracking-tight last:border-0"
//                   >
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         ) : null}
//       </AnimatePresence>
//     </header>
//   );
// }

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MagneticLink } from "./primitives";
import { cn } from "@/lib/utils";
import sdfMarkDarkNoBg from "@/logo/SDF-mark-dark-no-bg.svg";

const links = [
  { href: "/#speakers", label: "About Society" },
  { href: "/membership", label: "Membership" },
  { href: "/#highlights", label: "Events" },
  { href: "/ifip-conference", label: "IFIP Conference" },
  { href: "/#join", label: "Contact Us" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[60] transition-all duration-500 ease-[var(--ease-luxe)]",
      )}
    >
      <nav
        aria-label="Primary"
        className={cn(
          "flex h-[70.4px] w-full items-center justify-between px-3 transition-[height,background-color,box-shadow] duration-300 sm:h-[74.8px] sm:px-5 lg:px-8",
          scrolled
            ? "bg-slate-950/95 text-white shadow-[0_14px_44px_rgba(0,0,0,0.34),0_-1px_0_rgba(255,255,255,0.04)_inset] backdrop-blur-2xl"
            : "bg-transparent text-white",
        )}
      >
        {/* Logo */}
        <a
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Home"
        >
          <span className="relative h-10 w-10 shrink-0 transition-transform duration-500 group-hover:scale-[1.04] sm:h-12 sm:w-12">
            <img
              src={sdfMarkDarkNoBg}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="h-full w-full object-contain brightness-[1.45] contrast-[1.12] saturate-[1.12] drop-shadow-[0_3px_10px_rgba(0,0,0,0.82)]"
            />
          </span>
          <span className="ml-2.5 font-display text-lg font-medium tracking-[0.08em] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-xl">
            SDF
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative px-3 py-2 text-[13.8px] text-white/90 drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)] transition-colors duration-300 hover:text-white xl:px-4 xl:text-[14.95px]"
              >
                {link.label}

                <span
                  className={cn(
                    "absolute inset-x-3 bottom-0 h-px scale-x-0 bg-white/90 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:scale-x-100",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Generic CTA */}
          <MagneticLink
            href="/#workshops"
            className="hidden h-9 items-center border border-white/35 bg-transparent px-4 text-[13.8px] text-white shadow-none backdrop-blur-none sm:inline-flex xl:px-5 xl:text-[14.95px]"
          >
            Learn More
          </MagneticLink>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className={cn(
              "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 lg:hidden",
            )}
          >
            {open ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{
              duration: 0.45,
              ease: [0.19, 1, 0.22, 1],
            }}
            className="fixed inset-x-0 top-[70.4px] max-h-[calc(100dvh-70.4px)] overflow-y-auto bg-slate-950/95 px-5 py-5 text-white shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:top-[74.8px] sm:max-h-[calc(100dvh-74.8px)] lg:hidden"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/10 py-3 font-display text-[18.4px] tracking-tight text-white last:border-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile CTA */}
            <a
              href="/#join"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-full bg-primary px-5 py-3 text-center text-[16.1px] font-medium text-primary-foreground"
            >
              Get Involved
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
