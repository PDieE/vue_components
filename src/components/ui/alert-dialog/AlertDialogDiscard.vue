<script setup lang="ts">
import { cloneDeep, isEqual } from 'es-toolkit'
import { onBeforeUnmount, shallowRef, watch } from 'vue'

import { useUiLocale } from '@/components/ui/config-provider'

import type { AlertDialogAppProps } from '.'
import AlertDialogApp from './AlertDialogApp.vue'

const { t } = useUiLocale()

const {
  title,
  description,
  confirmText,
  cancelText,
  confirmTheme = 'destructive',
  closeOnEscape = true,
} = defineProps<AlertDialogAppProps>()

const open = shallowRef(false)
const decisions: ((confirmed: boolean) => void)[] = []
let initialValue: unknown
let previousFocus: HTMLElement | undefined

/**
 * 保存初始值的快照
 * @param value 初始值
 */
function setInitialValue(value: unknown) {
  initialValue = cloneDeep(value)
}

/**
 * 检查当前值是否需要确认放弃
 * @param value 当前值
 */
async function check(value: unknown): Promise<void> {
  if (isEqual(initialValue, value)) return

  if (!open.value && document.activeElement instanceof HTMLElement) {
    previousFocus = document.activeElement
  }
  return new Promise<void>((resolve, reject) => {
    decisions.push((confirmed) => (confirmed ? resolve() : reject()))
    open.value = true
  })
}

/**
 * 处理等待确认的检查
 * @param confirmed 是否确认放弃
 */
function settleChecks(confirmed: boolean) {
  if (confirmed) previousFocus = undefined
  for (const decide of decisions.splice(0)) decide(confirmed)
}

/**
 * 继续编辑时恢复确认框打开前的焦点
 * @param event 关闭自动聚焦事件
 */
function restoreFocus(event: Event) {
  if (previousFocus?.isConnected) {
    event.preventDefault()
    previousFocus.focus({ preventScroll: true })
  }
  previousFocus = undefined
}

watch(open, (value) => {
  if (!value) settleChecks(false)
})
onBeforeUnmount(() => settleChecks(false))

defineExpose({ setInitialValue, check })
</script>

<template>
  <AlertDialogApp
    v-model:open="open"
    :title="title ?? t('alertDialogDiscard.title')"
    :description="description ?? t('alertDialogDiscard.description')"
    :confirm-text="confirmText ?? t('alertDialogDiscard.confirm')"
    :cancel-text="cancelText ?? t('alertDialogDiscard.cancel')"
    :confirm-theme="confirmTheme"
    :close-on-escape="closeOnEscape"
    @confirm="settleChecks(true)"
    @close-auto-focus="restoreFocus"
  />
</template>
