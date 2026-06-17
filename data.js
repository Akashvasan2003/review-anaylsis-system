// ─── ReviewIQ Data Layer ───────────────────────────────────────────────────
// All dummy data used across the dashboard. No backend required.

const PLATFORMS = ['Amazon', 'Flipkart', 'Shopify', 'Google Reviews', 'Myntra', 'Instagram'];
const SENTIMENTS = ['Positive', 'Neutral', 'Negative'];
const RATINGS = [1, 2, 3, 4, 5];

const FIRST_NAMES = ['Kiran','Aarti','Shiv','Nikhil','Pooja','Rahul','Priya','Amit','Sneha','Vikram',
  'Meera','Arjun','Divya','Ravi','Ananya','Suresh','Kavita','Deepak','Nisha','Rohit',
  'Sonia','Arun','Swati','Manoj','Rekha','Sanjay','Preeti','Vivek','Asha','Gaurav'];
const LAST_INITIALS = ['L','R','D','T','S','M','K','P','V','G','B','C','J','N','A','H','F','W','Y','Z'];

const REVIEW_TEXTS = {
  Positive: [
    'Great product, delivery was fast and packaging secure.',
    'Absolutely love this! Exceeded my expectations completely.',
    'Very happy with the purchase. Will definitely buy again.',
    'Excellent quality and prompt delivery. Highly recommend.',
    'Best purchase I made this year. Outstanding value.',
    'Product is exactly as described. Super satisfied.',
    'Fast shipping and the item looks premium. Very pleased.',
    'Amazing experience from order to delivery. 5 stars.',
    'The quality is top-notch. Very sturdy and well-made.',
    'Loved it! My whole family is happy with this product.'
  ],
  Neutral: [
    'Product is fine, but delivery date changed last minute.',
    'Okay product for the price. Nothing extraordinary.',
    'The product arrived okay, but the labels were unclear.',
    'Decent quality. Could be better for the price point.',
    'It works as expected. Nothing to complain about really.',
    'Average product. Would consider alternatives next time.',
    'Packaging was simple. Product itself is acceptable.',
    'Good enough for casual use. Not premium but okay.',
    'Delivery was on time. Product meets basic expectations.',
    'Functional product. The color differs slightly from photos.'
  ],
  Negative: [
    'Wrong size received and return instructions were confusing.',
    'Product quality is poor. Disappointed with the purchase.',
    'Delivery was very late. Customer support was unhelpful.',
    'Item arrived damaged. The packaging was completely torn.',
    'Not as described. Looks cheap compared to product photos.',
    'Worst experience. Product stopped working after two days.',
    'Return process is a nightmare. Will not buy again.',
    'Very poor quality. Broke within a week of use.',
    'Received wrong item. Still waiting for replacement.',
    'Overpriced for the quality. Extremely disappointed.'
  ]
};

function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randomDate(daysBack) {
  const d = new Date();
  d.setDate(d.getDate() - randomInt(0, daysBack));
  return d.toISOString().split('T')[0];
}
function sentimentFromRating(r) {
  if (r >= 4) return 'Positive';
  if (r === 3) return 'Neutral';
  return 'Negative';
}
function starsHtml(r) {
  return '★'.repeat(r) + '☆'.repeat(5 - r);
}

// ── 100 Reviews ──────────────────────────────────────────────────────────────
const REVIEWS_DATA = (function () {
  const rows = [];
  for (let i = 1; i <= 100; i++) {
    const firstName = randomFrom(FIRST_NAMES);
    const lastInit  = randomFrom(LAST_INITIALS);
    const platform  = randomFrom(PLATFORMS);
    const rating    = randomFrom(RATINGS);
    const sentiment = sentimentFromRating(rating);
    rows.push({
      id       : i,
      name     : firstName + ' ' + lastInit + '.',
      initials : firstName[0] + lastInit,
      platform,
      rating,
      sentiment,
      text     : randomFrom(REVIEW_TEXTS[sentiment]),
      date     : randomDate(90)
    });
  }
  return rows;
})();

