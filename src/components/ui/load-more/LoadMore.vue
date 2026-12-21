<script setup lang="ts">
import { RefreshCcw } from '@lucide/vue'

import { useUiLocale } from '../config-provider'
import { Spinner } from '../spinner'

const { loading, error, nomore } = defineProps<{
  /** 是否正在加载，优先级最高 */
  loading?: boolean
  /** 是否加载失败，仅在加载结束后显示重试入口 */
  error?: boolean
  /** 是否已无更多数据，仅在未加载且无错误时显示 */
  nomore?: boolean
}>()

const emit = defineEmits<{
  retry: []
}>()

const { t } = useUiLocale()
</script>

<template>
  <div
    data-slot="load-more"
    class="flex items-center justify-center px-3 py-4 text-center text-sm text-muted-foreground"
    aria-live="polite"
  >
    <span v-if="loading" class="inline-flex items-center gap-2">
      <Spinner aria-hidden="true" />
      {{ t('loadMore.loading') }}
    </span>
    <button
      v-else-if="error"
      type="button"
      class="inline-flex cursor-pointer items-center gap-2 rounded-sm text-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      @click="emit('retry')"
    >
      <RefreshCcw class="size-3.5" aria-hidden="true" />
      {{ t('loadMore.retry') }}
    </button>
    <span v-else-if="nomore">{{ t('loadMore.nomore') }}</span>
    <span v-else>{{ t('loadMore.prompt') }}</span>
  </div>
</template>
