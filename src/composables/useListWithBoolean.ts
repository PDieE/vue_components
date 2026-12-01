import { difference } from 'es-toolkit';
import { computed, type MaybeRefOrGetter, toValue } from 'vue';

/**
 * 在有布尔值的情况下获取列表
 * @param list 全部列表，如果`pick`为`true`或`undefined`则会返回全部列表
 * @param pick 用于选择的值
 * @param omit 需要从最终列表中排除的值
 */
export function useListWithBoolean<T>(
  list: MaybeRefOrGetter<T[]>,
  pick: MaybeRefOrGetter<T[] | boolean | undefined>,
  omit?: MaybeRefOrGetter<T[] | undefined>,
) {
  return computed(() => {
    const picked = toValue(pick);
    const arr = toValue(list);
    const omitted = toValue(omit);

    if (picked === false) {
      return [];
    }

    const result = Array.isArray(picked) ? picked : arr;

    if (omitted) {
      return difference(result, omitted);
    }

    return result;
  });
}
