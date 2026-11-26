# 杨静怡个人主页

这是可直接部署到 GitHub Pages 的静态网站。页面栏目由同目录的 `网站内容.xlsx` 驱动；工作簿中每个工作表对应一个栏目，第一行填写模块标题，后续单元格填写内容。工作表可以增删列来增加或删除模块，新增工作表会自动成为一个新栏目。

## 文件

- `index.html`、`style.css`、`script.js`：网页文件
- `网站内容.xlsx`：栏目内容源文件，可持续编辑
- `assets/portrait.jpg`：主页照片
- `assets/xlsx.full.min.js`：本地表格读取库

单元格中的中文和英文内容用下面的标记分开，切换语言时网页会显示对应部分：

```text
中文内容
[[EN]]
English content
```

图片内容单独写成 `image:portrait.jpg`，图片文件放在 `assets` 文件夹。模块标题可写成 `中文标题 / English title`。编辑工作簿后，将更新后的网页文件和表格一起上传，刷新后网站就会读取新内容。

## 本地预览

双击 `index.html` 可能会因浏览器安全限制而无法读取工作簿。可以在此文件夹打开终端运行：

```powershell
py -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 发布到 GitHub Pages

1. 在 GitHub 创建名为 `你的用户名.github.io` 的公开仓库。
2. 上传本文件夹内的全部文件和 `assets` 文件夹。
3. 打开仓库的 **Settings → Pages**，将发布来源设为 `Deploy from a branch`，选择 `main` 与 `/ (root)` 并保存。
4. 等待部署完成后访问 `https://你的用户名.github.io`，并将该网址作为作业提交链接。

发布前请确认你愿意公开简历中的个人照片与主页内容。手机号码和宿舍地址没有放入网页或内容表。
