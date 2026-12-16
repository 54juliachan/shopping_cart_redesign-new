// ==========================================
// 0. AI 比一比預設佔位摘要與標籤對照表（可依商品 ID 自由修改文案）
// ==========================================
const AI_COMPARE_PRESETS = {
    1001: {
        aiSummary: "水洗做舊刺繡百搭有型，防曬透氣，但軟頂設計較不挺闊",
        aiTags: [
            { text: "百搭顯臉小", type: "pos" },
            { text: "透氣防曬", type: "pos" },
            { text: "帽型偏軟", type: "neg" }
        ]
    },
    1002: {
        aiSummary: "純色細流蘇優雅好搭，仿羊絨觸感柔軟，但淺白色較易髒",
        aiTags: [
            { text: "布料柔軟", type: "pos" },
            { text: "百搭純色", type: "pos" },
            { text: "淺色易髒", type: "neg" },
            { text: "長度略長", type: "neg" }
        ]
    },
    1004: {
        aiSummary: "加厚格紋保暖度高，英式復古適合搭大衣，但單價較高",
        aiTags: [
            { text: "加厚保暖", type: "pos" },
            { text: "格紋有質感", type: "pos" },
            { text: "單價略高", type: "neg" }
        ]
    },
    1003: {
        aiSummary: "寬腿版型修飾腿型顯瘦，街頭感強，但褲長偏長需搭厚底鞋",
        aiTags: [
            { text: "修飾腿型", type: "pos" },
            { text: "布料厚實", type: "pos" },
            { text: "褲長偏長", type: "neg" }
        ]
    },
    1011: {
        aiSummary: "極簡復古外型耐看、價格實惠，但無內部分層小物易散落",
        aiTags: [
            { text: "性價比高", type: "pos" },
            { text: "輕便好搭", type: "pos" },
            { text: "內袋較少", type: "neg" }
        ]
    },
    1012: {
        aiSummary: "餃子包大容量可放平板與水壺，背帶舒適，但包身較軟易變形",
        aiTags: [
            { text: "容量超大", type: "pos" },
            { text: "背帶減壓", type: "pos" },
            { text: "包型偏軟", type: "neg" }
        ]
    },
    1007: {
        aiSummary: "可折疊收納方便隨身攜帶、防水耐磨，但外型偏向機能購物袋",
        aiTags: [
            { text: "可折疊收納", type: "pos" },
            { text: "防潑水耐磨", type: "pos" },
            { text: "風格偏機能", type: "neg" }
        ]
    },
    1005: {
        aiSummary: "學院風字母刺繡立體有質感，保暖度佳，但領口略高且單價最高",
        aiTags: [
            { text: "刺繡精緻", type: "pos" },
            { text: "保暖厚實", type: "pos" },
            { text: "領口略高", type: "neg" },
            { text: "單價較高", type: "neg" }
        ]
    },
    1006: {
        aiSummary: "撞色圖案活潑減齡、折扣幅度大，但淺色拼接部分略透",
        aiTags: [
            { text: "折扣划算", type: "pos" },
            { text: "版型寬鬆", type: "pos" },
            { text: "淺處略透", type: "neg" }
        ]
    },
    1009: {
        aiSummary: "卡其色溫柔百搭、手感親膚不刺癢，但針織較易起毛球",
        aiTags: [
            { text: "親膚不刺癢", type: "pos" },
            { text: "色系百搭", type: "pos" },
            { text: "略易起毛球", type: "neg" }
        ]
    },
    1008: {
        aiSummary: "深灰色耐髒且美式印花有個性，但內裡無加絨寒流需內搭",
        aiTags: [
            { text: "耐髒百搭", type: "pos" },
            { text: "印花清晰", type: "pos" },
            { text: "內裡未加絨", type: "neg" }
        ]
    },
    1010: {
        aiSummary: "毛茸茸拼接保暖度極佳、Y2K 風格吸睛，但僅有均碼版型偏大",
        aiTags: [
            { text: "毛絨保暖", type: "pos" },
            { text: "性價比高", type: "pos" },
            { text: "版型偏大", type: "neg" }
        ]
    },
    "101": {
        aiSummary: "拼接配色具街頭層次感，羊羔絨保暖度佳，但無彈性且版型偏短",
        aiTags: [
            { text: "保暖度佳", type: "pos" },
            { text: "配色吸睛", type: "pos" },
            { text: "布料無彈", type: "neg" },
            { text: "版型偏短", type: "neg" }
        ]
    },
    "102": {
        aiSummary: "內裡加絨適合冬季，落肩寬鬆好搭，但僅能手洗且淺色略易髒",
        aiTags: [
            { text: "內裡加絨", type: "pos" },
            { text: "版型寬鬆", type: "pos" },
            { text: "僅限手洗", type: "neg" }
        ]
    },
    "103": {
        aiSummary: "超寬鬆運動剪裁活動自在，可機洗好照顧，但衣長偏短需注意比例",
        aiTags: [
            { text: "可機洗", type: "pos" },
            { text: "剪裁寬鬆", type: "pos" },
            { text: "衣長偏短", type: "neg" }
        ]
    },
    "104": {
        aiSummary: "條紋拼貼帶復古學院感，內裡加絨，但為七分袖且無內襯設計",
        aiTags: [
            { text: "性價比高", type: "pos" },
            { text: "內裡加絨", type: "pos" },
            { text: "七分袖長", type: "neg" },
            { text: "無內襯", type: "neg" }
        ]
    },
    "105": {
        aiSummary: "素色百搭且多色可選，抽繩連帽實用，但布料偏薄未加絨",
        aiTags: [
            { text: "百搭素色", type: "pos" },
            { text: "多色可選", type: "pos" },
            { text: "未加絨偏薄", type: "neg" }
        ]
    },
    "106": {
        aiSummary: "針織面料具中度彈力，簡約拉鍊款好穿脫，但單價較同類略高",
        aiTags: [
            { text: "中度彈力", type: "pos" },
            { text: "可機洗", type: "pos" },
            { text: "單價略高", type: "neg" }
        ]
    },
    "201": {
        aiSummary: "針織紋理質感細膩且單價最親民，但版型較合身且需手洗保養",
        aiTags: [
            { text: "單價親民", type: "pos" },
            { text: "針織紋理", type: "pos" },
            { text: "版型偏合身", type: "neg" }
        ]
    },
    "202": {
        aiSummary: "落肩寬鬆剪裁修飾身形，中度彈力舒適，但純白面料略需防透",
        aiTags: [
            { text: "落肩顯瘦", type: "pos" },
            { text: "中度彈力", type: "pos" },
            { text: "淺色需防透", type: "neg" }
        ]
    },
    "203": {
        aiSummary: "插肩袖設計具運動休閒感，多色可選，但布料無彈性且衣長偏短",
        aiTags: [
            { text: "多色可選", type: "pos" },
            { text: "休閒百搭", type: "pos" },
            { text: "布料無彈", type: "neg" },
            { text: "衣長偏短", type: "neg" }
        ]
    },
    "204": {
        aiSummary: "字母壓花細節具設計感，四季皆可搭配，但建議手洗避免變形",
        aiTags: [
            { text: "壓花細節", type: "pos" },
            { text: "多色可選", type: "pos" },
            { text: "建議手洗", type: "neg" }
        ]
    },
    "205": {
        aiSummary: "含 70% 棉質親膚透氣，水洗復古刺繡有質感，但僅有白色單一選項",
        aiTags: [
            { text: "高含棉親膚", type: "pos" },
            { text: "刺繡質感", type: "pos" },
            { text: "僅單一色", type: "neg" }
        ]
    },
    "206": {
        aiSummary: "提供至 XXXL 大尺碼選擇豐富，黑白雙色基本百搭，但面料無加絨",
        aiTags: [
            { text: "尺碼齊全", type: "pos" },
            { text: "基本百搭", type: "pos" },
            { text: "布料偏薄", type: "neg" }
        ]
    }
};

function resolveItemAiData(item) {
    if (item.aiSummary && Array.isArray(item.aiTags) && item.aiTags.length > 0) {
        return { aiSummary: item.aiSummary, aiTags: item.aiTags };
    }
    const preset = (item.productId && AI_COMPARE_PRESETS[String(item.productId)]) || AI_COMPARE_PRESETS[item.id];
    if (preset) {
        return preset;
    }
    return {
        aiSummary: "版型簡約日常好搭配，整體性價比不錯，建議參考尺寸表挑選",
        aiTags: [
            { text: "日常百搭", type: "pos" },
            { text: "性價比高", type: "pos" },
            { text: "版型略寬", type: "neg" }
        ]
    };
}

// ==========================================
// 1. 新購物車系統 (隨手暫存 saved + 精挑細選 handpicked)
// ==========================================
const NEW_CART_STORAGE_KEY = 'shein_sim_new_cart_v2';

