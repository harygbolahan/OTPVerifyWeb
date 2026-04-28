import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as Nigerian Naira currency with comma separators
 * @param {number} amount - The amount to format
 * @param {boolean} showDecimals - Whether to show decimal places (default: true)
 * @returns {string} Formatted currency string
 */
export function formatNaira(amount, showDecimals = true) {
  if (amount === null || amount === undefined) return '₦0.00';
  
  const formatted = new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
  
  return `₦${formatted}`;
}

/**
 * Alias for formatNaira - Format a number as currency
 * @param {number} amount - The amount to format
 * @param {boolean} showDecimals - Whether to show decimal places (default: true)
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, showDecimals = true) {
  return formatNaira(amount, showDecimals);
}

/**
 * Format a date string to a readable format
 * @param {string} dateString - The date string to format
 * @param {boolean} includeTime - Whether to include time (default: false)
 * @returns {string} Formatted date string
 */
export function formatDate(dateString, includeTime = false) {
  if (!dateString) return 'N/A';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid Date';
  
  if (includeTime) {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    }).format(date);
  }
  
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

/**
 * Map country names to ISO 3166-1 alpha-2 codes for flag display
 * @param {string} countryName - The country name to map
 * @returns {string} ISO 3166-1 alpha-2 country code (lowercase)
 */
export function getCountryCode(countryName) {
  const countryMap = {
    // Americas
    'united states': 'us',
    'usa': 'us',
    'united states (virtual)': 'us',
    'canada': 'ca',
    'mexico': 'mx',
    'brazil': 'br',
    'argentina': 'ar',
    'colombia': 'co',
    'peru': 'pe',
    'venezuela': 've',
    'chile': 'cl',
    'ecuador': 'ec',
    'bolivia': 'bo',
    'paraguay': 'py',
    'uruguay': 'uy',
    'guatemala': 'gt',
    'honduras': 'hn',
    'nicaragua': 'ni',
    'panama': 'pa',
    'haiti': 'ht',
    
    // Europe
    'united kingdom/england': 'gb',
    'united kingdom': 'gb',
    'england': 'gb',
    'germany': 'de',
    'france': 'fr',
    'italy': 'it',
    'spain': 'es',
    'poland': 'pl',
    'ukraine': 'ua',
    'romania': 'ro',
    'netherlands': 'nl',
    'belgium': 'be',
    'czechia': 'cz',
    'czech republic': 'cz',
    'greece': 'gr',
    'portugal': 'pt',
    'sweden': 'se',
    'hungary': 'hu',
    'austria': 'at',
    'serbia': 'rs',
    'switzerland': 'ch',
    'bulgaria': 'bg',
    'denmark': 'dk',
    'finland': 'fi',
    'slovakia': 'sk',
    'norway': 'no',
    'ireland': 'ie',
    'croatia': 'hr',
    'moldova': 'md',
    'bosnia and herzegovina': 'ba',
    'albania': 'al',
    'lithuania': 'lt',
    'slovenia': 'si',
    'latvia': 'lv',
    'estonia': 'ee',
    'luxembourg': 'lu',
    'belarus': 'by',
    'cyprus': 'cy',
    'russia': 'ru',
    'russian federation': 'ru',
    
    // Asia
    'china': 'cn',
    'india': 'in',
    'indonesia': 'id',
    'pakistan': 'pk',
    'bangladesh': 'bd',
    'japan': 'jp',
    'philippines': 'ph',
    'vietnam': 'vn',
    'turkey': 'tr',
    'iran': 'ir',
    'thailand': 'th',
    'myanmar': 'mm',
    'south korea': 'kr',
    'iraq': 'iq',
    'afghanistan': 'af',
    'saudi arabia': 'sa',
    'uzbekistan': 'uz',
    'malaysia': 'my',
    'nepal': 'np',
    'yemen': 'ye',
    'north korea': 'kp',
    'sri lanka': 'lk',
    'cambodia': 'kh',
    'jordan': 'jo',
    'azerbaijan': 'az',
    'united arab emirates': 'ae',
    'tajikistan': 'tj',
    'israel': 'il',
    'laos': 'la',
    'lebanon': 'lb',
    'kyrgyzstan': 'kg',
    'turkmenistan': 'tm',
    'singapore': 'sg',
    'oman': 'om',
    'kuwait': 'kw',
    'georgia': 'ge',
    'mongolia': 'mn',
    'armenia': 'am',
    'qatar': 'qa',
    'bahrain': 'bh',
    'taiwan': 'tw',
    'taiwan, province of china': 'tw',
    'hong kong': 'hk',
    'macao': 'mo',
    
    // Africa
    'nigeria': 'ng',
    'ethiopia': 'et',
    'egypt': 'eg',
    'congo': 'cd',
    'democratic republic of the congo': 'cd',
    'tanzania': 'tz',
    'south africa': 'za',
    'kenya': 'ke',
    'uganda': 'ug',
    'algeria': 'dz',
    'sudan': 'sd',
    'morocco': 'ma',
    'angola': 'ao',
    'mozambique': 'mz',
    'ghana': 'gh',
    'madagascar': 'mg',
    'cameroon': 'cm',
    "côte d'ivoire": 'ci',
    'ivory coast': 'ci',
    'niger': 'ne',
    'burkina faso': 'bf',
    'mali': 'ml',
    'malawi': 'mw',
    'zambia': 'zm',
    'senegal': 'sn',
    'somalia': 'so',
    'chad': 'td',
    'zimbabwe': 'zw',
    'guinea': 'gn',
    'rwanda': 'rw',
    'benin': 'bj',
    'tunisia': 'tn',
    'burundi': 'bi',
    'south sudan': 'ss',
    'togo': 'tg',
    'sierra leone': 'sl',
    'libya': 'ly',
    'liberia': 'lr',
    'mauritania': 'mr',
    'central african republic': 'cf',
    'eritrea': 'er',
    'gambia': 'gm',
    'botswana': 'bw',
    'namibia': 'na',
    'gabon': 'ga',
    'lesotho': 'ls',
    'guinea-bissau': 'gw',
    'equatorial guinea': 'gq',
    'mauritius': 'mu',
    'swaziland': 'sz',
    'eswatini': 'sz',
    'djibouti': 'dj',
    
    // Oceania
    'australia': 'au',
    'australia (virtual)': 'au',
    'papua new guinea': 'pg',
    'new zealand': 'nz',
    'fiji': 'fj',
    'solomon islands': 'sb',
    'micronesia': 'fm',
    'vanuatu': 'vu',
    'samoa': 'ws',
    'kiribati': 'ki',
    'tonga': 'to',
    'palau': 'pw',
    
    // Central Asia
    'kazakhstan': 'kz',
  };
  
  const normalized = countryName.toLowerCase().trim();
  return countryMap[normalized] || null;
}

