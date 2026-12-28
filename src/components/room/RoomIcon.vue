<script setup lang="ts">
import { computed } from 'vue'
import { fitViewBox } from '@/room/iso'
import { icons, type IconId } from '@/room/models'
import IsoShapes from './IsoShapes.vue'

const props = defineProps<{ icon: IconId }>()

const viewBox = computed(() => fitViewBox(icons[props.icon]))
</script>

<template>
  <svg :viewBox="viewBox" aria-hidden="true" class="size-full">
    <IsoShapes :shapes="icons[icon]" />
  </svg>
</template>
