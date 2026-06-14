<script setup>
import { computed, ref } from 'vue'
import StarRating from './StarRating.vue'

const props = defineProps({
  villager: {
    type: Object,
    required: true
  },
  history: {
    type: Array,
    default: () => []
  },
  availableYears: {
    type: Array,
    default: () => []
  },
  availableCategories: {
    type: Array,
    default: () => []
  },
  viewerVillagerId: {
    type: String,
    default: null
  },
  isAdminView: {
    type: Boolean,
    default: false
  },
  maskPhone: {
    type: Function,
    required: true
  },
  maskName: {
    type: Function,
    required: true
  },
  shouldMaskContact: {
    type: Function,
    required: true
  }
})

const emit = defineEmits(['back'])

const filters = ref({
  year: '全部',
  category: '全部'
})

const groupedHistory = computed(() => {
  const filtered = props.history.filter((record) => {
    const yearMatch = filters.value.year === '全部' || record.tradedAt.startsWith(filters.value.year)
    const categoryMatch = filters.value.category === '全部' || record.item.category === filters.value.category
    return yearMatch && categoryMatch
  })

  const groups = {}
  filtered.forEach((record) => {
    const year = record.tradedAt.slice(0, 4)
    const month = record.tradedAt.slice(5, 7)
    const groupKey = `${year}-${month}`
    if (!groups[groupKey]) {
      groups[groupKey] = {
        year,
        month,
        label: `${year}年${Number(month)}月`,
        records: []
      }
    }
    groups[groupKey].records.push(record)
  })

  return Object.values(groups).sort((a, b) => {
    if (a.year !== b.year) return Number(b.year) - Number(a.year)
    return Number(b.month) - Number(a.month)
  })
})

const stats = computed(() => {
  const asOwner = props.history.filter((r) => r.role === '发布者').length
  const asReceiver = props.history.filter((r) => r.role === '获取方').length
  const totalReviews = props.history.filter((r) => r.receivedReview).length
  const avgRating =
    totalReviews === 0
      ? 0
      : props.history
          .filter((r) => r.receivedReview)
          .reduce((sum, r) => sum + r.receivedReview.rating, 0) / totalReviews
  return {
    total: props.history.length,
    asOwner,
    asReceiver,
    avgRating: Number(avgRating.toFixed(1))
  }
})

function displayPartnerName(partner) {
  if (!partner) return '匿名村民'
  if (props.shouldMaskContact(props.viewerVillagerId, partner.id, props.isAdminView)) {
    return props.maskName(partner.name)
  }
  return partner.name
}

function displayPartnerPhone(partner) {
  if (!partner) return ''
  if (props.shouldMaskContact(props.viewerVillagerId, partner.id, props.isAdminView)) {
    return props.maskPhone(partner.phone)
  }
  return partner.phone
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-')
  return `${year}年${Number(month)}月${Number(day)}日`
}
</script>

<template>
  <section class="exchange-history">
    <div class="history-header">
      <button type="button" class="back-btn" @click="emit('back')">← 返回榜单</button>
      <h2>{{ villager.name }} 的交换历史</h2>
      <p class="history-subtitle">{{ villager.village }} · 共完成 {{ stats.total }} 次交换</p>
    </div>

    <div class="history-stats">
      <div>
        <strong>{{ stats.total }}</strong>
        <span>总交换次数</span>
      </div>
      <div>
        <strong>{{ stats.asOwner }}</strong>
        <span>作为发布者</span>
      </div>
      <div>
        <strong>{{ stats.asReceiver }}</strong>
        <span>作为获取方</span>
      </div>
      <div>
        <strong>{{ stats.avgRating }}</strong>
        <span>平均好评</span>
      </div>
    </div>

    <div class="history-filters">
      <label>
        按年份筛选
        <select v-model="filters.year">
          <option value="全部">全部年份</option>
          <option v-for="year in availableYears" :key="year" :value="year">{{ year }}年</option>
        </select>
      </label>
      <label>
        按分类筛选
        <select v-model="filters.category">
          <option v-for="cat in availableCategories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </label>
    </div>

    <div v-if="groupedHistory.length === 0" class="empty-state">
      <strong>暂无符合条件的交换记录</strong>
      <span>试试调整筛选条件查看更多历史</span>
    </div>

    <div v-else class="timeline">
      <div v-for="group in groupedHistory" :key="group.label" class="timeline-group">
        <div class="timeline-month">
          <span class="month-dot"></span>
          <strong>{{ group.label }}</strong>
          <em>{{ group.records.length }} 次交换</em>
        </div>

        <div class="timeline-cards">
          <article v-for="record in group.records" :key="record.id" class="history-card">
            <div class="card-role" :class="record.role === '发布者' ? 'owner' : 'receiver'">
              {{ record.role }}
            </div>

            <div class="card-body">
              <div class="item-row">
                <div class="item-thumb" v-if="record.item.photo">
                  <img :src="record.item.photo" :alt="record.item.name" />
                </div>
                <div class="item-thumb placeholder" v-else>物品图片</div>
                <div class="item-info">
                  <h3>{{ record.item.name }}</h3>
                  <div class="item-meta">
                    <span class="meta-tag">{{ record.item.category }}</span>
                    <span class="meta-tag">{{ record.item.condition }}</span>
                    <span class="meta-tag type">{{ record.item.exchangeType }}</span>
                  </div>
                  <p class="item-expected">{{ record.item.expected }}</p>
                </div>
              </div>

              <div class="trade-info">
                <div class="trade-date">
                  <span class="label">交换时间：</span>
                  <strong>{{ formatDate(record.tradedAt) }}</strong>
                </div>
                <div class="trade-partner">
                  <span class="label">对方村民：</span>
                  <div class="partner-detail" v-if="record.partner">
                    <strong>{{ displayPartnerName(record.partner) }}</strong>
                    <small>{{ record.partner.village }}</small>
                    <small class="phone">{{ displayPartnerPhone(record.partner) }}</small>
                  </div>
                  <em v-else>信息未登记</em>
                </div>
              </div>

              <div v-if="record.receivedReview" class="review-block received">
                <div class="review-label">收到的评价</div>
                <div class="review-content">
                  <StarRating :value="record.receivedReview.rating" readonly />
                  <p>{{ record.receivedReview.content }}</p>
                  <small>{{ formatDate(record.receivedReview.createdAt) }}</small>
                </div>
                <div v-if="record.receivedReview.appealed" class="appeal-notice">
                  <strong>⚠ 评价申诉</strong>
                  <p>{{ record.receivedReview.appealNote }}</p>
                </div>
              </div>

              <div v-if="record.givenReview" class="review-block given">
                <div class="review-label">给出的评价</div>
                <div class="review-content">
                  <StarRating :value="record.givenReview.rating" readonly />
                  <p>{{ record.givenReview.content }}</p>
                  <small>{{ formatDate(record.givenReview.createdAt) }}</small>
                </div>
              </div>

              <div v-if="!record.receivedReview && !record.givenReview" class="no-review">
                本次交换暂无评价记录
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
