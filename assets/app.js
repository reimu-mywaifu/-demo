/**
 * 北辰燒餅 - 官方品牌行銷網站核心邏輯 (Vue 3 + Tailwind CSS)
 */

const { createApp, ref, computed, onMounted, reactive, nextTick, watch } = Vue;

createApp({
  setup() {
    // 營業時間判斷 (15:00 - 19:00)
    const isStoreOpen = ref(false);
    const storeStatusText = ref('');
    const timeUntilOpen = ref('');

    const checkStoreStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const currentDecimal = hour + minutes / 60;

      // 營業時間 15:00 ~ 19:00
      if (currentDecimal >= 15.0 && currentDecimal < 19.0) {
        isStoreOpen.value = true;
        storeStatusText.value = '🔥 炭火現烤出爐中！歡迎現場選購或線上快取';
      } else if (currentDecimal < 15.0) {
        isStoreOpen.value = false;
        const diffHours = Math.floor(15 - currentDecimal);
        const diffMins = Math.floor((15 - currentDecimal - diffHours) * 60);
        storeStatusText.value = `🕒 備料揉麵中・今日 15:00 準時出爐（距離出爐還有約 ${diffHours}小時${diffMins}分）`;
        timeUntilOpen.value = '歡迎提前線上預約，下班下課免排隊！';
      } else {
        isStoreOpen.value = false;
        storeStatusText.value = '🌙 今日已完售打烊・明日 15:00 炭火開烤';
        timeUntilOpen.value = '可先預訂明日出爐份量！';
      }
    };

    // 菜單品項資料
    const menuItems = ref([
      {
        id: 'spicy-scallion',
        name: '麻辣蔥餅',
        category: 'popular',
        tag: '人氣 No.1 招牌',
        price: 35,
        rating: 4.9,
        reviewsCount: 328,
        spicyLevel: 2, // 1-3
        badge: '超人氣必點',
        description: '承襲澎湖傳承老麵工藝，加入獨門秘製椒麻辛香料與鮮甜蔥花，層次酥脆香麻不嗆口。',
        imageSvg: 'spicy-icon',
        isBestSeller: true,
        ingredients: ['老麵麵團', '嚴選鮮蔥', '獨門漢方花椒麻辣油', '特級白芝麻'],
        features: ['手工千層酥皮', '微麻微辣超開胃', '下午茶銅板必備']
      },
      {
        id: 'cheese-roll',
        name: '爆餡起司蔥捲',
        category: 'popular',
        tag: '年輕人最愛',
        price: 40,
        rating: 4.9,
        reviewsCount: 256,
        spicyLevel: 0,
        badge: '牽絲爆餡',
        description: '濃郁莫札瑞拉起司與鮮甜蔥香完美融合，剛出爐咬下牽絲滿溢，起司控與學生族絕不能錯過！',
        imageSvg: 'cheese-icon',
        isBestSeller: true,
        ingredients: ['老麵手工麵皮', '進口莫札瑞拉起司', '多汁青蔥', '黃金焙烤芝麻'],
        features: ['牽絲拉絲起司', '奶香與蔥香交融', '回烤依然流心']
      },
      {
        id: 'baked-bao',
        name: '老麵鮮肉烤包子',
        category: 'savory',
        tag: '傳統肉香',
        price: 30,
        rating: 4.8,
        reviewsCount: 184,
        spicyLevel: 0,
        badge: '多汁飽滿',
        description: '古法老麵自然發酵，包裹嚴選溫體黑豬肉多汁內餡，底部烘烤至金黃酥脆，每一口都是麥香肉汁。',
        imageSvg: 'bao-icon',
        isBestSeller: false,
        ingredients: ['特選溫體豬肉', '古法老麵麵團', '白芝麻', '蔥花甘醇醬汁'],
        features: ['酥脆底殼', '飽滿肉汁精華', '扎實麥香口感']
      },
      {
        id: 'sweet-pastry',
        name: '古早味甜酥餅',
        category: 'sweet',
        tag: '蛋奶素',
        price: 20,
        rating: 4.7,
        reviewsCount: 142,
        spicyLevel: 0,
        badge: '焦糖糖心',
        description: '外皮酥鬆如雪花層層掉屑，內餡經高溫烘烤形成半融化焦糖糖心，香甜不膩口。',
        imageSvg: 'sweet-icon',
        isBestSeller: false,
        ingredients: ['特調麥芽糖心', '手工油酥皮', '特級白芝麻'],
        features: ['層層酥皮掉屑', '溫潤麥芽甜心', '配茶絕佳茶點']
      },
      {
        id: 'savory-pastry',
        name: '香濃鹹酥餅',
        category: 'sweet',
        tag: '經典茶點',
        price: 20,
        rating: 4.8,
        reviewsCount: 160,
        spicyLevel: 0,
        badge: '經典鹹香',
        description: '小巧精緻的古法鹹酥餅，包裹蔥香與豬油香，一口一個酥脆無比，越嚼越香。',
        imageSvg: 'savory-icon',
        isBestSeller: false,
        ingredients: ['嚴選鮮蔥', '特調五香胡椒', '古法酥皮', '濃郁白芝麻'],
        features: ['一口咬下滿口酥', '古早味蔥香', '打卡活動熱門好禮']
      },
      {
        id: 'gang-zi-tou',
        name: '山東古法槓子頭',
        category: 'savory',
        tag: '全素可食',
        price: 25,
        rating: 4.7,
        reviewsCount: 98,
        spicyLevel: 0,
        badge: '極致麥香',
        description: '無油無糖、純手工扎實揉麵的傳統麵食代表。極富嚼勁，隨唾液釋放最天然的純粹麥香。',
        imageSvg: 'gang-icon',
        isBestSeller: false,
        ingredients: ['純小麥粉', '天然老酵母', '山東古法手揉'],
        features: ['越嚼越香', '登山耐嚼必備', '無糖無油無負擔']
      },
      {
        id: 'frozen-pack',
        name: '冷凍下午茶分享組 (買5送1 / 共6入)',
        category: 'frozen',
        tag: '外帶團購激推',
        price: 175, // 原價 210
        rating: 5.0,
        reviewsCount: 412,
        spicyLevel: 0,
        badge: '現省 $35 / 送小酥餅',
        description: '外縣市團購與家庭囤貨首選！招牌麻辣蔥餅、起司蔥捲、烤包子自由配，附贈「回烤大師小秘訣卡」。',
        imageSvg: 'box-icon',
        isBestSeller: true,
        ingredients: ['真空保鮮急速冷凍', '任選6款招牌麵點', '附贈專屬回烤說明卡'],
        features: ['氣炸鍋4分鐘即享現烤', '外帶回家冰冰箱隨時吃', '超值買5送1']
      },
      {
        id: 'black-tea',
        name: '古早味決明子紅茶 (冷飲)',
        category: 'drink',
        tag: '下午茶搭配折$5',
        price: 25,
        rating: 4.8,
        reviewsCount: 190,
        spicyLevel: 0,
        badge: '搭餐折$5',
        description: '遵循古法熬煮決明子與阿薩姆紅茶，微甜甘潤，搭配熱騰騰燒餅去油解膩第一名。',
        imageSvg: 'tea-icon',
        isBestSeller: false,
        ingredients: ['台灣阿薩姆紅茶', '炒決明子', '手工二砂糖'],
        features: ['生津解渴', '下午茶銅板組合享折抵']
      },
      {
        id: 'soy-milk',
        name: '極濃無糖純黃豆漿 (冷/溫)',
        category: 'drink',
        tag: '下午茶搭配折$5',
        price: 25,
        rating: 4.9,
        reviewsCount: 215,
        spicyLevel: 0,
        badge: '搭餐折$5',
        description: '非基改非基因黃豆慢磨慢熬，無消泡劑與防腐劑，香濃醇厚，植物蛋白營養滿分。',
        imageSvg: 'soy-icon',
        isBestSeller: false,
        ingredients: ['嚴選非基改優質黃豆', '純淨水'],
        features: ['無糖健康', '濃郁豆香滿溢', '下午茶銅板組合享折抵']
      }
    ]);

    // 分類篩選
    const currentCategory = ref('all');
    const categories = [
      { id: 'all', name: '全部商品' },
      { id: 'popular', name: '🔥 人氣熱銷' },
      { id: 'savory', name: '🥐 鹹香現烤' },
      { id: 'sweet', name: '🍯 甜酥點心' },
      { id: 'frozen', name: '📦 冷凍外帶組' },
      { id: 'drink', name: '🥤 絕配飲品' }
    ];

    const filteredMenu = computed(() => {
      if (currentCategory.value === 'all') return menuItems.value;
      return menuItems.value.filter(item => item.category === currentCategory.value);
    });

    // 購物車系統
    const cart = ref([]);
    const isCartOpen = ref(false);

    const addToCart = (item) => {
      const existing = cart.value.find(c => c.id === item.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.value.push({
          id: item.id,
          name: item.name,
          price: item.price,
          category: item.category,
          quantity: 1
        });
      }
      playCrispSound();
      showToast(`已將「${item.name}」加入預訂單！`);
    };

    const updateQuantity = (itemId, delta) => {
      const idx = cart.value.findIndex(c => c.id === itemId);
      if (idx !== -1) {
        cart.value[idx].quantity += delta;
        if (cart.value[idx].quantity <= 0) {
          cart.value.splice(idx, 1);
        }
      }
    };

    const cartCount = computed(() => {
      return cart.value.reduce((acc, item) => acc + item.quantity, 0);
    });

    // 計算優惠折扣
    // 1. 下午茶銅板組合：每 1 份燒餅 + 1 份飲品 折 5 元
    // 2. 買五送一活動
    const cartSubtotal = computed(() => {
      return cart.value.reduce((acc, item) => acc + item.price * item.quantity, 0);
    });

    const comboDiscount = computed(() => {
      const bakeryCount = cart.value
        .filter(item => item.category !== 'drink')
        .reduce((acc, item) => acc + item.quantity, 0);
      const drinkCount = cart.value
        .filter(item => item.category === 'drink')
        .reduce((acc, item) => acc + item.quantity, 0);

      const pairs = Math.min(bakeryCount, drinkCount);
      return pairs * 5;
    });

    const finalTotal = computed(() => {
      return Math.max(0, cartSubtotal.value - comboDiscount.value);
    });

    // 顧客預約表單
    const orderForm = reactive({
      name: '',
      phone: '',
      pickupDate: '今日',
      pickupTime: '16:30',
      note: ''
    });

    // 產生 LINE 預約自取文字
    const isOrderModalOpen = ref(false);
    const orderSummaryText = ref('');
    const copySuccess = ref(false);

    const submitOrder = () => {
      if (cart.value.length === 0) {
        alert('您的預訂單目前是空的，請先挑選美味燒餅！');
        return;
      }
      if (!orderForm.name || !orderForm.phone) {
        alert('請填寫取餐人姓名與聯絡電話，以便店家為您現烤保留！');
        return;
      }

      // 生成訂單格式文字
      let text = `【北辰燒餅 預約自取訂單】\n`;
      text += `━━━━━━━━━━━━━━━━━━━\n`;
      text += `👤 訂購姓名：${orderForm.name}\n`;
      text += `📱 聯絡電話：${orderForm.phone}\n`;
      text += `⏰ 預約取餐：${orderForm.pickupDate} ${orderForm.pickupTime}\n`;
      text += `━━━━━━━━━━━━━━━━━━━\n`;
      text += `📋 預訂餐點明細：\n`;
      cart.value.forEach(item => {
        text += ` • ${item.name} x ${item.quantity} ＝ $${item.price * item.quantity}\n`;
      });
      text += `━━━━━━━━━━━━━━━━━━━\n`;
      if (comboDiscount.value > 0) {
        text += `🎁 下午茶組合折抵：-$${comboDiscount.value}\n`;
      }
      text += `💰 總結金額：$${finalTotal.value} 元\n`;
      if (orderForm.note) {
        text += `📝 備註需求：${orderForm.note}\n`;
      }
      text += `━━━━━━━━━━━━━━━━━━━\n`;
      text += `📍 取餐地址：新北永和智光黃昏市場攤位 (15:00-19:00)\n`;
      text += `💬 傳送此訊息至 LINE 官方帳號即可為您快速保留！`;

      orderSummaryText.value = text;
      isOrderModalOpen.value = true;
    };

    const copyToClipboard = () => {
      navigator.clipboard.writeText(orderSummaryText.value).then(() => {
        copySuccess.value = true;
        setTimeout(() => {
          copySuccess.value = false;
        }, 3000);
      });
    };

    // 回烤大師互動計算器
    const reheatState = reactive({
      itemType: 'scallion', // scallion, pastry, bao, gang
      storage: 'chilled', // chilled, frozen, room
      appliance: 'airfryer' // airfryer, oven, cooker, pan
    });

    const reheatGuide = computed(() => {
      const guideDB = {
        airfryer: {
          name: '氣炸鍋 (推薦首選)',
          icon: 'airfryer',
          temp: reheatState.storage === 'frozen' ? '170°C 預熱' : '180°C',
          time: reheatState.storage === 'frozen' ? '4 ~ 6 分鐘' : '3 ~ 4 分鐘',
          tips: '進鍋前表面輕輕噴上極薄水霧，出鍋時外皮將呈現如剛出爐般的驚人千層酥脆！',
          rating: '★★★★★ 極致酥脆'
        },
        oven: {
          name: '經典家用烤箱',
          icon: 'oven',
          temp: '200°C 預熱 3 分鐘',
          time: reheatState.storage === 'frozen' ? '6 ~ 8 分鐘' : '4 ~ 5 分鐘',
          tips: '鋪上烘焙紙，烤至表面芝麻滋滋作響散發香氣即可，外酥內軟。',
          rating: '★★★★★ 傳統烘烤'
        },
        cooker: {
          name: '大同電鍋 (乾烘法)',
          icon: 'cooker',
          temp: '外鍋完全不加水！',
          time: '乾烘跳起 1 ~ 2 次（每次約 3 分鐘）',
          tips: '鍋底鋪一張烘焙紙或廚房紙巾，按下開關乾烘，跳起後悶 2 分鐘再翻面乾烘一次，外香軟Q！',
          rating: '★★★★☆ 懶人救星'
        },
        pan: {
          name: '平底不沾鍋 (乾烙法)',
          icon: 'pan',
          temp: '微小火慢乾烙',
          time: '雙面各烙 2 ~ 3 分鐘',
          tips: '完全不需放油，利用燒餅本身自然油香，小火微烙至雙面酥脆微熱即可。',
          rating: '★★★★☆ 快速方便'
        }
      };

      return guideDB[reheatState.appliance];
    });

    // 倒數計時器模擬
    const timerSeconds = ref(0);
    const timerInterval = ref(null);
    const isTimerRunning = ref(false);

    const startTimer = (minutes) => {
      if (isTimerRunning.value) {
        clearInterval(timerInterval.value);
        isTimerRunning.value = false;
        timerSeconds.value = 0;
        return;
      }

      timerSeconds.value = minutes * 60;
      isTimerRunning.value = true;

      timerInterval.value = setInterval(() => {
        if (timerSeconds.value > 0) {
          timerSeconds.value -= 1;
        } else {
          clearInterval(timerInterval.value);
          isTimerRunning.value = false;
          playBeepSound();
          alert('⏰ 叮咚！燒餅已回烤完成，請小心燙手享用酥脆美味！');
        }
      }, 1000);
    };

    const formattedTimer = computed(() => {
      const m = Math.floor(timerSeconds.value / 60).toString().padStart(2, '0');
      const s = (timerSeconds.value % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    });

    // 社群打卡活動兌換模擬
    const isCheckinModalOpen = ref(false);
    const checkinCouponCode = ref('');

    const generateCheckinCoupon = () => {
      const randomCode = 'BC-' + Math.floor(100000 + Math.random() * 900000);
      checkinCouponCode.value = randomCode;
      isCheckinModalOpen.value = true;
    };

    // 顧客好評資料
    const reviews = ref([
      {
        name: '永和陳先生（在地工程師）',
        role: '永和在地常客',
        rating: 5,
        date: '2 天前',
        comment: '下班經過智光市場必買麻辣蔥餅！椒麻香氣超級足，餅皮脆到咬下去會掉屑。現在有線上預訂自取，下班不用排隊直接拿真的太方便了！',
        product: '麻辣蔥餅 + 冰決明子紅茶'
      },
      {
        name: 'Emily Lin（智光商工校友）',
        role: '學生最愛點心',
        rating: 5,
        date: '1 週前',
        comment: '起司蔥捲真的扯！裡面的莫札瑞拉起司拉超長，蔥很甜完全不嗆，放學買一個當點心超幸福，打卡還送小酥餅超大方！',
        product: '爆餡起司蔥捲'
      },
      {
        name: '澎湖老同鄉 張媽媽',
        role: '澎湖老饕認證',
        rating: 5,
        date: '3 週前',
        comment: '以前在澎湖北辰市場就常吃老張燒餅，沒想到在永和能吃到一模一樣的澎湖老味道！麵皮香氣一咬就知道是老麵發酵的硬底子功夫，買了冷凍包回家氣炸一樣酥！',
        product: '冷凍下午茶分享組'
      },
      {
        name: '王小姐（雙和上班族媽媽）',
        role: '家庭常備點心',
        rating: 5,
        date: '本月精選',
        comment: '一次買了五送一冷凍包，老闆給的回烤卡超實用！用氣炸鍋 180 度 4 分鐘，小孩子放學回家當點心不用五分鐘搞定，大推烤包子跟甜酥餅！',
        product: '買五送一特惠組'
      }
    ]);

    // ASMR 酥脆聲音合成器 (Web Audio API - 無需外部檔案)
    const playCrispSound = () => {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        
        // 模擬咬下餅皮酥脆爆破聲音 (Burst of filtered noise)
        const bufferSize = ctx.sampleRate * 0.18;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.04));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 2400;
        filter.Q.value = 3.0;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start();
      } catch (e) {
        console.log('Audio not supported or interaction needed');
      }
    };

    const playBeepSound = () => {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } catch (e) {}
    };

    // Toast 浮動提示
    const toastMessage = ref('');
    const isToastVisible = ref(false);
    let toastTimer = null;

    const showToast = (msg) => {
      toastMessage.value = msg;
      isToastVisible.value = true;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        isToastVisible.value = false;
      }, 2500);
    };

    // 手機版選單開關
    const isMobileMenuOpen = ref(false);

    const renderIcons = () => {
      nextTick(() => {
        if (window.lucide) {
          window.lucide.createIcons();
        }
      });
    };

    watch([currentCategory, isCartOpen, isOrderModalOpen, isCheckinModalOpen, () => reheatState.appliance], () => {
      renderIcons();
    });

    // 生命週期初始化
    onMounted(() => {
      checkStoreStatus();
      setInterval(checkStoreStatus, 60000); // 每一分鐘更新營業狀態
      renderIcons();
    });

    return {
      isStoreOpen,
      storeStatusText,
      timeUntilOpen,
      menuItems,
      categories,
      currentCategory,
      filteredMenu,
      cart,
      isCartOpen,
      addToCart,
      updateQuantity,
      cartCount,
      cartSubtotal,
      comboDiscount,
      finalTotal,
      orderForm,
      isOrderModalOpen,
      orderSummaryText,
      copySuccess,
      submitOrder,
      copyToClipboard,
      reheatState,
      reheatGuide,
      timerSeconds,
      isTimerRunning,
      startTimer,
      formattedTimer,
      isCheckinModalOpen,
      checkinCouponCode,
      generateCheckinCoupon,
      reviews,
      playCrispSound,
      toastMessage,
      isToastVisible,
      isMobileMenuOpen
    };
  }
}).mount('#app');
