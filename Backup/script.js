const intro = document.getElementById('intro');
const openGift = document.getElementById('openGift');
const videoScreen = document.getElementById('videoScreen');
const giftVideo = document.getElementById('giftVideo');
const enterSite = document.getElementById('enterSite');
const videoError = document.getElementById('videoError');
const mainSite = document.getElementById('mainSite');
const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('navigation');

let giftStarted = false;

openGift.addEventListener('click', () => {
  if (giftStarted) return;
  giftStarted = true;
  intro.classList.add('opening');

  // Le couvercle et le ruban commencent à s'ouvrir avant la révélation vidéo.
  window.setTimeout(() => {
    videoScreen.classList.add('active');
    videoScreen.setAttribute('aria-hidden', 'false');

    // play() est appelé à la suite du geste utilisateur. Si le navigateur
    // bloque la lecture, les contrôles du lecteur permettent de démarrer manuellement.
    const playPromise = giftVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => videoError.classList.add('visible'));
    }
  }, 360);
});

giftVideo.addEventListener('error', () => videoError.classList.add('visible'));

// Le bouton de révélation du site apparaît après la fin de la vidéo.
giftVideo.addEventListener('ended', () => {
  enterSite.classList.add('visible');
});

// Pour permettre de continuer même si Nawel arrête la vidéo avant la fin,
// le bouton apparaît aussi dès qu'elle a commencé à être lue.
giftVideo.addEventListener('play', () => {
  // On ne l'affiche pas tout de suite : la révélation est prévue à la fin.
});

enterSite.addEventListener('click', () => {
  giftVideo.pause();
  videoScreen.classList.remove('active');
  videoScreen.setAttribute('aria-hidden', 'true');

  // Le coffret et l'écran d'introduction disparaissent complètement.
  intro.classList.add('finished');

  mainSite.classList.add('visible');
  mainSite.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = '';
  window.scrollTo({ top: 0, behavior: 'instant' });
});

// Menu mobile : ouverture / fermeture au toucher.
menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

// Fermer le menu après sélection d'une rubrique.
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Mettre en évidence la rubrique visible dans la fenêtre.
const sections = document.querySelectorAll('.main-site main section[id]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(section => observer.observe(section));
}

