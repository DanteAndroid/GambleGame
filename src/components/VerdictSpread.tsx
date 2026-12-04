import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type TouchEvent,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Maximize2,
  Upload,
  X,
} from 'lucide-react';
import type { GambleRecord } from '../types/gamble';
import { compressImageFileToWebP, formatByteSize } from '../utils/imageCompress';
import {
  clampGalleryIndex,
  getAdjacentGalleryIndices,
  getGallerySlideLabel,
  stepGalleryIndex,
} from '../utils/galleryNav';
import { getDisplayImageUrl, getThumbImageUrl, hasLocalAsset } from '../utils/imageUrl';
import { MangaSilhouette } from './MangaSilhouette';

interface VerdictSpreadProps {
  gamble: GambleRecord;
  seriesTitle?: string;
  activeImageIndex?: number;
  onChangeImageIndex?: (index: number) => void;
  onLightboxOpenChange?: (open: boolean) => void;
  isEditing?: boolean;
  titleOverride?: string;
  draftArtworkUrl?: string | null;
  draftGalleryUrl?: string | null;
  draftSeriesCoverUrl?: string | null;
  onSelectDraftArtwork?: (dataUrl: string) => void;
  onSelectDraftGallery?: (dataUrl: string) => void;
  onSelectDraftSeriesCover?: (dataUrl: string) => void;
  onClearDraftArtwork?: () => void;
  onClearDraftGallery?: () => void;
  onClearDraftSeriesCover?: () => void;
}

