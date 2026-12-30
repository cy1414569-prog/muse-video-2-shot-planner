![Muse Video 2 分镜工具](cover.png)

[打开在线编辑器](https://cy1414569-prog.github.io/muse-video-2-shot-planner/) · [English](README.md)

# Muse Video 2 分镜工具

把短片拆成镜头，分别写下动作、运镜、声音和字幕。修改某个镜头的时长，之后的时间码会自动顺延或提前。工具在本地计算，不上传素材，不调用生成接口。

## 做一条十秒悬疑短片

1. 打开 **Night train**。前 3 秒是雨夜站台，接着 4.5 秒是车窗中的人影，最后 2.5 秒揭晓空站台。
2. 点击时间轴的色块，修改动作（Action）、运镜（Camera）、声音（Sound）或字幕（Caption）。把第二段改成 5 秒，第三段就从第 8 秒开始。
3. 在 **Prompts** 下下载分镜表。将每一镜的提示词分别复制到 [Muse Video 2](https://muse-video.app/muse-video-2) 或其他生成工具，再按计划剪辑。
4. 切换至 **SRT** 下载字幕，从时间轴零点导入剪辑软件。字幕留空的镜头不显示文字，时长照常保留。
5. 离开前点击 **Save JSON** 保存工程，下次用 **Import JSON** 继续。网页不会自动保存。

![编辑器实测截图](preview.png)

## 案例库

内置夜班列车、柑橘饮品、陶艺人像、折纸森林、盐湖骑行、深夜拉面、接力赛、蓝调工作室、月面信号、初雪十组分镜。另附 [纸船示例](example.json)，可直接导入。

## 本地运行

下载并解压仓库，在文件夹中运行以下命令。命令行需要 Node.js 20 或更高版本，无需安装依赖。

```sh
node planner.mjs example.json md > prompts.md
node planner.mjs example.json srt > captions.srt
node --test planner.test.mjs
```

每个镜头必填秒数 `seconds` 和动作 `action`，可选 `camera`、`sound`、`caption`。时长按毫秒取整，总时长须小于 24 小时。使用 UTF-8 编码。

本地打开网页版：在仓库目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 http://127.0.0.1:8000/ 。

本项目是独立的分镜辅助工具，不是模型源码或官方 SDK。代码与示例采用 [MIT 许可](LICENSE)。
