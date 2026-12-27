<script setup lang="ts">
const { sparks } = useStageContext()
</script>

<template>
  <g>
    <rect
      v-for="spark in sparks"
      :key="spark.id"
      :x="-spark.size / 2"
      :y="-spark.size / 2"
      :width="spark.size"
      :height="spark.size"
      :rx="spark.size / 5"
      :fill="spark.color"
      :transform="`translate(${spark.x} ${spark.y}) rotate(${spark.turn}) scale(${Math.max(0, Math.min(1, (spark.life - spark.age) * 3))})`"
    />
  </g>
</template>
