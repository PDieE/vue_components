# 2026-12-21

### 🚀 Features

- feat: [Components]新增`UiAlertDialogDiscard`，通过初始值快照检测未保存的修改，并在关闭前提示继续编辑或放弃修改
- feat: [Components]`UiDataTable`新增`row-detail`插槽，支持展开详情行和虚拟滚动，可通过`rowDetailMutex`限制为单行展开，通过`rowDetailNoCache`在收起后卸载详情内容
- feat: [Components]新增`UiIconBoxSeeded`，根据`seed`从候选图标和内置配色中选取固定组合
- feat: [Components]新增`UiLoadMore`，展示上拉提示、加载中、加载失败和无更多数据等状态，支持点击重试
- feat: [Composables]`useStatus`改为必传`key`，目标状态值的类型由指定字段推断
- feat: [Types]`MapOption`新增可选的`extra`字段，可通过泛型指定额外数据的类型
- feat: [Skills]`editor-page`默认使用`UiAlertDialogDiscard`处理未保存修改的关闭确认，并规范文本必填与枚举校验的写法

### 🐞 Bug Fixes

- fix: [Components]`UiCombobox`将`aria-invalid`透传给触发按钮，并修复深色模式下的错误边框样式

### 🚧 Others

# 2026-12-15

### 🚀 Features

- feat: [Components]修正`UiAlertDialogAction`组件`theme`参数的类型错误
- feat: [Components]`UiDataTable`列配置里的`meta.visible`改为`MaybeRefOrGetter<boolean>`减少外部对`computed`的依赖
- feat: [Components]`UiDataTable`的表头插槽命名改为`header-xxx`
- feat: [Components]`UiUploadImage`的`重新上传`按钮尺寸缩小
- feat: [Components]`UiPagination`样式优化
- feat: [Components]`UiProgress`的`color`参数新增`warning`可选；背景色统一
- feat: [Components]`UiCalendar`可修改年月情况下的样式细节优化
- feat: [Components]`UiDatePicker`增加`layout`参数用于控制日期选择器是否可以修改月份或年份
- feat: [Composables]新增`useListWithBoolean`，在有布尔值的情况下获取列表
- feat: [Composables]新增`useTableSchemaFilter`，获取表格筛选、字段和操作配置
- feat: [Composables]新增`usePaginationData`暴露的`pageSize`改为`Ref`；`change`函数新增`perPage`参数用于更新每页条数；增加请求到空页的处理；
- feat: [Skills]`list-page`优化对筛选区域的限制要求
- feat: [Skills]`editor-page`增加对`placeholder`的默认值的默认要求

### 🐞 Bug Fixes

### 🚧 Others

- chore: [18n]简短化点击上传的英文文本
- chore: 增加`x18n`配置

# 2026-11-20

### 🚀 Features

- feat: 增加了内置多语言目前支持中文、英文（美国）两种语言
- feat: [Components]新增 `UiConfigProvider`，通过语言代码切换中英文，默认使用简体中文。
- feat: [Components]统一使用`@lucide/vue`图标库
- feat: [Components]`UiSonner`的样式改为组件自身引入
- feat: [Composables]新增`useAsyncAction`，用于处理异步操作
- feat: [Composables]新增`useStatus`，用于处理状态管理
- feat: [Composables]`usePaginationData`增加原始分页参数、原始分页数据、适配器方便不同项目适配；去除api的多参数支持
- feat: [Skills]`list-page`优化对顶部统计和确实字段（数据）的约束

### 🐞 Bug Fixes

### 🚧 Others

# 2026-11-18

### 🚀 Features

- feat: [Components]`UiCombobox`新增`footer`插槽
- feat: [Components]`UiDescription`间隔缩小
- feat: [Components]`UiImageViewer`新增视频支持
- feat: [Components]`UiUploadDragger`新增`showDraggerAfterSelect`参数用于控制是否在选择文件后显示拖拽区域
- feat: [Components]`UiUploadImage`新增视频支持；当count为1时可以点击重新上传

### 🐞 Bug Fixes

### 🚧 Others

- chore: [Deps]引入`photoswipe-video-plugin`(1.0.2)用于视频预览支持

# 2026-11-13

### 🚀 Features