export function VerdictSpread({
  gamble,
  seriesTitle,
  activeImageIndex = 0,
  onChangeImageIndex,
  onLightboxOpenChange,
  isEditing = false,
  titleOverride,
  draftArtworkUrl = null,
  draftGalleryUrl = null,
  draftSeriesCoverUrl = null,
  onSelectDraftArtwork,
  onSelectDraftGallery,
  onSelectDraftSeriesCover,
  onClearDraftArtwork,
  onClearDraftGallery,
  onClearDraftSeriesCover,
}: VerdictSpreadProps) {
  const artworkInputId = useId();
  const galleryInputId = useId();
  const seriesCoverInputId = useId();
  const mainImgRef = useRef<HTMLImageElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const thumbButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStartXRef = useRef<number | null>(null);

  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadInfo, setUploadInfo] = useState<string | null>(null);
  const [compressing, setCompressing] = useState(false);

  const gallery =
    gamble.galleryUrls && gamble.galleryUrls.length > 0
      ? gamble.galleryUrls
      : [gamble.artworkUrl];
  const safeIndex = clampGalleryIndex(activeImageIndex, gallery.length);
  const baseArtUrl = gallery[safeIndex];
  const showingDraftArtwork = isEditing && Boolean(draftArtworkUrl);
  const activeArtUrl = showingDraftArtwork && draftArtworkUrl ? draftArtworkUrl : baseArtUrl;
  const displaySrc = getDisplayImageUrl(activeArtUrl);
  const isInteriorMangaPage = !showingDraftArtwork && safeIndex > 0;
  const hasMultipleImages = gallery.length > 1;
  const slideLabel = getGallerySlideLabel(safeIndex, gallery.length);

  const displayTitle =
    isEditing && titleOverride && titleOverride.trim().length > 0
      ? titleOverride
      : gamble.title;

  const setLightbox = useCallback(
    (next: boolean) => {
      setLightboxOpen(next);
      onLightboxOpenChange?.(next);
    },
    [onLightboxOpenChange]
  );

  useEffect(() => {
    return () => {
      onLightboxOpenChange?.(false);
    };
  }, [onLightboxOpenChange]);

  useEffect(() => {
    setImageFailed(false);
    const imgEl = mainImgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setImageLoaded(true);
    } else {
      setImageLoaded(false);
    }
  }, [gamble.id, displaySrc]);

  // Warm adjacent display images in browser cache so switching feels instantaneous
  useEffect(() => {
    if (gallery.length <= 1) return;
    const neighbors = getAdjacentGalleryIndices(safeIndex, gallery.length);
    for (const idx of neighbors) {
      const url = gallery[idx];
      if (!url || !hasLocalAsset(url)) continue;
      const preloader = new Image();
      preloader.decoding = 'async';
      preloader.src = getDisplayImageUrl(url);
    }
  }, [gallery, safeIndex]);

  // Scroll ONLY the horizontal thumbnail strip (never vertically scroll the window)
  useEffect(() => {
    const strip = thumbStripRef.current;
    const activeBtn = thumbButtonRefs.current[safeIndex];
    if (!strip || !activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.offsetWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [safeIndex]);

  useEffect(() => {
    if (!isEditing) {
      setUploadError(null);
      setUploadInfo(null);
      setCompressing(false);
    }
  }, [isEditing]);

  const handleSelectIndex = useCallback(
    (nextIdx: number) => {
      if (!onChangeImageIndex) return;
      onChangeImageIndex(clampGalleryIndex(nextIdx, gallery.length));
    },
    [gallery.length, onChangeImageIndex]
  );

  const handleStep = useCallback(
    (delta: number) => {
      if (!onChangeImageIndex || gallery.length <= 1) return;
      onChangeImageIndex(stepGalleryIndex(safeIndex, delta, gallery.length));
    },
    [gallery.length, onChangeImageIndex, safeIndex]
  );

  // Lightbox keyboard navigation & scroll lock
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setLightbox(false);
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        e.preventDefault();
        e.stopPropagation();
        handleStep(-1);
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        e.preventDefault();
        e.stopPropagation();
        handleStep(1);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [lightboxOpen, gallery.length, handleStep, setLightbox]);

  const handleTouchStart = (e: TouchEvent) => {
    if (gallery.length <= 1) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (gallery.length <= 1 || touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) >= 44) {
      handleStep(deltaX < 0 ? 1 : -1);
    }
  };

  const handleFileRead = async (
    e: ChangeEvent<HTMLInputElement>,
    onLoaded?: (dataUrl: string) => void
  ) => {
    setUploadError(null);
    setUploadInfo(null);
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onLoaded) return;

    setCompressing(true);
    try {
      const result = await compressImageFileToWebP(file);
      onLoaded(result.dataUrl);
      const savedPct =
        result.originalBytes > result.outputBytes
          ? Math.round((1 - result.outputBytes / result.originalBytes) * 100)
          : 0;
      const fmtLabel =
        result.format === 'webp' ? 'WebP' : result.format === 'jpeg' ? 'JPG' : '原格式';
      setUploadInfo(
        `已优化为 ${fmtLabel}（${result.width}×${result.height} · ${formatByteSize(result.outputBytes)}${
          savedPct >= 5 ? `，体积减小 ${savedPct}%` : ''
        }）`
      );
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '读取图片失败，请重试');
    } finally {
      setCompressing(false);
    }
  };

  const canOpenLightbox = !isEditing && !imageFailed && hasLocalAsset(activeArtUrl);

  return (
    <figure className="flex flex-col">
      {/* Top Bar: Archival Index + Active Slide Counter & Zoom */}
      <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-[var(--border-subtle)]">
        <span className="tabular-nums text-[11px] font-medium tracking-[0.16em] text-[var(--brass)] whitespace-nowrap shrink-0">
          {gamble.archiveCode}
        </span>

        {isEditing ? (
          <span className="text-[11px] tracking-[0.08em] text-[var(--accent)] font-medium whitespace-nowrap shrink-0">
            纠错编辑中
          </span>
        ) : (
          <div className="flex items-center gap-2.5 min-w-0">
            {hasMultipleImages && (
              <span
                data-testid="gallery-slide-status"
                className="text-[11.5px] tabular-nums text-[var(--text-muted)] truncate"
              >
                {slideLabel} ·{' '}
                <span className="text-[var(--brass)] font-medium">
                  {String(safeIndex + 1).padStart(2, '0')}
                </span>
                /{String(gallery.length).padStart(2, '0')}
              </span>
            )}
            {canOpenLightbox && (
              <button
                type="button"
                data-testid="open-lightbox-btn"
                onClick={() => setLightbox(true)}
                aria-label="放大查看高清漫画画面"
                title="放大查看原图"
                className="inline-flex items-center gap-1 text-[11.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>大图</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Full-Bleed B6 Exhibition Print Plate with Direct On-Image Switch Controls */}
      <div
        data-testid="verdict-spread-plate"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`group/plate relative w-full aspect-[128/182] rounded-md overflow-hidden ring-1 ring-[var(--img-ring)] cover-plate-shadow select-none ${
          isInteriorMangaPage ? 'bg-[#090A0D]' : 'bg-[var(--bg-img)]'
        }`}
      >
        {!imageFailed && hasLocalAsset(activeArtUrl) ? (
          <button
            type="button"
            data-testid="verdict-spread-zoom-trigger"
            onClick={() => {
              if (canOpenLightbox) setLightbox(true);
            }}
            aria-label={
              canOpenLightbox
                ? `点击放大查看《${displayTitle}》${slideLabel}`
                : displayTitle
            }
            className={`relative block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--brass)] ${
              canOpenLightbox ? 'cursor-zoom-in' : 'cursor-default'
            }`}
          >
            <img
              ref={mainImgRef}
              key={displaySrc}
              src={displaySrc}
              alt={`${displayTitle} · ${slideLabel}`}
              width={512}
              height={728}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageFailed(true);
                setImageLoaded(true);
              }}
              className={`w-full h-full block transition-opacity duration-250 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              } ${
                isInteriorMangaPage
                  ? 'object-contain'
                  : `object-cover ${gamble.cardImagePosition ?? 'object-top'}`
              }`}
            />
          </button>
        ) : (
          <div
            className="w-full h-full bg-[#09090B] flex items-center justify-center p-8"
            aria-hidden="true"
          >
            <MangaSilhouette motif={gamble.motif} className="w-60 h-auto" />
          </div>
        )}

        {/* Direct On-Image Prev / Next Buttons for Effortless Page Flipping */}
        {hasMultipleImages && !isEditing && onChangeImageIndex && (
          <>
            <button
              type="button"
              data-testid="plate-prev-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleStep(-1);
              }}
              aria-label="上一张画面"
              title="上一张画面"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/62 hover:bg-black/85 text-white/92 hover:text-white border border-white/18 backdrop-blur-xs transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-4.5 h-4.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              data-testid="plate-next-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleStep(1);
              }}
              aria-label="下一张画面"
              title="下一张画面"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/62 hover:bg-black/85 text-white/92 hover:text-white border border-white/18 backdrop-blur-xs transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          </>
        )}

        {isEditing && draftArtworkUrl && (
          <span className="pointer-events-none absolute top-3 left-3 z-10 px-2 py-1 text-[11px] font-medium bg-black/82 text-[#F4F0E8] border border-[var(--brass)]/70">
            新主图预览（待审）
          </span>
        )}

        {/* Bottom Title Overlay — Shown on Volume Cover, Hidden on Interior Manga Scans so Art & Dialogue Stay Unobstructed */}
        {!isInteriorMangaPage ? (
          <div
            data-testid="detail-cover-title-overlay"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/95 via-black/65 to-transparent pt-16 sm:pt-24 pb-4 sm:pb-5 px-4 sm:px-5"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-4 h-[2px] bg-[var(--accent)] shrink-0" />
              <p
                lang="ja"
                translate="no"
                className="font-mincho text-[11px] sm:text-[12px] tracking-[0.08em] text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] truncate"
              >
                {gamble.japaneseTitle}
              </p>
            </div>
            <h1 className="font-display font-normal text-[26px] min-[400px]:text-[30px] md:text-[32px] xl:text-[36px] leading-[1.12] tracking-[0.04em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
              {displayTitle}
            </h1>
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/78 to-transparent pt-8 pb-2.5 px-3.5 flex items-center justify-between gap-2 text-[11px] text-white/85">
            <h1 className="truncate font-medium">{displayTitle}</h1>
            <span className="shrink-0 text-white/65">点击放大看清细节</span>
          </div>
        )}
      </div>

      {/* Inline Artwork Upload Controls (Visible ONLY in 纠错 Edit Mode) */}
      {isEditing && (
        <div
          data-testid="detail-edit-image-controls"
          className="mt-4 p-4 bg-[var(--bg-card)] border border-[var(--brass-muted)] space-y-3"
        >
          <p className="text-[11.5px] font-medium tracking-[0.06em] text-[var(--brass)]">
            图片纠错（可选 · 审核通过后生效）
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={artworkInputId}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--bg-inset)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{draftArtworkUrl ? '重新选择主图' : '替换本局主图'}</span>
            </label>
            <input
              id={artworkInputId}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(e) => handleFileRead(e, onSelectDraftArtwork)}
              className="sr-only"
            />

            {draftArtworkUrl && onClearDraftArtwork && (
              <button
                type="button"
                onClick={onClearDraftArtwork}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
              >
                <X className="w-3 h-3" aria-hidden="true" />
                <span>还原主图</span>
              </button>
            )}

            <label
              htmlFor={galleryInputId}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--bg-inset)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{draftGalleryUrl ? '更换待追加配图' : '追加原漫配图'}</span>
            </label>
            <input
              id={galleryInputId}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(e) => handleFileRead(e, onSelectDraftGallery)}
              className="sr-only"
            />

            {onSelectDraftSeriesCover && (
              <>
                <label
                  htmlFor={seriesCoverInputId}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--bg-inset)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {draftSeriesCoverUrl
                      ? '重选作品封面'
                      : `更换${seriesTitle ? `《${seriesTitle}》` : '作品'}封面`}
                  </span>
                </label>
                <input
                  id={seriesCoverInputId}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={(e) => handleFileRead(e, onSelectDraftSeriesCover)}
                  className="sr-only"
                />
              </>
            )}
          </div>

          {draftGalleryUrl && (
            <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-hairline)]">
              <img
                src={draftGalleryUrl}
                alt="待追加原漫配图预览"
                className="w-12 aspect-[128/182] object-cover border border-[var(--brass)]"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[var(--text-primary)]">已选择 1 张追加原漫配图</p>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                  将随本次纠错一并提交至后台待审
                </p>
              </div>
              {onClearDraftGallery && (
                <button
                  type="button"
                  onClick={onClearDraftGallery}
                  aria-label="移除待追加配图"
                  className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {draftSeriesCoverUrl && (
            <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-hairline)]">
              <img
                src={draftSeriesCoverUrl}
                alt="待更换作品封面预览"
                className="w-12 aspect-[128/182] object-cover border border-[var(--brass)] rounded-sm"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[var(--text-primary)]">
                  已选择新的{seriesTitle ? `《${seriesTitle}》` : '作品'}封面
                </p>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                  将随本次纠错一并提交至后台待审
                </p>
              </div>
              {onClearDraftSeriesCover && (
                <button
                  type="button"
                  onClick={onClearDraftSeriesCover}
                  aria-label="移除待更换作品封面"
                  className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {compressing && (
            <p className="text-[11.5px] text-[var(--text-muted)]">正在压缩并转为 WebP…</p>
          )}

          {uploadInfo && !compressing && (
            <p className="text-[11.5px] text-[var(--brass)]" role="status">
              {uploadInfo}
            </p>
          )}

          {uploadError && (
            <p className="text-xs text-[var(--accent)]" role="alert">
              {uploadError}
            </p>
          )}
        </div>
      )}

      {/* Compact Archival Contact Sheet Strip — Always Visible Inside Viewport */}
      {hasMultipleImages && onChangeImageIndex && (
        <div
          aria-label="本局收录的原漫相关画面"
          data-testid="gallery-thumbnail-strip"
          className="mt-3 pt-3 border-t border-[var(--border-subtle)]"
        >
          <div
            ref={thumbStripRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
          >
            {gallery.map((imgUrl, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={`${gamble.id}-${idx}-${imgUrl}`}
                  ref={(el) => {
                    thumbButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectIndex(idx)}
                  aria-label={`查看第 ${idx + 1} 张原漫画面`}
                  aria-pressed={active}
                  className={`relative w-11 sm:w-12 aspect-[128/182] shrink-0 rounded-[3px] overflow-hidden bg-[var(--bg-img)] border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] ${
                    active
                      ? 'border-[var(--accent)] ring-1 ring-[var(--accent)] opacity-100'
                      : 'border-[var(--border-subtle)] opacity-60 hover:opacity-100 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <img
                    src={getThumbImageUrl(imgUrl)}
                    alt={`${gamble.title} ${getGallerySlideLabel(idx, gallery.length)}`}
                    width={96}
                    height={136}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top block"
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 py-[1px] text-center text-[9.5px] tabular-nums leading-tight ${
                      active
                        ? 'bg-[var(--accent)] text-white font-semibold'
                        : 'bg-black/72 text-white/85'
                    }`}
                  >
                    {idx === 0 ? '封面' : String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Screen Manga Lightbox Modal (Rendered via Portal to document.body) */}
      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${displayTitle} 高清画面阅览`}
            data-testid="gallery-lightbox"
            className="modal-backdrop-enter fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col"
            onClick={() => setLightbox(false)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4 px-4 sm:px-6 h-14 border-b border-white/10 text-white shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mincho text-base sm:text-lg truncate">
                  {displayTitle}
                </span>
                <span className="text-xs tabular-nums text-[#C8A66E] whitespace-nowrap shrink-0">
                  {slideLabel} · {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(gallery.length).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                data-testid="close-lightbox-btn"
                onClick={() => setLightbox(false)}
                aria-label="关闭大图阅览"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-white/85 hover:text-white border border-white/20 hover:border-white/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>关闭</span>
              </button>
            </div>

            {/* Center High-Res Stage */}
            <div
              className="relative flex-1 min-h-0 flex items-center justify-center p-4 sm:p-8"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {hasMultipleImages && (
                <button
                  type="button"
                  data-testid="lightbox-prev-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStep(-1);
                  }}
                  aria-label="上一张漫画画面"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/25 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              )}

              <img
                key={`lightbox-${displaySrc}`}
                src={displaySrc}
                alt={`${displayTitle} · ${slideLabel}`}
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()}
                className="modal-panel-enter max-h-full max-w-full object-contain rounded-sm shadow-2xl select-none"
              />

              {hasMultipleImages && (
                <button
                  type="button"
                  data-testid="lightbox-next-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStep(1);
                  }}
                  aria-label="下一张漫画画面"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/25 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Bottom Thumbnail Rail Inside Lightbox */}
            {hasMultipleImages && (
              <div
                className="px-4 sm:px-6 py-3 border-t border-white/10 flex items-center justify-center gap-2 overflow-x-auto no-scrollbar shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                {gallery.map((imgUrl, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={`lb-${gamble.id}-${idx}-${imgUrl}`}
                      type="button"
                      onClick={() => handleSelectIndex(idx)}
                      aria-label={`切换到第 ${idx + 1} 张画面`}
                      aria-pressed={active}
                      className={`w-11 aspect-[128/182] shrink-0 rounded-[3px] overflow-hidden border transition-all cursor-pointer ${
                        active
                          ? 'border-[var(--accent)] ring-1 ring-[var(--accent)] opacity-100'
                          : 'border-white/20 opacity-50 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={getThumbImageUrl(imgUrl)}
                        alt=""
                        width={96}
                        height={136}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top block"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>,
          document.body
        )}
    </figure>
  );
}
