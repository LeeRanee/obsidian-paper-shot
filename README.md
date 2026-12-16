简体中文 | [English](./README.en.md)

<center>

![obsidian-export-image](https://socialify.git.ci/zhouhua/obsidian-export-image/image?custom_description=Easily+convert+your+article+to+image&description=1&font=KoHo&language=1&logo=https%3A%2F%2Fobsidian.md%2Fimages%2Fobsidian-logo-gradient.svg&name=1&owner=1&pattern=Charlie+Brown&stargazers=1&theme=Auto)

</center>

# Obsidian 导出图片插件

![GitHub Release](https://img.shields.io/github/v/release/zhouhua/obsidian-export-image?include_prereleases&style=flat) ![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/zhouhua/obsidian-export-image/total?style=flat)

这是一款 Obsidian 插件，可以轻松地把任意文章导出为图片。

## 功能特性

- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Camera.png" alt="Camera" width="25" height="25" /> 将任意文章导出为图片，可保存为本地图片文件，也可复制到剪贴板。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Locked%20with%20Pen.png" alt="Locked with Pen" width="25" height="25" /> 支持添加水印（文字水印和图片水印），保护你的版权。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Identification%20Card.png" alt="Identification Card" width="25" height="25" /> 支持添加作者信息（头像、名称等），便于分享和传播。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Mobile%20Phone.png" alt="Mobile Phone" width="25" height="25" /> 支持以两倍分辨率输出图片，在手机等高 PPI 设备上显示更清晰。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Straight%20Ruler.png" alt="Straight Ruler" width="25" height="25" /> 支持调整图片宽度，以适应不同场景，例如导出适合在手机上查看的图片，或保证图片嵌入文章时的可读性。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Level%20Slider.png" alt="Level Slider" width="25" height="25" /> 提供灵活的配置项，并配有便捷的所见即所得（WYSIWYG）界面。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Bookmark%20Tabs.png" alt="Bookmark Tabs" width="25" height="25" /> 支持将选中的内容导出为图片。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Card%20Index%20Dividers.png" alt="Card Index Dividers" width="25" height="25" /> 支持将文件夹中的所有笔记批量导出为图片。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Receipt.png" alt="Receipt" width="25" height="25" /> 支持显示 Obsidian 的[元数据](https://help.obsidian.md/Editing+and+formatting/Properties)（Properties）。
- <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Yo-Yo.png" alt="Yo-Yo" width="25" height="25" /> 支持将长文章拆分为多张图片。

## 使用方法

在命令面板（按 Cmd/Ctrl+P 打开）中使用命令 `export as a image` 即可生成图片。你可以把图片下载到本地文件系统，也可以复制到剪贴板。

![](./assets/commad.png)

![](./assets/config.png)

此外，也可以通过编辑器菜单调用该功能：

![](./assets/menu.png)

> [!NOTE]
> 受设备限制，在移动端导出图片时只能保存到当前仓库（Vault）中。

## 安装

### Obsidian

在社区插件中搜索 `Export Image`。

## 自定义样式

为了方便有经验的用户编写自己的 CSS 样式，下面列出导出图片的完整 DOM 结构。

```html
<!-- 导出图片根节点 -->
<div class="export-image-root markdown-reading-view">
  <!-- 水印容器 -->
  <div class="markdown-preview-view markdown-rendered export-image-preview-container">
    <!-- 内联标题 -->
    <div class="inline-title"></div>
    <!-- 元数据 -->
    <div class="metadata-container">
      <div class="metadata-content">
        <!-- 元数据项 -->
        <div class="metadata-property">
          <!-- 元数据键 -->
          <div class="metadata-property-key">
            <!-- 元数据图标 -->
            <span class="metadata-property-icon"></span>
            <!-- 元数据名称 -->
            <span class="metadata-property-name"></span>
          </div>
          <!-- 元数据值 -->
          <div class="metadata-property-value"></div>
        </div>
      </div>
    </div>
    
    <!-- 笔记内容 -->
    <div>...</div>
  </div>
  
  <!-- 作者信息 -->
  <div class="user-info-container">
    <!-- 作者头像 -->
    <div class="user-info-avatar"></div>
    <div>
      <!-- 作者名称 -->
      <div class="user-info-name"></div>
      <!-- 附加信息 -->
      <div class="user-info-remark"></div>
    </div>
  </div>
</div>
```

## Star 历史

<a href="https://star-history.com/#zhouhua/obsidian-export-image&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=zhouhua/obsidian-export-image&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=zhouhua/obsidian-export-image&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=zhouhua/obsidian-export-image&type=Date" />
 </picture>
</a>

## 特别鸣谢

- [dom-to-image](https://github.com/tsayen/dom-to-image) & [dom-to-image-more](https://github.com/1904labs/dom-to-image-more)。本仓库借鉴了 [dom-to-image-more](https://github.com/1904labs/dom-to-image-more) 中的大量代码。这个优秀的库帮助我从 DOM 生成图片。

## 我的其他 Obsidian 插件

- [Markdown Media Card](https://github.com/zhouhua/obsidian-markdown-media-card)
- [vConsole](https://github.com/zhouhua/obsidian-vconsole)
- [POWER MODE](https://github.com/zhouhua/obsidian-power-mode)
- [Another Sticky Headings](https://github.com/zhouhua/obsidian-sticky-headings)
- [PopKit](https://github.com/zhouhua/obsidian-popkit)
