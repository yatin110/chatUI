"use client";

import { motion } from "framer-motion";
import { LockKeyhole, Search } from "lucide-react";
import { neoCapabilities, neoStatusItems } from "@/lib/neo-framework";
import { cn } from "@/lib/utils";

export function NeoWorkspaceBar() {
  return (
    <div className="border-b border-border/80 bg-zinc-950 text-white">
      <div className="flex items-center gap-3 overflow-x-auto px-3 py-2 md:px-5">
        <div className="flex shrink-0 items-center gap-2 border-r border-white/15 pr-4">
          <div className="grid h-8 w-8 place-items-center bg-red-600 text-[11px] font-black">
            NEO
          </div>
          <div className="leading-tight">
            <div className="text-xs font-semibold uppercase">Company Neo</div>
            <div className="text-[11px] text-white/55">Cross-asset command layer</div>
          </div>
        </div>
        <div className="flex min-w-max items-center gap-1.5">
          {neoCapabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className={cn(
                  "flex h-8 items-center gap-2 border border-white/10 px-2.5 text-[11px] font-semibold uppercase text-white/74 transition-colors",
                  "hover:border-red-500/60 hover:bg-red-600/15 hover:text-white"
                )}
                title={item.description}
              >
                <Icon className="h-3.5 w-3.5 text-red-400" />
                {item.label}
              </motion.button>
            );
          })}
        </div>
        <div className="ml-auto hidden shrink-0 items-center gap-2 xl:flex">
          <Search className="h-3.5 w-3.5 text-white/45" />
          {neoStatusItems.map((item) => (
            <div key={item.label} className="border-l border-white/10 pl-3 leading-tight">
              <div className="text-[10px] uppercase text-white/40">{item.label}</div>
              <div className="text-[11px] font-semibold text-white/78">{item.value}</div>
            </div>
          ))}
          <LockKeyhole className="h-3.5 w-3.5 text-red-400" />
        </div>
      </div>
    </div>
  );
}
