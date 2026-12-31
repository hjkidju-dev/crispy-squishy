(() => {
  const PETS = {
    bunny: {
      name: '草莓兔',
      feel: '奶霜夹心 · 慢挤鼓泡',
      stage: 'assets/pet-stage-bunny.jpg',
      desc: '裹着草莓糖霜与果粒碎的粉嫩兔兔，指腹轻按会温柔鼓起绵密奶霜泡，两面都能随心翻面揉捏。'
    },
    frog: {
      name: '青柠蛙',
      feel: 'Q弹果冻 · 松手回弹',
      stage: 'assets/pet-stage-frog.jpg',
      desc: '晶莹青柠冻里封着清爽果肉片与细密气泡，封蜡破壳后手感 Q 弹，松手还会缓缓回弹。'
    },
    fox: {
      name: '蜜橘狐',
      feel: '清脆糖壳 · 连续咔嚓',
      stage: 'assets/pet-stage-fox.jpg',
      desc: '烤得焦香微甜的蜜橘脆饼小狐狸，表面裹满亮润糖衣，轻点几下就能听见一连串清脆咔嚓声。'
    },
    penguin: {
      name: '蓝企鹅',
      feel: 'Q弹果冻 · 松手回弹',
      stage: 'assets/pet-stage-penguin.jpg',
      desc: '撒满细砂糖粒的胖乎乎蓝企鹅，冰凉软弹的果冻手感让指尖停不下来。'
    },
    octo: {
      name: '芋章鱼',
      feel: '软泥手感 · 揉圈成窝',
      stage: 'assets/pet-stage-octo.jpg',
      desc: '点缀桂花碎的紫芋绒软泥小章鱼，适合按住打圈慢慢揉捏，越揉越顺滑服帖。'
    },
    chick: {
      name: '蛋黄鸡',
      feel: '软芯面包 · 推折回叠',
      stage: 'assets/pet-stage-chick.jpg',
      desc: '菠萝包酥纹配上圆鼓鼓的小鸡造型，软芯面包质感支持反复推折回叠，怎么捏都治愈。'
    }
  };

  const GALLERY_SHOTS = [
    {
      src: 'assets/shot-crack.jpg',
      alt: '最新实机截图：青柠蛙脆壳咔嚓破开',
      caption: '咔嚓破壳与双面翻捏 · 青柠蛙破壳实机画面'
    },
    {
      src: 'assets/shot-diy.jpg',
      alt: '最新实机截图：自制工坊模板与自绘轮廓',
      caption: '自制工坊 · 造型、上色、浸蜡、装饰与自绘轮廓'
    },
    {
      src: 'assets/shot-showcase.jpg',
      alt: '最新实机截图：蜜桃布丁猫与我的展柜',
      caption: '我的展柜 · 蜜桃布丁猫按住试捏、左右拖动看背面'
    },
    {
      src: 'assets/shot-live.jpg',
      alt: '最新实机截图：蓝调夜间直播工作台',
      caption: '蓝调夜间直播间 · 温馨小兔夜灯工作台与一键开播'
    },
    {
      src: 'assets/shot-album.jpg',
      alt: '最新实机截图：35 款藏品图册萌宠系列',
      caption: '藏品图册 · 35 款七大系列与萌宠甜点全收录'
    }
  ];

  // Interactive Pet Confections Switcher
  let activePet = 'bunny';
  let switchTimer = null;

  const petChips = Array.from(document.querySelectorAll('.pet-chip'));
  const petStageImg = document.getElementById('pet-stage-img');
  const petNameEl = document.getElementById('pet-name');
  const petFeelEl = document.getElementById('pet-feel');
  const petDescEl = document.getElementById('pet-desc');
  const petStageTrigger = document.getElementById('pet-stage-trigger');

  function selectPet(key, moveFocus) {
    const pet = PETS[key];
    if (!pet || !petStageImg) return;
    activePet = key;

    petChips.forEach((chip) => {
      const active = chip.dataset.pet === key;
      chip.setAttribute('aria-selected', String(active));
      chip.tabIndex = active ? 0 : -1;
      if (active && moveFocus) chip.focus();
    });

    clearTimeout(switchTimer);
    petStageImg.classList.add('is-switching');
    switchTimer = setTimeout(() => {
      petStageImg.src = pet.stage;
      petStageImg.alt = `${pet.name}实机画面`;
      petNameEl.textContent = pet.name;
      petFeelEl.textContent = pet.feel;
      petDescEl.textContent = pet.desc;
      petStageImg.classList.remove('is-switching');
    }, 110);
  }

  petChips.forEach((chip, index) => {
    chip.tabIndex = index === 0 ? 0 : -1;
    chip.addEventListener('click', () => selectPet(chip.dataset.pet || 'bunny', false));
    chip.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        selectPet(petChips[(index + 1) % petChips.length].dataset.pet || 'bunny', true);
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        selectPet(petChips[(index - 1 + petChips.length) % petChips.length].dataset.pet || 'bunny', true);
      }
    });
  });

  // Lightbox Dialog
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeList = GALLERY_SHOTS;
  let currentIdx = 0;

  function openLightbox(list, index) {
    activeList = list;
    currentIdx = (index + activeList.length) % activeList.length;
    renderLightbox();
    if (lightbox && typeof lightbox.showModal === 'function') {
      lightbox.showModal();
    }
  }

  function renderLightbox() {
    currentIdx = (currentIdx + activeList.length) % activeList.length;
    const item = activeList[currentIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  document.querySelectorAll('.shot-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(GALLERY_SHOTS, Number(btn.dataset.shotIndex || 0));
    });
  });

  petStageTrigger?.addEventListener('click', () => {
    const petKeys = Object.keys(PETS);
    const petList = petKeys.map((k) => ({
      src: PETS[k].stage,
      alt: `${PETS[k].name}实机画面`,
      caption: `${PETS[k].name} · ${PETS[k].feel}`
    }));
    openLightbox(petList, petKeys.indexOf(activePet));
  });

  if (lightbox) {
    lightboxClose?.addEventListener('click', () => lightbox.close());
    lightboxPrev?.addEventListener('click', () => {
      currentIdx -= 1;
      renderLightbox();
    });
    lightboxNext?.addEventListener('click', () => {
      currentIdx += 1;
      renderLightbox();
    });
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        currentIdx -= 1;
        renderLightbox();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        currentIdx += 1;
        renderLightbox();
      }
    });
  }

  // Copy TapTap Share Link
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  async function copyShareUrl(url) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('textarea');
        input.value = url;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      showToast('已复制 TapTap 分享链接：' + url);
    } catch {
      showToast('复制失败，请直接点击“TapTap 游戏主页”访问');
    }
  }

  document.querySelectorAll('[data-share-url]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-share-url');
      if (url) copyShareUrl(url);
    });
  });
})();
