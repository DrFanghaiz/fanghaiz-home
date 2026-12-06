(() => {
  // 1. Live Asia/Shanghai clock (Homepage Hero)
  const clockEl = document.getElementById('liveClock');
  if (clockEl) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const updateClock = () => {
      clockEl.textContent = formatter.format(new Date());
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  // 2. Interactive Transit Line Filtering (Homepage Band 2)
  const filterButtons = document.querySelectorAll('[data-filter]');
  const rowTriggers = document.querySelectorAll('[data-filter-trigger]');
  const trackRows = document.querySelectorAll('[data-track-row]');
  const projectCards = document.querySelectorAll('[data-project-card]');
  const projectsGrid = document.getElementById('projectsGrid');
  const filterStatus = document.getElementById('filterStatus');

  if (filterButtons.length > 0 && projectCards.length > 0) {
    const totalCount = projectCards.length;
    let currentFilter = 'all';

    const applyFilter = (next) => {
      currentFilter = next;
      let visibleCount = 0;
      let visibleGridCount = 0;

      filterButtons.forEach((btn) => {
        const active = btn.getAttribute('data-filter') === currentFilter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      trackRows.forEach((row) => {
        const isMatch = currentFilter === 'all' || row.getAttribute('data-track-row') === currentFilter;
        row.classList.toggle('is-dimmed', !isMatch);
        row.classList.toggle('is-focused', currentFilter !== 'all' && isMatch);
      });

      projectCards.forEach((card) => {
        const match = currentFilter === 'all' || card.getAttribute('data-track') === currentFilter;
        card.hidden = !match;
        if (match) {
          visibleCount += 1;
          if (card.classList.contains('project-card')) visibleGridCount += 1;
        }
      });

      if (projectsGrid) {
        projectsGrid.hidden = visibleGridCount === 0;
        projectsGrid.setAttribute('data-cols', visibleGridCount === 2 ? '2' : '3');
      }

      if (filterStatus) {
        const lineLabel =
          currentFilter === 'all'
            ? '3 LINES'
            : currentFilter === 'service'
              ? 'LINE S · LIVE SUBDOMAINS'
              : currentFilter === 'research'
                ? 'LINE R · RESEARCH & AI'
                : 'LINE D · DESKTOP CRAFT';
        filterStatus.textContent = `SHOWING ${visibleCount} / ${totalCount} PROJECTS · ${lineLabel}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-filter') || 'all');
      });
    });

    rowTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter-trigger') || 'all';
        applyFilter(currentFilter === target ? 'all' : target);
      });
    });
  }

  // 3. Archive Category Filtering (/posts)
  const catButtons = document.querySelectorAll('[data-cat-filter]');
  const postRows = document.querySelectorAll('[data-post-row]');
  const archiveCount = document.getElementById('archiveCount');

  if (catButtons.length > 0 && postRows.length > 0) {
    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-cat-filter') || 'all';
        let visible = 0;

        catButtons.forEach((b) => {
          const active = b.getAttribute('data-cat-filter') === target;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        postRows.forEach((row) => {
          const match = target === 'all' || row.getAttribute('data-category') === target;
          row.hidden = !match;
          if (match) visible += 1;
        });

        if (archiveCount) {
          archiveCount.textContent = `${visible} ENTRIES · ${target === 'all' ? 'ARCHIVE' : target}`;
        }
      });
    });
  }

  // 4. Sticky TOC Active Heading Highlight (/posts/[slug])
  const tocLinks = document.querySelectorAll('[data-toc-link]');
  if (tocLinks.length > 0) {
    const targets = [];
    tocLinks.forEach((link) => {
      const slug = link.getAttribute('data-toc-link');
      if (!slug) return;
      const heading = document.getElementById(slug);
      if (heading) targets.push(heading);
    });

    const setActive = (slug) => {
      tocLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('data-toc-link') === slug));
    };

    if (targets.length > 0) {
      setActive(targets[0].id);
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
              break;
            }
          }
        },
        { rootMargin: '-12% 0px -72% 0px', threshold: 0 }
      );
      targets.forEach((el) => observer.observe(el));
    }
  }
})();
