const CATEGORIES = {
    all:         'Усі товари',
    clothes:     'Одяг',
    new:         'Новинки',
    hoodies:     'Худі',
    tshirts:     'Футболки',
    tops:        'Топи',
    dresses:     'Сукні',
    jeans:       'Джинси, джинсові штани',
    skirts:      'Спідниці',
    shorts:      'Шорти',
    bottoms:     'Низ (джинси, спідниці, шорти)',
    accessories: 'Аксесуари',
    shoes:       'Взуття'
};

const CATEGORY_GROUPS = {
    clothes: ['hoodies', 'tshirts', 'tops', 'dresses', 'jeans', 'skirts', 'shorts'],
    bottoms: ['jeans', 'skirts', 'shorts']
};

const SIZES_JEANS = ['32', '34', '36', '38', '40', '42', '44'];
const SIZES_CLOTHES = ['XS', 'S', 'M', 'L', 'XL'];
const SIZES_SHOES = ['36', '37', '38', '39', '40', '41'];
const SIZES_ONE = ['ONE SIZE'];

const SIZE_CHARTS = {
    jeans: {
        title: 'Джинси та штани',
        columns: ['Розмір', 'Обхват талії', 'Обхват стегон', 'Міжнародний'],
        rows: [
            { size: '32', waist: [58, 61], hips: [82, 85], intl: 'XXS' },
            { size: '34', waist: [62, 65], hips: [86, 89], intl: 'XS' },
            { size: '36', waist: [66, 69], hips: [90, 93], intl: 'S' },
            { size: '38', waist: [70, 73], hips: [94, 97], intl: 'M' },
            { size: '40', waist: [74, 77], hips: [98, 101], intl: 'L' },
            { size: '42', waist: [78, 81], hips: [102, 105], intl: 'XL' },
            { size: '44', waist: [82, 85], hips: [106, 109], intl: 'XXL' }
        ]
    },
    clothes: {
        title: 'Одяг',
        columns: ['Розмір', 'Обхват талії', 'Обхват стегон', 'Обхват грудей'],
        rows: [
            { size: 'XS', waist: [62, 65], hips: [86, 89], chest: [80, 83] },
            { size: 'S',  waist: [66, 69], hips: [90, 93], chest: [84, 87] },
            { size: 'M',  waist: [70, 73], hips: [94, 97], chest: [88, 91] },
            { size: 'L',  waist: [74, 77], hips: [98, 101], chest: [92, 95] },
            { size: 'XL', waist: [78, 81], hips: [102, 105], chest: [96, 99] }
        ]
    },
    shoes: {
        title: 'Взуття',
        columns: ['Розмір', 'Довжина стопи'],
        rows: [
            { size: '36', foot: 23 },
            { size: '37', foot: 23.5 },
            { size: '38', foot: 24.5 },
            { size: '39', foot: 25 },
            { size: '40', foot: 25.5 },
            { size: '41', foot: 26.5 }
        ]
    }
};