- feat: [Components]新增`UiAlertDialogApp`
- feat: [Components]新增`UiIconBox`
- feat: [Components]`UiButton`新增`wide`参数，当为`true`时，应用最小宽度 min-w-20
- feat: [Components]`UiDataTable`声明步骤优化
- feat: [Components]`UiFieldDescription`样式统一
- feat: [Components]`UiFilterFormContent`支持超出换行
- feat: [Components]`UiFormItem`新增`description`参数，用于展示描述信息，支持插槽
- feat: [Components]`UiInputApp`内图标统一使用`@lucide/vue`
- feat: [Components]`UiPopoverConfirm`内的`content`支持插槽
- feat: [Components]`UiStatistic`内的图标展示改用`UiIconBox`；增加`loading`参数用于控制加载状态；`title`参数支持不传
- feat: [Components]`UiTagMap`/`UiTagMaps`所使用的`MapOption`类型迁移至`types.d.ts`；增加了公用的`getMapOption`工具方法
- feat: [Components]`UiUploadImage`支持按照`imageSize` `imageRatio`展示提示
- feat: [Components]移除`UiSectionTitle`
- feat: [Skills]新增 `detail-page` `detail-page` `list-page` `typescript-comment-normalizer` 四个Skill

### 🐞 Bug Fixes

- feat: [Components]`UiUploadDragger`内的svg图标导入修复

### 🚧 Others

- chore: [Deps]引入`cn`(0.5.0)替代原本的`cn`
- chore: [Deps]移除`clsx`、`tailwind-merge`，全部使用`cn`

# 2026-11-12

### 🚀 Features

- feat: [Components]新增`UiImageViewer`组件
- feat: [Components]新增`UiSectionHeader`组件
- feat: [Components]`UiPopoverConfirm`组件新增`cancelText`和`confirmText`参数用于自定义对应按钮文本
- feat: [Components]`UiTreeItem`的`subLabel`挪到`label`下方
- feat: [Components]`UiUploadImage`的大图查看能力使用`UiImageViewer`替代
- feat: [Components]`UiCardHeader`、`UiTabs`、`UiCard`、`UiCardHeader`、`UiCardTitle`、`UiInputApp`、`UiPeekPanel`、`UiTextareaApp`样式微调
- feat: [Components]`UiFilterFormMore`、`UiUploadDragger`、`UiUploadImage`的图标更换为`Lucide`图标集
- feat: [Components]`UiStatistic`颜色重整；去除了`iconBgGradient`参数及相关功能；`iconBg`更名为`color`以符合实际意义
- feat: [Skills]新增 `detail-page` `detail-page` `list-page` `typescript-comment-normalizer` 四个Skill

### 🐞 Bug Fixes

### 🚧 Others

- chore: [Deps]引入`cn`(0.5.0)替代原本的`cn`
- chore: [Deps]移除`clsx`、`tailwind-merge`，全部使用`cn`

# 2026-09-28

### 🚀 Features

- feat: 新增`usePaginationData`组合式函数，用于处理分页数据
- feat: 新增`UiAlertDialog`系列组件
- feat: 新增`UiCardApp`组件
- feat: 新增`UiDescription`系列组件
- feat: 新增`UiSectionTitle`组件
- feat: `UiPageTop`新增`right`插槽
- feat: `UiAvatarApp`逻辑优化
- feat: `UiButton`新增`action`尺寸
- feat: `UiCardDescription`字体大小改为`12px`
- feat: `UiCardTitle`字体大小改为`14px`
- feat: `UiCombobox`/`UiComboboxCascader`新增支持布尔型值，并统一了内部值格式
- feat: `UiInputGroup`/`UiInputNumber`/`UiNativeSelect`/`UiTagsInput`/`UiTextarea`去除阴影
- feat: `UiInputNumber`优化输入框数据同步逻辑减少不同步的情况发生
- feat: `UiScrollBar`增加hover态亮度变化
- feat: `UiSheetDescription`字体颜色改为`text-foreground-2`
- feat: `UiStatistic`新增`size`参数用于控制整体尺寸，目前支持`default`和`sm`，默认为`default`
- feat: `UiStatistic`新增`matchIconBg`参数用于控制是背景色否匹配图标背景颜色，默认为`false`
- feat: `UiTree`远程数据获取时`refetchOnWindowFocus`设为`false`
- feat: `UiUploadDragger`在达到最大上传数量上限时展示为只读样式，此时点击会提示用户`文件数量已达到上限 ${count} 份`

### 🐞 Bug Fixes

### 🚧 Others

- chore: `MapOptionValue`和`MapOption`新增布尔型
- chore: 统一去除类输入框录入组件的阴影

# 2026-08-31

初始版本
