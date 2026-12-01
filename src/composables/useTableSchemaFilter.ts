import type { MaybeRefOrGetter } from 'vue';

/**
 * 获取表格筛选、字段和操作配置
 * @param conf 配置项
 */
export function useTableSchemaFilter<Field, Filter, Action>(conf: {
  fields?: MaybeRefOrGetter<Field[]>;
  fieldsPick?: MaybeRefOrGetter<Field[] | boolean | undefined>;
  fieldsOmit?: MaybeRefOrGetter<Field[] | undefined>;
  filters?: MaybeRefOrGetter<Filter[]>;
  filtersPick?: MaybeRefOrGetter<Filter[] | boolean | undefined>;
  filtersOmit?: MaybeRefOrGetter<Filter[] | undefined>;
  actions?: MaybeRefOrGetter<Action[]>;
  actionsPick?: MaybeRefOrGetter<Action[] | boolean | undefined>;
  actionsOmit?: MaybeRefOrGetter<Action[] | undefined>;
}) {
  const {
    fields,
    fieldsPick,
    fieldsOmit,
    filters,
    filtersPick,
    filtersOmit,
    actions,
    actionsPick,
    actionsOmit,
  } = conf;
  const fieldList = useListWithBoolean(fields ?? [], fieldsPick, fieldsOmit);
  const filterList = useListWithBoolean(filters ?? [], filtersPick, filtersOmit);
  const actionList = useListWithBoolean(actions ?? [], actionsPick, actionsOmit);

  return { fieldList, filterList, actionList };
}
