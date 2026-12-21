import { useMutation } from '@tanstack/vue-query'
import { shallowRef } from 'vue'

type StatusCallbacks<T, V, R> = {
  /** 状态切换方法，接收记录和目标状态。 */
  fn: (data: T, value: V) => Promise<R>
  /** 切换成功回调，接收请求结果、记录和目标状态。 */
  onSuccess?: (result: R, data: T, value: V) => void | Promise<void>
  /** 切换失败回调，字段恢复原值后执行。 */
  onError?: (error: Error, data: T, value: V) => void | Promise<void>
}

/** 根据指定字段切换记录状态。 */
export function useStatus<
  T extends Partial<Record<K, unknown>>,
  K extends PropertyKey,
  R = unknown,
>(opt: { key: K & NoInfer<keyof T> } & StatusCallbacks<T, T[K], R>) {
  const { key, fn, onSuccess, onError } = opt

  /** 最近一次提交状态切换的记录，保留原始对象引用以便匹配。 */
  const toggleData = shallowRef<T>()
  const { mutate, isPending: isToggling } = useMutation<
    R,
    Error,
    { data: T; value: T[K]; previousValue: T[K] }
  >({
    mutationFn: ({ data, value }) => fn(data, value),
    onSuccess: (result, { data, value }) => {
      data[key] = value
      return onSuccess?.(result, data, value)
    },
    onError: (error, { data, value, previousValue }) => {
      data[key] = previousValue
      return onError?.(error, data, value)
    },
  })

  /** 请求期间忽略重复提交。 */
  function toggle(data: T, value: T[K]) {
    if (isToggling.value) return

    toggleData.value = data
    mutate({ data, value, previousValue: data[key] })
  }

  return { toggle, toggleData, isToggling }
}