/* Album souvenirs : 20 emplacements configurables (photos et vidéos). */
(() => {
  const grid = document.getElementById('scrapbookGrid');
  const lightbox = document.getElementById('memoryLightbox');
  if (!grid || !lightbox) return;

  // Sortir la fenêtre de lecture de #mainSite : son animation transform
  // peut sinon créer un nouveau repère pour position: fixed.
  if (lightbox.parentElement !== document.body) {
    document.body.appendChild(lightbox);
  }

  // Personnalise les 20 souvenirs ici : type, fichier, titre, date, catégorie et anecdote.
  const memories = [
    { type: "video", file: "Trip-voiture.mp4", title: "Petit voyage en voiture", date: "31 Août 2026", category: "sorties", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "image", file: "WhatsApp Image 2026-12-16 at 23.15.08.jpeg", title: "Les glaglaces de Nawel et Théo", date: "30 Août 2026", category: "instants", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20260507-WA0002.mp4", title: "Session chant en bord de mer", date: "07 Mai 2026", category: "instants", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "image", file: "IMG-20260816-WA0054.jpg", title: "Pepette skincare", date: "16 Août 2026", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20260901-WA0010.mp4", title: "Derniers resto du premier (et pas le dernier) séjour", date: "01 Septembre 2026", category: "instants", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20260903-WA0065.mp4", title: "Mlle Nawel est une star et elle le sait", date: "03 Septembre 2026", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20260903-WA0092.mp4", title: "La joie lors du repas", date: "???", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "image", file: "Screenshot_2026-12-17-00-07-05-438_com.whatsapp.jpg", title: "Maintenant, la classe a disparue", date: "09 Septembre 2026", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20260907-WA0005.mp4", title: "Parfois, Nawel envoie des berceuses pour faire de beaux rêves", date: "07 Septembre 2026", category: "instants", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "image", file: "WhatsApp Image 2026-12-16 at 23.15.09.jpeg", title: "Les glaglaces de Nawel et Théo again :)", date: "29 Août 2026", category: "instants", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20260907-WA0009.mp4", title: "La fin d'une grande era et le début du lacher prise", date: "07 Septembre 2026", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20260919-WA0053.mp4", title: "Même malade, rien n'arretes Soldat Nawel, quoique...", date: "19 Septembre 2026", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20261025-WA0016.mp4", title: "Nawel est une femme surprenante, elle n'hésite pas a mettre bien ses bros", date: "25 Octobre 2026", category: "sorties", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20261111-WA0050.mp4", title: "DJ également sur son temps libre, elle n'hesite pas a mettre l'ambiance en voiture", date: "11 Novembre 2026", category: "sorties", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "video", file: "VID-20261111-WA0061.mp4", title: "The life she deserve en fait (la D)", date: "11 Novembre 2026", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
    { type: "image", file: "Super Chouette Duo.jpg", title: "Comment ne pas mentionner les fameuses cartes qui anime nos conversations ?", date: "2026", category: "delires", anecdote: "Ajoute ici une petite anecdote personnelle sur ce moment." },
  ];

  const filters = document.querySelectorAll('.album-filter');
  const count = document.getElementById('albumVisibleCount');
  const image = document.getElementById('lightboxImage');
  const video = document.getElementById('lightboxVideo');
  const fallback = document.getElementById('lightboxFallback');
  const title = document.getElementById('lightboxTitle');
  const date = document.getElementById('lightboxDate');
  const caption = document.getElementById('lightboxText');
  const number = document.getElementById('lightboxNumber');
  let visibleMemories = memories.map((item, index) => ({ item, index }));
  let current = 0;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[char]));

  function renderCards() {
    grid.innerHTML = '';
    memories.forEach((item, index) => {
      const isVideo = item.type === 'video';
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'memory-card';
      card.dataset.index = index;

      const mediaMarkup = isVideo
        ? `<video src="${escapeHtml(item.file)}" muted playsinline preload="metadata"></video><span class="memory-play">▶</span><span class="memory-type">Vidéo</span>`
        : `<img src="${escapeHtml(item.file)}" alt="${escapeHtml(item.title)}" loading="lazy"><span class="photo-empty">＋<small>Ajouter une photo</small></span>`;

      card.innerHTML = `
        <span class="photo-frame">${mediaMarkup}<span class="photo-number">${String(index + 1).padStart(2, '0')}</span></span>
        <span class="memory-note"><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.anecdote)}</small><span class="memory-date">${escapeHtml(item.date)}</span></span>`;

      const media = card.querySelector('img, video');
      if (!isVideo) {
        const empty = card.querySelector('.photo-empty');
        media.addEventListener('load', () => { empty.hidden = true; });
        media.addEventListener('error', () => { media.style.display = 'none'; empty.hidden = false; });

        // Si l'image est déjà chargée depuis le cache, l'événement "load"
        // a pu se produire avant l'ajout du listener.
        if (media.complete && media.naturalWidth > 0) {
          empty.hidden = true;
        }
      } else {
        media.addEventListener('error', () => { media.style.display = 'none'; });
      }
      card.addEventListener('click', () => openMemory(index));
      grid.appendChild(card);
    });
    applyFilter('all');
  }

  function applyFilter(category) {
    visibleMemories = memories.map((item, index) => ({ item, index })).filter(({ item }) => {
      if (category === 'all') return true;
      if (category === 'videos') return item.type === 'video';
      return item.category === category;
    });
    Array.from(grid.children).forEach(card => {
      card.hidden = !visibleMemories.some(entry => entry.index === Number(card.dataset.index));
    });
    if (count) count.textContent = String(visibleMemories.length).padStart(2, '0');
  }

  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.toggle('active', item === button));
    applyFilter(button.dataset.filter);
  }));

  function showMemory(position) {
    if (!visibleMemories.length) return;
    current = (position + visibleMemories.length) % visibleMemories.length;
    const { item, index } = visibleMemories[current];

    video.pause();
    video.removeAttribute('src');
    video.load();
    video.style.display = 'none';
    image.style.display = 'none';
    image.removeAttribute('src');
    fallback.style.display = 'none';

    if (item.type === 'video') {
      video.src = item.file;
      video.style.display = 'block';
      video.load();
      // Le clic sur la carte ouvre le lecteur ; l'utilisateur lance la lecture.
      // Cela évite les blocages d'autoplay sur les navigateurs mobiles.
    } else {
      image.style.display = 'block';
      image.src = item.file;
      image.alt = item.title;
      image.onerror = () => {
        image.style.display = 'none';
        fallback.style.display = 'block';
      };
    }

    title.textContent = item.title;
    date.textContent = item.date;
    caption.textContent = item.anecdote;
    number.textContent = String(index + 1).padStart(2, '0');
  }

  function openMemory(index) {
    const visibleIndex = visibleMemories.findIndex(entry => entry.index === index);
    showMemory(visibleIndex < 0 ? 0 : visibleIndex);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    video.pause();
    document.body.style.overflow = '';
  }

  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showMemory(current - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => showMemory(current + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showMemory(current - 1);
    if (event.key === 'ArrowRight') showMemory(current + 1);
  });

  renderCards();
})();