const PRODUCTS = [
    {
        id: 'flared-cross', name: 'Flared Jeans Black', category: 'jeans',
        price: 2199, color: 'чорний', sizes: SIZES_JEANS, soldOut: ['44'],
        short: 'Чорні джинси кльош з контрастною строчкою',
        details: {
            'Фасон': 'кльош',
            'Особливості': 'контрастна світла строчка, ефект потертості',
            'Тип застібки': 'ґудзик + блискавка',
            'Посадка': 'низька талія',
            'Шлевки для ременя': '☑',
            'Склад тканини': '75% бавовна, 23% поліестер, 2% еластан'
        },
        model: 'Модель має 36 розмір, її зріст 170 см',
        isNew: false, popularity: 100,
        image: 'img/products/jeans-flare-front-small.webp',
        gallery: ['img/products/jeans-flare-front.webp', 'img/products/jeans-flare-back.webp']
    },
    {
        id: 'baggy-y2k', name: 'Wide Jeans Stripe', category: 'jeans',
        price: 1999, color: 'чорний', sizes: SIZES_JEANS,
        short: 'Широкі джинси з лампасами у стилі 2000-х',
        details: { 'Фасон': 'wide leg', 'Посадка': 'середня талія', 'Особливості': 'сірі лампаси з боків', 'Склад тканини': '100% бавовна' },
        isNew: true, popularity: 90,
        image: 'img/products/jeans-wide-front-small.webp',
        gallery: ['img/products/jeans-wide-front.webp', 'img/products/jeans-wide-back.webp']
    },

    {
        id: 'hoodie-67', name: 'Zip Hoodie Iconic', category: 'hoodies',
        price: 2099, color: 'чорний', sizes: SIZES_CLOTHES, soldOut: ['XS'],
        short: 'Укорочене худі на блискавці з написом «Zero effort still iconic»',
        details: { 'Крій': 'укорочений', 'Тип застібки': 'блискавка', 'Особливості': 'великий принт спереду, капюшон', 'Склад тканини': '70% бавовна, 30% поліестер' },
        isNew: false, popularity: 75,
        image: 'img/products/zip-hoodie-black-front-small.webp',
        gallery: ['img/products/zip-hoodie-black-front.webp', 'img/products/zip-hoodie-black-back.webp']
    },
    {
        id: 'crewneck-basic', name: 'Zip Hoodie Fur', category: 'hoodies',
        price: 2299, color: 'білий', sizes: SIZES_CLOTHES,
        short: 'Біле худі на блискавці з хутром на капюшоні',
        details: { 'Крій': 'укорочений', 'Тип застібки': 'блискавка', 'Особливості': 'штучне хутро на капюшоні, каліграфічний принт', 'Склад тканини': '85% бавовна, 15% поліестер' },
        isNew: true, popularity: 55,
        image: 'img/products/zip-hoodie-white-front-small.webp',
        gallery: ['img/products/zip-hoodie-white-front.webp', 'img/products/zip-hoodie-white-back.webp']
    },

    {
        id: 'tee-six-seven', name: 'Tee ASAP', category: 'tshirts',
        price: 699, color: 'чорний', sizes: SIZES_CLOTHES,
        short: 'Чорна oversize футболка з принтом ASAP',
        details: { 'Крій': 'oversize', 'Склад тканини': '100% бавовна' },
        isNew: false, popularity: 85,
        image: 'img/products/tshirt-asap-front-small.webp',
        gallery: ['img/products/tshirt-asap-front.webp', 'img/products/tshirt-asap-back.webp']
    },
    {
        id: 'tee-cross', name: 'Longsleeve Celebrities', category: 'tshirts',
        price: 899, color: 'чорний', sizes: SIZES_CLOTHES,
        short: 'Чорний лонгслів з графічним каліграфічним принтом',
        details: { 'Крій': 'укорочений', 'Особливості': 'принт спереду та на рукаві, рукави-кльош', 'Склад тканини': '100% бавовна' },
        isNew: true, popularity: 78,
        image: 'img/products/longsleeve-celebrities-small.webp',
        gallery: ['img/products/longsleeve-celebrities.webp', 'img/products/longsleeve-black-1.webp']
    },

    {
        id: 'top-eyelet', name: 'Top Encoulage', category: 'tops',
        price: 899, color: 'світло-сірий', sizes: SIZES_CLOTHES,
        short: 'Топ з коміром-капюшоном і принтом',
        details: { 'Крій': 'приталений', 'Особливості': 'комір-капюшон на шнурку, принт спереду', 'Склад тканини': '95% бавовна, 5% еластан' },
        isNew: false, popularity: 72,
        image: 'img/products/top-white-front-small.webp',
        gallery: ['img/products/top-white-front.webp', 'img/products/top-white-back.webp']
    },
    {
        id: 'corset-top', name: 'Top Union Jack', category: 'tops',
        price: 1099, color: 'червоно-синій', sizes: SIZES_CLOTHES, soldOut: ['XL'],
        short: 'Топ на бретелях з британським прапором і заклепками',
        details: { 'Крій': 'приталений', 'Особливості': 'металеві заклепки, необроблений край', 'Склад тканини': '95% бавовна, 5% еластан' },
        isNew: true, popularity: 80,
        image: 'img/products/top-flag-front-small.webp',
        gallery: ['img/products/top-flag-front.webp', 'img/products/top-flag-back.webp']
    },

    {
        id: 'slip-dress', name: 'Slip Dress Night', category: 'dresses',
        price: 1699, color: 'чорний', sizes: SIZES_CLOTHES,
        short: 'Довга чорна сукня на тонких бретелях',
        details: { 'Довжина': 'максі', 'Особливості': 'тонкі бретелі', 'Склад тканини': '95% віскоза, 5% еластан' },
        isNew: false, popularity: 68,
        image: 'img/products/dress-black-1-small.webp',
        gallery: ['img/products/dress-black-1.webp', 'img/products/dress-black-2.webp']
    },

    {
        id: 'denim-maxi-skirt', name: 'Mini Skirt Studs', category: 'skirts',
        price: 1299, color: 'чорний', sizes: SIZES_CLOTHES,
        short: 'Чорна міні-спідниця з хрестами із заклепок',
        details: { 'Довжина': 'міні', 'Особливості': 'складки, хрести з металевих заклепок', 'Склад тканини': '65% поліестер, 35% віскоза' },
        isNew: false, popularity: 66,
        image: 'img/products/skirt-studs-small.webp',
        gallery: ['img/products/skirt-studs.webp', 'img/products/skirt-studs-blurry.webp']
    },
    {
        id: 'mini-cargo-skirt', name: 'Mini Skirt Camo', category: 'skirts',
        price: 1199, color: 'камуфляж', sizes: SIZES_CLOTHES,
        short: 'Камуфляжна міні-спідниця з ременями',
        details: { 'Довжина': 'міні', 'Особливості': 'складки, два ремені з люверсами', 'Склад тканини': '100% бавовна' },
        isNew: false, popularity: 58,
        image: 'img/products/skirt-camo-front-small.webp',
        gallery: ['img/products/skirt-camo-front.webp', 'img/products/skirt-camo-back.webp']
    },

    {
        id: 'denim-shorts', name: 'Denim Shorts Black', category: 'shorts',
        price: 999, color: 'чорний', sizes: SIZES_JEANS,
        short: 'Чорні джинсові шорти з ефектом потертості',
        details: { 'Посадка': 'низька талія', 'Довжина': 'міні', 'Склад тканини': '98% бавовна, 2% еластан' },
        isNew: false, popularity: 54,
        image: 'img/products/shorts-front-small.webp',
        gallery: ['img/products/shorts-front.webp', 'img/products/shorts-back.webp']
    },

    {
        id: 'bag-rings', name: 'Bag Rings', category: 'accessories',
        price: 1399, color: 'чорний', sizes: SIZES_ONE,
        short: 'Сумка-хобо з металевими кільцями на кишенях',
        details: {
            'Матеріал': 'екошкіра',
            'Особливості': 'дві накладні кишені з кільцями, заклепки на ручках',
            'Тип застібки': 'блискавка'
        },
        model: 'Універсальний розмір',
        isNew: true, popularity: 70,
        image: 'img/products/bag-2-small.webp',
        gallery: ['img/products/bag-2.webp', 'img/products/bag-1.webp']
    },

    {
        id: 'platform-boots', name: 'Platform Boots', category: 'shoes',
        price: 3299, color: 'чорний', sizes: SIZES_SHOES,
        short: 'Черевики на платформі з металевою фурнітурою',
        details: {
            'Матеріал верху': 'екошкіра',
            'Підошва': 'масивна платформа з металевою вставкою',
            'Тип застібки': 'шнурівка'
        },
        model: 'Розмір відповідає довжині стопи — див. size chart',
        isNew: true, popularity: 86,
        image: 'img/products/platforms-1-front-small.webp',
        gallery: ['img/products/platforms-1-front.webp', 'img/products/platforms-1-side.webp', 'img/products/platforms-1-back.webp']
    },
    {
        id: 'canvas-high-tops', name: 'Canvas High-Tops', category: 'shoes',
        price: 2299, color: 'чорний', sizes: SIZES_SHOES,
        short: 'Текстильні кеди на масивній підошві',
        details: {
            'Матеріал верху': 'текстиль з необробленими швами',
            'Підошва': 'гума, світлий носок',
            'Тип застібки': 'шнурівка',
            'Висота': 'вище щиколотки'
        },
        model: 'Розмір відповідає довжині стопи — див. size chart',
        isNew: false, popularity: 74,
        image: 'img/products/sneakers-1-side-small.webp',
        gallery: ['img/products/sneakers-1-side.webp', 'img/products/sneakers-1-front.webp', 'img/products/sneakers-1-back.webp']
    }
];

