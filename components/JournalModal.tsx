'use client';

import React from 'react';
import { X } from 'lucide-react';
import type { JournalStory } from '@/lib/catalog';

interface JournalModalProps {
  story: JournalStory | null;
  onClose: () => void;
}

export default function JournalModal({ story, onClose }: JournalModalProps) {
  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171614]/45"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
    >
      <article className="flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E5E5] bg-white px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#6B655D]">
            <span>{story.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{story.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{story.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close journal article"
            className="flex h-10 w-10 items-center justify-center text-[#6B655D] hover:text-[#171614]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <img
          src={story.image}
          alt={story.title}
          referrerPolicy="no-referrer"
          className="h-72 w-full object-cover"
        />

        <div className="px-8 py-10">
          <h2 className="font-serif text-3xl font-normal leading-tight text-[#171614] text-balance lg:text-4xl">
            {story.title}
          </h2>
          <p className="mt-4 font-serif text-xl italic leading-relaxed text-[#6B655D]">
            {story.excerpt}
          </p>
          <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#2F2C28]">
            {story.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
