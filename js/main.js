/**
 * ANHNGOCINC - PORTFOLIO & BLOG
 * Bento Grid Controller & Interactive Effects
 */

const initApp = () => {
  // -------------------------------------------------------------------------
  // 1. SMOOTH SCROLL FOR IN-PAGE ANCHORS
  // -------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
          // Subtle highlight pulse effect
          targetElement.style.transition = 'box-shadow 0.4s ease, border-color 0.4s ease';
          targetElement.style.borderColor = 'var(--accent-gold)';
          targetElement.style.boxShadow = '0 0 24px rgba(212, 180, 131, 0.25)';
          setTimeout(() => {
            targetElement.style.borderColor = '';
            targetElement.style.boxShadow = '';
          }, 1800);
        }
      }
    });
  });

  // -------------------------------------------------------------------------
  // 2. MOUSE HOVER AMBIENT GLOW ON BENTO CARDS
  // -------------------------------------------------------------------------
  const bentoCards = document.querySelectorAll('.bento-card, .video-feed-card, .sc-embed-card, .gallery-card-3x3');
  bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // -------------------------------------------------------------------------
  // 3. FILE PROTOCOL WARNING (YOUTUBE EMBED SECURITY NOTIFICATION)
  // -------------------------------------------------------------------------
  if (window.location.protocol === 'file:') {
    const warningBox = document.getElementById('file-protocol-warning');
    if (warningBox) {
      warningBox.style.display = 'flex';
    }
  }

  // -------------------------------------------------------------------------
  // 4. TIMELINE & HISTORY HORIZONTAL DRAG & MILESTONE NAVIGATION
  // -------------------------------------------------------------------------
  const timelineTrack = document.getElementById('timelineTrack');
  const timelineNodes = document.querySelectorAll('.timeline-node-btn');
  const timelineCards = document.querySelectorAll('.timeline-card');
  const prevBtn = document.getElementById('timelinePrevBtn');
  const nextBtn = document.getElementById('timelineNextBtn');

  if (timelineTrack && timelineCards.length > 0) {
    let activeIndex = 0;
    let isDragging = false;
    let hasDragged = false;
    let startX = 0;
    let scrollLeft = 0;

    const setActiveMilestone = (index) => {
      const clamped = Math.max(0, Math.min(index, timelineCards.length - 1));
      activeIndex = clamped;

      timelineNodes.forEach((node, i) => {
        node.classList.toggle('is-active', i === clamped);
      });
      timelineCards.forEach((card, i) => {
        card.classList.toggle('is-active', i === clamped);
      });
    };

    const scrollToMilestone = (index) => {
      const clamped = Math.max(0, Math.min(index, timelineCards.length - 1));
      const targetCard = timelineCards[clamped];
      if (!targetCard) return;

      setActiveMilestone(clamped);
      timelineTrack.scrollTo({
        left: targetCard.offsetLeft,
        behavior: 'smooth'
      });

      const activeNode = timelineNodes[clamped];
      if (activeNode) {
        activeNode.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    };

    // Click milestone node on top horizontal bar
    timelineNodes.forEach((node, idx) => {
      node.addEventListener('click', () => scrollToMilestone(idx));
    });

    // Prev / Next arrow controls
    if (prevBtn) {
      prevBtn.addEventListener('click', () => scrollToMilestone(activeIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => scrollToMilestone(activeIndex + 1));
    }

    // Mouse drag-to-scroll horizontally
    timelineTrack.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      hasDragged = false;
      startX = e.pageX - timelineTrack.offsetLeft;
      scrollLeft = timelineTrack.scrollLeft;
      timelineTrack.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const x = e.pageX - timelineTrack.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 5) {
        hasDragged = true;
      }
      timelineTrack.scrollLeft = scrollLeft - walk * 1.25;
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      timelineTrack.classList.remove('is-dragging');
    });

    // Prevent accidental navigation when dragging over links
    timelineTrack.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (hasDragged) {
          e.preventDefault();
          hasDragged = false;
        }
      });
    });

    // Sync active milestone dot while scrolling horizontally
    let scrollTimer = null;
    timelineTrack.addEventListener('scroll', () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const trackLeft = timelineTrack.scrollLeft;
        let closestIdx = 0;
        let minDiff = Infinity;
        timelineCards.forEach((card, idx) => {
          const diff = Math.abs(card.offsetLeft - trackLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });
        setActiveMilestone(closestIdx);
      }, 60);
    });
  }

  // -------------------------------------------------------------------------
  // 5. MASTER SHOWREEL AUTO-LOOP SLIDESHOW (2 SECONDS INTERVAL)
  // -------------------------------------------------------------------------
  const showreelSlider = document.getElementById('showreelSlider');
  if (showreelSlider) {
    const slides = showreelSlider.querySelectorAll('.showreel-slide');
    const dotsContainer = document.getElementById('showreelDots');
    const prevSlideBtn = document.getElementById('showreelPrevBtn');
    const nextSlideBtn = document.getElementById('showreelNextBtn');
    const titleEl = document.getElementById('showreelTitle');
    const subtitleEl = document.getElementById('showreelSubtitle');
    const directLinkEl = document.getElementById('showreelDirectLink');
    const counterEl = document.getElementById('showreelSlideCounter');

    if (slides.length > 0) {
      let currentSlide = 0;
      let slideTimer = null;

      // Build progress/indicator dots
      if (dotsContainer) {
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'showreel-dot' + (idx === 0 ? ' is-active' : '');
          dot.setAttribute('aria-label', `Slide ${idx + 1}`);
          dot.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            goToSlide(idx);
            restartAutoLoop();
          });
          dotsContainer.appendChild(dot);
        });
      }

      const dots = dotsContainer ? dotsContainer.querySelectorAll('.showreel-dot') : [];

      const goToSlide = (index) => {
        const total = slides.length;
        currentSlide = ((index % total) + total) % total;

        slides.forEach((slide, i) => {
          slide.classList.toggle('is-active', i === currentSlide);
        });
        dots.forEach((dot, i) => {
          dot.classList.toggle('is-active', i === currentSlide);
        });

        const active = slides[currentSlide];
        if (titleEl && active.dataset.title) {
          titleEl.textContent = active.dataset.title;
        }
        if (subtitleEl && active.dataset.subtitle) {
          subtitleEl.textContent = active.dataset.subtitle;
        }
        if (directLinkEl && active.getAttribute('href')) {
          directLinkEl.setAttribute('href', active.getAttribute('href'));
        }
        if (counterEl) {
          const numStr = String(currentSlide + 1).padStart(2, '0');
          const totalStr = String(total).padStart(2, '0');
          counterEl.textContent = `${numStr} / ${totalStr} • AUTO LOOP`;
        }
      };

      const startAutoLoop = () => {
        if (slideTimer) clearInterval(slideTimer);
        slideTimer = setInterval(() => {
          goToSlide(currentSlide + 1);
        }, 2000);
      };

      const stopAutoLoop = () => {
        if (slideTimer) {
          clearInterval(slideTimer);
          slideTimer = null;
        }
      };

      const restartAutoLoop = () => {
        stopAutoLoop();
        startAutoLoop();
      };

      if (prevSlideBtn) {
        prevSlideBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          goToSlide(currentSlide - 1);
          restartAutoLoop();
        });
      }

      if (nextSlideBtn) {
        nextSlideBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          goToSlide(currentSlide + 1);
          restartAutoLoop();
        });
      }

      goToSlide(0);
      startAutoLoop();
    }
  }

  // -------------------------------------------------------------------------
  // 6. FULLSCREEN PHOTO LIGHTBOX FOR PROJECT GALLERIES
  // -------------------------------------------------------------------------
  const photoCards = document.querySelectorAll('.article-body .gallery-card-3x3');
  if (photoCards.length > 0) {
    const items = Array.from(photoCards).map((card) => {
      const img = card.querySelector('img');
      const title = card.querySelector('.gallery-card-title');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        caption: title ? title.textContent.trim() : (img ? img.getAttribute('alt') : '')
      };
    }).filter((item) => item.src);

    if (items.length > 0) {
      let currentIdx = 0;

      const backdrop = document.createElement('div');
      backdrop.className = 'lightbox-backdrop';
      backdrop.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="Đóng">&times;</button>
        <button type="button" class="lightbox-nav prev" aria-label="Ảnh trước">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>
        <div class="lightbox-stage">
          <img class="lightbox-img" src="" alt="">
          <div class="lightbox-caption-bar">
            <span class="lightbox-caption-text"></span>
            <span class="lightbox-counter"></span>
          </div>
        </div>
        <button type="button" class="lightbox-nav next" aria-label="Ảnh tiếp theo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      `;
      document.body.appendChild(backdrop);

      const lbImg = backdrop.querySelector('.lightbox-img');
      const lbCaption = backdrop.querySelector('.lightbox-caption-text');
      const lbCounter = backdrop.querySelector('.lightbox-counter');
      const lbClose = backdrop.querySelector('.lightbox-close');
      const lbPrev = backdrop.querySelector('.lightbox-nav.prev');
      const lbNext = backdrop.querySelector('.lightbox-nav.next');

      const renderLightbox = (idx) => {
        currentIdx = ((idx % items.length) + items.length) % items.length;
        const item = items[currentIdx];
        lbImg.src = item.src;
        lbImg.alt = item.alt || '';
        lbCaption.textContent = item.caption || '';
        lbCounter.textContent = `${String(currentIdx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      };

      const openLightbox = (idx) => {
        renderLightbox(idx);
        backdrop.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      };

      const closeLightbox = () => {
        backdrop.classList.remove('is-open');
        document.body.style.overflow = '';
      };

      photoCards.forEach((card, idx) => {
        card.style.cursor = 'zoom-in';
        card.addEventListener('click', () => openLightbox(idx));
      });

      lbClose.addEventListener('click', closeLightbox);
      lbPrev.addEventListener('click', (e) => { e.stopPropagation(); renderLightbox(currentIdx - 1); });
      lbNext.addEventListener('click', (e) => { e.stopPropagation(); renderLightbox(currentIdx + 1); });
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeLightbox();
      });

      document.addEventListener('keydown', (e) => {
        if (!backdrop.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') renderLightbox(currentIdx - 1);
        if (e.key === 'ArrowRight') renderLightbox(currentIdx + 1);
      });
    }
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
