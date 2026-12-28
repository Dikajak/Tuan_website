document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab-button');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetPanel = document.getElementById(tab.dataset.target);
            if (!targetPanel) return;

            tabs.forEach((item) => item.classList.remove('tab-active'));
            tab.classList.add('tab-active');

            panels.forEach((panel) => panel.classList.remove('active'));
            targetPanel.classList.add('active');
        });
    });

    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    let currentIndex = 0;

    function showImage(index) {
        if (!galleryItems.length) return;
        currentIndex = (index + galleryItems.length) % galleryItems.length;
        lightboxImage.src = galleryItems[currentIndex].src;
        lightboxModal.classList.remove('modal-hidden');
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => showImage(index));
    });

    document.getElementById('lightbox-close')?.addEventListener('click', () => {
        lightboxModal.classList.add('modal-hidden');
    });
    document.getElementById('lightbox-prev')?.addEventListener('click', () => {
        showImage(currentIndex - 1);
    });
    document.getElementById('lightbox-next')?.addEventListener('click', () => {
        showImage(currentIndex + 1);
    });
    lightboxModal?.querySelector('.modal-overlay')?.addEventListener('click', () => {
        lightboxModal.classList.add('modal-hidden');
    });

    const videoModal = document.getElementById('video-modal');
    const videoPlayerContainer = document.getElementById('video-player-container');

    document.querySelectorAll('.video-item').forEach((item) => {
        item.addEventListener('click', () => {
            const youtubeId = item.dataset.youtubeId;
            if (!youtubeId) return;

            videoPlayerContainer.innerHTML = `
                <iframe class="w-full h-full"
                    src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen></iframe>`;
            videoModal.classList.remove('modal-hidden');
        });
    });

    function closeVideoModal() {
        videoPlayerContainer.innerHTML = '';
        videoModal.classList.add('modal-hidden');
    }

    document.getElementById('video-close')?.addEventListener('click', closeVideoModal);
    videoModal?.querySelector('.modal-overlay')?.addEventListener('click', closeVideoModal);

    const splineModal = document.getElementById('spline-modal');
    document.querySelectorAll('.spline-item').forEach((item) => {
        item.addEventListener('click', () => splineModal.classList.remove('modal-hidden'));
    });
    document.getElementById('spline-close')?.addEventListener('click', () => {
        splineModal.classList.add('modal-hidden');
    });
    splineModal?.querySelector('.modal-overlay')?.addEventListener('click', () => {
        splineModal.classList.add('modal-hidden');
    });

    const splineModal2 = document.getElementById('spline-modal2');
    document.querySelectorAll('.spline-item2').forEach((item) => {
        item.addEventListener('click', () => splineModal2.classList.remove('modal-hidden'));
    });
    document.getElementById('spline2-close')?.addEventListener('click', () => {
        splineModal2.classList.add('modal-hidden');
    });
    splineModal2?.querySelector('.modal-overlay')?.addEventListener('click', () => {
        splineModal2.classList.add('modal-hidden');
    });

    const pdfModal = document.getElementById('pdf-modal');
    const pdfFrame = document.getElementById('pdf-frame');

    document.querySelectorAll('.pdf-item').forEach((item) => {
        item.addEventListener('click', () => {
            const embeddedPdf = item.querySelector('embed')?.getAttribute('src');
            const pdfUrl = embeddedPdf || item.dataset.pdfSrc;
            if (!pdfUrl) return;

            pdfFrame.src = pdfUrl;
            pdfModal.classList.remove('hidden');
            pdfModal.classList.add('flex');
        });
    });

    function closePdfModal() {
        pdfModal.classList.add('hidden');
        pdfModal.classList.remove('flex');
        pdfFrame.src = '';
    }

    document.getElementById('close-pdf-modal')?.addEventListener('click', closePdfModal);
    pdfModal?.addEventListener('click', (event) => {
        if (event.target === pdfModal) closePdfModal();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        closePdfModal();
        lightboxModal?.classList.add('modal-hidden');
        closeVideoModal();
        splineModal?.classList.add('modal-hidden');
        splineModal2?.classList.add('modal-hidden');
    });
});
