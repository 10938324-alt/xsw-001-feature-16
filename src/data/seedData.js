export const seedVillagers = [
  {
    id: 'v-chen',
    name: '陈大姐',
    village: '柳湾村',
    phone: '138-1024-5621',
    successCount: 12
  },
  {
    id: 'v-li',
    name: '李师傅',
    village: '石桥村',
    phone: '136-7751-2409',
    successCount: 9
  },
  {
    id: 'v-wang',
    name: '王婶',
    village: '荷塘村',
    phone: '139-3320-6678',
    successCount: 7
  },
  {
    id: 'v-zhao',
    name: '赵叔',
    village: '青禾村',
    phone: '137-8812-3388',
    successCount: 5
  }
]

export const seedItems = [
  {
    id: 'item-hoe',
    ownerId: 'v-li',
    name: '九成新锄头两把',
    category: '农具',
    condition: '较新',
    exchangeType: '物物交换',
    expected: '想换一个喷壶或几斤菜籽',
    contact: '李师傅 136-7751-2409',
    village: '石桥村',
    status: '已换出',
    description: '春耕时多买了两把，木柄结实，铁头无松动。',
    photo:
      'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-05-28',
    tradedAt: '2026-06-02',
    tradedWith: 'v-zhao',
    snapshot: {
      name: '九成新锄头两把',
      category: '农具',
      condition: '较新',
      description: '春耕时多买了两把，木柄结实，铁头无松动。',
      photo:
        'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-chair',
    ownerId: 'v-chen',
    name: '老榆木靠背椅',
    category: '家具',
    condition: '有磨损',
    exchangeType: '现金',
    expected: '80元，可小刀',
    contact: '陈大姐 138-1024-5621',
    village: '柳湾村',
    status: '已换出',
    description: '家里腾屋子，椅面稳当，有几处旧漆痕迹。',
    photo:
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-06-01',
    tradedAt: '2026-06-03',
    tradedWith: 'v-wang',
    snapshot: {
      name: '老榆木靠背椅',
      category: '家具',
      condition: '有磨损',
      description: '家里腾屋子，椅面稳当，有几处旧漆痕迹。',
      photo:
        'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-kettle',
    ownerId: 'v-wang',
    name: '小电热水壶',
    category: '电器',
    condition: '较新',
    exchangeType: '免费赠送',
    expected: '自取即可',
    contact: '王婶 139-3320-6678',
    village: '荷塘村',
    status: '已换出',
    description: '容量1.5L，烧水正常，适合临时屋或摊位用。',
    photo:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-05-21',
    tradedAt: '2026-05-22',
    tradedWith: 'v-chen',
    snapshot: {
      name: '小电热水壶',
      category: '电器',
      condition: '较新',
      description: '容量1.5L，烧水正常，适合临时屋或摊位用。',
      photo:
        'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-toy',
    ownerId: 'v-zhao',
    name: '儿童木头积木一箱',
    category: '其他',
    condition: '较新',
    exchangeType: '物物交换',
    expected: '换儿童绘本或铅笔',
    contact: '赵叔 137-8812-3388',
    village: '青禾村',
    status: '可交换',
    description: '孩子长大不用了，块数齐，箱子边角有一点磕碰。',
    photo:
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-06-04'
  },
  {
    id: 'item-plow',
    ownerId: 'v-li',
    name: '手摇式犁耙一套',
    category: '农具',
    condition: '有磨损',
    exchangeType: '物物交换',
    expected: '换两袋大米或者一口铁锅',
    contact: '李师傅 136-7751-2409',
    village: '石桥村',
    status: '已换出',
    description: '祖传下来的老犁耙，木质部分有蛀痕但不影响使用。',
    photo:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80',
    createdAt: '2025-11-15',
    tradedAt: '2025-11-28',
    tradedWith: 'v-wang',
    snapshot: {
      name: '手摇式犁耙一套',
      category: '农具',
      condition: '有磨损',
      description: '祖传下来的老犁耙，木质部分有蛀痕但不影响使用。',
      photo:
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-seeds',
    ownerId: 'v-chen',
    name: '自留黄瓜籽半斤',
    category: '其他',
    condition: '全新',
    exchangeType: '免费赠送',
    expected: '需要的村民自取',
    contact: '陈大姐 138-1024-5621',
    village: '柳湾村',
    status: '已换出',
    description: '去年自己留的黄瓜种子，发芽率很高，已经用不完了。',
    photo:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-03-10',
    tradedAt: '2026-03-15',
    tradedWith: 'v-zhao',
    snapshot: {
      name: '自留黄瓜籽半斤',
      category: '其他',
      condition: '全新',
      description: '去年自己留的黄瓜种子，发芽率很高，已经用不完了。',
      photo:
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-blanket',
    ownerId: 'v-wang',
    name: '手工棉絮被一床',
    category: '衣物',
    condition: '较新',
    exchangeType: '物物交换',
    expected: '想换一个落地电风扇',
    contact: '王婶 139-3320-6678',
    village: '荷塘村',
    status: '已换出',
    description: '女儿去年做的，八斤重的棉絮，盖了两三次就闲置了。',
    photo:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80',
    createdAt: '2025-09-20',
    tradedAt: '2025-10-05',
    tradedWith: 'v-chen',
    snapshot: {
      name: '手工棉絮被一床',
      category: '衣物',
      condition: '较新',
      description: '女儿去年做的，八斤重的棉絮，盖了两三次就闲置了。',
      photo:
        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-fan',
    ownerId: 'v-zhao',
    name: '老式落地电风扇',
    category: '电器',
    condition: '有磨损',
    exchangeType: '现金',
    expected: '50元',
    contact: '赵叔 137-8812-3388',
    village: '青禾村',
    status: '已换出',
    description: '老式的落地扇，风力很大，外壳有点发黄。',
    photo:
      'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80',
    createdAt: '2025-08-01',
    tradedAt: '2025-08-12',
    tradedWith: 'v-li',
    snapshot: {
      name: '老式落地电风扇',
      category: '电器',
      condition: '有磨损',
      description: '老式的落地扇，风力很大，外壳有点发黄。',
      photo:
        'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-basket',
    ownerId: 'v-chen',
    name: '手工竹编菜篮三只',
    category: '其他',
    condition: '全新',
    exchangeType: '物物交换',
    expected: '换半斤茶叶或者一斤白糖',
    contact: '陈大姐 138-1024-5621',
    village: '柳湾村',
    status: '已换出',
    description: '自己编的竹篮子，买菜赶集都能用，结实耐用。',
    photo:
      'https://images.unsplash.com/photo-1595341525347-6c94cd9b5dd5?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-04-18',
    tradedAt: '2026-04-25',
    tradedWith: 'v-li',
    snapshot: {
      name: '手工竹编菜篮三只',
      category: '其他',
      condition: '全新',
      description: '自己编的竹篮子，买菜赶集都能用，结实耐用。',
      photo:
        'https://images.unsplash.com/photo-1595341525347-6c94cd9b5dd5?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-table',
    ownerId: 'v-li',
    name: '实木方桌一张',
    category: '家具',
    condition: '较新',
    exchangeType: '现金',
    expected: '150元',
    contact: '李师傅 136-7751-2409',
    village: '石桥村',
    status: '已换出',
    description: '老房子装修换下来的，桌子腿很稳，桌面有轻微划痕。',
    photo:
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=80',
    createdAt: '2026-02-08',
    tradedAt: '2026-02-20',
    tradedWith: 'v-zhao',
    snapshot: {
      name: '实木方桌一张',
      category: '家具',
      condition: '较新',
      description: '老房子装修换下来的，桌子腿很稳，桌面有轻微划痕。',
      photo:
        'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=80'
    }
  },
  {
    id: 'item-rice',
    ownerId: 'v-zhao',
    name: '自家新米二十斤',
    category: '其他',
    condition: '全新',
    exchangeType: '物物交换',
    expected: '换十斤面粉或者一桶菜籽油',
    contact: '赵叔 137-8812-3388',
    village: '青禾村',
    status: '已换出',
    description: '今年刚打下来的新米，香糯可口，不抛光不打蜡。',
    photo:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80',
    createdAt: '2025-12-01',
    tradedAt: '2025-12-10',
    tradedWith: 'v-wang',
    snapshot: {
      name: '自家新米二十斤',
      category: '其他',
      condition: '全新',
      description: '今年刚打下来的新米，香糯可口，不抛光不打蜡。',
      photo:
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80'
    }
  }
]

export const seedReviews = [
  {
    id: 'r-1',
    itemId: 'item-kettle',
    fromVillagerId: 'v-chen',
    toVillagerId: 'v-wang',
    rating: 5,
    content: '东西干净，王婶说话也实在。',
    createdAt: '2026-05-22',
    snapshot: {
      rating: 5,
      content: '东西干净，王婶说话也实在。'
    },
    appealed: false
  },
  {
    id: 'r-2',
    itemId: 'item-chair',
    fromVillagerId: 'v-wang',
    toVillagerId: 'v-chen',
    rating: 4,
    content: '椅子结实，取货方便。',
    createdAt: '2026-06-03',
    snapshot: {
      rating: 4,
      content: '椅子结实，取货方便。'
    },
    appealed: false
  },
  {
    id: 'r-3',
    itemId: 'item-hoe',
    fromVillagerId: 'v-zhao',
    toVillagerId: 'v-li',
    rating: 5,
    content: '李师傅讲得清楚，农具保养得好。',
    createdAt: '2026-06-02',
    snapshot: {
      rating: 5,
      content: '李师傅讲得清楚，农具保养得好。'
    },
    appealed: false
  },
  {
    id: 'r-4',
    itemId: 'item-plow',
    fromVillagerId: 'v-wang',
    toVillagerId: 'v-li',
    rating: 4,
    content: '老东西就是耐用，就是有点重。',
    createdAt: '2025-11-29',
    snapshot: {
      rating: 4,
      content: '老东西就是耐用，就是有点重。'
    },
    appealed: false
  },
  {
    id: 'r-5',
    itemId: 'item-seeds',
    fromVillagerId: 'v-zhao',
    toVillagerId: 'v-chen',
    rating: 5,
    content: '种子发芽率很高，陈大姐还教我怎么种。',
    createdAt: '2026-03-18',
    snapshot: {
      rating: 5,
      content: '种子发芽率很高，陈大姐还教我怎么种。'
    },
    appealed: false
  },
  {
    id: 'r-6',
    itemId: 'item-blanket',
    fromVillagerId: 'v-chen',
    toVillagerId: 'v-wang',
    rating: 5,
    content: '被子很暖和，王婶女儿手真巧。',
    createdAt: '2025-10-08',
    snapshot: {
      rating: 5,
      content: '被子很暖和，王婶女儿手真巧。'
    },
    appealed: false
  },
  {
    id: 'r-7',
    itemId: 'item-fan',
    fromVillagerId: 'v-li',
    toVillagerId: 'v-zhao',
    rating: 3,
    content: '风扇能用，就是噪音有点大。',
    createdAt: '2025-08-15',
    snapshot: {
      rating: 3,
      content: '风扇能用，就是噪音有点大。'
    },
    appealed: true,
    appealNote: '评价已申诉，经核实风扇噪音属正常老旧电器现象，原评价保留。'
  },
  {
    id: 'r-8',
    itemId: 'item-basket',
    fromVillagerId: 'v-li',
    toVillagerId: 'v-chen',
    rating: 5,
    content: '竹篮子编得好，用着顺手。',
    createdAt: '2026-04-26',
    snapshot: {
      rating: 5,
      content: '竹篮子编得好，用着顺手。'
    },
    appealed: false
  },
  {
    id: 'r-9',
    itemId: 'item-table',
    fromVillagerId: 'v-zhao',
    toVillagerId: 'v-li',
    rating: 4,
    content: '桌子很结实，搬回家费了点劲。',
    createdAt: '2026-02-22',
    snapshot: {
      rating: 4,
      content: '桌子很结实，搬回家费了点劲。'
    },
    appealed: false
  },
  {
    id: 'r-10',
    itemId: 'item-rice',
    fromVillagerId: 'v-wang',
    toVillagerId: 'v-zhao',
    rating: 5,
    content: '新米很香，煮出来的饭好吃。',
    createdAt: '2025-12-12',
    snapshot: {
      rating: 5,
      content: '新米很香，煮出来的饭好吃。'
    },
    appealed: false
  }
]