// ── 20 Products ──────────────────────────────────────────────────────────────
const PRODUCTS_DATA = [
  { id:1,  name:'ErgoMax Office Chair',       category:'Furniture',    rating:4.6, reviews:1240, complaints:38,  trend:'up'   },
  { id:2,  name:'CloudStep Running Shoes',     category:'Footwear',     rating:4.4, reviews:980,  complaints:52,  trend:'up'   },
  { id:3,  name:'NovaSkin Face Serum',         category:'Skincare',     rating:4.1, reviews:760,  complaints:91,  trend:'down' },
  { id:4,  name:'BrightLux LED Desk Lamp',     category:'Electronics',  rating:4.7, reviews:530,  complaints:14,  trend:'up'   },
  { id:5,  name:'AquaPure Water Bottle',       category:'Kitchen',      rating:3.9, reviews:870,  complaints:120, trend:'down' },
  { id:6,  name:'UrbanGrip Laptop Bag',        category:'Accessories',  rating:4.3, reviews:640,  complaints:43,  trend:'up'   },
  { id:7,  name:'SleepWell Memory Pillow',     category:'Bedding',      rating:4.5, reviews:1120, complaints:29,  trend:'up'   },
  { id:8,  name:'FlexFit Yoga Mat',            category:'Fitness',      rating:4.2, reviews:490,  complaints:67,  trend:'stable'},
  { id:9,  name:'PureBreeze Air Purifier',     category:'Appliances',   rating:3.7, reviews:320,  complaints:148, trend:'down' },
  { id:10, name:'QuickCharge Power Bank',      category:'Electronics',  rating:4.5, reviews:1450, complaints:55,  trend:'up'   },
  { id:11, name:'CozyWear Thermal Jacket',     category:'Clothing',     rating:4.3, reviews:710,  complaints:39,  trend:'up'   },
  { id:12, name:'SmartGrip Phone Stand',       category:'Accessories',  rating:4.0, reviews:380,  complaints:72,  trend:'stable'},
  { id:13, name:'GlowUp Vitamin Supplement',  category:'Health',       rating:3.8, reviews:560,  complaints:103, trend:'down' },
  { id:14, name:'SwiftBrew Coffee Maker',      category:'Kitchen',      rating:4.6, reviews:890,  complaints:21,  trend:'up'   },
  { id:15, name:'ActiveWear Sports Shorts',    category:'Clothing',     rating:4.1, reviews:430,  complaints:58,  trend:'stable'},
  { id:16, name:'EcoPack Storage Boxes',       category:'Home',         rating:4.4, reviews:320,  complaints:18,  trend:'up'   },
  { id:17, name:'SoundWave Bluetooth Speaker', category:'Electronics',  rating:4.7, reviews:1680, complaints:33,  trend:'up'   },
  { id:18, name:'ToneTight Resistance Bands',  category:'Fitness',      rating:4.2, reviews:275,  complaints:44,  trend:'stable'},
  { id:19, name:'ClearVision Screen Cleaner',  category:'Accessories',  rating:3.6, reviews:190,  complaints:87,  trend:'down' },
  { id:20, name:'ZenBreath Essential Oils',    category:'Wellness',     rating:4.0, reviews:340,  complaints:61,  trend:'stable'}
];

// ── 10 Competitors ────────────────────────────────────────────────────────────
const COMPETITORS_DATA = [
  { id:1,  name:'BrandX Pro',      rating:4.3, reviews:18400, sentiment:71, position:2, trend:'+5%'  },
  { id:2,  name:'ShopMart Elite',  rating:4.1, reviews:14200, sentiment:65, position:3, trend:'+2%'  },
  { id:3,  name:'QuickBuy Store',  rating:3.9, reviews:9800,  sentiment:58, position:4, trend:'-3%'  },
  { id:4,  name:'TrustDeals',      rating:4.5, reviews:22100, sentiment:78, position:1, trend:'+9%'  },
  { id:5,  name:'ValueMart',       rating:3.7, reviews:7600,  sentiment:52, position:5, trend:'-6%'  },
  { id:6,  name:'PremiumGoods',    rating:4.4, reviews:16900, sentiment:74, position:2, trend:'+4%'  },
  { id:7,  name:'SwiftShop',       rating:4.0, reviews:11300, sentiment:63, position:4, trend:'+1%'  },
  { id:8,  name:'MegaMart Online', rating:3.8, reviews:8400,  sentiment:55, position:6, trend:'-4%'  },
  { id:9,  name:'DirectBuy',       rating:4.2, reviews:13700, sentiment:69, position:3, trend:'+3%'  },
  { id:10, name:'TopChoice Store', rating:4.6, reviews:25600, sentiment:80, position:1, trend:'+11%' }
];