const DEFAULT_REVIEWS = {
    'flared-cross': [
        { id: 'r1', author: 'Антоніна', rating: 5, text: 'Давно шукала ідеальні клеш джинси, і ці — просто знахідка! На мої параметри (ОТ 65, ОБ 94) розмір 36 ідеально підійшов.', date: '2026-10-02', likes: 12, dislikes: 0 },
        { id: 'r2', author: 'Марія', rating: 4, text: 'Якість хороша, контрастна строчка виглядає круто. Трохи задовгі — довелося підшити.', date: '2026-10-18', likes: 5, dislikes: 1 }
    ]
};

const CITIES = {
    'Київ':             ['№1', '№314', '№323', '№456', '№12', '№87'],
    'Львів':            ['№1', '№5', '№22', '№41'],
    'Одеса':            ['№2', '№9', '№33', '№70'],
    'Дніпро':           ['№3', '№14', '№28'],
    'Харків':           ['№1', '№17', '№55', '№102'],
    'Запоріжжя':        ['№4', '№19'],
    'Вінниця':          ['№2', '№11', '№25'],
    'Полтава':          ['№1', '№8'],
    'Івано-Франківськ': ['№3', '№6'],
    'Чернігів':         ['№1', '№10']
};

const DELIVERY = {
    price: 80,
    freeFrom: 2000
};
