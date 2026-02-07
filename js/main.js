// Mobile Menu
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');
  const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenu.classList.add('open');
      mobileMenuOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    mobileMenuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Testimonials Carousel
  const testimonials = document.querySelectorAll('.testimonial-item');
  const dots = document.querySelectorAll('.testimonial-dot');
  
  if (testimonials.length > 0) {
    let currentTestimonial = 0;

    function showTestimonial(index) {
      testimonials.forEach((t, i) => {
        t.style.display = i === index ? 'block' : 'none';
      });
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === index);
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', function() {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
      });
    });

    // Auto-rotate testimonials
    setInterval(function() {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      showTestimonial(currentTestimonial);
    }, 5000);

    showTestimonial(0);
  }

  // Activity Modals
  const activityCards = document.querySelectorAll('.activity-detail-card');
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalClose = document.querySelector('.modal-close');

  activityCards.forEach(card => {
    card.addEventListener('click', function() {
      const activityId = this.dataset.activity;
      const activity = activitiesData[activityId];
      
      if (activity && modalOverlay) {
        const modalImage = modalOverlay.querySelector('.modal-image');
        const modalTitleIcon = modalOverlay.querySelector('.modal-title-icon');
        const modalTitle = modalOverlay.querySelector('.modal-title h3');
        const modalDescription = modalOverlay.querySelector('.modal-description');
        const modalDetailsList = modalOverlay.querySelector('.modal-details-list');

        if (modalImage) modalImage.src = activity.image;
        if (modalImage) modalImage.alt = activity.title;
        if (modalTitleIcon) modalTitleIcon.style.backgroundColor = activity.color + '20';
        if (modalTitleIcon) modalTitleIcon.innerHTML = activity.iconSvg;
        if (modalTitle) modalTitle.textContent = activity.title;
        if (modalDescription) modalDescription.textContent = activity.description;
        
        if (modalDetailsList) {
          modalDetailsList.innerHTML = activity.details.map(detail => `
            <div class="modal-detail-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              <span>${detail}</span>
            </div>
          `).join('');
        }

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Close modal on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });

  // Scroll reveal animation
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => revealObserver.observe(el));

  // Contact Form
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showToast('Message envoyé avec succès ! Nous vous contacterons bientôt.');
      this.reset();
    });
  }

  // Toast notification
  function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
      existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <div class="toast-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
});

// Activity data for modals
const activitiesData = {
  sports: {
    title: 'Sports & Athlétisme',
    description: 'Notre programme sportif encourage la santé physique, le travail d\'équipe et l\'esprit de compétition sain. Les élèves participent à des entraînements réguliers et des compétitions inter-écoles.',
    image: 'images/activity-sports.jpg',
    color: '#f9a31a',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a31a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>',
    details: [
      'Football masculin et féminin',
      'Basketball',
      'Athlétisme (course, saut, lancer)',
      'Volleyball',
      'Compétitions inter-écoles',
      'Journées sportives'
    ]
  },
  voyages: {
    title: 'Voyages & Excursions',
    description: 'Nous organisons régulièrement des sorties éducatives pour enrichir l\'expérience d\'apprentissage de nos élèves et leur faire découvrir les merveilles d\'Haïti.',
    image: 'images/activity-travel.jpg',
    color: '#002a5c',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#002a5c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"></path><path d="M2 12c0 5.523 4.477 10 10 10s10-4.477 10-10S17.523 2 12 2"></path><path d="M12 2a10 10 0 0 1 10 10"></path><path d="M12 12 2.5 8.5"></path><path d="M12 12v10"></path></svg>',
    details: [
      'Visites de musées et sites historiques',
      'Excursions à la plage',
      'Sorties dans la nature',
      'Visites d\'entreprises et institutions',
      'Voyages scolaires annuels',
      'Camps d\'été éducatifs'
    ]
  },
  bal: {
    title: 'Bal de Promotion',
    description: 'Le bal de promotion est l\'événement culminant de l\'année scolaire. Une soirée magique où les élèves célèbrent leurs réussites et créent des souvenirs inoubliables.',
    image: 'images/activity-prom.jpg',
    color: '#f9a31a',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a31a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"></path><path d="M8.5 8.5v.01"></path><path d="M16 15.5v.01"></path><path d="M12 12v.01"></path><path d="M11 17v.01"></path><path d="M7 14v.01"></path></svg>',
    details: [
      'Cérémonie de remise des diplômes',
      'Dîner de gala',
      'Soirée dansante',
      'Séance photo professionnelle',
      'Discours et témoignages',
      'Réunion des anciens élèves'
    ]
  },
  arts: {
    title: 'Arts & Créativité',
    description: 'Nos programmes artistiques permettent aux élèves d\'exprimer leur créativité et de développer leurs talents artistiques à travers diverses disciplines.',
    image: 'images/activity-art.jpg',
    color: '#002a5c',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#002a5c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.046a1.5 1.5 0 0 1 1.5-1.5h2.5c2.5 0 5-2.5 5-5 0-4.5-4.5-8-10-8Z"></path></svg>',
    details: [
      'Peinture et dessin',
      'Arts plastiques',
      'Sculpture et modelage',
      'Arts traditionnels haïtiens',
      'Expositions des œuvres des élèves',
      'Concours artistiques'
    ]
  },
  musique: {
    title: 'Musique & Chorale',
    description: 'La musique est au cœur de notre culture haïtienne. Nos élèves apprennent à chanter, danser et jouer des instruments tout en célébrant notre patrimoine musical.',
    image: 'images/activity-music.jpg',
    color: '#f9a31a',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f9a31a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>',
    details: [
      'Chorale scolaire',
      'Cours de guitare et percussion',
      'Danse traditionnelle haïtienne',
      'Compas et rara',
      'Spectacles musicaux',
      'Participation aux fêtes culturelles'
    ]
  },
  clubs: {
    title: 'Clubs & Associations',
    description: 'Nos clubs permettent aux élèves de développer leurs passions et compétences dans des domaines spécifiques tout en travaillant en équipe.',
    image: 'images/activity-clubs.jpg',
    color: '#002a5c',
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#002a5c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    details: [
      'Club de débat et d\'éloquence',
      'Club scientifique',
      'Club environnemental',
      'Club de lecture',
      'Club d\'informatique',
      'Club de théâtre'
    ]
  }
};
