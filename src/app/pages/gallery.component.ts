import { Component, ElementRef, HostListener, computed, effect, inject, signal, viewChild } from '@angular/core';
import { albumMediaLabel, galleryAlbums, galleryPageCopy, type GalleryAlbum } from '../data/gallery-content';
import { PageClosingComponent } from '../components/page-closing.component';
import { PageHeroComponent } from '../components/page-hero.component';
import { SectionTitleComponent } from '../components/section-title.component';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [PageClosingComponent, PageHeroComponent, SectionTitleComponent],
  template: `
    @let copy = page();
    @let locale = lang.lang();
    <app-page-hero [eyebrow]="copy.eyebrow" [title]="copy.title" />
    <section class="section content-page gallery-page">
      <div class="container">
        <app-section-title [title]="copy.heading" [description]="copy.description" />
        <div class="gallery-grid">
          @for (album of albums; track album.id) {
            <a
              class="gallery-tile gallery-tile-detail"
              href="#"
              [attr.aria-label]="album.title[locale]"
              (click)="openAlbumFromKey($event, album)">
              <img
                [src]="album.cover"
                [alt]="album.items[0].alt[locale]"
                [style.object-position]="album.coverPosition ?? 'center'"
                width="380"
                height="240"
                loading="lazy">
              <span>
                <small>{{ album.category[locale] }} · {{ album.items.length }} {{ mediaLabel(album) }}</small>
                <strong>{{ album.title[locale] }}</strong>
                <p>{{ album.description[locale] }}</p>
              </span>
            </a>
          }
        </div>
        <app-page-closing />
      </div>
    </section>

    @if (activeAlbum(); as album) {
      <div class="gallery-lightbox" role="dialog" aria-modal="true" [attr.aria-label]="album.title[locale]">
        <div class="gallery-lightbox-backdrop" (click)="closeAlbum()" aria-hidden="true"></div>
        <div class="gallery-lightbox-panel">
          <div class="gallery-lightbox-head">
            <button
              type="button"
              class="gallery-lightbox-close"
              (click)="closeAlbum()"
              [attr.aria-label]="copy.close">
              <span class="gallery-lightbox-close-icon" aria-hidden="true">×</span>
            </button>
          </div>
          @let item = album.items[activeIndex()];
          <div class="gallery-lightbox-stage">
            @if (album.items.length > 1) {
              <button
                type="button"
                class="gallery-lightbox-arrow gallery-lightbox-arrow--prev"
                (click)="prevPhoto()"
                [attr.aria-label]="copy.previous">
                <span aria-hidden="true">&lt;</span>
              </button>
            }
            <div class="gallery-lightbox-media-wrap">
              @if (item.kind === 'video') {
                <video
                  #galleryVideo
                  class="gallery-lightbox-media"
                  [src]="item.src"
                  controls
                  playsinline
                  autoplay
                  preload="auto"
                  [attr.aria-label]="item.alt[locale]"
                ></video>
              } @else {
                <img class="gallery-lightbox-media" [src]="item.src" [alt]="item.alt[locale]">
              }
            </div>
            @if (album.items.length > 1) {
              <button
                type="button"
                class="gallery-lightbox-arrow gallery-lightbox-arrow--next"
                (click)="nextPhoto()"
                [attr.aria-label]="copy.next">
                <span aria-hidden="true">&gt;</span>
              </button>
            }
          </div>
          <p class="gallery-lightbox-caption">{{ item.alt[locale] }}</p>
          @if (album.items.length > 1) {
            <p class="gallery-lightbox-counter" aria-live="polite">
              {{ activeIndex() + 1 }} / {{ album.items.length }}
            </p>
          }
        </div>
      </div>
    }
  `
})
export class GalleryComponent {
  readonly lang = inject(LanguageService);
  readonly page = computed(() => galleryPageCopy[this.lang.lang()]);
  readonly albums = galleryAlbums;
  readonly activeAlbum = signal<GalleryAlbum | null>(null);
  readonly activeIndex = signal(0);
  private readonly galleryVideo = viewChild<ElementRef<HTMLVideoElement>>('galleryVideo');

  constructor() {
    effect(() => {
      const album = this.activeAlbum();
      const index = this.activeIndex();
      if (!album || album.items[index]?.kind !== 'video') {
        return;
      }
      queueMicrotask(() => this.playActiveVideo());
    });
  }

  openAlbum(album: GalleryAlbum): void {
    this.activeIndex.set(0);
    this.activeAlbum.set(album);
  }

  openAlbumFromKey(event: Event, album: GalleryAlbum): void {
    event.preventDefault();
    this.openAlbum(album);
  }

  mediaLabel(album: GalleryAlbum): string {
    return albumMediaLabel(album, this.page());
  }

  closeAlbum(): void {
    this.stopLightboxVideo();
    this.activeAlbum.set(null);
    this.activeIndex.set(0);
  }

  private stopLightboxVideo(): void {
    const video =
      this.galleryVideo()?.nativeElement ??
      document.querySelector<HTMLVideoElement>('.gallery-lightbox video');
    if (!video) {
      return;
    }
    video.pause();
    video.currentTime = 0;
  }

  private playActiveVideo(): void {
    const video = this.galleryVideo()?.nativeElement;
    if (!video) {
      return;
    }
    const tryPlay = (): void => {
      video.muted = false;
      void video.play().catch(() => {
        video.muted = true;
        void video.play().catch(() => undefined);
      });
    };
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      tryPlay();
      return;
    }
    video.addEventListener('canplay', tryPlay, { once: true });
  }

  nextPhoto(): void {
    this.advanceLightbox(1);
  }

  prevPhoto(): void {
    this.advanceLightbox(-1);
  }

  private advanceLightbox(delta: number): void {
    const album = this.activeAlbum();
    if (!album) {
      return;
    }
    const current = album.items[this.activeIndex()];
    if (current?.kind === 'video') {
      this.stopLightboxVideo();
    }
    const len = album.items.length;
    this.activeIndex.update((index) => (index + delta + len) % len);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.activeAlbum()) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeAlbum();
    } else if (event.key === 'ArrowRight') {
      this.nextPhoto();
    } else if (event.key === 'ArrowLeft') {
      this.prevPhoto();
    }
  }
}
