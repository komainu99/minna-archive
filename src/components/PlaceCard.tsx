"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import type { Place, PlaceRelation } from "@/types/place";

type PlaceCardProps = {
  place: Place | null;
  relations: PlaceRelation[];
  onClose: () => void;
};

const categoryLabel: Record<Place["category"], string> = {
  history: "歴史",
  nature: "自然",
  culture: "文化",
  memory: "記憶",
  testimony: "証言",
};

export function PlaceCard({ place, relations, onClose }: PlaceCardProps) {
  return (
    <AnimatePresence>
      {place ? (
        <motion.aside
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto fixed inset-x-4 bottom-4 z-20 max-h-[78vh] overflow-hidden rounded-lg border border-white/12 bg-[#10161c]/88 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:inset-x-auto md:bottom-6 md:right-6 md:w-[390px]"
        >
          <div className="relative h-44 overflow-hidden">
            <Image
              src={place.imageUrl}
              alt={place.title}
              fill
              sizes="(min-width: 768px) 390px, calc(100vw - 32px)"
              className="object-cover opacity-88"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10161c] via-[#10161c]/20 to-transparent" />
            <button
              type="button"
              onClick={onClose}
              aria-label="詳細を閉じる"
              className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-black/35 text-lg leading-none text-white/80 transition hover:bg-black/55 hover:text-white"
            >
              ×
            </button>
          </div>

          <div className="space-y-4 p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-emerald-200/20 bg-emerald-200/8 px-3 py-1 text-xs text-emerald-100/85">
                  {categoryLabel[place.category]}
                </span>
                <span className="text-xs text-slate-300/65">記録者: {place.recorderName}</span>
              </div>
              <h2 className="text-xl font-semibold tracking-normal text-slate-50">
                {place.title}
              </h2>
            </div>

            <p className="text-sm leading-6 text-slate-200/82">{place.wikipediaSummary}</p>
            <p className="border-l border-cyan-200/25 pl-3 text-sm leading-6 text-slate-300/68">
              {place.description}
            </p>

            <audio controls src={place.audioUrl} className="h-9 w-full opacity-90" />

            {relations.length > 0 ? (
              <div className="rounded-md border border-white/8 bg-white/[0.035] p-3">
                <p className="mb-2 text-xs text-slate-300/65">浮かび上がった関係</p>
                <div className="space-y-2">
                  {relations.map((relation) => (
                    <p key={relation.id} className="text-xs leading-5 text-slate-200/76">
                      {relation.description}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
