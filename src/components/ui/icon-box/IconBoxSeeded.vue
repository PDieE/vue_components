<script setup lang="ts">
import { iconBoxColorVariants, type IconBoxColor } from '.'
import IconBox from './IconBox.vue'

const {
  icons = [
    'lucide:shapes',
    'lucide:component',
    'lucide:grid-2x2',
    'lucide:layers',
    'lucide:blocks',
    'lucide:puzzle',
    'lucide:orbit',
    'lucide:aperture',
    'lucide:hexagon',
    'lucide:diamond',
    'lucide:circle-dot',
    'lucide:box',
  ],
  seed,
  size,
  iconClass,
  iconBgClass,
} = defineProps<{
  /** 候选图标名称 */
  icons?: readonly string[]
  /** 用于选取图标和配色的种子 */
  seed: string | number
  /** 尺寸 */
  size?: 'default' | 'sm'
  /** 图标类名 */
  iconClass?: string
  /** 图标背景类名 */
  iconBgClass?: string
}>()

const colors = Object.keys(iconBoxColorVariants) as IconBoxColor[]
const seedSum = computed(() => {
  let sum = 0
  for (const character of String(seed)) {
    sum += character.codePointAt(0) ?? 0
  }
  return sum
})

const icon = computed(() => (icons.length ? icons[seedSum.value % icons.length] : undefined))
const color = computed(() => colors[seedSum.value % colors.length])
</script>

<template>
  <IconBox
    :size="size"
    :icon="icon"
    :color="color"
    :icon-class="iconClass"
    :icon-bg-class="iconBgClass"
  />
</template>