// ── Default 20 Tasks (used only if localStorage is empty) ────────────────────
const DEFAULT_TASKS = [
  { id:1,  title:'Respond to negative Amazon reviews',       priority:'High',   status:'Pending',     created:'2024-06-01' },
  { id:2,  title:'Review packaging complaints',              priority:'High',   status:'In Progress', created:'2024-06-02' },
  { id:3,  title:'Prepare monthly insights report',          priority:'Medium', status:'Pending',     created:'2024-06-03' },
  { id:4,  title:'Update FAQ documentation',                 priority:'Low',    status:'Completed',   created:'2024-06-04' },
  { id:5,  title:'Investigate late delivery complaints',     priority:'High',   status:'Pending',     created:'2024-06-05' },
  { id:6,  title:'Respond to Flipkart neutral reviews',      priority:'Medium', status:'In Progress', created:'2024-06-06' },
  { id:7,  title:'Audit product listing descriptions',       priority:'Medium', status:'Pending',     created:'2024-06-07' },
  { id:8,  title:'Schedule team review triage meeting',      priority:'Low',    status:'Completed',   created:'2024-06-08' },
  { id:9,  title:'Escalate refund pressure cases',           priority:'High',   status:'Pending',     created:'2024-06-09' },
  { id:10, title:'Update return policy page',                priority:'Medium', status:'In Progress', created:'2024-06-10' },
  { id:11, title:'Run sentiment analysis on May data',       priority:'Medium', status:'Completed',   created:'2024-06-11' },
  { id:12, title:'Fix wrong item delivery workflow',         priority:'High',   status:'Pending',     created:'2024-06-12' },
  { id:13, title:'Review competitor pricing strategy',       priority:'Low',    status:'Pending',     created:'2024-06-13' },
  { id:14, title:'Create Shopify review response templates', priority:'Medium', status:'In Progress', created:'2024-06-14' },
  { id:15, title:'Send weekly report to leadership',         priority:'High',   status:'Completed',   created:'2024-06-15' },
  { id:16, title:'Improve Google Reviews response rate',     priority:'Medium', status:'Pending',     created:'2024-06-16' },
  { id:17, title:'Resolve Instagram DM complaints',          priority:'Low',    status:'In Progress', created:'2024-06-17' },
  { id:18, title:'Benchmark against TrustDeals competitor',  priority:'Medium', status:'Pending',     created:'2024-06-18' },
  { id:19, title:'Test new packaging material samples',      priority:'High',   status:'In Progress', created:'2024-06-19' },
  { id:20, title:'Archive Q1 review data',                   priority:'Low',    status:'Completed',   created:'2024-06-20' }
];

// ── Sentiment monthly data ────────────────────────────────────────────────────
const SENTIMENT_MONTHLY = {
  labels   : ['Jan','Feb','Mar','Apr','May','Jun'],
  positive : [62, 65, 67, 66, 70, 68],
  neutral  : [22, 20, 19, 21, 18, 20],
  negative : [16, 15, 14, 13, 12, 12]
};

const TREND_MONTHLY = {
  labels : ['Jan','Feb','Mar','Apr','May','Jun'],
  volume : [1200, 1600, 1900, 1800, 2400, 2800]
};

const PLATFORM_STATS = [
  { name:'Amazon',        reviews:4820, rating:4.5, trend:'+14%', up:true  },
  { name:'Flipkart',      reviews:1280, rating:4.1, trend:'+9%',  up:true  },
  { name:'Shopify',       reviews:930,  rating:4.3, trend:'+11%', up:true  },
  { name:'Google Reviews',reviews:1540, rating:4.0, trend:'-2%',  up:false },
  { name:'Myntra',        reviews:520,  rating:4.2, trend:'+6%',  up:true  },
  { name:'Instagram',     reviews:368,  rating:4.0, trend:'+8%',  up:true  }
];

const TOP_KEYWORDS = [
  { word:'packaging',  count:342, sentiment:'Negative' },
  { word:'delivery',   count:423, sentiment:'Negative' },
  { word:'quality',    count:289, sentiment:'Positive' },
  { word:'fast',       count:218, sentiment:'Positive' },
  { word:'broken',     count:176, sentiment:'Negative' },
  { word:'excellent',  count:312, sentiment:'Positive' },
  { word:'return',     count:198, sentiment:'Negative' },
  { word:'love',       count:267, sentiment:'Positive' },
  { word:'wrong',      count:141, sentiment:'Negative' },
  { word:'great',      count:394, sentiment:'Positive' }
];
