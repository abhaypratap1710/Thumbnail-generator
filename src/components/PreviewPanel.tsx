import { DownloadIcon, ImageIcon, Loader2Icon } from "lucide-react";
import type { AspectRatio, IThumbnail } from "../assets/assets";

type PreviewPanelProps = {
  thumbnail: IThumbnail | null;
  isLoading: boolean;
  aspectRatio: AspectRatio;
};

const PreviewPanel = ({
  thumbnail,
  isLoading,
  aspectRatio,
}: PreviewPanelProps) => {
  const aspectClasses: Record<AspectRatio, string> = {
    "16:9": "aspect-video",
    "1:1": "aspect-square",
    "9:16": "aspect-[9/16]",
  };

  const onDownload = () => {
    if (!thumbnail?.image_url) return;
    window.open(thumbnail.image_url, "_blank");
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        className={`relative overflow-hidden rounded-xl bg-zinc-900/50 border border-white/5 shadow-2xl ${aspectClasses[aspectRatio]}`}
      >
        {/* Loading State */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/60 backdrop-blur-sm z-10">
            <Loader2Icon className="size-10 animate-spin text-pink-500" />
            <div className="text-center">
              <p className="text-base font-semibold text-zinc-100">
                AI is generating your thumbnail...
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                This may take 10–20 seconds
              </p>
            </div>
          </div>
        )}

        {/* Image Preview */}
        {!isLoading && thumbnail?.image_url && (
          <div className="group relative h-full w-full">
            <img
              src={thumbnail.image_url}
              alt={thumbnail.title}
              className="h-full w-full object-cover"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                onClick={onDownload}
                className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:scale-105 active:scale-95 shadow-lg"
              >
                <DownloadIcon className="size-4" />
                Download Thumbnail
              </button>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !thumbnail?.image_url && (
          <div className="absolute inset-0 m-4 flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-white/10 bg-black/20">
            <div className="flex size-20 items-center justify-center rounded-full bg-white/5 border border-white/10">
              <ImageIcon className="size-10 text-white/30" />
            </div>

            <div className="px-4 text-center">
              <p className="text-lg font-medium text-zinc-300">
                Generate your first thumbnail
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Fill out the form and click Generate
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviewPanel;