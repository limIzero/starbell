<p align="center">
  <a href="https://limizero.github.io/starbell/"><img src="./logo.webp" width="248" alt="星铃奇旅"></a>
</p>

<h1 align="center">星铃奇旅 · 云海篇</h1>

<p align="center">
  <strong><a href="https://limizero.github.io/starbell/">进入游戏</a></strong>　·　
  <a href="https://limizero.github.io/starbell/#try/master">看全图鉴</a>　·　
  <a href="https://limizero.github.io/starbell/#try/slate">试一局破阵</a>
</p>

风铃广场的钟停了。五座浮岛各寄来一封信，每一封都请你别再敲钟。

带上焰尾仔、泡泡龙和芽角鹿，去找希娅船长。沿途可以收集 **48 种精灵、144 种进化形态**，把五位伙伴排进九宫格，靠站位和出手顺序赢下回合制战斗。

<p align="center">
  <a href="./plaza.jpg"><img src="./plaza.jpg" width="49%" alt="风铃广场，初始旅人和焰尾仔站在钟楼前"></a>
  <a href="./battle.jpg"><img src="./battle.jpg" width="49%" alt="主线首战，三位初始伙伴迎战苔宝和蜜糖球"></a>
</p>

## 第一次来，先组一支五人队

1. [打开游戏](https://limizero.github.io/starbell/)，点广场右下角的 **去冒险**。无需注册或安装，手机建议横屏。
2. 首战点敌人指定集火目标，再点 **鼓舞**。战后可以回放，看看谁先攒满气势放出绝技。
3. 首胜后点 **去结契**，到青芽森境找苔宝和蜜糖球。战前勾选契约球，获胜后邀请它们入队。
4. 打开 **布阵**，把苔宝放在队友前面。格子编号决定队内出手顺序，队伍总速度决定哪一方先手。

在广场按 <kbd>/</kbd> 或点右上角的 **云海向导**，可以查精灵、技能和材料来源。

## 只想先玩一局？

以下入口会打开临时试玩。它们不会读写正式存档，刷新后回到试玩起点。

| 入口 | 可以试试 |
| --- | --- |
| [一手破阵](https://limizero.github.io/starbell/#try/slate) | 先看原阵输在哪里，再只换一次位置。48 道残局，每局只有一种换位能赢。 |
| [三岛擂台](https://limizero.github.io/starbell/#try/ring) | 输入赛程 `042018`，从三组候选精灵里轮流禁选。和朋友用同一编号，比比谁能拿到三面旗。 |
| [图鉴大师](https://limizero.github.io/starbell/#try/master) | 翻看所有进化形态，挑一只伙伴进入招式演练，逐步看清每次出招。 |
| [镜潮启航](https://limizero.github.io/starbell/#try/sail) | 从主线通关后出发，组两支队伍接力出海，在 12 座岛屿间寻找漂流螺。 |

## 存档与双人玩法

- **保存进度**　正式旅程有三个存档位，保存在当前浏览器。换设备、换浏览器或清除网站数据前，从右上角齿轮分别导出 JSON。恢复时先切换到空白位置新建旅程，再导入，避免覆盖已有进度。
- **和朋友玩**　在同一台设备上可以轮流选队进行同屏对战，也可以按 <kbd>L</kbd> 创建房间，在同一浏览器的第二个窗口加入。异地朋友可以交换游戏内的好友名片码，请自己保管完整存档。网页版目前没有跨设备实时匹配或云存档。

## 在本机运行

仓库包含可直接部署的静态网页。下载并解压仓库，在 `index.html` 所在目录用 Python 3 启动本机服务器。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

用浏览器打开 [本机游戏](http://127.0.0.1:8080/)。请保留 `isle-*.bin` 图片包及配套的 `catalog.js`、`island.js`。本机地址和线上地址使用各自的存档空间。