/**
 * Get service logo URL from various CDN sources
 * @param {string} serviceName - The service name
 * @returns {string|null} Logo URL or null if not available
 */
export function getServiceLogoUrl(serviceName) {
  // Handle non-string or null/undefined values
  if (!serviceName || typeof serviceName !== 'string') {
    return null;
  }
  
  const normalized = serviceName.toLowerCase().trim();
  
  // Map service names to their common identifiers for logo CDNs
  const serviceIdentifiers = {
    // Social Media
    'whatsapp': 'whatsapp',
    'telegram': 'telegram',
    'instagram': 'instagram',
    'facebook': 'facebook',
    'twitter': 'twitter',
    'snapchat': 'snapchat',
    'tiktok': 'tiktok',
    'discord': 'discord',
    'reddit': 'reddit',
    'linkedin': 'linkedin',
    'vkontakte': 'vk',
    'wechat': 'wechat',
    'line messenger': 'line',
    'kakaotalk': 'kakaotalk',
    'viber': 'viber',
    'signal': 'signal',
    'threema': 'threema',
    'skype': 'skype',
    'twitch': 'twitch',
    'youtube': 'youtube',
    'ok': 'odnoklassniki',
    'icq': 'icq',
    
    // Google Services
    'google,youtube,gmail': 'google',
    'google': 'google',
    'gmail': 'gmail',
    'google voice': 'google',
    'google play': 'googleplay',
    
    // Microsoft
    'microsoft': 'microsoft',
    'microsoft office 365 business / microsoft product': 'microsoftoffice',
    'outlook': 'microsoftoutlook',
    
    // Dating Apps
    'tinder': 'tinder',
    'bumble': 'bumble',
    'badoo': 'badoo',
    'hinge': 'hinge',
    'okcupid': 'okcupid',
    'match': 'match',
    'grindr': 'grindr',
    'mamba': 'mamba',
    
    // E-commerce
    'amazon': 'amazon',
    'amazon / amazon web services': 'amazon',
    'ebay': 'ebay',
    'alibaba': 'alibaba',
    'shopee': 'shopee',
    'lazada': 'lazada',
    'taobao/淘宝': 'taobao',
    'shein': 'shein',
    'walmart': 'walmart',
    'target': 'target',
    'etsy': 'etsy',
    'flipkart': 'flipkart',
    'mercari': 'mercari',
    'olx': 'olx',
    'wildberries': 'wildberries',
    
    // Ride Sharing & Delivery
    'uber': 'uber',
    'lyft': 'lyft',
    'bolt': 'bolt',
    'grab': 'grab',
    'gojek': 'gojek',
    'careem': 'careem',
    'didi': 'didi',
    'doordash': 'doordash',
    'grubhub': 'grubhub',
    'deliveroo': 'deliveroo',
    'instacart': 'instacart',
    'blablacar': 'blablacar',
    
    // Payment & Finance
    'paypal': 'paypal',
    'venmo': 'venmo',
    'cash app': 'cashapp',
    'stripe': 'stripe',
    'square': 'square',
    'revolut': 'revolut',
    'chime': 'chime',
    'coinbase': 'coinbase',
    'binance': 'binance',
    'gcash': 'gcash',
    'paytm': 'paytm',
    'alipay': 'alipay',
    
    // Gaming
    'steam': 'steam',
    'battle.net / blizzard': 'blizzard',
    'blizzard/battle.net/暴雪': 'blizzard',
    'epic games': 'epicgames',
    'roblox': 'roblox',
    'pubg': 'pubg',
    'league of legends': 'leagueoflegends',
    'dota': 'dota2',
    
    // Email & Communication
    'yahoo': 'yahoo',
    'aol': 'aol',
    'mail.ru': 'mailru',
    'protonmail': 'protonmail',
    'yandex': 'yandex',
    'zoho': 'zoho',
    'rambler': 'rambler',
    
    // Streaming
    'netflix': 'netflix',
    'spotify': 'spotify',
    'apple': 'apple',
    'hulu': 'hulu',
    
    // Food Delivery
    'dominos pizza': 'dominos',
    'pizza hut': 'pizzahut',
    'kfc': 'kfc',
    'mcdonalds': 'mcdonalds',
    'starbucks': 'starbucks',
    'subway': 'subway',
    'chipotle': 'chipotle',
    
    // Travel & Booking
    'airbnb': 'airbnb',
    'booking.com': 'booking',
    'expedia': 'expedia',
    'agoda': 'agoda',
    'trip.com': 'trip',
    
    // Other Popular Services
    'naver': 'naver',
    'baidu': 'baidu',
    'bing': 'bing',
    'craigslist': 'craigslist',
    'indeed': 'indeed',
    'upwork': 'upwork',
    'fiverr': 'fiverr',
    'freelancer': 'freelancer',
    'skout': 'skout',
    'truecaller': 'truecaller',
    'weibo/微博': 'weibo',
    'tantan/探探': 'tantan',
    'zalo': 'zalo',
    'imo': 'imo',
    'botim': 'botim',
  };
  
  // Check for exact match
  let identifier = serviceIdentifiers[normalized];
  
  // Check for partial matches if no exact match
  if (!identifier) {
    for (const [key, value] of Object.entries(serviceIdentifiers)) {
      if (normalized.includes(key) || key.includes(normalized)) {
        identifier = value;
        break;
      }
    }
  }
  
  // Return logo URL from simpleicons CDN if identifier found
  if (identifier) {
    return `https://cdn.simpleicons.org/${identifier}`;
  }
  
  return null;
}

/**
 * Get service icon configuration (color and icon name) - fallback when logo not available
 * @param {string} serviceName - The service name
 * @returns {object} Object with color and iconName properties
 */
export function getServiceIcon(serviceName) {
  const normalized = serviceName.toLowerCase().trim();
  
  // Map of service names to their brand colors
  const colorMap = {
    'whatsapp': '#25D366',
    'telegram': '#0088cc',
    'instagram': '#E4405F',
    'facebook': '#1877F2',
    'twitter': '#1DA1F2',
    'snapchat': '#FFFC00',
    'tiktok': '#000000',
    'discord': '#5865F2',
    'google,youtube,gmail': '#4285F4',
    'google': '#4285F4',
    'amazon': '#FF9900',
    'netflix': '#E50914',
    'spotify': '#1DB954',
    'uber': '#000000',
    'paypal': '#00457C',
    'steam': '#171A21',
  };
  
  // Check for color
  let color = colorMap[normalized] || '#8942FE';
  
  // Check for partial matches
  if (color === '#8942FE') {
    for (const [key, value] of Object.entries(colorMap)) {
      if (normalized.includes(key) || key.includes(normalized)) {
        color = value;
        break;
      }
    }
  }
  
  return { color, icon: 'Globe' };
}