// 預設初始商品資料（預設全數放在「隨手暫存」，「精挑細選」為空）
// 每個商品的 category 欄位即為「品項」分類名稱，相同 category 的商品在切換為「品項」模式時會自動合併在同一組
const defaultNewCartState = {
    currentTab: 'saved', // 'saved' (隨手暫存) 或 'handpicked' (精挑細選)
    sortOrder: 'newest', // 'newest' (由新至舊) 或 'oldest' (由舊至新)
    groupBy: 'store',    // 'store' (店鋪) 或 'category' (品項)
    customRankings: {},  // 紀錄各品項在「AI 比一比」中拖曳排序後的商品 ID 順序
    savedItems: [
        {
            storeId: "store-brenvor",
            storeName: "BRENVOR",
            items: [
                {
                    id: 1001,
                    category: "配件帽飾",
                    title: "波士頓卡車帽，個人化字母做舊水洗刺繡棒球帽，街頭時尚五片帽，戶外防曬休閒帽，適合春季、秋季、旅行、海灘等場合。",
                    variant: "黑色 / F",
                    variantColor: "#000000",
                    price: 99,
                    originalPrice: 127,
                    quantity: 1,
                    image: "img/other/cart_001.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-manfinity-emrg",
            storeName: "Manfinity EMRG",
            items: [
                {
                    id: 1002,
                    category: "保暖圍巾",
                    title: "極簡百搭高級純色仿羊絨細流蘇圍巾，時尚柔軟披肩，保暖護頸，適合搭配與裝飾",
                    variant: "白色 / F",
                    variantColor: "#e5e5e5",
                    price: 179,
                    originalPrice: 248,
                    quantity: 1,
                    image: "img/other/cart_002.png",
                    selected: false
                },
                {
                    id: 1004,
                    category: "保暖圍巾",
                    title: "灰藍格紋流蘇圍巾，英式復古加厚保暖頸圍，百搭商務大衣，禮物首選",
                    variant: "杏色 / S",
                    variantColor: "#fde68a",
                    price: 245,
                    originalPrice: 350,
                    quantity: 1,
                    image: "img/other/cart_004.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-dazy-spice",
            storeName: "Dazy SPICE",
            items: [
                {
                    id: 1003,
                    category: "休閒長褲",
                    title: "大學休閒街頭風寬鬆百搭情侶寬腿牛仔褲",
                    variant: "藍色 / M",
                    variantColor: "#397098",
                    price: 301,
                    originalPrice: 417,
                    quantity: 1,
                    image: "img/other/cart_003.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-daypath",
            storeName: "Daypath",
            items: [
                {
                    id: 1011,
                    category: "日常包袋",
                    title: "極簡純色復古斜挎托特包 休閒日常通勤旅行學生包",
                    variant: "黑色 / F",
                    variantColor: "#000000",
                    price: 224,
                    originalPrice: 385,
                    quantity: 1,
                    image: "img/other/cart_005.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-sumwon",
            storeName: "SUMWON",
            items: [
                {
                    id: 1012,
                    category: "日常包袋",
                    title: "時尚純色單肩包 個性休閒斜挎包 大容量餃子包 韓系時尚後背包",
                    variant: "藍色 / M",
                    variantColor: "#397098",
                    price: 301,
                    originalPrice: 417,
                    quantity: 1,
                    image: "img/other/cart_006.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-manfinity-hypemode",
            storeName: "Manfinity Hypemode",
            items: [
                {
                    id: 1005,
                    category: "針織毛衣",
                    title: "字母圖案圓領毛衣，秋冬款長袖上衣，學院風校外街頭穿搭",
                    variant: "深藍色 / M",
                    variantColor: "#062a54",
                    price: 420,
                    originalPrice: 590,
                    quantity: 1,
                    image: "img/other/cart_007.png",
                    selected: false
                },
                {
                    id: 1006,
                    category: "針織毛衣",
                    title: "圖案毛衣，秋冬款，長袖上衣",
                    variant: "藍白色 / L",
                    variantColor: "#f5f5f4",
                    price: 298,
                    originalPrice: 570,
                    quantity: 1,
                    image: "img/other/cart_008.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-manfinity-brenvor",
            storeName: "Manfinity BRENVOR",
            items: [
                {
                    id: 1007,
                    category: "日常包袋",
                    title: "新款可折疊購物袋，适合日常購物與雜貨",
                    variant: "黑色 / F",
                    variantColor: "#000000",
                    price: 385,
                    originalPrice: 520,
                    quantity: 1,
                    image: "img/other/cart_009.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-ezwear",
            storeName: "EZwear",
            items: [
                {
                    id: 1008,
                    category: "休閒衛衣",
                    title: "SHEIN EZwear 街頭風字母印花寬鬆衛衣",
                    variant: "深灰色 / L",
                    variantColor: "#52525b",
                    price: 310,
                    originalPrice: 450,
                    quantity: 1,
                    image: "img/other/cart_010.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-romwe",
            storeName: "ROMWE",
            items: [
                {
                    id: 1009,
                    category: "針織毛衣",
                    title: "ROMWE Street Life 休閒寬鬆圓領長袖套頭毛衣，秋冬",
                    variant: "卡其色 / M",
                    variantColor: "#d6d3d1",
                    price: 349,
                    originalPrice: 480,
                    quantity: 1,
                    image: "img/other/cart_011.png",
                    selected: false
                }
            ]
        },
        {
            storeId: "store-inawly",
            storeName: "INAWLY",
            items: [
                {
                    id: 1010,
                    category: "休閒衛衣",
                    title: "休閒毛茸茸運動撞色拼接賽車連帽衛衣，秋冬長袖上衣，Y2K復古寬鬆街頭風，適合假期穿著",
                    variant: "經典黑 / 均碼",
                    variantColor: "#171717",
                    price: 229,
                    originalPrice: 320,
                    quantity: 1,
                    image: "img/other/cart_012.png",
                    selected: false
                }
            ]
        }
    ],
    handpickedItems: []
};

// 預設商品品項對照表（用於舊 localStorage 資料自動補齊 category）
const defaultItemCategoryMap = {};
defaultNewCartState.savedItems.forEach(store => {
    store.items.forEach(item => {
        defaultItemCategoryMap[item.id] = item.category;
    });
});

// 從 localStorage 讀取新購物車資料
function loadCartData() {
    try {
        const saved = localStorage.getItem(NEW_CART_STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && Array.isArray(parsed.savedItems) && Array.isArray(parsed.handpickedItems)) {
                if (!parsed.sortOrder) parsed.sortOrder = 'newest';
                if (!parsed.groupBy) parsed.groupBy = 'store';
                if (!parsed.customRankings || typeof parsed.customRankings !== 'object') parsed.customRankings = {};
                // 向下相容：若舊暫存資料缺少 category 欄位則自動補上
                [...parsed.savedItems, ...parsed.handpickedItems].forEach(store => {
                    (store.items || []).forEach(item => {
                        if (!item.category) {
                            item.category = defaultItemCategoryMap[item.id] || '其他商品';
                        }
                    });
                });
                return parsed;
            }
        }
    } catch (e) {
        console.error('讀取新購物車失敗:', e);
    }
    const initial = JSON.parse(JSON.stringify(defaultNewCartState));
    saveCartData(initial);
    return initial;
}

// 儲存購物車資料並同步更新所有頁面徽章
function saveCartData(data) {
    try {
        localStorage.setItem(NEW_CART_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.error('儲存新購物車失敗:', e);
    }
    updateCartBadges(data);
}

// 取得指定分頁的所有商品陣列（預設回傳當前所在分頁）
function getActiveTabStores(tabName = cartData.currentTab) {
    return tabName === 'handpicked' ? cartData.handpickedItems : cartData.savedItems;
}

function getAllItems(tabName = cartData.currentTab) {
    return getActiveTabStores(tabName).flatMap(s => s.items);
}

// 計算「隨手暫存」與「精挑細選」真實總件數並更新全站紅底白字數字
function updateCartBadges(data = cartData) {
    const savedQty = data.savedItems.reduce((sum, store) => {
        return sum + store.items.reduce((s, item) => s + (Number(item.quantity) || 1), 0);
    }, 0);

    const handpickedQty = data.handpickedItems.reduce((sum, store) => {
        return sum + store.items.reduce((s, item) => s + (Number(item.quantity) || 1), 0);
    }, 0);

    const totalQty = savedQty + handpickedQty;

    // 1. product_details_xxx.html 右上角紅底白字徽章
    const headerBadge = document.getElementById('header-cart-badge');
    if (headerBadge) {
        headerBadge.textContent = totalQty;
    }

    // 2. 其他頁面的通用購物車徽章
    const genericBadge = document.getElementById('cart-badge');
    if (genericBadge) {
        genericBadge.textContent = totalQty;
    }

    // 3. index.html 與 cart.html 底部導覽列紅底白字徽章（防止 99+ 閃爍）
    const bottomBadge = document.getElementById('bottom-cart-badge');
    if (bottomBadge) {
        if (totalQty > 0) {
            bottomBadge.textContent = totalQty > 99 ? '99+' : totalQty;
            bottomBadge.classList.remove('hidden');
            bottomBadge.style.display = 'inline-block';
        } else {
            bottomBadge.classList.add('hidden');
            bottomBadge.style.display = 'none';
        }
    }

    // 4. cart.html 頂部總件數與雙分頁各自件數
    const headerTotalCount = document.getElementById('header-total-count');
    if (headerTotalCount) {
        headerTotalCount.textContent = `(${totalQty})`;
    }

    const tabSavedCount = document.getElementById('tab-saved-count');
    if (tabSavedCount) {
        tabSavedCount.textContent = `(${savedQty})`;
    }

    const tabHandpickedCount = document.getElementById('tab-handpicked-count');
    if (tabHandpickedCount) {
        tabHandpickedCount.textContent = `(${handpickedQty})`;
    }
}

let cartData = loadCartData();

// 切換「隨手暫存 (saved)」與「精挑細選 (handpicked)」分頁
function switchTab(tabName) {
    cartData.currentTab = tabName;
    saveCartData(cartData);
    renderCart();
}

// 切換購物車分組分類：「店鋪 (store)」與「品項 (category)」
function toggleCartGroupBy() {
    cartData.groupBy = cartData.groupBy === 'category' ? 'store' : 'category';
    saveCartData(cartData);
    renderCart();
    const label = cartData.groupBy === 'category' ? '品項' : '店鋪';
    showToast(`已切換為依「${label}」分類`, 'fa-layer-group', 'text-white');
}

// 切換購物車排序方式：「由新至舊 (newest)」與「由舊至新 (oldest)」
function toggleCartSortOrder() {
    cartData.sortOrder = cartData.sortOrder === 'oldest' ? 'newest' : 'oldest';
    saveCartData(cartData);
    renderCart();
    const label = cartData.sortOrder === 'oldest' ? '由舊至新' : '由新至舊';
    showToast(`已切換為「${label}」排序`, 'fa-arrow-down-up-across-line', 'text-white');
}

// 將當前分頁商品整理成「依品項分組」的卡片陣列（不破壞原本 store 結構，並套用使用者在 AI 比一比排好的順序）
function buildCategoryGroups(rawStores, isOldestFirst) {
    const categoryMap = new Map();

    rawStores.forEach(store => {
        (store.items || []).forEach(item => {
            const catName = (item.category && String(item.category).trim()) || '其他商品';
            if (!categoryMap.has(catName)) {
                categoryMap.set(catName, {
                    groupKey: catName,
                    groupTitle: catName,
                    items: []
                });
            }
            categoryMap.get(catName).items.push(item);
        });
    });

    let groups = Array.from(categoryMap.values());
    if (isOldestFirst) {
        groups = groups.reverse();
    }

    groups.forEach(group => {
        if (isOldestFirst) {
            group.items = [...group.items].reverse();
        }
        const rankOrder = cartData.customRankings && cartData.customRankings[group.groupKey];
        if (Array.isArray(rankOrder) && rankOrder.length > 0) {
            group.items.sort((a, b) => {
                const idxA = rankOrder.indexOf(a.id);
                const idxB = rankOrder.indexOf(b.id);
                const posA = idxA === -1 ? 9999 : idxA;
                const posB = idxB === -1 ? 9999 : idxB;
                return posA - posB;
            });
        }
    });

    return groups;
}

// 渲染新購物車介面 (cart.html)
function renderCart() {
    updateCartBadges(cartData);
    const container = document.getElementById('cart-list-container');
    if (!container) return; // 非購物車頁面僅更新徽章後返回

    const isSaved = cartData.currentTab === 'saved';
    const isOldestFirst = cartData.sortOrder === 'oldest';
    const isCategoryMode = cartData.groupBy === 'category';

    // 同步更新分類與排序按鈕上的文字
    const groupByLabel = document.getElementById('group-by-label');
    if (groupByLabel) {
        groupByLabel.textContent = isCategoryMode ? '品項' : '店鋪';
    }

    const sortLabel = document.getElementById('sort-order-label');
    if (sortLabel) {
        sortLabel.textContent = isOldestFirst ? '由舊至新' : '由新至舊';
    }

    // 同步雙分頁按鈕外觀狀態
    const tabSaved = document.getElementById('tab-saved');
    const tabHandpicked = document.getElementById('tab-handpicked');
    if (tabSaved && tabHandpicked) {
        if (isSaved) {
            tabSaved.className = 'tab-btn active px-4 py-2.5 text-sm rounded-t-lg flex items-center space-x-1 flex-1 justify-center';
            tabHandpicked.className = 'tab-btn inactive px-4 py-2.5 text-sm rounded-t-lg flex items-center space-x-1 flex-1 justify-center';
        } else {
            tabSaved.className = 'tab-btn inactive px-4 py-2.5 text-sm rounded-t-lg flex items-center space-x-1 flex-1 justify-center';
            tabHandpicked.className = 'tab-btn active px-4 py-2.5 text-sm rounded-t-lg flex items-center space-x-1 flex-1 justify-center';
        }
    }

    // 更新底部動作按鈕文字、樣式與左右順序
    const actionBtnGroup = document.getElementById('bottom-action-buttons');
    const checkoutBtn = document.getElementById('btn-checkout');
    const moveBtn = document.getElementById('btn-move-action');

    if (moveBtn && checkoutBtn && actionBtnGroup) {
        if (isSaved) {
            // 「隨手暫存」分頁：左「直接結帳」(白底黑框)，右「列入精挑細選」(黑底白字)
            moveBtn.textContent = '列入精挑細選';
            checkoutBtn.className = 'px-4 py-2 rounded border border-black text-black font-bold text-xs bg-white hover:bg-gray-50 active:scale-95 transition';
            moveBtn.className = 'px-4 py-2 rounded bg-black text-white font-bold text-xs hover:bg-gray-900 active:scale-95 transition shadow-xs';
            actionBtnGroup.appendChild(checkoutBtn);
            actionBtnGroup.appendChild(moveBtn);
        } else {
            // 「精挑細選」分頁：左「移回隨手暫存」(白底黑框)，右「直接結帳」(黑底白字)
            moveBtn.textContent = '移回隨手暫存';
            moveBtn.className = 'px-4 py-2 rounded border border-black text-black font-bold text-xs bg-white hover:bg-gray-50 active:scale-95 transition';
            checkoutBtn.className = 'px-4 py-2 rounded bg-black text-white font-bold text-xs hover:bg-gray-900 active:scale-95 transition shadow-xs';
            actionBtnGroup.appendChild(moveBtn);
            actionBtnGroup.appendChild(checkoutBtn);
        }
    }
    container.innerHTML = '';
    const rawStores = getActiveTabStores().filter(store => store.items && store.items.length > 0);

    // 依據分類模式（店鋪 vs 品項）與排序設定產生顯示卡片群組
    let displayGroups = [];
    if (isCategoryMode) {
        displayGroups = buildCategoryGroups(rawStores, isOldestFirst);
    } else {
        const orderedStores = isOldestFirst ? [...rawStores].reverse() : rawStores;
        displayGroups = orderedStores.map(store => ({
            groupKey: store.storeId,
            groupTitle: store.storeName,
            items: isOldestFirst ? [...store.items].reverse() : store.items
        }));
    }

    if (displayGroups.length === 0) {
        container.innerHTML = `
            <div class="py-16 text-center text-gray-400">
                <i class="fa-solid fa-basket-shopping text-4xl mb-3 opacity-40"></i>
                <p class="text-xs">${isSaved ? '「隨手暫存」目前尚無商品' : '「精挑細選」目前尚無商品，可從隨手暫存勾選加入'}</p>
            </div>
        `;
    } else {
        displayGroups.forEach(group => {
            const groupSection = document.createElement('div');
            groupSection.className = 'bg-white rounded-lg p-3 shadow-xs space-y-3';
            const isGroupSelected = group.items.length > 0 && group.items.every(i => i.selected);
            const escapedKey = String(group.groupKey).replace(/'/g, "\\'");

            let itemsHtml = '';
            group.items.forEach(item => {
                const pId = item.productId ? String(item.productId) : '';
                itemsHtml += `
                    <div class="flex items-center space-x-2 py-2 border-b border-gray-100 last:border-0">
                        <!-- 單品勾選圓圈 -->
                        <div class="custom-checkbox ${item.selected ? 'checked' : ''}" onclick="toggleItemSelect(${item.id})"></div>

                        <!-- 商品縮圖 -->
                        <div onclick="goToProductDetail('${pId}')" class="relative w-20 h-20 flex-shrink-0 bg-gray-100 rounded overflow-hidden cursor-pointer">
                            <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
                        </div>

                        <!-- 商品資訊與數量 -->
                        <div class="flex-1 min-w-0 space-y-1">
                            <div class="flex items-start justify-between">
                                <h4 onclick="goToProductDetail('${pId}')" class="text-xs text-gray-800 line-clamp-2 leading-tight pr-2 font-normal cursor-pointer hover:underline">${item.title}</h4>
                                <button onclick="event.stopPropagation(); deleteItem(${item.id})" class="text-gray-400 hover:text-black p-0.5" aria-label="刪除">
                                    <i class="fa-regular fa-trash-can text-sm"></i>
                                </button>
                            </div>

                            <!-- 規格標籤 -->
                            <button type="button" onclick="event.stopPropagation(); openVariantModal(${item.id})" class="inline-flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 active:scale-95 transition px-2 py-0.5 rounded text-[10px] text-gray-600 cursor-pointer">
                            <span class="w-1.5 h-1.5 rounded-full inline-block" style="background-color: ${item.variantColor || '#9ca3af'}"></span>
                            <span>${item.variant}</span>
                            <i class="fa-solid fa-chevron-right text-[8px] text-gray-400"></i>
                            </button>

                            <!-- 價格與數量下拉選單 -->
                            <div class="flex items-center justify-between pt-1">
                                <div class="flex items-baseline space-x-1">
                                    <span class="text-xs font-bold text-brandOrange">NT $</span>
                                    <span class="text-base font-extrabold text-brandOrange leading-none">${item.price}</span>
                                    <span class="text-[10px] text-gray-400 line-through">NT $${item.originalPrice}</span>
                                </div>

                                <div class="relative inline-block">
                                    <select onchange="updateQuantity(${item.id}, this.value)" class="appearance-none bg-gray-100 text-xs font-medium pl-2.5 pr-5 py-0.5 rounded text-gray-700 border-none focus:outline-none cursor-pointer">
                                        ${[1,2,3,4,5,6,7,8,9,10].map(qty => `<option value="${qty}" ${Number(item.quantity) === qty ? 'selected' : ''}>${qty}</option>`).join('')}
                                    </select>
                                    <i class="fa-solid fa-chevron-down text-[8px] text-gray-600 absolute right-1.5 top-2 pointer-events-none"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            });

            // 群組標頭（店鋪模式顯示商店圖示，品項模式顯示 # 品項名稱 + AI 比一比 > 按鈕）
            const headerHtml = isCategoryMode
                ? `
                    <div class="flex items-center justify-between pb-2 border-b border-gray-100">
                        <div class="flex items-center space-x-2">
                            <div class="custom-checkbox ${isGroupSelected ? 'checked' : ''}" onclick="toggleGroupSelect('${escapedKey}')"></div>
                            <span onclick="toggleGroupSelect('${escapedKey}')" class="text-xs font-bold text-black flex items-center space-x-1 cursor-pointer">
                                <span class="text-sm font-extrabold">#</span>
                                <span>${group.groupTitle}</span>
                            </span>
                        </div>
                        <button type="button" onclick="openAiCompareModal('${escapedKey}')" class="text-xs font-medium text-gray-500 hover:text-black flex items-center space-x-0.5 py-0.5 px-1.5 rounded hover:bg-gray-50 transition cursor-pointer">
                            <span>AI 比一比</span>
                            <i class="fa-solid fa-chevron-right text-[9px] ml-0.5"></i>
                        </button>
                    </div>
                `
                : `
                    <div class="flex items-center space-x-2 pb-2 border-b border-gray-100">
                        <div class="custom-checkbox ${isGroupSelected ? 'checked' : ''}" onclick="toggleGroupSelect('${escapedKey}')"></div>
                        <i class="fa-solid fa-shop text-xs text-black"></i>
                        <span onclick="toggleGroupSelect('${escapedKey}')" class="text-xs font-bold text-black flex items-center space-x-1 cursor-pointer">
                            <span>${group.groupTitle}</span>
                            <i class="fa-solid fa-chevron-right text-[9px] text-gray-500"></i>
                        </span>
                    </div>
                `;

            groupSection.innerHTML = `
                ${headerHtml}
                <!-- 群組內商品清單 -->
                <div class="divide-y divide-gray-50">
                    ${itemsHtml}
                </div>
            `;

            container.appendChild(groupSection);
        });
    }

    updateTotals();
}

// 從購物車點擊商品跳轉至對應的商品詳情頁
function goToProductDetail(productId) {
    if (!productId) {
        showToast('此預設範例商品暫無詳情頁', 'fa-circle-info', 'text-amber-400');
        return;
    }
    const targetUrl = `product_details_${productId}.html`;
    openProductDetail(targetUrl);
}

// 頂部「全部」圓圈勾選/取消當前分頁所有商品
function toggleSelectAll() {
    const stores = getActiveTabStores();
    const allItems = getAllItems();
    const shouldCheck = !(allItems.length > 0 && allItems.every(i => i.selected));
    stores.forEach(store => store.items.forEach(item => item.selected = shouldCheck));
    saveCartData(cartData);
    renderCart();
}

// 單一群組（店鋪或品項）全選/取消
function toggleGroupSelect(groupKey) {
    if (cartData.groupBy === 'category') {
        const allItems = getAllItems();
        const groupItems = allItems.filter(i => ((i.category && String(i.category).trim()) || '其他商品') === groupKey);
        if (groupItems.length > 0) {
            const shouldCheck = !groupItems.every(i => i.selected);
            groupItems.forEach(item => item.selected = shouldCheck);
            saveCartData(cartData);
            renderCart();
        }
    } else {
        toggleStoreSelect(groupKey);
    }
}

// 單一商店全選/取消
function toggleStoreSelect(storeId) {
    const stores = getActiveTabStores();
    const store = stores.find(s => s.storeId === storeId);
    if (store) {
        const shouldCheck = !store.items.every(i => i.selected);
        store.items.forEach(item => item.selected = shouldCheck);
        saveCartData(cartData);
        renderCart();
    }
}

// 單品勾選/取消
function toggleItemSelect(itemId) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.selected = !item.selected;
        saveCartData(cartData);
        renderCart();
    }
}

// 更新單品數量
function updateQuantity(itemId, newQty) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.quantity = parseInt(newQty, 10) || 1;
        saveCartData(cartData);
        updateTotals();
    }
}

// 刪除單品
function deleteItem(itemId) {
    const tabKey = cartData.currentTab === 'handpicked' ? 'handpickedItems' : 'savedItems';
    cartData[tabKey].forEach(store => {
        store.items = store.items.filter(i => i.id !== itemId);
    });
    cartData[tabKey] = cartData[tabKey].filter(store => store.items.length > 0);
    saveCartData(cartData);
    renderCart();
    showToast('已從購物車中移除商品', 'fa-trash-can', 'text-gray-400');
}

// 更新底部總金額與頂部「全部」圓圈打勾狀態
function updateTotals() {
    const allItems = getAllItems();
    let totalAmount = 0;
    allItems.forEach(item => {
        if (item.selected) totalAmount += (Number(item.price) || 0) * (Number(item.quantity) || 1);
    });

    const bottomTotal = document.getElementById('bottom-total-price');
    if (bottomTotal) bottomTotal.textContent = totalAmount.toLocaleString();

    const selectAllHeader = document.getElementById('select-all-header');
    if (selectAllHeader) {
        if (allItems.length > 0 && allItems.every(i => i.selected)) {
            selectAllHeader.classList.add('checked');
        } else {
            selectAllHeader.classList.remove('checked');
        }
    }
}

// 執行「列入精挑細選」或「移回隨手暫存」（保持商店分組並將最新移動的置頂）
function executeMoveAction() {
    const isSaved = cartData.currentTab === 'saved';
    const sourceKey = isSaved ? 'savedItems' : 'handpickedItems';
    const targetKey = isSaved ? 'handpickedItems' : 'savedItems';

    const selectedItems = getAllItems().filter(i => i.selected);
    if (selectedItems.length === 0) {
        showToast('請先勾選要移動的商品', 'fa-circle-exclamation', 'text-amber-400');
        return;
    }

    let movedCount = 0;

    // 逐店抽出勾選的商品並搬移至目標分頁最上方
    cartData[sourceKey].forEach(sourceStore => {
        const toMove = sourceStore.items.filter(i => i.selected);
        if (toMove.length === 0) return;

        movedCount += toMove.length;
        sourceStore.items = sourceStore.items.filter(i => !i.selected);

        // 尋找目標分頁是否已有同商店，若有則拉到最上方
        const existingTargetIdx = cartData[targetKey].findIndex(s => s.storeId === sourceStore.storeId);
        let targetStore;
        if (existingTargetIdx !== -1) {
            targetStore = cartData[targetKey].splice(existingTargetIdx, 1)[0];
            cartData[targetKey].unshift(targetStore);
        } else {
            targetStore = {
                storeId: sourceStore.storeId,
                storeName: sourceStore.storeName,
                items: []
            };
            cartData[targetKey].unshift(targetStore);
        }

        // 移動過去時取消勾選並置頂在該店最上方
        toMove.reverse().forEach(item => {
            item.selected = false;
            targetStore.items.unshift(item);
        });
    });

    // 清除來源分頁已空的商店卡片
    cartData[sourceKey] = cartData[sourceKey].filter(store => store.items.length > 0);

    saveCartData(cartData);
    renderCart();

    const actionText = isSaved ? '列入精挑細選' : '移回隨手暫存';
    showToast(`已成功將 ${movedCount} 項商品${actionText}！`, 'fa-circle-check', 'text-emerald-400');
}

function changeAddress() {
    const addrEl = document.getElementById('address-text');
    if (!addrEl) return;
    const newAddr = prompt("請輸入新的配送地址：", addrEl.textContent);
    if (newAddr && newAddr.trim() !== "") addrEl.textContent = newAddr.trim();
}

// 點擊「直接結帳」：驗證當前分頁是否有勾選商品並跳轉至 checkout.html
function checkout() {
    const selectedItems = getAllItems().filter(i => i.selected);
    if (selectedItems.length === 0) {
        showToast('請先勾選要結帳的商品！', 'fa-circle-exclamation', 'text-amber-400');
        return;
    }
    saveCartData(cartData);
    window.location.href = 'checkout.html';
}

// ==========================================
// 2. 商品詳情頁交互邏輯與 products.json 動態載入
// ==========================================
let currentLoadedProductCategory = '';
let currentLoadedProductAiData = null;
let colorImageGalleries = {
    '黑色': [
        'img/coat/coat01/101-black01.png',
        'img/coat/coat01/101-black02.png',
        'img/coat/coat01/101-black03.png',
        'img/coat/coat01/101-black04.png',
        'img/coat/coat01/101-black05.png',
        'img/coat/coat01/101-black06.png',
        'img/coat/coat01/101-black07.png'
    ],
    '棕色': [
        'img/coat/coat01/101-brown01.png',
        'img/coat/coat01/101-brown02.png',
        'img/coat/coat01/101-brown03.png',
        'img/coat/coat01/101-brown04.png',
        'img/coat/coat01/101-brown05.png',
        'img/coat/coat01/101-brown06.png',
        'img/coat/coat01/101-brown07.png'
    ],
    '灰色': [
        'img/coat/coat01/101-gray01.webp',
        'img/coat/coat01/101-gray02.avif',
        'img/coat/coat01/101-gray03.avif',
        'img/coat/coat01/101-gray04.avif',
        'img/coat/coat01/101-gray05.avif',
        'img/coat/coat01/101-gray06.avif',
        'img/coat/coat01/101-gray07.avif',
        'img/coat/coat01/101-gray08.avif'
    ],
    '紅色': [
        'img/coat/coat01/101-red01.png',
        'img/coat/coat01/101-red02.png',
        'img/coat/coat01/101-red03.png',
        'img/coat/coat01/101-red04.png',
        'img/coat/coat01/101-red05.png',
        'img/coat/coat01/101-red06.png',
        'img/coat/coat01/101-red07.png'
    ]
};

async function initProductDetailPage() {
    const carousel = document.getElementById('image-carousel');
    if (!carousel) return;

    const match = window.location.pathname.match(/product_details_(\d+)\.html/);
    const productId = match ? match[1] : '101';

    try {
        const res = await fetch('products.json');
        if (!res.ok) return;
        const allProducts = await res.json();
        const product = allProducts[productId];
        if (!product) return;

        // 記錄此商品在 products.json 中定義的「品項」分類與 AI 摘要標籤
        if (product.category) {
            currentLoadedProductCategory = String(product.category).trim();
        }
        if (product.aiSummary || product.aiTags) {
            currentLoadedProductAiData = {
                aiSummary: product.aiSummary || '',
                aiTags: Array.isArray(product.aiTags) ? product.aiTags : []
            };
        }

        if (product.pageTitle) document.title = product.pageTitle;

        const priceEl = document.getElementById('product-price');
        if (priceEl && product.price !== undefined) priceEl.textContent = product.price;

        const origPriceEl = document.getElementById('product-original-price');
        if (origPriceEl && product.originalPrice !== undefined) origPriceEl.textContent = `NT$ ${product.originalPrice}`;

        const badgeEl = document.getElementById('product-badge');
        if (badgeEl) {
            if (product.badge) {
                badgeEl.textContent = product.badge;
                badgeEl.classList.remove('hidden');
            } else {
                badgeEl.classList.add('hidden');
            }
        }

        const titleTextEl = document.getElementById('product-title-text');
        if (titleTextEl && product.title) {
            titleTextEl.textContent = product.title;
        } else {
            const titleEl = document.getElementById('product-title');
            if (titleEl && product.title) titleEl.textContent = product.title;
        }

        const storeLogoEl = document.getElementById('product-store-logo');
        if (storeLogoEl && product.storeLogo) {
            storeLogoEl.src = product.storeLogo;
            storeLogoEl.alt = `${product.storeName || ''} Logo`;
        }
        const storeNameEl = document.getElementById('product-store-name');
        if (storeNameEl && product.storeName) storeNameEl.textContent = product.storeName;

        const storeStatsEl = document.getElementById('product-store-stats');
        if (storeStatsEl && product.storeStats) storeStatsEl.textContent = product.storeStats;

        if (Array.isArray(product.colors) && product.colors.length > 0) {
            const newGalleries = {};
            product.colors.forEach(c => {
                newGalleries[c.name] = c.images || (c.swatch ? [c.swatch] : []);
            });
            colorImageGalleries = newGalleries;

            const defaultColorObj = product.colors.find(c => c.name === product.defaultColor) || product.colors[0];
            const activeColorName = defaultColorObj.name;

            const colorTextEl = document.getElementById('selected-color-text');
            if (colorTextEl) colorTextEl.textContent = activeColorName;

            const colorSection = document.getElementById('color-selector-section');
            const colorOptionsContainer = document.getElementById('color-options-container');

            if (product.colors.length <= 1) {
                if (colorSection) colorSection.classList.add('hidden');
            } else {
                if (colorSection) colorSection.classList.remove('hidden');
                if (colorOptionsContainer) {
                    colorOptionsContainer.innerHTML = product.colors.map(c => {
                        const isActive = c.name === activeColorName;
                        const swatchSrc = c.swatch || (c.images && c.images[0]) || '';
                        return `
                            <button onclick="selectColor(this, '${c.name}', '${swatchSrc}')" class="color-option ${isActive ? 'active' : ''} w-14 h-16 rounded border-2 border-transparent overflow-hidden flex-shrink-0 relative">
                                <img src="${swatchSrc}" alt="${c.name}" class="w-full h-full object-cover">
                            </button>
                        `;
                    }).join('');
                }
            }

            const initialImages = colorImageGalleries[activeColorName] || [];
            if (initialImages.length > 0) {
                carousel.innerHTML = initialImages.map((src, index) => `
                    <div class="w-full h-full flex-shrink-0 snap-center">
                        <img ${index === 0 ? 'id="main-product-img"' : ''} src="${src}" alt="${product.storeName || ''} ${activeColorName} ${index + 1}" class="w-full h-full object-cover">
                    </div>
                `).join('');
                carousel.scrollLeft = 0;
                const indicator = document.getElementById('carousel-page-indicator');
                if (indicator) indicator.textContent = `1/${initialImages.length}`;
            }
        }

        if (Array.isArray(product.sizes) && product.sizes.length > 0) {
            const activeSize = product.sizes.includes(product.defaultSize) ? product.defaultSize : product.sizes[0];
            const sizeTextEl = document.getElementById('selected-size-text');
            if (sizeTextEl) sizeTextEl.textContent = activeSize;

            const sizeContainer = document.getElementById('size-options-container');
            if (sizeContainer) {
                sizeContainer.innerHTML = product.sizes.map(sz => `
                    <button onclick="selectSize(this, '${sz}')" class="size-option ${sz === activeSize ? 'active' : ''} border border-gray-300 py-1.5 rounded text-xs font-medium text-center">${sz}</button>
                `).join('');
            }
        }

        if (product.summaryDetails) {
            const setElText = (id, val) => {
                const el = document.getElementById(id);
                if (el && val) el.textContent = val;
            };
            setElText('detail-summary-material', product.summaryDetails.material);
            setElText('detail-summary-composition', product.summaryDetails.composition);
            setElText('detail-summary-style', product.summaryDetails.style);
            setElText('detail-summary-pattern', product.summaryDetails.pattern);
        }

        if (product.specs && typeof product.specs === 'object') {
            const specListEl = document.getElementById('spec-modal-list');
            if (specListEl) {
                specListEl.innerHTML = Object.entries(product.specs).map(([key, val]) => {
                    if (key === '顏色') {
                        return `<div class="flex py-3"><span class="w-36 text-textMuted flex-shrink-0">${key}:</span><span id="spec-modal-color" class="text-textDark">${val}</span></div>`;
                    }
                    if (key === 'SKU' || key === '商品編號') {
                        return `
                            <div class="flex py-3 items-center">
                                <span class="w-36 text-textMuted flex-shrink-0">${key}:</span>
                                <div class="flex items-center space-x-1.5 text-textDark">
                                    <span>${val}</span>
                                    <button type="button" onclick="copySpecCode('${val}')" class="text-gray-500 hover:text-black p-0.5 cursor-pointer" title="複製 ${key}">
                                        <i class="fa-regular fa-copy text-xs"></i>
                                    </button>
                                </div>
                            </div>
                        `;
                    }
                    return `<div class="flex py-3"><span class="w-36 text-textMuted flex-shrink-0">${key}:</span><span class="text-textDark">${val}</span></div>`;
                }).join('');
            }
        }
    } catch (err) {
        console.error('載入 products.json 失敗:', err);
    }
}

function updateCarouselPage(container) {
    const width = container.offsetWidth;
    const indicator = document.getElementById('carousel-page-indicator');
    const totalSlides = container.children.length || 8;
    if (width > 0 && indicator) {
        const currentPage = Math.round(container.scrollLeft / width) + 1;
        indicator.textContent = `${currentPage}/${totalSlides}`;
    }
}

function selectColor(element, colorName, fallbackImageUrl) {
    document.querySelectorAll('.color-option').forEach(el => el.classList.remove('active'));
    element.classList.add('active');

    const colorText = document.getElementById('selected-color-text');
    if (colorText) colorText.textContent = colorName;

    const carousel = document.getElementById('image-carousel');
    const gallery = colorImageGalleries[colorName] || (fallbackImageUrl ? [fallbackImageUrl] : []);

    if (carousel && gallery.length > 0) {
        carousel.innerHTML = gallery.map((src, index) => `
            <div class="w-full h-full flex-shrink-0 snap-center">
                <img ${index === 0 ? 'id="main-product-img"' : ''} src="${src}" alt="${colorName} ${index + 1}" class="w-full h-full object-cover">
            </div>
        `).join('');

        carousel.scrollLeft = 0;
        const indicator = document.getElementById('carousel-page-indicator');
        if (indicator) indicator.textContent = `1/${gallery.length}`;
    }
}

function openDeliveryModal() {
    const backdrop = document.getElementById('delivery-modal-backdrop');
    const sheet = document.getElementById('delivery-modal');
    if (!backdrop || !sheet) return;
    backdrop.classList.remove('hidden');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('hidden-sheet');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeDeliveryModal() {
    const backdrop = document.getElementById('delivery-modal-backdrop');
    const sheet = document.getElementById('delivery-modal');
    if (!backdrop || !sheet) return;
    sheet.classList.add('hidden-sheet');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function openReviewModal(filterType) {
    const backdrop = document.getElementById('review-modal-backdrop');
    const sheet = document.getElementById('review-modal');
    if (!backdrop || !sheet) return;

    if (filterType) {
        const targetBtn = document.querySelector(`.review-filter-btn[onclick*="'${filterType}'"]`);
        if (targetBtn) filterReviews(filterType, targetBtn);
    }

    backdrop.classList.remove('hidden');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('hidden-sheet');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeReviewModal() {
    const backdrop = document.getElementById('review-modal-backdrop');
    const sheet = document.getElementById('review-modal');
    if (!backdrop || !sheet) return;
    sheet.classList.add('hidden-sheet');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function openSpecModal() {
    const backdrop = document.getElementById('spec-modal-backdrop');
    const sheet = document.getElementById('spec-modal');
    if (!backdrop || !sheet) return;

    const currentColor = document.getElementById('selected-color-text')?.textContent.trim();
    const specColorEl = document.getElementById('spec-modal-color');
    if (currentColor && specColorEl) specColorEl.textContent = currentColor;

    backdrop.classList.remove('hidden');
    sheet.classList.remove('pointer-events-none');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeSpecModal() {
    const backdrop = document.getElementById('spec-modal-backdrop');
    const sheet = document.getElementById('spec-modal');
    if (!backdrop || !sheet) return;

    sheet.classList.add('translate-y-full', 'pointer-events-none');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function copySpecCode(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
            showToast(`已複製：${code}`, 'fa-check', 'text-emerald-400');
        });
    } else {
        alert(`已複製：${code}`);
    }
}

function selectSize(element, sizeName) {
    document.querySelectorAll('.size-option').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
    const sizeText = document.getElementById('selected-size-text');
    if (sizeText) sizeText.textContent = sizeName;
}

let isWishlisted = false;
function toggleWishlist() {
    isWishlisted = !isWishlisted;
    const icon = document.getElementById('wishlist-icon');
    const modalIcon = document.querySelector('#modal-wishlist-btn i');
    if (isWishlisted) {
        if (icon) icon.className = 'fa-solid fa-heart text-base text-brandRed';
        if (modalIcon) modalIcon.className = 'fa-solid fa-heart text-xl text-brandRed';
    } else {
        if (icon) icon.className = 'fa-regular fa-heart text-base text-gray-700';
        if (modalIcon) modalIcon.className = 'fa-regular fa-heart text-xl text-gray-700';
    }
}

function toggleHelpful(btn) {
    btn.classList.toggle('text-black');
    btn.classList.toggle('font-bold');
    const icon = btn.querySelector('i');
    const countSpan = btn.querySelector('.helpful-count');
    if (icon && countSpan) {
        let count = parseInt(countSpan.textContent) || 0;
        if (icon.classList.contains('fa-regular')) {
            icon.className = 'fa-solid fa-thumbs-up';
            countSpan.textContent = count + 1;
        } else {
            icon.className = 'fa-regular fa-thumbs-up';
            countSpan.textContent = Math.max(0, count - 1);
        }
    }
}

// ==========================================
// 3. 買家評價動態載入與星星渲染系統 (reviews_xxx.json)
// ==========================================
let allProductReviews = [];
let currentReviewFilter = 'all';
let visibleReviewLimit = 25;

function renderStarIcons(rating) {
    const score = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= score) {
            starsHtml += '<i class="fa-solid fa-star text-amber-400"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star text-gray-300"></i>';
        }
    }
    return starsHtml;
}

// 新增：支援小數點與半星的平均星等圖示渲染（0.25 ~ 0.74 顯示半星，>= 0.75 進位滿星）
function renderAverageStars(avgScore) {
    const score = Math.max(0, Math.min(5, Number(avgScore) || 0));
    const fullStars = Math.floor(score);
    const decimal = score - fullStars;
    const hasHalf = decimal >= 0.25 && decimal < 0.75;
    const extraFull = decimal >= 0.75 ? 1 : 0;

    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars + extraFull) {
            starsHtml += '<i class="fa-solid fa-star text-amber-400"></i>';
        } else if (i === fullStars + 1 && hasHalf) {
            starsHtml += '<i class="fa-solid fa-star-half-stroke text-amber-400"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star text-gray-300"></i>';
        }
    }
    return starsHtml;
}

function formatReviewDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[0]}年${parseInt(parts[1])}月${parseInt(parts[2])}日`;
    }
    return dateStr;
}

function openLightbox(imgSrc) {
    const lb = document.getElementById('review-lightbox');
    const lbImg = document.getElementById('lightbox-img');
    if (lb && lbImg) {
        lbImg.src = imgSrc;
        lb.classList.remove('hidden');
    }
}

function closeLightbox() {
    const lb = document.getElementById('review-lightbox');
    if (lb) lb.classList.add('hidden');
}

async function initProductReviews() {
    const previewContainer = document.getElementById('preview-reviews-container');
    if (!previewContainer) return;

    const match = window.location.pathname.match(/product_details_(\d+)\.html/);
    const productId = match ? match[1] : '101';
    const reviewFile = `reviews_${productId}.json`;

    try {
        const res = await fetch(reviewFile);
        if (!res.ok) throw new Error(`無法讀取 ${reviewFile}`);
        const rawReviews = await res.json();

        allProductReviews = rawReviews.sort((a, b) => new Date(b.date) - new Date(a.date));

        updateReviewStatistics(allProductReviews);
        renderPreviewReviews(allProductReviews);
        renderModalReviews();
    } catch (err) {
        console.error('載入評論資料失敗:', err);
        previewContainer.innerHTML = `<div class="text-xs text-red-500 py-2">無法載入評論檔案 ${reviewFile}</div>`;
    }
}

function updateReviewStatistics(reviews) {
    if (!reviews || reviews.length === 0) return;
    const total = reviews.length;
    const sumRating = reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    const avgNum = sumRating / total;
    const avg = avgNum.toFixed(2);

    ['top-avg-rating', 'section-avg-rating', 'modal-avg-rating'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = avg;
    });

    const avgStarsHtml = renderAverageStars(avgNum);
    ['section-avg-stars', 'modal-avg-stars'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = avgStarsHtml;
    });

    ['top-review-count', 'section-review-count', 'modal-review-count'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = `(${total})`;
    });

    let smallCount = 0, trueCount = 0, largeCount = 0;
    reviews.forEach(r => {
        if (r.fit === '偏小') smallCount++;
        else if (r.fit === '偏大') largeCount++;
        else trueCount++;
    });

    const smallPct = Math.round((smallCount / total) * 100);
    const largePct = Math.round((largeCount / total) * 100);
    const truePct = 100 - smallPct - largePct;

    const setFit = (barId, pctId, val) => {
        const b = document.getElementById(barId);
        const p = document.getElementById(pctId);
        if (b) b.style.width = `${val}%`;
        if (p) p.textContent = `${val}%`;
    };
    setFit('fit-small-bar', 'fit-small-pct', smallPct);
    setFit('fit-true-bar', 'fit-true-pct', truePct);
    setFit('fit-large-bar', 'fit-large-pct', largePct);

    const countByStar = (star) => reviews.filter(r => r.rating === star).length;
    const imgCount = reviews.filter(r => Array.isArray(r.images) && r.images.length > 0).length;

    const imgBtnSpan = document.getElementById('filter-img-count');
    if (imgBtnSpan) imgBtnSpan.textContent = `有圖 (${imgCount})`;

    const filterBtns = document.querySelectorAll('#review-filter-bar .review-filter-btn');
    filterBtns.forEach(btn => {
        const oc = btn.getAttribute('onclick') || '';
        if (oc.includes("'all'")) btn.textContent = `全部 (${total})`;
        if (oc.includes("'5'")) btn.textContent = `5★ (${countByStar(5)})`;
        if (oc.includes("'4'")) btn.textContent = `4★ (${countByStar(4)})`;
        if (oc.includes("'3'")) btn.textContent = `3★ (${countByStar(3)})`;
        if (oc.includes("'2'")) btn.textContent = `2★ (${countByStar(2)})`;
        if (oc.includes("'1'")) btn.textContent = `1★ (${countByStar(1)})`;
    });
}

function renderPreviewReviews(reviews) {
    const container = document.getElementById('preview-reviews-container');
    if (!container) return;

    const meaningfulReviews = reviews
        .filter(r => r.comment && r.comment !== '顧客僅提交了星級評分' && r.comment !== '未提供書面評論')
        .sort((a, b) => (b.helpful || 0) - (a.helpful || 0));

    const featured = (meaningfulReviews.length >= 2 ? meaningfulReviews : reviews).slice(0, 2);

    container.innerHTML = featured.map((rev, idx) => `
        <div class="text-xs space-y-1 ${idx > 0 ? 'pt-2.5 border-t border-gray-50' : ''}">
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-1.5">
                    <span class="font-bold text-textDark">${rev.user}</span>
                    <div class="flex space-x-0.5 text-[10px]">
                        ${renderStarIcons(rev.rating)}
                    </div>
                </div>
                <span class="text-[10px] text-textLight">顏色: ${rev.color} / 尺寸: ${rev.size}</span>
            </div>
            <p class="text-textDark leading-relaxed line-clamp-2">${rev.comment}</p>
            <div class="flex items-center justify-between text-[10px] text-textMuted pt-0.5">
                <span>${formatReviewDate(rev.date)}</span>
                <button onclick="toggleHelpful(this)" class="flex items-center space-x-1 hover:text-black">
                    <i class="fa-regular fa-thumbs-up"></i>
                    <span>有幫助 (<span class="helpful-count">${rev.helpful}</span>)</span>
                </button>
            </div>
        </div>
    `).join('');
}

function filterReviews(filterType, btnEl) {
    currentReviewFilter = filterType;
    visibleReviewLimit = 25;

    document.querySelectorAll('#review-filter-bar .review-filter-btn').forEach(btn => {
        btn.classList.remove('bg-black', 'text-white');
        btn.classList.add('bg-gray-100', 'text-textDark');
    });
    if (btnEl) {
        btnEl.classList.add('bg-black', 'text-white');
        btnEl.classList.remove('bg-gray-100', 'text-textDark');
    }

    renderModalReviews();
    const listEl = document.getElementById('modal-reviews-list');
    if (listEl) listEl.scrollTop = 0;
}

function loadMoreModalReviews() {
    visibleReviewLimit += 30;
    renderModalReviews();
}

function renderModalReviews() {
    const listContainer = document.getElementById('modal-reviews-list');
    if (!listContainer) return;

    let filtered = allProductReviews;
    if (currentReviewFilter === 'with_images') {
        filtered = allProductReviews.filter(r => Array.isArray(r.images) && r.images.length > 0);
    } else if (['1', '2', '3', '4', '5'].includes(currentReviewFilter)) {
        const targetStar = parseInt(currentReviewFilter);
        filtered = allProductReviews.filter(r => r.rating === targetStar);
    }

    if (filtered.length === 0) {
        listContainer.innerHTML = `<div class="text-center text-xs text-textMuted py-12">目前此篩選條件下尚無評論</div>`;
        return;
    }

    const slice = filtered.slice(0, visibleReviewLimit);
    let html = slice.map(rev => {
        const hasImages = Array.isArray(rev.images) && rev.images.length > 0;
        const imagesHtml = hasImages ? `
            <div class="flex space-x-2 overflow-x-auto no-scrollbar pt-1">
                ${rev.images.map(imgUrl => `
                    <div onclick="openLightbox('${imgUrl}')" class="w-24 h-24 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex-shrink-0 cursor-pointer">
                        <img src="${imgUrl}" alt="買家實穿照" class="w-full h-full object-cover hover:scale-105 transition">
                    </div>
                `).join('')}
            </div>
        ` : '';

        return `
            <div class="space-y-2 border-b border-gray-100 pb-4">
                <div class="flex items-center justify-between text-xs">
                    <div class="flex items-center space-x-2">
                        <span class="font-bold text-textDark">${rev.user}</span>
                        <div class="flex space-x-0.5 text-[10px]">
                            ${renderStarIcons(rev.rating)}
                        </div>
                    </div>
                    <span class="text-textLight text-[11px]">${formatReviewDate(rev.date)}</span>
                </div>
                
                <div class="text-[11px] text-textMuted flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>顏色: ${rev.color}</span>
                    <span>|</span>
                    <span>尺寸: ${rev.size}</span>
                    <span>|</span>
                    <span>合體度: ${rev.fit}</span>
                </div>

                ${rev.body ? `<div class="text-[10px] text-textLight bg-gray-50 px-2 py-1 rounded inline-block">${rev.body}</div>` : ''}

                <p class="text-xs text-textDark leading-relaxed">${rev.comment}</p>
                
                ${imagesHtml}

                <div class="flex items-center justify-between text-[11px] text-textMuted pt-1">
                    <span class="bg-gray-100 text-textMuted text-[10px] px-1.5 py-0.5 rounded">已翻譯</span>
                    <button onclick="toggleHelpful(this)" class="flex items-center space-x-1 hover:text-black">
                        <i class="fa-regular fa-thumbs-up"></i>
                        <span>有幫助 (<span class="helpful-count">${rev.helpful}</span>)</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');

    if (filtered.length > visibleReviewLimit) {
        html += `
            <div class="pt-2 pb-4 text-center">
                <button onclick="loadMoreModalReviews()" class="bg-gray-100 hover:bg-gray-200 text-textDark text-xs font-bold px-5 py-2.5 rounded-full transition">
                    載入更多評論 (還有 ${filtered.length - visibleReviewLimit} 則)
                </button>
            </div>
        `;
    }

    listContainer.innerHTML = html;
}

// ==========================================
// 4. 其他頁面共用功能 & 加入購物車 (自動放入「隨手暫存」最上方)
// ==========================================
function toggleHeaderHeart() {
    const icon = document.getElementById('header-heart-icon');
    if (!icon) return;
    if (icon.classList.contains('fa-regular')) {
        icon.className = 'fa-solid fa-heart text-xl text-rose-500';
        showToast('已加入我的收藏', 'fa-heart', 'text-rose-500');
    } else {
        icon.className = 'fa-regular fa-heart text-xl text-gray-800';
        showToast('已取消收藏', 'fa-heart-crack', 'text-gray-400');
    }
}

function toggleCardHeart(event, btn) {
    event.stopPropagation();
    const icon = btn.querySelector('i');
    if (!icon) return;
    if (icon.classList.contains('fa-regular')) {
        icon.className = 'fa-solid fa-heart text-xs text-[#e06d75] animate-bounce';
        setTimeout(() => icon.classList.remove('animate-bounce'), 500);
    } else {
        icon.className = 'fa-regular fa-heart text-xs text-gray-600';
    }
}

function selectCategory(selectedBtn) {
    document.querySelectorAll('.category-tab').forEach(btn => {
        btn.classList.remove('active', 'text-white', 'font-bold');
        btn.classList.add('text-rose-100');
    });
    selectedBtn.classList.add('active', 'text-white');
    selectedBtn.classList.remove('text-rose-100');
}

function selectFeedTab(selectedBtn) {
    document.querySelectorAll('.feed-tab').forEach(btn => {
        btn.classList.remove('active', 'bg-black', 'text-white');
        btn.classList.add('bg-white', 'text-textMuted');
    });
    selectedBtn.classList.add('active', 'bg-black', 'text-white');
    selectedBtn.classList.remove('bg-white', 'text-textMuted');
}

function setActiveNav(selectedBtn) {
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('text-[#e06d75]');
        btn.classList.add('text-textMuted');
        const span = btn.querySelector('span:last-child');
        if (span) span.classList.replace('font-bold', 'font-medium');
    });
    selectedBtn.classList.add('text-[#e06d75]');
    selectedBtn.classList.remove('text-textMuted');
    const activeSpan = selectedBtn.querySelector('span:last-child');
    if (activeSpan) activeSpan.classList.replace('font-medium', 'font-bold');
}

let isGridView = true;

function handleInputChange() {
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-input-btn');
    if (!searchInput || !clearBtn) return;
    if (searchInput.value.trim().length > 0) {
        clearBtn.style.opacity = '1';
        clearBtn.style.pointerEvents = 'auto';
    } else {
        clearBtn.style.opacity = '0';
        clearBtn.style.pointerEvents = 'none';
    }
}

function clearInput() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    searchInput.value = '';
    searchInput.focus();
    handleInputChange();
    showToast('已清除搜尋內容', 'fa-circle-xmark', 'text-amber-400');
}

function handleKeyPress(event) {
    const searchInput = document.getElementById('search-input');
    if (event.key === 'Enter' && searchInput) {
        const query = searchInput.value.trim();
        if (query) showToast(`正在搜尋：「${query}」`, 'fa-magnifying-glass', 'text-blue-400');
    }
}

function toggleLayout() {
    const productContainer = document.getElementById('product-container');
    const layoutIcon = document.getElementById('layout-icon');
    if (!productContainer || !layoutIcon) return;
    isGridView = !isGridView;
    if (isGridView) {
        productContainer.className = 'grid grid-cols-2 gap-2';
        layoutIcon.className = 'fa-solid fa-border-all text-lg';
        showToast('已切換為雙欄視圖', 'fa-border-all', 'text-purple-400');
    } else {
        productContainer.className = 'grid grid-cols-1 gap-3';
        layoutIcon.className = 'fa-solid fa-list text-lg';
        showToast('已切換為單欄大圖視圖', 'fa-list', 'text-purple-400');
    }
}

// 商品詳情頁點擊「加入購物車」：自動放入「隨手暫存 (savedItems)」最上方並讓同商店置頂
function addToCart(productName) {
    const colorEl = document.getElementById('selected-color-text');
    const sizeEl = document.getElementById('selected-size-text');

    if (colorEl && sizeEl) {
        const match = window.location.pathname.match(/product_details_(\d+)\.html/);
        const productId = match ? match[1] : '101';

        const selectedColor = colorEl.textContent.trim();
        const selectedSize = sizeEl.textContent.trim();
        const variantStr = `${selectedColor} / ${selectedSize}`;

        const titleTextEl = document.getElementById('product-title-text');
        const titleEl = titleTextEl || document.getElementById('product-title') || document.querySelector('h1');
        const productTitle = titleEl ? titleEl.textContent.trim() : (productName || 'SHEIN 精選商品');

        const priceEl = document.getElementById('product-price');
        const productPrice = priceEl ? parseInt(priceEl.textContent.replace(/[^\d]/g, ''), 10) : 486;

        const origPriceEl = document.getElementById('product-original-price');
        const productOrigPrice = origPriceEl ? parseInt(origPriceEl.textContent.replace(/[^\d]/g, ''), 10) : Math.round(productPrice * 1.4);

        const storeEl = document.getElementById('product-store-name');
        const storeName = storeEl ? storeEl.textContent.trim() : 'Manfinity EMRG';
        const storeId = `store-${storeName.toLowerCase().replace(/\s+/g, '-')}`;

        const firstCarouselImg = document.querySelector('#image-carousel img') || document.getElementById('main-product-img');
        const productImg = firstCarouselImg ? firstCarouselImg.getAttribute('src') : 'img/coat/coat01/101-gray01.webp';

        // 優先讀取 products.json 設定的品項（category），否則使用預設分類
        const itemCategory = currentLoadedProductCategory || '精選服飾';

        const colorHexMap = {
            '黑色': '#1f2937',
            '棕色': '#78350f',
            '灰色': '#9ca3af',
            '淺灰色': '#d1d5db',
            '紅色': '#b91c1c',
            '淺藍色': '#93c5fd',
            '粉色': '#f9a8d4'
        };

        cartData = loadCartData();
        cartData.currentTab = 'saved'; // 新加入一律歸入「隨手暫存」

        // 1. 尋找「隨手暫存」內的對應商店；若已存在，拉到列表最上方
        const existingStoreIndex = cartData.savedItems.findIndex(s => s.storeId === storeId);
        let targetStore;
        if (existingStoreIndex !== -1) {
            targetStore = cartData.savedItems.splice(existingStoreIndex, 1)[0];
            cartData.savedItems.unshift(targetStore);
        } else {
            targetStore = {
                storeId: storeId,
                storeName: storeName,
                items: []
            };
            cartData.savedItems.unshift(targetStore);
        }

        // 2. 用「商品編號 + 規格」比對是否已存在，並確保最新操作的那件排在該店最上方
        const existingItemIndex = targetStore.items.findIndex(
            i => String(i.productId) === String(productId) && i.variant === variantStr
        );

        const presetAi = currentLoadedProductAiData || AI_COMPARE_PRESETS[String(productId)] || {};

        if (existingItemIndex !== -1) {
            const existingItem = targetStore.items.splice(existingItemIndex, 1)[0];
            existingItem.quantity += 1;
            existingItem.selected = false;
            if (currentLoadedProductCategory) existingItem.category = itemCategory;
            if (presetAi.aiSummary) existingItem.aiSummary = presetAi.aiSummary;
            if (Array.isArray(presetAi.aiTags) && presetAi.aiTags.length > 0) existingItem.aiTags = presetAi.aiTags;
            targetStore.items.unshift(existingItem);
        } else {
            targetStore.items.unshift({
                id: Date.now(),
                productId: productId,
                category: itemCategory,
                title: productTitle,
                variant: variantStr,
                variantColor: colorHexMap[selectedColor] || '#9ca3af',
                price: productPrice,
                originalPrice: productOrigPrice,
                quantity: 1,
                image: productImg,
                selected: false,
                aiSummary: presetAi.aiSummary || '',
                aiTags: presetAi.aiTags || []
            });
        }

        saveCartData(cartData);
        showToast('已加入隨手暫存', 'fa-cart-shopping', 'text-white');
        return;
    }

    const floatingBtn = document.getElementById('floating-cart-btn');
    if (floatingBtn) {
        floatingBtn.classList.add('scale-110');
        setTimeout(() => floatingBtn.classList.remove('scale-110'), 200);
    }
    showToast('已成功加入購物車！', 'fa-cart-plus', 'text-emerald-400');
}

// 搜尋結果頁商品卡片點擊右下角購物車圖示：直接讀取 products.json 加入「隨手暫存」
async function quickAddToCart(event, productId) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }

    const pId = String(productId || '').trim();
    if (!pId) {
        showToast('找不到商品編號', 'fa-circle-exclamation', 'text-amber-400');
        return;
    }

    try {
        const res = await fetch('products.json');
        if (!res.ok) throw new Error('無法讀取 products.json');
        const allProducts = await res.json();
        const product = allProducts[pId];

        if (!product) {
            showToast(`商品 ${pId} 資料尚未建置`, 'fa-circle-info', 'text-amber-400');
            return;
        }

        const colors = Array.isArray(product.colors) ? product.colors : [];
        const defaultColorObj = colors.find(c => c.name === product.defaultColor) || colors[0] || null;
        const selectedColor = defaultColorObj ? defaultColorObj.name : '預設款';
        const productImg = (defaultColorObj && ((defaultColorObj.images && defaultColorObj.images[0]) || defaultColorObj.swatch))
            || product.image
            || 'img/coat/coat01/101-gray01.webp';

        const sizes = Array.isArray(product.sizes) ? product.sizes : [];
        const selectedSize = sizes.includes(product.defaultSize) ? product.defaultSize : (sizes[0] || 'F');
        const variantStr = `${selectedColor} / ${selectedSize}`;

        const productPrice = Number(product.price) || 0;
        const productOrigPrice = Number(product.originalPrice) || Math.round(productPrice * 1.4);
        const storeName = (product.storeName && String(product.storeName).trim()) || 'SHEIN 精選店鋪';
        const storeId = `store-${storeName.toLowerCase().replace(/\s+/g, '-')}`;
        const itemCategory = (product.category && String(product.category).trim()) || '精選服飾';

        const colorHexMap = {
            '黑色': '#1f2937',
            '經典黑': '#171717',
            '深灰色': '#52525b',
            '灰色': '#9ca3af',
            '淺灰色': '#d1d5db',
            '白色': '#f5f5f4',
            '藍白色': '#e0f2fe',
            '棕色': '#78350f',
            '卡其色': '#d6d3d1',
            '杏色': '#fde68a',
            '紅色': '#b91c1c',
            '粉色': '#f9a8d4',
            '藍色': '#397098',
            '深藍色': '#062a54',
            '淺藍色': '#93c5fd'
        };

        cartData = loadCartData();
        cartData.currentTab = 'saved';

        const existingStoreIndex = cartData.savedItems.findIndex(s => s.storeId === storeId);
        let targetStore;
        if (existingStoreIndex !== -1) {
            targetStore = cartData.savedItems.splice(existingStoreIndex, 1)[0];
            cartData.savedItems.unshift(targetStore);
        } else {
            targetStore = {
                storeId: storeId,
                storeName: storeName,
                items: []
            };
            cartData.savedItems.unshift(targetStore);
        }

        const existingItemIndex = targetStore.items.findIndex(
            i => String(i.productId) === pId && i.variant === variantStr
        );

        const presetAi = (product.aiSummary || product.aiTags)
            ? { aiSummary: product.aiSummary || '', aiTags: product.aiTags || [] }
            : (AI_COMPARE_PRESETS[pId] || {});

        if (existingItemIndex !== -1) {
            const existingItem = targetStore.items.splice(existingItemIndex, 1)[0];
            existingItem.quantity = (Number(existingItem.quantity) || 1) + 1;
            existingItem.selected = false;
            targetStore.items.unshift(existingItem);
        } else {
            targetStore.items.unshift({
                id: Date.now(),
                productId: pId,
                category: itemCategory,
                title: product.title || 'SHEIN 精選商品',
                variant: variantStr,
                variantColor: colorHexMap[selectedColor] || '#9ca3af',
                price: productPrice,
                originalPrice: productOrigPrice,
                quantity: 1,
                image: productImg,
                selected: false,
                aiSummary: presetAi.aiSummary || '',
                aiTags: presetAi.aiTags || []
            });
        }

        saveCartData(cartData);

        const floatingBtn = document.getElementById('floating-cart-btn');
        if (floatingBtn) {
            floatingBtn.classList.add('scale-110');
            setTimeout(() => floatingBtn.classList.remove('scale-110'), 200);
        }

        showToast('已加入隨手暫存', 'fa-cart-shopping', 'text-white');
    } catch (err) {
        console.error('快速加入購物車失敗:', err);
        showToast('加入購物車失敗，請稍後再試', 'fa-circle-exclamation', 'text-amber-400');
    }
}

function filterCategory(categoryName) {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = `灰色外套 ${categoryName}`;
        handleInputChange();
    }
    showToast(`已篩選分類：「${categoryName}」`, 'fa-filter', 'text-indigo-400');
}

function toggleChip(buttonElement, filterName) {
    buttonElement.classList.toggle('active');
    const isActive = buttonElement.classList.contains('active');
    showToast(isActive ? `已套用「${filterName}」篩選` : `已取消「${filterName}」篩選`, isActive ? 'fa-check' : 'fa-xmark', isActive ? 'text-emerald-400' : 'text-gray-400');
}

function switchSort(sortType) {
    const recommendBtn = document.getElementById('sort-recommend');
    const popularBtn = document.getElementById('sort-popular');
    const priceBtn = document.getElementById('sort-price');
    if (!recommendBtn || !popularBtn || !priceBtn) return;

    recommendBtn.className = 'text-gray-600 hover:text-black flex items-center';
    popularBtn.className = 'text-gray-600 hover:text-black';
    priceBtn.className = 'text-gray-600 hover:text-black flex items-center';

    if (sortType === 'recommend') {
        recommendBtn.className = 'font-bold text-textDark flex items-center space-x-0.5';
        showToast('已按「推薦」排序', 'fa-arrow-down-short-wide');
    } else if (sortType === 'popular') {
        popularBtn.className = 'font-bold text-textDark';
        showToast('已按「最受歡迎」排序', 'fa-fire', 'text-amber-500');
    } else if (sortType === 'price') {
        priceBtn.className = 'font-bold text-textDark flex items-center';
        showToast('已按「價格」排序', 'fa-arrow-down-up-across-line');
    }
}

function triggerCamera() { showToast('開啟以圖搜圖相機...', 'fa-camera', 'text-rose-400'); }
function goBack() { showToast('返回搜尋頁面', 'fa-chevron-left'); }
function openCart() { window.location.href = 'cart.html'; }
function toggleFilterDrawer() { showToast('開啟高級篩選面板', 'fa-sliders', 'text-purple-400'); }

let toastTimeout;
function showToast(message, iconClass = 'fa-cart-shopping', iconColorClass = 'text-white') {
    let toast = document.getElementById('toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.innerHTML = `
            <i id="toast-icon"></i>
            <span id="toast-msg"></span>
        `;
        document.body.appendChild(toast);
    }

    toast.className = 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] bg-black/80 backdrop-blur-md text-white px-5 py-3.5 rounded-xl shadow-xl flex flex-col items-center justify-center space-y-2 transition-all duration-200 min-w-[140px] opacity-100 scale-100 pointer-events-none';

    const toastMsg = document.getElementById('toast-msg');
    const toastIcon = document.getElementById('toast-icon');
    if (toastMsg) {
        toastMsg.textContent = message;
        toastMsg.className = 'text-xs font-medium tracking-wide whitespace-nowrap text-white';
    }
    if (toastIcon) {
        toastIcon.className = `fa-solid ${iconClass} text-xl ${iconColorClass}`;
    }

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('opacity-100', 'scale-100');
        toast.classList.add('opacity-0', 'scale-95');
    }, 2000);
}

// ==========================================
// 5. 統一初始化入口與跨頁同步
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    cartData = loadCartData();
    renderCart();
    renderCheckoutPage();
    handleInputChange();
    initProductDetailPage();
    initProductReviews();
    initSizeGuideData();
});

window.addEventListener('pageshow', () => {
    cartData = loadCartData();
    renderCart();
    renderCheckoutPage();
});

// ==========================================
// 6. 尺寸指南彈窗與 cm/in 單位即時換算系統 (動態讀取 size_xxx.json)
// ==========================================
let currentSizeUnit = 'cm';
let currentSizeTab = 'product';
let currentBuyerFitTab = 'standard';

let productSizeData = { headers: [], rows: [] };
let bodySizeData = { headers: [], rows: [] };
let buyerFitDataMap = { small: [], standard: [], large: [] };

async function initSizeGuideData() {
    if (!document.getElementById('size-guide-modal')) return;

    const match = window.location.pathname.match(/product_details_(\d+)\.html/);
    const productId = match ? match[1] : '101';

    try {
        const res = await fetch(`size_${productId}.json`);
        if (!res.ok) throw new Error(`無法讀取 size_${productId}.json`);
        const config = await res.json();

        if (config.productSize) productSizeData = config.productSize;
        const bodyTabBtn = document.getElementById('size-tab-body');
        if (config.bodySize && config.bodySize.rows && config.bodySize.rows.length > 0) {
            bodySizeData = config.bodySize;
            if (bodyTabBtn) bodyTabBtn.classList.remove('hidden');
        } else {
            bodySizeData = { headers: [], rows: [] };
            if (bodyTabBtn) bodyTabBtn.classList.add('hidden');
            currentSizeTab = 'product';
        }
        if (config.buyerFit) buyerFitDataMap = config.buyerFit;

        if (config.measureDiagram) {
            const diagramImg = document.querySelector('#measure-help-content img');
            if (diagramImg) diagramImg.src = config.measureDiagram;
        }

        if (config.fitScale) {
            const fitBar = document.getElementById('fit-scale-indicator');
            const stretchBar = document.getElementById('stretch-scale-indicator');
            if (fitBar && config.fitScale.fitPosition) fitBar.style.left = config.fitScale.fitPosition;
            if (stretchBar && config.fitScale.stretchPosition) stretchBar.style.left = config.fitScale.stretchPosition;
        }

        if (config.fitSummary) {
            const smallBtn = document.getElementById('fit-tab-small');
            const stdBtn = document.getElementById('fit-tab-standard');
            const largeBtn = document.getElementById('fit-tab-large');
            if (smallBtn && config.fitSummary.smallPct !== undefined) smallBtn.textContent = `偏小 : ${config.fitSummary.smallPct}%`;
            if (stdBtn && config.fitSummary.standardPct !== undefined) stdBtn.textContent = `尺寸標準 : ${config.fitSummary.standardPct}%`;
            if (largeBtn && config.fitSummary.largePct !== undefined) largeBtn.textContent = `偏大 : ${config.fitSummary.largePct}%`;
        }

        renderSizeGuideTable();
        renderBuyerFitTable();
    } catch (err) {
        console.error('載入尺寸設定檔失敗:', err);
    }
}

function formatDimensionValue(cmVal) {
    if (typeof cmVal === 'string' && cmVal.includes('-')) {
        if (currentSizeUnit === 'cm') return cmVal;
        return cmVal
            .split('-')
            .map(v => (parseFloat(v) / 2.54).toFixed(1))
            .join('-');
    }

    const num = Number(cmVal);
    if (isNaN(num)) return cmVal;

    if (currentSizeUnit === 'cm') {
        return Number.isInteger(num) ? num : num.toFixed(1);
    }
    return (num / 2.54).toFixed(1);
}

function renderSizeGuideTable() {
    const thead = document.getElementById('size-guide-thead');
    const tbody = document.getElementById('size-guide-tbody');
    if (!thead || !tbody) return;

    const dataset = currentSizeTab === 'product' ? productSizeData : bodySizeData;
    if (!dataset || !dataset.headers || dataset.headers.length === 0) {
        thead.innerHTML = '';
        tbody.innerHTML = '<tr><td class="py-6 text-center text-xs text-textMuted">暫無測量數據</td></tr>';
        return;
    }

    thead.innerHTML = `
        <tr>
            ${dataset.headers.map((h, i) => `
                <th class="py-2.5 px-2 whitespace-nowrap ${i === 0 ? 'sticky left-0 bg-gray-50 z-10' : ''}">${h}</th>
            `).join('')}
        </tr>
    `;

    tbody.innerHTML = dataset.rows.map((row, idx) => {
        const isEven = idx % 2 === 1;
        const rowBg = isEven ? 'bg-gray-50/70' : 'bg-white';

        return `
            <tr class="${rowBg} text-textDark">
                <td class="py-3 px-2 whitespace-nowrap sticky left-0 ${isEven ? 'bg-[#f9fafb]' : 'bg-white'} z-10 font-bold">${row.size}</td>
                ${row.values.map(val => `<td class="py-3 px-2 whitespace-nowrap">${formatDimensionValue(val)}</td>`).join('')}
            </tr>
        `;
    }).join('');
}

function switchSizeUnit(unit) {
    currentSizeUnit = unit;
    const cmBtn = document.getElementById('unit-btn-cm');
    const inBtn = document.getElementById('unit-btn-in');
    if (cmBtn && inBtn) {
        if (unit === 'cm') {
            cmBtn.className = 'px-2.5 py-0.5 rounded-full bg-black text-white transition cursor-pointer';
            inBtn.className = 'px-2.5 py-0.5 rounded-full text-textMuted hover:text-black transition cursor-pointer';
        } else {
            inBtn.className = 'px-2.5 py-0.5 rounded-full bg-black text-white transition cursor-pointer';
            cmBtn.className = 'px-2.5 py-0.5 rounded-full text-textMuted hover:text-black transition cursor-pointer';
        }
    }
    renderSizeGuideTable();
    renderBuyerFitTable();
}

function switchSizeTab(tab) {
    currentSizeTab = tab;
    const prodTab = document.getElementById('size-tab-product');
    const bodyTab = document.getElementById('size-tab-body');
    if (prodTab && bodyTab) {
        if (tab === 'product') {
            prodTab.className = 'pb-2 font-bold text-textDark border-b-2 border-black text-xs cursor-pointer';
            bodyTab.className = 'pb-2 font-medium text-textMuted border-b-2 border-transparent hover:text-textDark text-xs cursor-pointer';
        } else {
            bodyTab.className = 'pb-2 font-bold text-textDark border-b-2 border-black text-xs cursor-pointer';
            prodTab.className = 'pb-2 font-medium text-textMuted border-b-2 border-transparent hover:text-textDark text-xs cursor-pointer';
        }
    }
    renderSizeGuideTable();
}

function toggleMeasureHelp() {
    const content = document.getElementById('measure-help-content');
    const icon = document.getElementById('measure-help-icon');
    if (!content) return;
    content.classList.toggle('hidden');
    if (icon) icon.classList.toggle('rotate-180');
}

function openSizeGuideModal() {
    const backdrop = document.getElementById('size-guide-backdrop');
    const sheet = document.getElementById('size-guide-modal');
    if (!backdrop || !sheet) return;

    renderSizeGuideTable();
    renderBuyerFitTable();
    backdrop.classList.remove('hidden');
    sheet.classList.remove('pointer-events-none');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeSizeGuideModal() {
    const backdrop = document.getElementById('size-guide-backdrop');
    const sheet = document.getElementById('size-guide-modal');
    if (!backdrop || !sheet) return;

    sheet.classList.add('translate-y-full', 'pointer-events-none');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function switchBuyerFitTab(tabKey) {
    currentBuyerFitTab = tabKey;
    const tabs = ['small', 'standard', 'large'];
    tabs.forEach(key => {
        const btn = document.getElementById(`fit-tab-${key}`);
        if (!btn) return;
        if (key === tabKey) {
            btn.className = 'pb-1 font-bold text-textDark border-b-2 border-black transition cursor-pointer';
        } else {
            btn.className = 'pb-1 text-textMuted hover:text-textDark border-b-2 border-transparent transition cursor-pointer';
        }
    });
    renderBuyerFitTable();
}

function renderBuyerFitTable() {
    const tbody = document.getElementById('buyer-fit-tbody');
    if (!tbody) return;

    const unitLabel = document.getElementById('buyer-unit-label');
    if (unitLabel) {
        unitLabel.textContent = currentSizeUnit === 'cm' ? '(cm/kg)' : '(inch/kg)';
    }

    const formatCell = (val) => {
        if (val === null || val === undefined) return '-';
        return formatDimensionValue(val);
    };

    const rows = buyerFitDataMap[currentBuyerFitTab] || buyerFitDataMap.standard || [];

    tbody.innerHTML = rows.map((row, idx) => {
        const isEven = idx % 2 === 1;
        const rowBg = isEven ? 'bg-gray-50/70' : 'bg-white';
        const heightText = currentSizeUnit === 'cm'
            ? row.height
            : (row.height / 2.54).toFixed(1);

        return `
            <tr class="${rowBg} text-textDark">
                <td class="py-3 px-1.5 whitespace-nowrap">
                    <span class="inline-flex items-center justify-center space-x-1.5 font-bold">
                        <span class="w-4 h-4 rounded-full bg-gray-200 text-gray-400 inline-flex items-center justify-center text-[9px] flex-shrink-0">
                            <i class="fa-solid fa-user"></i>
                        </span>
                        <span>${heightText}/${row.weight}</span>
                    </span>
                </td>
                <td class="py-3 px-1.5 font-medium">${row.size}</td>
                <td class="py-3 px-1.5">${formatCell(row.bust)}</td>
                <td class="py-3 px-1.5">${formatCell(row.waist)}</td>
                <td class="py-3 px-1.5">${formatCell(row.hips)}</td>
            </tr>
        `;
    }).join('');
}

// ==========================================
// 7. 搜尋結果頁商品詳情跳轉防呆
// ==========================================
async function openProductDetail(targetUrl) {
    try {
        const res = await fetch(targetUrl, { method: 'HEAD' });
        if (res.ok) {
            window.location.href = targetUrl;
            return;
        }
    } catch (e) {}
    showToast(`此商品詳情頁建置中 (${targetUrl})`, 'fa-circle-info', 'text-amber-400');
}

// ==========================================
// 8. 結帳確認購物車頁面邏輯 (checkout.html)
// ==========================================
function renderCheckoutPage() {
    const container = document.getElementById('checkout-items-container');
    if (!container) return;

    cartData = loadCartData();
    const selectedItems = getAllItems().filter(item => item.selected);

    if (selectedItems.length === 0) {
        container.innerHTML = `
            <div class="py-20 text-center space-y-3">
                <i class="fa-solid fa-bag-shopping text-3xl text-gray-300"></i>
                <p class="text-xs text-textMuted">目前沒有已勾選的結帳商品</p>
                <button type="button" onclick="continueShopping()" class="inline-block mt-2 px-5 py-2 rounded border border-gray-300 text-xs font-bold text-textDark hover:bg-gray-50">
                    返回購物車選擇商品
                </button>
            </div>
        `;
        updateCheckoutTotals([]);
        return;
    }

    container.innerHTML = selectedItems.map(item => {
        const parts = (item.variant || '').split('/').map(s => s.trim());
        const colorSpec = parts[0] || item.variant || '';
        const sizeSpec = parts[1] || '';
        const itemSubtotal = (Number(item.price) || 0) * (Number(item.quantity) || 1);

        return `
            <div class="py-4 flex items-start space-x-3.5 bg-white">
                <div class="w-20 h-24 flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
                </div>

                <div class="flex-1 min-w-0 flex flex-col justify-between min-h-[6rem]">
                    <div class="flex items-start justify-between gap-2">
                        <h3 class="text-xs text-textDark font-normal leading-snug line-clamp-2">${item.title}</h3>
                        <button type="button" onclick="removeCheckoutItem(${item.id})" class="text-gray-400 hover:text-textDark transition px-1 -mt-0.5 flex-shrink-0" title="移除此商品">
                            <i class="fa-solid fa-xmark text-sm"></i>
                        </button>
                    </div>

                    <div class="my-1.5">
                        <div class="relative inline-block w-24">
                            <select onchange="updateCheckoutQuantity(${item.id}, this.value)" class="w-full appearance-none bg-gray-100 text-xs font-medium text-textDark text-center pl-3 pr-6 py-1 rounded border-none focus:outline-none cursor-pointer">
                                ${[1,2,3,4,5,6,7,8,9,10].map(qty => `<option value="${qty}" ${Number(item.quantity) === qty ? 'selected' : ''}>${qty}</option>`).join('')}
                            </select>
                            <i class="fa-solid fa-sort text-[10px] text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                        </div>
                    </div>

                    <div class="flex items-baseline justify-between text-xs pt-0.5">
                        <div class="flex items-center space-x-6 text-textMuted">
                            <span>${colorSpec}</span>
                            ${sizeSpec ? `<span>${sizeSpec}</span>` : ''}
                        </div>
                        <span class="font-medium text-textDark">NT.${itemSubtotal.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    updateCheckoutTotals(selectedItems);
}

function updateCheckoutTotals(selectedItems) {
    const totalQty = selectedItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    const subtotal = selectedItems.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);

    const countEl = document.getElementById('checkout-total-count');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const grandTotalEl = document.getElementById('checkout-grand-total');

    if (countEl) countEl.textContent = totalQty;
    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString();
    if (grandTotalEl) grandTotalEl.textContent = subtotal.toLocaleString();
}

function updateCheckoutQuantity(itemId, newQty) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.quantity = parseInt(newQty, 10) || 1;
        saveCartData(cartData);
        renderCheckoutPage();
    }
}

function removeCheckoutItem(itemId) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.selected = false;
        saveCartData(cartData);
        renderCheckoutPage();
    }
}

// 點擊「繼續購物」返回 cart.html
function continueShopping() {
    window.location.href = 'cart.html';
}

// 點擊「前往結帳」：驗證並自動重置雙分頁實驗資料，隨後跳轉至實驗感謝頁
function proceedToCheckoutForm() {
    const selectedItems = getAllItems().filter(i => i.selected);
    if (selectedItems.length === 0) {
        showToast('請至少保留一項結帳商品', 'fa-circle-exclamation', 'text-amber-400');
        return;
    }

    try {
        localStorage.removeItem(NEW_CART_STORAGE_KEY);
        sessionStorage.clear();
    } catch (e) {
        console.error('重置實驗資料失敗:', e);
    }

    cartData = JSON.parse(JSON.stringify(defaultNewCartState));
    saveCartData(cartData);

    window.location.href = 'thank_you.html';
}

// ==========================================
// 9. PWA Service Worker 註冊
// ==========================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then((reg) => console.log('PWA Service Worker 註冊成功:', reg.scope))
            .catch((err) => console.error('PWA Service Worker 註冊失敗:', err));
    });
}

// 點擊購物車右上角「×」按鈕：返回剛剛瀏覽的上一個頁面（若無上一頁紀錄則防呆返回首頁）
function closeCartPage() {
    if (window.history.length > 1 && document.referrer) {
        window.history.back();
    } else {
        window.location.href = 'index.html';
    }
}

// ==========================================
// 10. 「AI 比一比」品項比較抽屜 & 拖曳排序排行榜系統
// ==========================================
let currentAiCompareCategory = '';
let isAiCompareSelectMode = false;
let aiCompareSortableInstance = null;

function openAiCompareModal(categoryName) {
    const backdrop = document.getElementById('ai-compare-backdrop');
    const modal = document.getElementById('ai-compare-modal');
    if (!backdrop || !modal) return;

    currentAiCompareCategory = categoryName;
    isAiCompareSelectMode = false;

    const selectBtn = document.getElementById('ai-compare-select-btn');
    if (selectBtn) {
        selectBtn.textContent = '選取';
        selectBtn.className = 'text-xs font-medium text-gray-700 hover:text-black px-2 py-1 rounded hover:bg-gray-100 transition cursor-pointer';
    }

    renderAiCompareList();

    backdrop.classList.remove('hidden');
    modal.classList.remove('pointer-events-none');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        modal.classList.remove('translate-y-full');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeAiCompareModal() {
    const backdrop = document.getElementById('ai-compare-backdrop');
    const modal = document.getElementById('ai-compare-modal');
    if (!backdrop || !modal) return;

    modal.classList.add('translate-y-full', 'pointer-events-none');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);

    // 關閉抽屜後重新渲染主購物車，確保排序、勾選、數量與刪除即時同步
    renderCart();
}

function toggleAiCompareSelectMode() {
    isAiCompareSelectMode = !isAiCompareSelectMode;
    const selectBtn = document.getElementById('ai-compare-select-btn');
    if (selectBtn) {
        if (isAiCompareSelectMode) {
            selectBtn.textContent = '完成';
            selectBtn.className = 'text-xs font-bold text-black bg-gray-100 px-2.5 py-1 rounded transition cursor-pointer';
        } else {
            selectBtn.textContent = '選取';
            selectBtn.className = 'text-xs font-medium text-gray-700 hover:text-black px-2 py-1 rounded hover:bg-gray-100 transition cursor-pointer';
        }
    }
    renderAiCompareList();
}

function getAiCompareCategoryItems(categoryName) {
    const isOldestFirst = cartData.sortOrder === 'oldest';
    const rawStores = getActiveTabStores().filter(s => s.items && s.items.length > 0);
    const groups = buildCategoryGroups(rawStores, isOldestFirst);
    const targetGroup = groups.find(g => g.groupKey === categoryName);
    return targetGroup ? targetGroup.items : [];
}

function renderAiCompareList() {
    const listContainer = document.getElementById('ai-compare-list');
    const titleEl = document.getElementById('ai-compare-title');
    if (!listContainer) return;

    const items = getAiCompareCategoryItems(currentAiCompareCategory);
    if (titleEl) {
        titleEl.textContent = `${currentAiCompareCategory}(${items.length})`;
    }

    if (items.length === 0) {
        listContainer.innerHTML = `
            <div class="py-12 text-center text-xs text-gray-400">
                此品項目前沒有可比較的商品
            </div>
        `;
        return;
    }

    listContainer.innerHTML = items.map(item => {
        const aiInfo = resolveItemAiData(item);
        const pId = item.productId ? String(item.productId) : '';
        const tagsHtml = (aiInfo.aiTags || []).map(tag => {
            const isNeg = tag.type === 'neg';
            const badgeStyle = isNeg
                ? 'border-amber-500 text-amber-600 bg-amber-50/40'
                : 'border-emerald-500 text-emerald-600 bg-emerald-50/40';
            return `<span class="inline-block border ${badgeStyle} text-[11px] font-medium px-2 py-0.5 rounded">${tag.text}</span>`;
        }).join('');

        return `
            <div data-item-id="${item.id}" class="ai-compare-card bg-white rounded-xl p-3 shadow-xs space-y-2.5 transition-shadow">
                <!-- Top Row: Optional Checkbox + Drag Handle + Thumbnail + Info -->
                <div class="flex items-center space-x-2">
                    ${isAiCompareSelectMode ? `
                        <div class="custom-checkbox ${item.selected ? 'checked' : ''}" onclick="toggleAiCompareItemSelect(${item.id})"></div>
                    ` : ''}

                    <!-- Three-line Drag Handle -->
                    <div class="drag-handle text-gray-400 hover:text-gray-700 px-1 py-2 flex items-center justify-center flex-shrink-0" title="按住上下拖曳排序">
                        <i class="fa-solid fa-bars text-xs"></i>
                    </div>

                    <!-- Product Thumbnail -->
                    <div onclick="goToProductDetail('${pId}')" class="w-16 h-16 flex-shrink-0 bg-gray-100 rounded overflow-hidden cursor-pointer">
                        <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover">
                    </div>

                    <!-- Product Info -->
                    <div class="flex-1 min-w-0 space-y-1">
                        <div class="flex items-start justify-between">
                            <h4 onclick="goToProductDetail('${pId}')" class="text-xs text-gray-800 line-clamp-1 leading-tight pr-2 font-normal cursor-pointer hover:underline">${item.title}</h4>
                            <button type="button" onclick="deleteAiCompareItem(${item.id})" class="text-gray-400 hover:text-black p-0.5 flex-shrink-0" aria-label="刪除">
                                <i class="fa-regular fa-trash-can text-xs"></i>
                            </button>
                        </div>

                        <!-- Variant Pill -->
                        <button type="button" onclick="event.stopPropagation(); openVariantModal(${item.id})" class="inline-flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 active:scale-95 transition px-2 py-0.5 rounded text-[10px] text-gray-600 cursor-pointer">
                            <span class="w-1.5 h-1.5 rounded-full inline-block" style="background-color: ${item.variantColor || '#9ca3af'}"></span>
                            <span>${item.variant}</span>
                            <i class="fa-solid fa-chevron-right text-[8px] text-gray-400"></i>
                        </button>                                                                                    

                        <!-- Price & Quantity Selector -->
                        <div class="flex items-center justify-between pt-0.5">
                            <div class="flex items-baseline space-x-1">
                                <span class="text-[11px] font-bold text-brandOrange">NT $</span>
                                <span class="text-sm font-extrabold text-brandOrange leading-none">${item.price}</span>
                                <span class="text-[10px] text-gray-400 line-through">NT $${item.originalPrice}</span>
                            </div>

                            <div class="relative inline-block">
                                <select onchange="updateAiCompareQuantity(${item.id}, this.value)" class="appearance-none bg-gray-100 text-[11px] font-medium pl-2 pr-4 py-0.5 rounded text-gray-700 border-none focus:outline-none cursor-pointer">
                                    ${[1,2,3,4,5,6,7,8,9,10].map(qty => `<option value="${qty}" ${Number(item.quantity) === qty ? 'selected' : ''}>${qty}</option>`).join('')}
                                </select>
                                <i class="fa-solid fa-chevron-down text-[8px] text-gray-600 absolute right-1.5 top-1.5 pointer-events-none"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Bottom Row: AI Summary & Tags Speech Bubble -->
                <div class="ai-speech-bubble p-2.5 space-y-2">
                    <p class="text-xs text-gray-800 font-medium leading-snug">${aiInfo.aiSummary}</p>
                    <div class="flex flex-wrap gap-1.5">
                        ${tagsHtml}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    initAiCompareSortable();
}

function initAiCompareSortable() {
    const listContainer = document.getElementById('ai-compare-list');
    if (!listContainer || typeof Sortable === 'undefined') return;

    if (aiCompareSortableInstance) {
        aiCompareSortableInstance.destroy();
    }

    aiCompareSortableInstance = new Sortable(listContainer, {
        handle: '.drag-handle',
        animation: 160,
        ghostClass: 'sortable-ghost',
        chosenClass: 'sortable-chosen',
        onEnd: function () {
            const orderedIds = Array.from(listContainer.querySelectorAll('.ai-compare-card'))
                .map(el => Number(el.getAttribute('data-item-id')));

            if (!cartData.customRankings) {
                cartData.customRankings = {};
            }
            cartData.customRankings[currentAiCompareCategory] = orderedIds;
            saveCartData(cartData);
            showToast('已更新您的排行榜順序', 'fa-arrow-up-wide-short', 'text-emerald-400');
        }
    });
}

function toggleAiCompareItemSelect(itemId) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.selected = !item.selected;
        saveCartData(cartData);
        renderAiCompareList();
        renderCart();
    }
}

function updateAiCompareQuantity(itemId, newQty) {
    const item = getAllItems().find(i => i.id === itemId);
    if (item) {
        item.quantity = parseInt(newQty, 10) || 1;
        saveCartData(cartData);
        updateTotals();
    }
}

function deleteAiCompareItem(itemId) {
    const tabKey = cartData.currentTab === 'handpicked' ? 'handpickedItems' : 'savedItems';
    cartData[tabKey].forEach(store => {
        store.items = store.items.filter(i => i.id !== itemId);
    });
    cartData[tabKey] = cartData[tabKey].filter(store => store.items.length > 0);
    saveCartData(cartData);
    renderAiCompareList();
    renderCart();
    showToast('已從購物車中移除商品', 'fa-trash-can', 'text-gray-400');
}

// ==========================================
// 11. 購物車規格編輯彈窗 (動態讀取 products.json 替換顏色與尺碼)
// ==========================================
let cachedProductsCatalog = null;
let editingVariantState = {
    itemId: null,
    productData: null,
    selectedColor: '',
    selectedSize: '',
    selectedImage: ''
};

// 顏色名稱與圓點色碼對照表
const VARIANT_COLOR_HEX = {
    '黑色': '#1f2937',
    '經典黑': '#171717',
    '深灰色': '#52525b',
    '灰色': '#9ca3af',
    '淺灰色': '#d1d5db',
    '白色': '#f5f5f4',
    '藍白色': '#e0f2fe',
    '棕色': '#78350f',
    '卡其色': '#d6d3d1',
    '杏色': '#fde68a',
    '紅色': '#b91c1c',
    '粉色': '#f9a8d4',
    '藍色': '#397098',
    '深藍色': '#062a54',
    '淺藍色': '#93c5fd'
};

// 讀取並快取 products.json
async function fetchProductsCatalog() {
    if (cachedProductsCatalog) return cachedProductsCatalog;
    const res = await fetch('products.json');
    if (!res.ok) throw new Error('無法讀取 products.json');
    cachedProductsCatalog = await res.json();
    return cachedProductsCatalog;
}

// 開啟規格編輯彈窗
async function openVariantModal(itemId) {
    const item = getAllItems().find(i => i.id === itemId);
    if (!item) return;

    // 預設商品（無 productId）若不在 products.json 中給予提示
    const pId = item.productId ? String(item.productId) : String(item.id);

    let product = null;
    try {
        const catalog = await fetchProductsCatalog();
        product = catalog[pId] || null;
    } catch (err) {
        console.error('讀取商品規格資料失敗:', err);
    }

    if (!product) {
        showToast('此預設範例商品暫無可切換的後台規格', 'fa-circle-info', 'text-amber-400');
        return;
    }

    // 解析目前商品已選的 "顏色 / 尺寸"
    const parts = (item.variant || '').split('/').map(s => s.trim());
    const currentColor = parts[0] || (product.colors && product.colors[0]?.name) || '';
    const currentSize = parts[1] || (product.sizes && product.sizes[0]) || '';

    editingVariantState = {
        itemId: item.id,
        productData: product,
        selectedColor: currentColor,
        selectedSize: currentSize,
        selectedImage: item.image
    };

    // 填入商品基本資訊
    const imgEl = document.getElementById('variant-modal-img');
    const priceEl = document.getElementById('variant-modal-price');
    const origPriceEl = document.getElementById('variant-modal-orig-price');
    const titleEl = document.getElementById('variant-modal-title');

    if (imgEl) imgEl.src = item.image;
    if (priceEl) priceEl.textContent = product.price ?? item.price;
    if (origPriceEl) origPriceEl.textContent = (product.originalPrice ?? item.originalPrice) ? `NT $${product.originalPrice ?? item.originalPrice}` : '';
    if (titleEl) titleEl.textContent = product.title || item.title;

    renderVariantModalOptions();

    const backdrop = document.getElementById('variant-modal-backdrop');
    const modal = document.getElementById('variant-modal');
    if (!backdrop || !modal) return;

    backdrop.classList.remove('hidden');
    modal.classList.remove('pointer-events-none');
    setTimeout(() => {
        backdrop.classList.remove('opacity-0');
        modal.classList.remove('translate-y-full');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeVariantModal() {
    const backdrop = document.getElementById('variant-modal-backdrop');
    const modal = document.getElementById('variant-modal');
    if (!backdrop || !modal) return;

    modal.classList.add('translate-y-full', 'pointer-events-none');
    backdrop.classList.add('opacity-0');
    setTimeout(() => {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

// 渲染彈窗內的顏色與尺寸按鈕
function renderVariantModalOptions() {
    const { productData, selectedColor, selectedSize } = editingVariantState;
    if (!productData) return;

    const colorSection = document.getElementById('variant-modal-color-section');
    const colorsContainer = document.getElementById('variant-modal-colors');
    const colorNameEl = document.getElementById('variant-modal-color-name');

    const sizeSection = document.getElementById('variant-modal-size-section');
    const sizesContainer = document.getElementById('variant-modal-sizes');
    const sizeNameEl = document.getElementById('variant-modal-size-name');

    const selectedTextEl = document.getElementById('variant-modal-selected-text');

    // 1. 渲染顏色選項（支援 swatch 縮圖或純文字膠囊）
    const colors = Array.isArray(productData.colors) ? productData.colors : [];
    if (colors.length > 0 && colorSection && colorsContainer) {
        colorSection.classList.remove('hidden');
        if (colorNameEl) colorNameEl.textContent = selectedColor;

        colorsContainer.innerHTML = colors.map(c => {
            const isSelected = c.name === selectedColor;
            const thumb = c.swatch || (c.images && c.images[0]) || '';
            const escapedColor = c.name.replace(/'/g, "\\'");

            return `
                <button type="button" onclick="selectModalVariantColor('${escapedColor}')"
                    class="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition cursor-pointer ${
                        isSelected
                            ? 'border-black bg-black text-white font-bold'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400'
                    }">
                    ${thumb ? `<img src="${thumb}" alt="${c.name}" class="w-5 h-5 rounded object-cover flex-shrink-0">` : ''}
                    <span>${c.name}</span>
                </button>
            `;
        }).join('');
    } else if (colorSection) {
        colorSection.classList.add('hidden');
    }

    // 2. 渲染尺寸選項
    const sizes = Array.isArray(productData.sizes) ? productData.sizes : [];
    if (sizes.length > 0 && sizeSection && sizesContainer) {
        sizeSection.classList.remove('hidden');
        if (sizeNameEl) sizeNameEl.textContent = selectedSize;

        sizesContainer.innerHTML = sizes.map(sz => {
            const isSelected = sz === selectedSize;
            const escapedSize = String(sz).replace(/'/g, "\\'");
            return `
                <button type="button" onclick="selectModalVariantSize('${escapedSize}')"
                    class="py-2 rounded-lg border text-xs font-medium text-center transition cursor-pointer ${
                        isSelected
                            ? 'border-black bg-black text-white font-bold'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                    }">
                    ${sz}
                </button>
            `;
        }).join('');
    } else if (sizeSection) {
        sizeSection.classList.add('hidden');
    }

    // 更新「已選：顏色 / 尺寸」提示
    if (selectedTextEl) {
        const displayParts = [selectedColor, selectedSize].filter(Boolean);
        selectedTextEl.textContent = displayParts.join(' / ') || '-';
    }
}

// 點擊彈窗內的顏色按鈕：即時切換預覽圖片
function selectModalVariantColor(colorName) {
    editingVariantState.selectedColor = colorName;
    const colors = editingVariantState.productData?.colors || [];
    const colorObj = colors.find(c => c.name === colorName);

    if (colorObj) {
        const nextImg = (colorObj.images && colorObj.images[0]) || colorObj.swatch;
        if (nextImg) {
            editingVariantState.selectedImage = nextImg;
            const imgEl = document.getElementById('variant-modal-img');
            if (imgEl) imgEl.src = nextImg;
        }
    }
    renderVariantModalOptions();
}

// 點擊彈窗內的尺寸按鈕
function selectModalVariantSize(sizeName) {
    editingVariantState.selectedSize = sizeName;
    renderVariantModalOptions();
}

// 點擊「確認修改」：更新購物車資料（若同分頁已存在相同商品+相同新規格則自動合併數量）
function confirmVariantChange() {
    const { itemId, selectedColor, selectedSize, selectedImage } = editingVariantState;
    if (!itemId) return;

    const newVariantStr = [selectedColor, selectedSize].filter(Boolean).join(' / ');
    const tabKey = cartData.currentTab === 'handpicked' ? 'handpickedItems' : 'savedItems';
    const stores = cartData[tabKey];

    let targetStore = null;
    let targetItemIndex = -1;

    for (const store of stores) {
        const idx = store.items.findIndex(i => i.id === itemId);
        if (idx !== -1) {
            targetStore = store;
            targetItemIndex = idx;
            break;
        }
    }

    if (!targetStore || targetItemIndex === -1) {
        closeVariantModal();
        return;
    }

    const currentItem = targetStore.items[targetItemIndex];

    // 若規格完全沒變，直接關閉彈窗
    if (currentItem.variant === newVariantStr) {
        closeVariantModal();
        return;
    }

    // 檢查同一分頁是否已經有一模一樣「productId + 新規格」的項目
    let duplicateItem = null;
    for (const store of stores) {
        const found = store.items.find(
            i => i.id !== itemId &&
                 String(i.productId) === String(currentItem.productId) &&
                 i.variant === newVariantStr
        );
        if (found) {
            duplicateItem = found;
            break;
        }
    }

    if (duplicateItem) {
        // 合併數量並移除原本那筆
        duplicateItem.quantity = (Number(duplicateItem.quantity) || 1) + (Number(currentItem.quantity) || 1);
        duplicateItem.selected = duplicateItem.selected || currentItem.selected;
        targetStore.items.splice(targetItemIndex, 1);
        cartData[tabKey] = cartData[tabKey].filter(s => s.items.length > 0);
    } else {
        // 直接更新規格、色點、主圖
        currentItem.variant = newVariantStr;
        currentItem.variantColor = VARIANT_COLOR_HEX[selectedColor] || currentItem.variantColor || '#9ca3af';
        if (selectedImage) {
            currentItem.image = selectedImage;
        }
    }

    saveCartData(cartData);
    closeVariantModal();
    renderCart();

    // 若「AI 比一比」抽屜正開啟中，同步刷新其畫面
    const aiModal = document.getElementById('ai-compare-modal');
    if (aiModal && !aiModal.classList.contains('translate-y-full')) {
        renderAiCompareList();
    }

    showToast(`已更新為「${newVariantStr}」`, 'fa-circle-check', 'text-emerald-400');
}