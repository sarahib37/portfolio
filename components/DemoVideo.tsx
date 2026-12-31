import type { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function embedUrl(url: string): string | null {
  const youtube = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{6,})/,
  );
  if (youtube?.[1]) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`;
  const loom = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/);
  if (loom?.[1]) return `https://www.loom.com/embed/${loom[1]}?autoplay=1`;
  return null;
}

export default function DemoVideo({
  title,
  url,
  poster,
  children,
}: {
  title: string;
  url: string;
  poster: string;
  children: ReactNode;
}) {
  const embed = embedUrl(url);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-5xl gap-0 overflow-hidden border-border bg-card p-0 sm:max-w-5xl">
        <div className="px-6 py-4 pr-14">
          <DialogTitle className="font-display text-lg font-semibold text-foreground">
            {title} — demo
          </DialogTitle>
          <DialogDescription className="sr-only">Video walkthrough of {title}</DialogDescription>
        </div>
        <div className="aspect-video w-full bg-background">
          {embed ? (
            <iframe
              src={embed}
              title={`${title} demo video`}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              className="size-full"
            />
          ) : (
            <video
              src={url}
              poster={poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              aria-label={`${title} demo video`}
              className="size-full object-contain"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}