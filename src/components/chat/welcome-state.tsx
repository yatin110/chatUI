"use client";

import { motion } from "framer-motion";
import { getCategory } from "@/lib/categories";
import { neoWorkflows } from "@/lib/neo-framework";
import { useChatStore } from "@/store/chat-store";

export function WelcomeState() {
  const activeCategoryId = useChatStore((state) => state.activeCategoryId);
  const activeCategory = getCategory(activeCategoryId);
  const ActiveIcon = activeCategory.icon;

  return (
    <div className="flex h-full overflow-y-auto px-4 pb-36 pt-6 md:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-start py-4 md:py-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="company-red-rule w-full bg-white/60 py-8 pl-7 pr-4 backdrop-blur-sm dark:bg-white/[0.035] md:py-10 md:pl-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 border border-red-500/35 bg-red-600/10 px-3 py-1 text-xs font-semibold uppercase text-red-700 dark:text-red-200">
            <ActiveIcon className="h-3.5 w-3.5" />
            {activeCategory.welcome}
          </div>
          <div className="mb-4 flex items-center gap-3">
            <div className="text-3xl font-black text-red-600 md:text-5xl">Company</div>
            <div className="h-9 w-px bg-border md:h-12" />
            <div className="text-sm font-semibold uppercase text-muted-foreground md:text-base">
              Investment Bank AI
            </div>
          </div>
          <h1 className="text-balance text-5xl font-semibold tracking-normal text-foreground md:text-7xl">
            Banking is our <span className="aurora-text">craft.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Move from market questions to focused documentation and country risk analysis with a
            secure workspace shaped for institutional advice, tailored ideas, and execution.
          </p>
        </motion.div>
        <div className="mt-5 grid gap-3 lg:grid-cols-4">
          {neoWorkflows.map((workflow, index) => {
            const Icon = workflow.icon;

            return (
              <motion.div
                key={workflow.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 + index * 0.04 }}
                className="border border-border bg-white/82 p-4 shadow-sm backdrop-blur dark:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase text-red-600">
                      {workflow.label}
                    </div>
                    <div className="mt-1 text-sm font-semibold">{workflow.value}</div>
                  </div>
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                </div>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {workflow.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
