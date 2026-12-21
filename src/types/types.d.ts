/** 映射选项 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface MapOption<TExtra = any> {
  /** 显示文本 */
  label: string
  /** 值 */
  value: string | null | number | boolean
  /** 颜色，目前主要用于Tag */
  color?: 'blue' | 'success' | 'purple' | 'error' | 'default' | 'warning'
  /** 额外数据 */
  extra?: TExtra
}
