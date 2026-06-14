<script setup>
import StarRating from './StarRating.vue'

defineProps({
  villagers: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['view-history'])
</script>

<template>
  <section class="leaderboard">
    <h2>热心村民榜</h2>
    <ol>
      <li v-for="(villager, index) in villagers" :key="villager.id">
        <span class="rank">{{ index + 1 }}</span>
        <div class="villager-info">
          <strong>{{ villager.name }}</strong>
          <small>{{ villager.village }} · 成功交换 {{ villager.successCount }} 次</small>
          <StarRating :value="villager.averageRating" readonly />
        </div>
        <div class="villager-actions">
          <em>{{ Math.round(villager.goodRate * 100) }}%</em>
          <button type="button" class="history-btn" @click="emit('view-history', villager)">
            查看历史
          </button>
        </div>
      </li>
    </ol>
  </section>
</template>
