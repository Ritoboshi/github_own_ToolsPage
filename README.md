# 工作流工具箱 · GitHub Pages Demo

这是一个纯静态的中文工具发布站，当前页面展示 SVN_CSV、图集和 Unity 预制体工作流工具，适合直接上传到 GitHub Pages。安装包放在 GitHub Releases 中。

## 文件说明

    index.html   页面结构
    styles.css   页面样式，包含响应式布局
    script.js    工具数据、搜索筛选和 GitHub 下载链接

## 接入自己的仓库

打开 script.js 顶部的配置：

    const SITE_CONFIG = {
      githubRepo: '',
      releaseTag: 'svn_csv_ID_v3.0',
    };

网页部署到 GitHub Pages 后，githubRepo 留空即可根据当前网页地址自动识别仓库。需要在本地预览完整 GitHub 链接时，再填写自己的仓库：

    githubRepo: 'YOUR_GITHUB_USER/YOUR_REPOSITORY',

网页会自动生成 GitHub 仓库入口、Releases 入口和各工具的下载链接。

工具数据都在 script.js 的 tools 数组中。发布新工具时复制一个对象，修改名称、版本、说明、标签和 asset 文件名即可。

## Release 资产文件名

Demo 里的已发布工具使用了这些示例文件名。GitHub Release 中的资产名需要与 script.js 中的 asset 完全一致：

    SVN_CSV_ID_v3.0_.exe
    _v1.4.3.exe
    UnityPrefabDependencySync_DragDrop.exe

当前工具的 Release 下载地址由 githubRepo、releaseTag 和 asset 组合生成。跨仓库的安装包使用工具对象中的独立 downloadUrl。

当前工具使用固定 Release 标签下载链接。更新安装包时，修改 releaseTag 并创建对应的 Release，就能让网页指向指定版本。

如果你希望每个工具使用独立的 Release tag，需要把 script.js 里的 releaseUrl 函数改成带 tag 的地址格式：

    https://github.com/用户名/仓库名/releases/download/版本标签/资产文件名

## 发布到 GitHub Pages

1. 创建一个公开 GitHub 仓库。
2. 上传 index.html、styles.css、script.js 和本说明文件。
3. 在仓库的 Settings → Pages 中选择 Deploy from a branch。
4. 选择 main 分支和 / (root) 目录并保存。
5. 等待 GitHub 完成构建，访问生成的 https://用户名.github.io/仓库名/ 地址。
6. 在仓库的 Releases 中上传 EXE 或 ZIP 安装包。

页面不依赖构建工具，也不需要 Node.js。直接上传这三个网页文件就可以运行。

## 本地预览

在当前目录运行：

    python -m http.server 8080

然后打开 http://localhost:8080。也可以直接双击 index.html 查看静态布局；本地 HTTP 预览更接近 GitHub Pages 的实际效果。
