/* Catalogue produits — clés i18n + prix en MAD */
window.PRODUCTS = {
  poultry: [
    { id: "australorp_pair", price: 250, unit: "per_bird", category: "australorp", media: "australorp" },
    { id: "leghorn_pullet",  price: 220, unit: "per_bird", category: "leghorn",    media: "leghorn"   },
    { id: "amrock_trio",     price: 700, unit: "per_pack", category: "amrock",     media: "amrock"    },
    { id: "fayoumi",         price: 180, unit: "per_bird", category: "all",        media: "fayoumi"   }
  ],
  eggs: [
    { id: "australorp_eggs", price: 300, unit: "per_pack", category: "australorp", media: "egg-dark"  },
    { id: "leghorn_eggs",    price: 280, unit: "per_pack", category: "leghorn",    media: "egg-light" }
  ],
  feed: [
    { id: "layer_feed",   price: 450, unit: "per_kg", category: "feed", media: "feed-bag-1" },
    { id: "starter_mash", price: 420, unit: "per_kg", category: "feed", media: "feed-bag-2" }
  ],
  tools: [
    { id: "feeder",       price: 180, unit: "per_pack", category: "tools", media: "feeder"  },
    { id: "drinker",      price: 95,  unit: "per_pack", category: "tools", media: "drinker" },
    { id: "nesting",      price: 320, unit: "per_pack", category: "tools", media: "nest"    },
    { id: "starter_kit",  price: 850, unit: "per_pack", category: "tools", media: "kit"     }
  ]
};
