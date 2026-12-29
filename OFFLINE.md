# 离线作品集 · 001–020

[下载 ZIP](https://github.com/7w0nder5/7w0nder5/archive/refs/heads/main.zip) · [主页](README.md) · [English](#offline-portfolio)

[在线浏览](https://7w0nder5.github.io/7w0nder5/)或打开 [一页项目选集](projects.html)，可打印为 A4。项目详情中的「复制项目链接」生成可分享的公开地址，不包含本机目录或搜索词。

完整解压后，用浏览器打开顶层的 `index.html`，保留同目录下的脚本、样式和子文件夹。初次打开也可断网。按 `/` 搜索，回车打开第一项，`Esc` 关闭详情。点右上角的 **EN** 切换目录语言。

- 在 [020 串口预算](labs/020-uniform.html)选择最短回放窗，降至 3 Mbaud。再看 [019 插入字节](labs/019-telemetry.html)，比较两种验包方式。
- 打开 [020 的时钟余量实验](labs/020-rate.html)。在工况 23248 上输入 3 ns 附加延迟，检查切断指令是否赶得上。
- 在 [020](labs/020-pullinlab.html#experiment) 的外部波形区载入合成示例。将最大间隔改为 0.5 µs，检查时间统计为何停用。对照 [016 的两组正弦采样](labs/016-bitforge.html#ideal/phases)，观察空码是否随激励消失。
- 搜索 `019`，打开「量程配对」，在同一批留出通道上比较两组定点系数。把 14 位小数改为 10 位，观察误码差和区间怎样变化。
- 搜索 `017`，查看增加去耦电容前后的电压波形。再到 `018`，用同一组回波对照两种传播模型。
- 搜索 `013`，同时勾选「命中丢失」和「新增命中」，检查 12 条示例查询里发生变化的 4 条。
- 在 `001` 中一起导入 `labs/01-logloom/examples` 下的两份日志。把 worker 时区设为 `+08:00`，解析合并后搜索 `req-1042`。六条事件中，任务接收时间早于 API 超时 115 ms。

**离线范围**　目录收录 20 个项目。001、013 及 014–020 共 9 个项目可以直接在本机打开。另附 [011 审计报告](labs/011-sample.md) 和 [012 逐档数据](labs/012-sample.csv)。这两份样例保留了权限违规和未达标的记录。其他命令需要先取得相应项目源码并按项目说明准备依赖。在线实验、源码和外部记录链接需要网络。

**复核来源**　[sources.json](sources.json) 记录 20 个仓库的提交，以及 30 份随附文件的原始路径或生成命令、长度和 SHA-256。清单中 `output` 表示生成文件的路径，`stdout` 表示标准输出。使用 Python 3.9 或更新版本，在解压目录运行 `python verify.py`，即可按 [SHA256SUMS](SHA256SUMS) 核对 51 个文件，包括主页、图片、样式和脚本。复现实验时，请在对应仓库使用清单里的提交。如需核对实验入口，再用 Node.js 22 运行 `node --test portfolio.test.mjs`。目录只包含浏览器演示与选定的示例，完整验证数据和工具链见各仓库。

## Offline portfolio

[Browse online](https://7w0nder5.github.io/7w0nder5/?lang=en) or print the [one-page overview](projects.html?lang=en) on A4. Copy project link shares the public address without local paths or search terms.

[Download ZIP](https://github.com/7w0nder5/7w0nder5/archive/refs/heads/main.zip) · [Profile](README.en.md)

Extract the entire archive and open the top-level `index.html` in a browser. Keep the scripts, styles and subfolders together. Select **EN** to change the index language. Press `/` to search, Enter to open the first result and Esc to close it.

- [020 UART budget](labs/020-uniform.html?lang=en) shows the shortest replay window. Try 3 Mbaud. Check an inserted byte in [019](labs/019-telemetry.html?lang=en).
- In the [020 timing lab](labs/020-rate.html?lang=en), add 3 ns in case 23248 and check the deadline.
- In [020](labs/020-pullinlab.html#experiment), load the synthetic CSV overlay and lower the gap limit to 0.5 µs. Check why the time metric disappears. In [016](labs/016-bitforge.html#ideal/phases), compare two coherent sine records.
- In **019**, compare two coefficient formats on the same held-out channels. Switch the reference from 14 to 10 fractional bits and check the interval around the error difference.
- In **017**, inspect the voltage transient after adding two capacitors. In **018**, reconstruct the same echoes with two propagation models.
- In **013**, select both lost and gained hits to isolate four of the twelve example queries.
- In **001**, import the two logs in `labs/01-logloom/examples`. Set the worker offset to `+08:00` and merge, then search for `req-1042`. The worker receives the job 115 ms before the API timeout. The log viewer uses Chinese controls.

Nine projects run locally from this archive, including 001, 013 and the seven electronics labs from 014 to 020. The [011 audit](labs/011-sample.md) and [012 rate table](labs/012-sample.csv) include a policy violation and failed checks. Run command examples from their respective source repositories with the documented dependencies. External links require a connection.

[sources.json](sources.json) records all 20 revisions. For each of the 30 bundled files it lists the source path or build command, size and SHA-256. The `output` field gives the generated path or `stdout` for standard output. Run `python verify.py` from the extracted folder with Python 3.9 or later to check all 51 files in [SHA256SUMS](SHA256SUMS), including the profile, images, styles and scripts. With Node.js 22 run `node --test portfolio.test.mjs` to check experiment links in both languages. For full datasets and reproduction tools, check out the recorded revision of each source repository.
