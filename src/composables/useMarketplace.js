import { computed, ref, watch } from 'vue'
import { seedItems, seedReviews, seedVillagers } from '../data/seedData'
import { loadState, saveState } from '../services/storage'
import { CATEGORIES } from '../constants/options'

const initialState = loadState({
  items: seedItems,
  villagers: seedVillagers,
  reviews: seedReviews
})

export function useMarketplace() {
  const items = ref(initialState.items)
  const villagers = ref(initialState.villagers)
  const reviews = ref(initialState.reviews)

  watch(
    [items, villagers, reviews],
    () => {
      saveState({
        items: items.value,
        villagers: villagers.value,
        reviews: reviews.value
      })
    },
    { deep: true }
  )

  const completedItems = computed(() => items.value.filter((item) => item.status === '已换出'))

  const marketStats = computed(() => ({
    listed: items.value.length,
    available: items.value.filter((item) => item.status === '可交换').length,
    completed: completedItems.value.length,
    reviewCount: reviews.value.length
  }))

  const leaderboard = computed(() => {
    return villagers.value
      .map((villager) => {
        const receivedReviews = reviews.value.filter((review) => review.toVillagerId === villager.id)
        const averageRating = average(receivedReviews.map((review) => getEffectiveRating(review)))
        const goodRate =
          receivedReviews.length === 0
            ? 0
            : receivedReviews.filter((review) => getEffectiveRating(review) >= 4).length /
              receivedReviews.length
        const score = villager.successCount * 10 + goodRate * 20 + averageRating * 4

        return {
          ...villager,
          averageRating,
          goodRate,
          score
        }
      })
      .sort((a, b) => b.score - a.score)
  })

  const availableYears = computed(() => {
    const years = new Set()
    items.value.forEach((item) => {
      if (item.tradedAt) {
        years.add(item.tradedAt.slice(0, 4))
      }
    })
    return Array.from(years).sort((a, b) => Number(b) - Number(a))
  })

  const availableCategories = computed(() => ['全部', ...CATEGORIES])

  function addItem(payload) {
    const owner = villagers.value.find((villager) => villager.id === payload.ownerId)
    const created = {
      ...payload,
      id: `item-${crypto.randomUUID()}`,
      village: owner?.village ?? payload.village,
      status: '可交换',
      createdAt: new Date().toISOString().slice(0, 10)
    }

    items.value = [created, ...items.value]
    return created
  }

  function updateItemStatus(itemId, status, partnerId = null) {
    items.value = items.value.map((item) => {
      if (item.id !== itemId) return item

      const wasNotTraded = item.status !== '已换出'
      const isNowTraded = status === '已换出'

      if (wasNotTraded && isNowTraded) {
        incrementSuccess(item.ownerId)
        return {
          ...item,
          status,
          tradedAt: new Date().toISOString().slice(0, 10),
          tradedWith: partnerId,
          snapshot: {
            name: item.name,
            category: item.category,
            condition: item.condition,
            description: item.description,
            photo: item.photo
          }
        }
      }

      return { ...item, status }
    })
  }

  function addReview(payload) {
    const item = items.value.find((candidate) => candidate.id === payload.itemId)
    if (!item) return

    const reviewData = {
      ...payload,
      id: `review-${crypto.randomUUID()}`,
      toVillagerId: item.ownerId,
      createdAt: new Date().toISOString().slice(0, 10),
      snapshot: {
        rating: payload.rating,
        content: payload.content
      },
      appealed: false
    }

    reviews.value = [reviewData, ...reviews.value]
  }

  function getOwner(ownerId) {
    return villagers.value.find((villager) => villager.id === ownerId)
  }

  function getItemAverageRating(itemId) {
    return average(
      reviews.value.filter((review) => review.itemId === itemId).map((review) => getEffectiveRating(review))
    )
  }

  function getEffectiveRating(review) {
    return review.snapshot ? review.snapshot.rating : review.rating
  }

  function getEffectiveReviewContent(review) {
    return review.snapshot ? review.snapshot.content : review.content
  }

  function getEffectiveItemData(item) {
    return item.snapshot
      ? {
          name: item.snapshot.name,
          category: item.snapshot.category,
          condition: item.snapshot.condition,
          description: item.snapshot.description,
          photo: item.snapshot.photo
        }
      : {
          name: item.name,
          category: item.category,
          condition: item.condition,
          description: item.description,
          photo: item.photo
        }
  }

  function maskPhone(phone) {
    if (!phone) return ''
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.length < 7) return phone
    return phone.replace(/(\d{3})[-]?\d{4}[-]?(\d{4})/, '$1-****-$2')
  }

  function maskName(name) {
    if (!name) return ''
    if (name.length <= 1) return name
    if (name.length === 2) return name[0] + '*'
    return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1]
  }

  function shouldMaskContact(viewerVillagerId, targetVillagerId, isAdminView = false) {
    if (isAdminView) return false
    if (!viewerVillagerId) return true
    return viewerVillagerId !== targetVillagerId
  }

  function getVillagerSwapHistory(villagerId, filters = {}) {
    const { year = '全部', category = '全部' } = filters
    const history = []

    const tradedAsOwner = items.value.filter(
      (item) =>
        item.ownerId === villagerId &&
        item.status === '已换出' &&
        item.tradedAt &&
        (year === '全部' || item.tradedAt.startsWith(year))
    )

    tradedAsOwner.forEach((item) => {
      const effectiveData = getEffectiveItemData(item)
      if (category !== '全部' && effectiveData.category !== category) return

      const partnerId = item.tradedWith
      const partner = partnerId ? getOwner(partnerId) : null
      const review = reviews.value.find(
        (r) => r.itemId === item.id && r.fromVillagerId === partnerId && r.toVillagerId === villagerId
      )
      const reviewGiven = reviews.value.find(
        (r) => r.itemId === item.id && r.fromVillagerId === villagerId && r.toVillagerId === partnerId
      )

      history.push({
        id: `trade-${item.id}`,
        itemId: item.id,
        role: '发布者',
        tradedAt: item.tradedAt,
        item: {
          id: item.id,
          ...effectiveData,
          exchangeType: item.exchangeType,
          expected: item.expected
        },
        partner: partner
          ? {
              id: partner.id,
              name: partner.name,
              phone: partner.phone,
              village: partner.village
            }
          : null,
        receivedReview: review
          ? {
              rating: getEffectiveRating(review),
              content: getEffectiveReviewContent(review),
              createdAt: review.createdAt,
              appealed: review.appealed,
              appealNote: review.appealNote
            }
          : null,
        givenReview: reviewGiven
          ? {
              rating: getEffectiveRating(reviewGiven),
              content: getEffectiveReviewContent(reviewGiven),
              createdAt: reviewGiven.createdAt
            }
          : null
      })
    })

    const tradedAsPartner = items.value.filter(
      (item) =>
        item.tradedWith === villagerId &&
        item.status === '已换出' &&
        item.tradedAt &&
        (year === '全部' || item.tradedAt.startsWith(year))
    )

    tradedAsPartner.forEach((item) => {
      const effectiveData = getEffectiveItemData(item)
      if (category !== '全部' && effectiveData.category !== category) return

      const owner = getOwner(item.ownerId)
      const review = reviews.value.find(
        (r) => r.itemId === item.id && r.fromVillagerId === item.ownerId && r.toVillagerId === villagerId
      )
      const reviewGiven = reviews.value.find(
        (r) => r.itemId === item.id && r.fromVillagerId === villagerId && r.toVillagerId === item.ownerId
      )

      history.push({
        id: `trade-receive-${item.id}`,
        itemId: item.id,
        role: '获取方',
        tradedAt: item.tradedAt,
        item: {
          id: item.id,
          ...effectiveData,
          exchangeType: item.exchangeType,
          expected: item.expected
        },
        partner: owner
          ? {
              id: owner.id,
              name: owner.name,
              phone: owner.phone,
              village: owner.village
            }
          : null,
        receivedReview: review
          ? {
              rating: getEffectiveRating(review),
              content: getEffectiveReviewContent(review),
              createdAt: review.createdAt,
              appealed: review.appealed,
              appealNote: review.appealNote
            }
          : null,
        givenReview: reviewGiven
          ? {
              rating: getEffectiveRating(reviewGiven),
              content: getEffectiveReviewContent(reviewGiven),
              createdAt: reviewGiven.createdAt
            }
          : null
      })
    })

    return history.sort((a, b) => new Date(b.tradedAt) - new Date(a.tradedAt))
  }

  function incrementSuccess(villagerId) {
    villagers.value = villagers.value.map((villager) => {
      if (villager.id !== villagerId) return villager
      return { ...villager, successCount: villager.successCount + 1 }
    })
  }

  return {
    items,
    villagers,
    reviews,
    addItem,
    addReview,
    updateItemStatus,
    getOwner,
    getItemAverageRating,
    getVillagerSwapHistory,
    getEffectiveItemData,
    getEffectiveRating,
    getEffectiveReviewContent,
    maskPhone,
    maskName,
    shouldMaskContact,
    availableYears,
    availableCategories,
    leaderboard,
    marketStats
  }
}

function average(values) {
  if (!values.length) return 0
  return Number((values.reduce((total, value) => total + value, 0) / values.length).toFixed(1))
}
