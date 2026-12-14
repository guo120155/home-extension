# 极简搜索 · Chrome 扩展

把 Chrome / Edge 的**新标签页**换成纯白背景 + 居中搜索框，回车用 Bing 搜索。

## 安装（开发者模式）

1. 下载本目录（或用 `git clone`），解压到电脑上一个固定位置，例如 `~/extensions/home`
2. 打开 `chrome://extensions`（Edge 为 `edge://extensions`）
3. 右上角打开 **开发者模式**
4. 点 **加载已解压的扩展程序**，选中 `extension` 这个文件夹（里面有 `manifest.json` 那层）
5. 新开一个标签页即可看到效果

## 说明

- 只用了 `chrome_url_overrides.newtab`，不申请任何权限、不联网、不收集数据
- 换搜索引擎：改 `newtab.js` 里的 `https://www.bing.com/search?q=`，然后到扩展页点「重新加载」
- 按 `/` 可快速聚焦搜索框
