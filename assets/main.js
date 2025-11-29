(function(){
  // Утилита для типографической обработки русского текста
  let typografInstance = null;
  let TypografClass = null;
  
  // Инициализация Typograf (используем npm-пакет или CDN как fallback)
  async function initTypograf() {
    // Пытаемся использовать npm-пакет через ES modules (если доступен)
    if (!TypografClass && typeof window !== 'undefined' && window.Typograf) {
      TypografClass = window.Typograf;
    }
    
    // Если Typograf доступен глобально или через модуль
    if (TypografClass || typeof Typograf !== 'undefined') {
      const TypografToUse = TypografClass || Typograf;
      typografInstance = new TypografToUse({ locale: ['ru', 'en-US'] });
      // Включаем правила для неразрывных пробелов и висячей пунктуации
      typografInstance.enableRule('ru/nbsp/*');
      typografInstance.enableRule('ru/optalign/*');
      return true;
    }
    return false;
  }
  
  // Функция для обработки текста через Typograf
  function formatRuTypography(text) {
    if (!text || typeof text !== 'string') return text;
    if (!typografInstance) {
      // Если Typograf еще не загружен, возвращаем исходный текст
      // (инициализация происходит асинхронно при загрузке страницы)
      return text;
    }
    try {
      return typografInstance.execute(text);
    } catch (e) {
      console.warn('Typograf error:', e);
      return text;
    }
  }
  
  // Применение типографики ко всем текстовым элементам на странице
  function applyTypographyToPage() {
    // Обрабатываем все заголовки
    document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(el => {
      if (el.textContent && !el.dataset.typographyApplied) {
        const originalText = el.textContent;
        const formattedText = formatRuTypography(originalText);
        if (formattedText !== originalText) {
          el.textContent = formattedText;
          el.dataset.typographyApplied = 'true';
        }
      }
    });
    
    // Обрабатываем все параграфы
    document.querySelectorAll('p').forEach(el => {
      if (el.textContent && !el.dataset.typographyApplied) {
        const originalText = el.textContent;
        const formattedText = formatRuTypography(originalText);
        if (formattedText !== originalText) {
          el.textContent = formattedText;
          el.dataset.typographyApplied = 'true';
        }
      }
    });
    
    // Обрабатываем списки
    document.querySelectorAll('li').forEach(el => {
      if (el.textContent && !el.dataset.typographyApplied) {
        const originalText = el.textContent;
        const formattedText = formatRuTypography(originalText);
        if (formattedText !== originalText) {
          el.textContent = formattedText;
          el.dataset.typographyApplied = 'true';
        }
      }
    });
    
    // Обрабатываем blockquote
    document.querySelectorAll('blockquote').forEach(el => {
      if (el.textContent && !el.dataset.typographyApplied) {
        const originalText = el.textContent;
        const formattedText = formatRuTypography(originalText);
        if (formattedText !== originalText) {
          el.textContent = formattedText;
          el.dataset.typographyApplied = 'true';
        }
      }
    });
  }
  
  // Загружаем Typograf (npm-пакет или CDN как fallback)
  async function loadTypograf() {
    // Пытаемся использовать npm-пакет через динамический импорт (если доступен в node_modules)
    try {
      // Проверяем, доступен ли typograf через модуль (для сборки)
      if (typeof window !== 'undefined' && window.Typograf) {
        TypografClass = window.Typograf;
        await initTypograf();
        applyTypographyToPage();
        return;
      }
    } catch (e) {
      console.log('npm-пакет typograf не найден, используем CDN');
    }
    
    // Fallback: загружаем Typograf через CDN
    if (typeof Typograf === 'undefined' && !TypografClass) {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/typograf@7.0.13/dist/typograf.min.js';
      script.onload = function() {
        initTypograf();
        applyTypographyToPage();
      };
      script.onerror = function() {
        console.warn('Не удалось загрузить Typograf, типографика не будет применена');
      };
      document.head.appendChild(script);
    } else {
      await initTypograf();
      applyTypographyToPage();
    }
  }
  
  // Запускаем загрузку Typograf
  loadTypograf();
  
  // Применяем типографику также после загрузки DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyTypographyToPage);
  } else {
    applyTypographyToPage();
  }
  
  // Экспортируем функцию для использования в других скриптах
  window.formatRuTypography = formatRuTypography;
  
  // Force video playback on mobile devices
  const heroVideo = document.querySelector('.hero-video');
  if(heroVideo){
    // Ensure video plays on Android and other mobile browsers
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('webkit-playsinline', '');
    heroVideo.muted = true;
    
    // Try to play immediately
    const playPromise = heroVideo.play();
    if(playPromise !== undefined){
      playPromise.catch(err => {
        console.log('Autoplay prevented, trying on user interaction:', err);
        // Fallback: play on first user interaction
        const playOnInteraction = () => {
          heroVideo.play();
          document.removeEventListener('touchstart', playOnInteraction);
          document.removeEventListener('click', playOnInteraction);
        };
        document.addEventListener('touchstart', playOnInteraction, {once: true});
        document.addEventListener('click', playOnInteraction, {once: true});
      });
    }
  }

  // ============================================
  // НОВАЯ НАВИГАЦИЯ (БЕЗ КОНФЛИКТОВ)
  // ============================================
  
  (function() {
    'use strict';
    
    // Элементы новой шапки
    const burger = document.getElementById('menuBurger');
    const menu = document.getElementById('siteMenu');
    const backdrop = document.getElementById('menuBackdrop');
    
    // Если новая шапка не найдена - выходим
    if (!burger || !menu) {
      console.log('Новая шапка не найдена - пропускаем инициализацию');
      return;
    }
    
    // Состояние
    let isMenuOpen = false;
    let scrollPosition = 0;
    
    // Блокировка скролла
    function lockScroll() {
      scrollPosition = window.pageYOffset || document.documentElement.scrollTop || 0;
      document.body.classList.add('menu-open');
      document.documentElement.classList.add('menu-open');
      document.body.style.top = `-${scrollPosition}px`;
      isMenuOpen = true;
      console.log('Меню открыто, скролл заблокирован');
    }
    
    // Разблокировка скролла
    function unlockScroll() {
      document.body.classList.remove('menu-open');
      document.documentElement.classList.remove('menu-open');
      document.body.style.top = '';
      window.scrollTo(0, scrollPosition);
      isMenuOpen = false;
      console.log('Меню закрыто, скролл разблокирован');
    }
    
    // Открыть меню
    function openMenu() {
      if (isMenuOpen) return;
      
      burger.classList.add('active');
      menu.classList.add('active');
      if (backdrop) backdrop.classList.add('active');
      
      lockScroll();
    }
    
    // Закрыть меню
    function closeMenu() {
      if (!isMenuOpen) return;
      
      burger.classList.remove('active');
      menu.classList.remove('active');
      if (backdrop) backdrop.classList.remove('active');
      
      unlockScroll();
    }
    
    // Toggle меню
    function toggleMenu() {
      if (isMenuOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    }
    
    // СОБЫТИЯ
    
    // Клик по бургеру
    burger.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleMenu();
    });
    
    // Клик по backdrop
    if (backdrop) {
      backdrop.addEventListener('click', closeMenu);
    }
    
    // Клик по ссылке в меню
    const menuLinks = menu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', function() {
        closeMenu();
      });
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMenu();
      }
    });
    
    // Закрытие при изменении размера окна на desktop
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        if (window.innerWidth > 768 && isMenuOpen) {
          closeMenu();
        }
      }, 250);
    });
    
    // Закрытие при смене ориентации
    window.addEventListener('orientationchange', function() {
      setTimeout(closeMenu, 300);
    });
    
    console.log('Новая навигация инициализирована');
  })();

  // Mini-brief questions (по ТЗ)
  const miniBriefQuestions = [
    "Цель видео (тендер, инвесторы, продажи, PR)?",
    "Желаемые сроки реализации?",
    "Ориентировочный бюджет?",
    "Есть ли референсы?",
    "Контактные данные"
  ];

  // DOM refs
  const briefModal = document.getElementById('miniBriefModal');
  const briefForm = document.getElementById('miniBriefForm');
  const consultationModal = document.getElementById('consultationModal');
  const consultationModalForm = document.getElementById('consultationModalForm');

  // Bind CTA
  document.querySelectorAll('[data-action="mini-brief"]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      if(briefModal){
        if(typeof briefModal.showModal === 'function'){
          briefModal.showModal();
        }else{
          // Fallback для старых браузеров (iOS < 15.4)
          briefModal.setAttribute('open','');
          briefModal.style.display = 'block';
        }
      }
      trackEvent('CTA','open_mini_brief','button_click');
    });
  });

  // Bind consultation modal CTA
  document.querySelectorAll('[data-action="open-consultation"]').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      e.preventDefault();
      if(consultationModal){
        if(typeof consultationModal.showModal === 'function'){
          consultationModal.showModal();
        }else{
          // Fallback для старых браузеров (iOS < 15.4)
          consultationModal.setAttribute('open','');
          consultationModal.style.display = 'block';
        }
      }
      trackEvent('CTA','open_consultation_modal','button_click');
    });
  });

  // Helper функция для smooth scroll с fallback для iOS
  const smoothScrollTo = (element) => {
    if (!element) return;
    if ('scrollBehavior' in document.documentElement.style) {
      element.scrollIntoView({behavior:'smooth'});
    } else {
      element.scrollIntoView();
    }
  };

  document.querySelectorAll('[data-action="open-portfolio"]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      smoothScrollTo(document.getElementById('cases'));
      trackEvent('CTA','open_portfolio','button_click');
    });
  });

  document.querySelectorAll('[data-action="scroll-to-consultation"]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      smoothScrollTo(document.getElementById('consultation'));
      trackEvent('CTA','scroll_to_consultation','button_click');
    });
  });

  // Countdown (FOMO) — 14 дней от сегодня, можно настроить под месяц
  const countdownEl = document.getElementById('countdown');
  const nextMonthEl = document.getElementById('nextMonth');
  if(countdownEl){
    // Определяем следующий месяц
    const nextDate = new Date();
    nextDate.setMonth(nextDate.getMonth() + 1);
    const months = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
    if(nextMonthEl){
      const monthText = months[nextDate.getMonth()];
      nextMonthEl.textContent = window.formatRuTypography ? window.formatRuTypography(monthText) : monthText;
    }
    
    const target = new Date();
    target.setDate(target.getDate()+14);
    const tick = ()=>{
      const now = new Date();
      const diff = target-now;
      if(diff<=0){
        const todayText = 'сегодня';
        countdownEl.textContent = window.formatRuTypography ? window.formatRuTypography(todayText) : todayText;
        return;
      }
      const days = Math.floor(diff/86400000);
      const hours = Math.floor((diff%86400000)/3600000);
      const countdownText = `${days} д ${hours} ч`;
      countdownEl.textContent = window.formatRuTypography ? window.formatRuTypography(countdownText) : countdownText;
    };
    tick();
    setInterval(tick,60000);
  }

  // Cases filtering
  const filterButtons = document.querySelectorAll('.case-filters button');
  const caseItems = document.querySelectorAll('.case-item');
  filterButtons.forEach(b=>b.addEventListener('click',()=>{
    filterButtons.forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    const f = b.getAttribute('data-filter');
    caseItems.forEach(it=>{
      const ok = f==='all' || it.getAttribute('data-category')===f;
      it.style.display = ok? 'grid':'none';
    });
    trackEvent('Cases','filter',f||'all');
  }));

  // RuTube embeds
  const rutubeIds = [
    '74cffbbaef5caf1043813eb5e9c4362f',
    'b46817a47f3796204dfd06b814c25e17',
    'b918021f6cb0962e465b0ba0adf57a76',
    'c66903c6fd67a9bef55c3915db46ad05',
    'dcf1e99b5d0d0c9705a1b097fa691689',
    '544d970dc02a6dc2d96255b1f79d38aa',
    'e940e0fa8f703a920ca2f4b8f15dff43',
    '8d6a630f18044da9d67f7514b2e810f6',
    'af38430a9e2673028a48d9b7d9b53c9a',
    'a8efb366f4910b22fc68d2cd22b3db08',
    'e8a1d38afabc62bde9857357c1a97315',
    '39d6b75a64428d4780e7401753e2c168',
    '29e435126a3e109d14ac3a4456454933',
    '57aac7897318d9d12d4d10c33ccd996e',
    'd22b38eef78a151f8626be672dc572c5',
    'e70f39116df886968e3be00183c3e44b',
    'b46817a47f3796204dfd06b814c25e17',
    'd03501b3fd1be1ee5a4edb9e8584108c', 
    '73ef71914b1e8963aa77470a008177f0',         
    'ee6c7615808b67c9bab912839a5e7f57',
    '22b617ed91972e1294b1da31d37c0e1f',
    'dcf1e99b5d0d0c9705a1b097fa691689',
    'e22cdc6831b09a7c0fa5a962ee36cc6f', 
    '4c2a97327d3147bf79be95b3b37bd4da',
    'f80f3e1fd5e95a340d7fdfc2d7c88d99',
    '14f3935da1db9f67ab243c1b8ba14d52',
    'b2014bcad200196454a25c40ce93e7d0',
    'ec6f206f3445b09929373ad404bff3b7',
    '8f9da5b32c206451bef89155a703f860',
    '2620229e172a5d2172778e673e98f0ce',
    '74cffbbaef5caf1043813eb5e9c4362f',
    'b918021f6cb0962e465b0ba0adf57a76',
    '544d970dc02a6dc2d96255b1f79d38aa',
    '9935e7033fdff417efc6fb0c4ef906eb',
    'a7d34dd4befbec9a8a331d2abd800a5c',
    'cd7e38638c9a578ec2f9dfda64c6df3a',
    'bf373100ce030e8e61c9a99c470edadc',
    '47dcb638a7d00a1d9f674c0b905c5be4',
    '4907656e12e52aa5afb47ea0b656140d',
    'bd567efa5f684a9ff002b6d9f131f5c0',
    '20a5a6f6e6cd53ab7c1c0c3de7a6eab9',
    '1532f8781bb990992105095b41b2c137',
    'c66903c6fd67a9bef55c3915db46ad05',
    'efa5b2fd7db2dd99eaeaff3dcfc901c1',
    'd25ee5555f677a89edcbfb09ab3c697d', 
    'e348029d9b7f531396ea9aee45274dd9',
    'd98b1c27e63466a12fe3026a72a9cf0b',
    '3a5bf44c15d8126813c82b48c9076440',
    '36592b40dce5eb6c43c6ef77b95539e3',
    '26337a5b6f4bd39c6c09c55d952c3258',

  ];

  // Очистка и удаление дубликатов (убираем хвостовой "/" и пробелы)
  const rutubeIdsUnique = Array.from(new Set(
    rutubeIds
      .filter(Boolean)
      .map(id => String(id).trim().replace(/\/$/, ''))
  ));

  // Сегментация видео по категориям (industry по умолчанию, all в конце)
  const videoSegments = {
    industry: [                              // Производство/Industry
      'dcf1e99b5d0d0c9705a1b097fa691689',
      'e940e0fa8f703a920ca2f4b8f15dff43',
      'd98b1c27e63466a12fe3026a72a9cf0b',
      '9935e7033fdff417efc6fb0c4ef906eb',
      '2620229e172a5d2172778e673e98f0ce',
      'e22cdc6831b09a7c0fa5a962ee36cc6f',
      '544d970dc02a6dc2d96255b1f79d38aa',
      'c66903c6fd67a9bef55c3915db46ad05',
      '57aac7897318d9d12d4d10c33ccd996e',
      'a8efb366f4910b22fc68d2cd22b3db08',
      'e8a1d38afabc62bde9857357c1a97315',
      'af38430a9e2673028a48d9b7d9b53c9a',
      'e70f39116df886968e3be00183c3e44b'
    ],
    brand: [                                // Brand Films/Презентация о компании
      'bd567efa5f684a9ff002b6d9f131f5c0',
      '544d970dc02a6dc2d96255b1f79d38aa',
      '74cffbbaef5caf1043813eb5e9c4362f',
      'f80f3e1fd5e95a340d7fdfc2d7c88d99',
      'e22cdc6831b09a7c0fa5a962ee36cc6f',
      '57aac7897318d9d12d4d10c33ccd996e',
      'a8efb366f4910b22fc68d2cd22b3db08',
      'e940e0fa8f703a920ca2f4b8f15dff43',
      'ee6c7615808b67c9bab912839a5e7f57',
      '8d6a630f18044da9d67f7514b2e810f6',
      'dcf1e99b5d0d0c9705a1b097fa691689',
      '73ef71914b1e8963aa77470a008177f0',
      'e70f39116df886968e3be00183c3e44b',
      'e8a1d38afabc62bde9857357c1a97315',
      'af38430a9e2673028a48d9b7d9b53c9a'
    ],
    events: [                               // Event/мероприятия
      'ec6f206f3445b09929373ad404bff3b7',
      'd03501b3fd1be1ee5a4edb9e8584108c',
      '39d6b75a64428d4780e7401753e2c168',
      '26337a5b6f4bd39c6c09c55d952c3258',
      '74cffbbaef5caf1043813eb5e9c4362f',
      '14f3935da1db9f67ab243c1b8ba14d52',
      '22b617ed91972e1294b1da31d37c0e1f',
      '3a5bf44c15d8126813c82b48c9076440',
      '1532f8781bb990992105095b41b2c137',
      'cd7e38638c9a578ec2f9dfda64c6df3a'
    ],
    travel: [                               // Travel/Путешествия
      '3a5bf44c15d8126813c82b48c9076440',
      'efa5b2fd7db2dd99eaeaff3dcfc901c1',
      '20a5a6f6e6cd53ab7c1c0c3de7a6eab9',
      '47dcb638a7d00a1d9f674c0b905c5be4',
      'b918021f6cb0962e465b0ba0adf57a76'
    ],
    sport: [                                // Sport car/Авто
      '1532f8781bb990992105095b41b2c137',
      '4907656e12e52aa5afb47ea0b656140d',
      'bf373100ce030e8e61c9a99c470edadc',
      '544d970dc02a6dc2d96255b1f79d38aa',
      'b918021f6cb0962e465b0ba0adf57a76',
      '8f9da5b32c206451bef89155a703f860',
      'e22cdc6831b09a7c0fa5a962ee36cc6f',
      '4c2a97327d3147bf79be95b3b37bd4da'
    ],
    pr: [                                   // PR/Имиджевая реклама
      'bf373100ce030e8e61c9a99c470edadc',
      'cd7e38638c9a578ec2f9dfda64c6df3a',
      'e940e0fa8f703a920ca2f4b8f15dff43',
      'b46817a47f3796204dfd06b814c25e17',
      'd98b1c27e63466a12fe3026a72a9cf0b',
      '8d6a630f18044da9d67f7514b2e810f6',
      'bd567efa5f684a9ff002b6d9f131f5c0',
      '29e435126a3e109d14ac3a4456454933',
      'e348029d9b7f531396ea9aee45274dd9',
      'd22b38eef78a151f8626be672dc572c5',
      '57aac7897318d9d12d4d10c33ccd996e',
      '22b617ed91972e1294b1da31d37c0e1f',
      '2620229e172a5d2172778e673e98f0ce',
      '74cffbbaef5caf1043813eb5e9c4362f',
      '9935e7033fdff417efc6fb0c4ef906eb',
      'a7d34dd4befbec9a8a331d2abd800a5c',
      'b2014bcad200196454a25c40ce93e7d0',
      'b918021f6cb0962e465b0ba0adf57a76',
      'd03501b3fd1be1ee5a4edb9e8584108c',
      'e22cdc6831b09a7c0fa5a962ee36cc6f'
    ],
    other: [],                              // Пока пусто - ждем список ID
    all: rutubeIdsUnique                    // Все 48 видео (в конце для оптимизации)
  };

  function loadRuTubePortfolio(){
    const list = document.querySelector('#home-cases');
    if(!list) return;
    list.innerHTML = '';
    
    // Показываем 6 видео в сетке как в референсе
    const preview = rutubeIdsUnique.slice(0, 6);
    
    preview.forEach((id, index)=>{
      const article = document.createElement('article');
      article.className = 'case-item';
      const video = document.createElement('div');
      video.className = 'case-video';
      const iframe = document.createElement('iframe');
      iframe.src = `https://rutube.ru/play/embed/${id}/`;
      iframe.allow = 'clipboard-write; autoplay';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      video.appendChild(iframe);
      article.appendChild(video);
      list.appendChild(article);
    });
  }
  loadRuTubePortfolio();

  // Передача всех ID на страницу портфолио
  document.querySelectorAll('[data-action="open-portfolio"]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      try{ 
        sessionStorage.setItem('rutubeIdsUnique', JSON.stringify(rutubeIdsUnique));
        sessionStorage.setItem('videoSegments', JSON.stringify(videoSegments));
      }catch(e){}
      // если хотим сразу перейти на страницу
      if(btn.tagName.toLowerCase()==='a' || btn.getAttribute('href')) return;
      window.location.href = 'portfolio.html';
    });
  });

  // CRM webhook stub
  async function sendToCRM(lead){
    try{
      // Инициализация EmailJS (только один раз)
      if(typeof emailjs === 'undefined'){
        // Пытаемся загрузить EmailJS динамически если еще не загружен
        await new Promise((resolve, reject) => {
          if (typeof emailjs !== 'undefined') {
            resolve();
            return;
          }
          
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
          script.async = true;
          script.crossOrigin = 'anonymous';
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Не удалось загрузить EmailJS'));
          document.head.appendChild(script);
          
          // Таймаут на случай проблем с загрузкой
          setTimeout(() => reject(new Error('Таймаут загрузки EmailJS')), 10000);
        });
      }
      
      // Если еще не инициализирован
      if(!window.emailjsInitialized){
        emailjs.init('RuNwcIKkYkbWUoPc6'); // Public Key из EmailJS
        window.emailjsInitialized = true;
      }
      
      // Определяем какой шаблон использовать в зависимости от типа формы
      const templateId = lead.formType === 'mini-brief' 
        ? 'template_r8aiwie'  // ID шаблона "Мини-бриф"
        : 'template_2vmct1e'; // ID шаблона "Форма обратной связи"
      
      // Отправка
      await emailjs.send(
        'service_zkgm2lx', // Service ID из EmailJS
        templateId,
        {
          formType: lead.formType || 'unknown',
          name: lead.name || '',
          email: lead.email || '',
          phone: lead.phone || '',
          company: lead.company || '',
          goal: lead.goal || '',
          timeline: lead.timeline || '',
          budget: lead.budget || '',
          message: lead.message || '',
          source: lead.source || ''
        }
      );
      
      console.log('Форма отправлена успешно через EmailJS');
    }catch(err){
      console.error('Ошибка отправки формы:', err);
      alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже или свяжитесь с нами напрямую.');
    }
  }

  // Analytics (GA4/Я.Метрика)
  function trackEvent(category, action, label){
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event:'custom_event', category, action, label});
    
    // Google Analytics 4
    if(typeof gtag !== 'undefined'){
      gtag('event', action, {
        'event_category': category,
        'event_label': label
      });
    }
    
    // Яндекс.Метрика
    if(window.ym){ 
      ym(105450858, 'reachGoal', action, {category,label}); 
    }
  }
  window.trackEvent = trackEvent;

  // ============================================
  // Яндекс.Метрика - отслеживание событий
  // ============================================
  
  // Отслеживание кликов по телефону
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
      // Яндекс.Метрика
      if(window.ym){
        ym(105450858, 'reachGoal', 'click_phone');
      }
      // Google Analytics 4
      if(typeof gtag !== 'undefined'){
        gtag('event', 'click_phone', {
          'event_category': 'engagement',
          'event_label': 'phone'
        });
      }
    });
  });

  // Отслеживание кликов по email
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function() {
      // Яндекс.Метрика
      if(window.ym){
        ym(105450858, 'reachGoal', 'click_email');
      }
      // Google Analytics 4
      if(typeof gtag !== 'undefined'){
        gtag('event', 'click_email', {
          'event_category': 'engagement',
          'event_label': 'email'
        });
      }
    });
  });

  // Отслеживание кликов по соцсетям
  document.querySelectorAll('.footer-social-link, .social-network-link').forEach(link => {
    link.addEventListener('click', function() {
      // Яндекс.Метрика
      if(window.ym){
        ym(105450858, 'reachGoal', 'social_click');
      }
      // Google Analytics 4
      if(typeof gtag !== 'undefined'){
        gtag('event', 'social_click', {
          'event_category': 'engagement',
          'event_label': 'social_media',
          'link_url': this.href
        });
      }
    });
  });

  // Product includes accordion
  document.querySelectorAll('.product-includes-toggle').forEach(button => {
    button.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      const content = this.nextElementSibling;
      const icon = this.querySelector('.toggle-icon');

      if (isExpanded) {
        // Collapse
        this.setAttribute('aria-expanded', 'false');
        content.classList.remove('expanded');
        icon.classList.remove('rotated');
      } else {
        // Expand
        this.setAttribute('aria-expanded', 'true');
        content.classList.add('expanded');
        icon.classList.add('rotated');
      }

      trackEvent('Product','toggle_includes',isExpanded ? 'collapse' : 'expand');
    });
  });

  // Product examples accordion
  document.querySelectorAll('.product-examples-toggle').forEach(button => {
    button.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      const content = this.nextElementSibling;
      const icon = this.querySelector('.toggle-icon');

      if (isExpanded) {
        // Collapse
        this.setAttribute('aria-expanded', 'false');
        content.classList.remove('expanded');
        icon.classList.remove('rotated');
      } else {
        // Expand
        this.setAttribute('aria-expanded', 'true');
        content.classList.add('expanded');
        icon.classList.add('rotated');
      }

      trackEvent('Product','toggle_examples',isExpanded ? 'collapse' : 'expand');
    });
  });

  // Cancel mini-brief button
  const cancelBriefBtn = document.getElementById('cancelBriefBtn');
  if(cancelBriefBtn && briefModal){
    cancelBriefBtn.addEventListener('click', ()=>{
      if(typeof briefModal.close === 'function'){
        briefModal.close();
      }else{
        // Fallback для старых браузеров (iOS < 15.4)
        briefModal.removeAttribute('open');
        briefModal.style.display = 'none';
      }
    });
  }

  // Cancel consultation modal button
  const cancelConsultationBtn = document.getElementById('cancelConsultationBtn');
  if(cancelConsultationBtn && consultationModal){
    cancelConsultationBtn.addEventListener('click', ()=>{
      if(typeof consultationModal.close === 'function'){
        consultationModal.close();
      }else{
        // Fallback для старых браузеров (iOS < 15.4)
        consultationModal.removeAttribute('open');
        consultationModal.style.display = 'none';
      }
    });
  }

  // Валидация email
  function validateEmail(email) {
    if (!email || !email.includes('@')) {
      return false;
    }
    const parts = email.split('@');
    return parts.length === 2 && parts[0].length > 0 && parts[1].length > 0 && parts[1].includes('.');
  }

  // Валидация обязательных полей
  function validateForm(form) {
    const name = form.querySelector('[name="name"]')?.value.trim();
    const email = form.querySelector('[name="email"]')?.value.trim();
    const phone = form.querySelector('[name="phone"]')?.value.trim();

    if (!name) {
      showErrorModal('Пожалуйста, укажите ваше имя');
      form.querySelector('[name="name"]')?.focus();
      return false;
    }

    if (!email) {
      showErrorModal('Пожалуйста, укажите ваш email');
      form.querySelector('[name="email"]')?.focus();
      return false;
    }

    if (!validateEmail(email)) {
      showErrorModal('Пожалуйста, укажите корректный email адрес (должен содержать символ @)');
      form.querySelector('[name="email"]')?.focus();
      return false;
    }

    if (!phone) {
      showErrorModal('Пожалуйста, укажите ваш телефон');
      form.querySelector('[name="phone"]')?.focus();
      return false;
    }

    // Проверка длины телефона
    // Если телефон начинается с +, то минимум 12 символов, иначе минимум 11
    const minLength = phone.startsWith('+') ? 12 : 11;
    if (phone.length < minLength) {
      if (phone.startsWith('+')) {
        showErrorModal('Пожалуйста, укажите корректный номер телефона (минимум 12 символов для международного формата, например: +79991234567)');
      } else {
        showErrorModal('Пожалуйста, укажите корректный номер телефона (минимум 11 символов, например: 89991234567)');
      }
      form.querySelector('[name="phone"]')?.focus();
      return false;
    }

    return true;
  }

  // Submit mini-brief
  if(briefForm){
    briefForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      
      // Проверка валидации
      if(!validateForm(briefForm)){
        return;
      }

      // Блокируем повторную отправку
      const submitBtn = briefForm.querySelector('button[type="submit"]');
      if(submitBtn.disabled){
        return; // Уже отправляется
      }

      // Блокируем кнопку и меняем текст
      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Отправка...';
      submitBtn.style.opacity = '0.6';
      submitBtn.style.cursor = 'not-allowed';

      try{
        const formData = new FormData(briefForm);
        const lead = Object.fromEntries(formData.entries());
        lead.source = (new URLSearchParams(location.search)).toString(); // UTM
        lead.formType = 'mini-brief'; // Помечаем тип формы
        
        await sendToCRM(lead);
        trackEvent('Lead','mini_brief_submit','modal');
        // Яндекс.Метрика: цель отправки мини-брифа
        if(window.ym){
          ym(105450858, 'reachGoal', 'form_brief_submit');
        }
        // Google Analytics 4: событие отправки мини-брифа
        if(typeof gtag !== 'undefined'){
          gtag('event', 'form_submit', {
            'event_category': 'engagement',
            'event_label': 'mini_brief_form'
          });
        }
        
        // Показываем успешное сообщение
        submitBtn.textContent = '✓ Отправлено!';
        submitBtn.style.backgroundColor = '#4CAF50';
        
        // Закрываем модальное окно мини-брифа
        if(briefModal){
          if(typeof briefModal.close === 'function'){
            briefModal.close();
          }else{
            // Fallback для старых браузеров (iOS < 15.4)
            briefModal.removeAttribute('open');
            briefModal.style.display = 'none';
          }
        }
        
        // Показываем модальное окно успеха
        showSuccessModal();
        
        // Восстанавливаем кнопку и очищаем форму через задержку
        setTimeout(()=>{
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          submitBtn.style.opacity = '1';
          submitBtn.style.cursor = 'pointer';
          submitBtn.style.backgroundColor = '';
          briefForm.reset();
        }, 500);
      }catch(err){
        // Восстанавливаем кнопку при ошибке
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
        submitBtn.style.backgroundColor = '';
        console.error('Ошибка отправки мини-брифа:', err);
      }
    });
  }

  // Submit consultation form (main page form)
  const consultationForm = document.getElementById('consultationForm');
  if(consultationForm){
    consultationForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      
      // Проверка валидации
      if(!validateForm(consultationForm)){
        return;
      }

      // Блокируем повторную отправку
      const submitBtn = consultationForm.querySelector('button[type="submit"]');
      if(submitBtn.disabled){
        return; // Уже отправляется
      }

      // Блокируем кнопку и меняем текст
      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Отправка...';
      submitBtn.style.opacity = '0.6';
      submitBtn.style.cursor = 'not-allowed';

      try{
        const formData = new FormData(consultationForm);
        const lead = Object.fromEntries(formData.entries());
        lead.source = (new URLSearchParams(location.search)).toString(); // UTM
        lead.formType = 'consultation'; // Помечаем тип формы
        
        await sendToCRM(lead);
        trackEvent('Lead','consultation_submit','form');
        // Яндекс.Метрика: цель отправки формы консультации
        if(window.ym){
          ym(105450858, 'reachGoal', 'form_consultation_submit');
        }
        // Google Analytics 4: событие отправки формы консультации
        if(typeof gtag !== 'undefined'){
          gtag('event', 'form_submit', {
            'event_category': 'engagement',
            'event_label': 'consultation_form'
          });
        }
        
        // Показываем успешное сообщение
        submitBtn.textContent = '✓ Отправлено!';
        submitBtn.style.backgroundColor = '#4CAF50';
        
        // Показываем модальное окно успеха
        showSuccessModal();
        
        // Очищаем форму и восстанавливаем кнопку через задержку
        setTimeout(()=>{
          consultationForm.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          submitBtn.style.opacity = '1';
          submitBtn.style.cursor = 'pointer';
          submitBtn.style.backgroundColor = '';
        }, 500);
      }catch(err){
        // Восстанавливаем кнопку при ошибке
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
        submitBtn.style.backgroundColor = '';
        console.error('Ошибка отправки формы обратной связи:', err);
      }
    });
  }

  // Submit consultation modal form
  if(consultationModalForm){
    consultationModalForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      
      // Проверка валидации
      if(!validateForm(consultationModalForm)){
        return;
      }

      // Блокируем повторную отправку
      const submitBtn = consultationModalForm.querySelector('button[type="submit"]');
      if(submitBtn.disabled){
        return; // Уже отправляется
      }

      // Блокируем кнопку и меняем текст
      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Отправка...';
      submitBtn.style.opacity = '0.6';
      submitBtn.style.cursor = 'not-allowed';

      try{
        const formData = new FormData(consultationModalForm);
        const lead = Object.fromEntries(formData.entries());
        lead.source = (new URLSearchParams(location.search)).toString(); // UTM
        lead.formType = 'consultation'; // Помечаем тип формы
        
        await sendToCRM(lead);
        trackEvent('Lead','consultation_submit','modal');
        // Яндекс.Метрика: цель отправки формы консультации
        if(window.ym){
          ym(105450858, 'reachGoal', 'form_consultation_submit');
        }
        // Google Analytics 4: событие отправки формы консультации (модальное окно)
        if(typeof gtag !== 'undefined'){
          gtag('event', 'form_submit', {
            'event_category': 'engagement',
            'event_label': 'consultation_modal'
          });
        }
        
        // Показываем успешное сообщение
        submitBtn.textContent = '✓ Отправлено!';
        submitBtn.style.backgroundColor = '#4CAF50';
        
        // Закрываем модальное окно консультации
        if(consultationModal){
          if(typeof consultationModal.close === 'function'){
            consultationModal.close();
          }else{
            // Fallback для старых браузеров (iOS < 15.4)
            consultationModal.removeAttribute('open');
            consultationModal.style.display = 'none';
          }
        }
        
        // Показываем модальное окно успеха
        showSuccessModal();
        
        // Восстанавливаем кнопку и очищаем форму через задержку
        setTimeout(()=>{
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          submitBtn.style.opacity = '1';
          submitBtn.style.cursor = 'pointer';
          submitBtn.style.backgroundColor = '';
          consultationModalForm.reset();
        }, 500);
      }catch(err){
        // Восстанавливаем кнопку при ошибке
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
        submitBtn.style.backgroundColor = '';
        console.error('Ошибка отправки формы консультации:', err);
      }
    });
  }

  // Success Modal Functions
  const successModal = document.getElementById('successModal');
  const successCloseBtn = document.getElementById('successCloseBtn');

  // Error Modal Functions
  const errorModal = document.getElementById('errorModal');
  const errorCloseBtn = document.getElementById('errorCloseBtn');
  const errorMessageEl = document.getElementById('errorMessage');

  function showSuccessModal() {
    if(!successModal) return;
    
    if(typeof successModal.showModal === 'function'){
      successModal.showModal();
    }else{
      // Fallback для старых браузеров (iOS < 15.4)
      successModal.setAttribute('open','');
      successModal.style.display = 'block';
      successModal.style.position = 'fixed';
      successModal.style.top = '50%';
      successModal.style.left = '50%';
      successModal.style.transform = 'translate(-50%, -50%)';
      successModal.style.zIndex = '10000';
      // Создаем backdrop вручную для старых браузеров
      let backdrop = document.getElementById('successModalBackdrop');
      if(!backdrop){
        backdrop = document.createElement('div');
        backdrop.id = 'successModalBackdrop';
        backdrop.style.position = 'fixed';
        backdrop.style.top = '0';
        backdrop.style.left = '0';
        backdrop.style.right = '0';
        backdrop.style.bottom = '0';
        backdrop.style.background = 'rgba(0,0,0,0.75)';
        backdrop.style.backdropFilter = 'blur(4px)';
        backdrop.style.zIndex = '9999';
        backdrop.addEventListener('click', closeSuccessModal);
        document.body.appendChild(backdrop);
      }
    }
  }

  function closeSuccessModal() {
    if(!successModal) return;
    
    if(typeof successModal.close === 'function'){
      successModal.close();
    }else{
      // Fallback для старых браузеров (iOS < 15.4)
      successModal.removeAttribute('open');
      successModal.style.display = 'none';
      // Удаляем backdrop
      const backdrop = document.getElementById('successModalBackdrop');
      if(backdrop){
        backdrop.remove();
      }
    }
  }

  // Закрытие модального окна успеха
  if(successCloseBtn){
    successCloseBtn.addEventListener('click', closeSuccessModal);
  }

  // Закрытие при клике на backdrop
  if(successModal){
    successModal.addEventListener('click', (e)=>{
      if(e.target === successModal){
        closeSuccessModal();
      }
    });
  }

  function showErrorModal(message) {
    if(!errorModal || !errorMessageEl) return;
    
    // Устанавливаем сообщение об ошибке с применением типографики
    const formattedMessage = window.formatRuTypography ? window.formatRuTypography(message) : message;
    errorMessageEl.textContent = formattedMessage;
    
    if(typeof errorModal.showModal === 'function'){
      errorModal.showModal();
    }else{
      // Fallback для старых браузеров (iOS < 15.4)
      errorModal.setAttribute('open','');
      errorModal.style.display = 'block';
      errorModal.style.position = 'fixed';
      errorModal.style.top = '50%';
      errorModal.style.left = '50%';
      errorModal.style.transform = 'translate(-50%, -50%)';
      errorModal.style.zIndex = '10000';
      // Создаем backdrop вручную для старых браузеров
      let backdrop = document.getElementById('errorModalBackdrop');
      if(!backdrop){
        backdrop = document.createElement('div');
        backdrop.id = 'errorModalBackdrop';
        backdrop.style.position = 'fixed';
        backdrop.style.top = '0';
        backdrop.style.left = '0';
        backdrop.style.right = '0';
        backdrop.style.bottom = '0';
        backdrop.style.background = 'rgba(0,0,0,0.75)';
        backdrop.style.backdropFilter = 'blur(4px)';
        backdrop.style.zIndex = '9999';
        backdrop.addEventListener('click', closeErrorModal);
        document.body.appendChild(backdrop);
      }
    }
  }

  function closeErrorModal() {
    if(!errorModal) return;
    
    if(typeof errorModal.close === 'function'){
      errorModal.close();
    }else{
      // Fallback для старых браузеров (iOS < 15.4)
      errorModal.removeAttribute('open');
      errorModal.style.display = 'none';
      // Удаляем backdrop
      const backdrop = document.getElementById('errorModalBackdrop');
      if(backdrop){
        backdrop.remove();
      }
    }
  }

  // Закрытие модального окна ошибки
  if(errorCloseBtn){
    errorCloseBtn.addEventListener('click', closeErrorModal);
  }

  // Закрытие при клике на backdrop
  if(errorModal){
    errorModal.addEventListener('click', (e)=>{
      if(e.target === errorModal){
        closeErrorModal();
      }
    });
  }

  // Smooth scroll to consultation section when navigating from another page
  if(location.hash === '#consultation'){
    const consultationSection = document.getElementById('consultation');
    if(consultationSection){
      // Small delay to ensure page is fully rendered
      setTimeout(()=>{
        smoothScrollTo(consultationSection);
      }, 100);
    }
  }

  // ============================================
  // Google Analytics 4 - отслеживание просмотров страниц
  // ============================================
  
  // Отслеживание просмотра портфолио
  if (window.location.pathname.includes('portfolio.html')) {
    if(typeof gtag !== 'undefined'){
      gtag('event', 'view_portfolio', {
        'event_category': 'engagement',
        'event_label': 'portfolio'
      });
    }
  }

  // Отслеживание просмотра услуг
  if (window.location.pathname.includes('/services/')) {
    if(typeof gtag !== 'undefined'){
      gtag('event', 'view_service', {
        'event_category': 'engagement',
        'event_label': 'services',
        'page_path': window.location.pathname
      });
    }
  }

  // ============================================
  // Cookie Consent Banner
  // ============================================
  
  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  }
  
  function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/;SameSite=Lax`;
  }
  
  function createCookieBanner() {
    // Проверяем, есть ли уже согласие
    const consent = getCookie('cookieConsent');
    if (consent) {
      return; // Баннер уже был показан и выбор сделан
    }
    
    // Создаем баннер
    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.className = 'cookie-banner';
    banner.innerHTML = `
      <div class="cookie-banner-content">
        <p class="cookie-banner-text">
          Мы используем cookies для улучшения работы сайта. Подробнее — в <a href="/cookies.html">Политике cookies</a>.
        </p>
        <div class="cookie-banner-buttons">
          <button class="cookie-btn cookie-btn-accept" data-action="accept">Принять</button>
          <button class="cookie-btn cookie-btn-necessary" data-action="necessary">Только необходимые</button>
          <button class="cookie-btn cookie-btn-reject" data-action="reject">Отклонить</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(banner);
    
    // Обработчики кнопок
    banner.querySelectorAll('.cookie-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const action = this.getAttribute('data-action');
        setCookie('cookieConsent', action, 180); // Сохраняем на 180 дней
        
        // Скрываем баннер
        banner.style.opacity = '0';
        banner.style.transform = 'translateY(100%)';
        setTimeout(() => {
          banner.remove();
        }, 300);
        
        // Если пользователь отклонил или выбрал только необходимые, можно отключить аналитику
        if (action === 'reject' || action === 'necessary') {
          // Здесь можно добавить логику отключения аналитики
          console.log('Cookies ограничены:', action);
        }
      });
    });
  }
  
  // Инициализация баннера при загрузке страницы
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createCookieBanner);
  } else {
    createCookieBanner();
  }
})();


