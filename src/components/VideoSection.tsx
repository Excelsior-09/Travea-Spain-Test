'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Market } from '@/lib/config';

interface VideoItem {
  id: string;
  src: string;
  poster: string;
  title: {
    es: string;
    pt: string;
  };
  duration: string;
}

const VIDEOS: VideoItem[] = [
  {
    id: 'v1',
    src: '/videos/video01.mp4',
    poster: '/videos/video01-poster.jpg',
    title: {
      es: 'Así de fácil es rellenar y usar tu Travéa',
      pt: 'Assim é fácil encher e usar o seu Travéa',
    },
    duration: '0:18',
  },
  {
    id: 'v2',
    src: '/videos/video02.mp4',
    poster: '/videos/video02-poster.jpg',
    title: {
      es: 'Demostración de giro y dispensación',
      pt: 'Demonstração de rotação e dosagem',
    },
    duration: '0:15',
  },
  {
    id: 'v3',
    src: '/videos/video03.mp4',
    poster: '/videos/video03-poster.jpg',
    title: {
      es: 'Preparando tu neceser de viaje',
      pt: 'A preparar o nécessaire de viagem',
    },
    duration: '0:25',
  },
];

interface VideoSectionProps {
  market: Market;
}

export default function VideoSection({ market }: VideoSectionProps) {
  const isEs = market === 'es';
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const closeModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setActiveVideo(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    if (activeVideo) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [activeVideo]);

  return (
    <div id="video" className="mt-12 pt-10 border-t border-borderLight">
      {/* Compact Header */}
      <div className="text-center max-w-xl mx-auto mb-7">
        <h3 className="text-xl sm:text-2xl font-normal text-charcoal font-serif tracking-tight">
          {isEs ? 'Ver Travéa en acción' : 'Veja o Travéa em ação'}
        </h3>
        <p className="text-sm text-charcoal-muted mt-1.5">
          {isEs
            ? 'Descubre cómo usar tu botella de viaje 4 en 1.'
            : 'Descubra como usar a sua garrafa de viagem 4 em 1.'}
        </p>
      </div>

      {/* Compact 3-Video Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 max-w-2xl mx-auto">
        {VIDEOS.map((video, idx) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setActiveVideo(video)}
            className={`group text-left bg-white rounded-2xl overflow-hidden border border-borderLight shadow-subtle hover:shadow-card transition-all cursor-pointer flex flex-col ${
              idx === 2 ? 'col-span-2 sm:col-span-1 max-w-[220px] sm:max-w-none mx-auto w-full' : ''
            }`}
          >
            {/* 4:5 Portrait Poster (Actual Video Opening Frame) */}
            <div className="relative aspect-[4/5] w-full bg-ivory overflow-hidden">
              <Image
                src={video.poster}
                alt={video.title[market]}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 45vw, 220px"
              />

              {/* Subtle Dark Overlay */}
              <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/10 transition-colors" />

              {/* Duration Badge */}
              <div className="absolute bottom-2 right-2 bg-charcoal/80 text-white text-[11px] font-mono font-medium px-2 py-0.5 rounded">
                {video.duration}
              </div>

              {/* Small Play Icon Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/95 text-olive flex items-center justify-center shadow-card group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 ml-0.5 text-olive" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Compact Title */}
            <div className="p-3">
              <p className="text-xs font-semibold text-charcoal group-hover:text-olive transition-colors line-clamp-2 leading-snug">
                {video.title[market]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/85 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/15 animate-modal"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-charcoal text-white border-b border-white/10">
              <span className="text-xs sm:text-sm font-semibold truncate pr-3">
                {activeVideo.title[market]}
              </span>
              <button
                type="button"
                onClick={closeModal}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                aria-label={isEs ? 'Cerrar vídeo' : 'Fechar vídeo'}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Video Player (No autoplay with sound) */}
            <div className="relative aspect-[9/16] max-h-[75vh] w-full bg-black mx-auto">
              <video
                ref={videoRef}
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
