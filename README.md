我是 **7w0nder5**，上海交通大学电子科学与技术专业学生。我做了几组接收机、芯片供电和传感器读出实验。可以在浏览器里改参数、看波形，也可以下载代码复算。

**[20 个项目](https://7w0nder5.github.io/7w0nder5/)**　[一页项目选集](https://7w0nder5.github.io/7w0nder5/projects.html)　[下载 PDF](https://7w0nder5.github.io/7w0nder5/assets/7w0nder5-projects.pdf)　[离线 ZIP](https://github.com/7w0nder5/7w0nder5/archive/refs/heads/main.zip)　[离线说明](OFFLINE.md)　[English](README.en.md)

| 进入实验 | 先看这组对照 |
| --- | --- |
| [020 · 串口发送器的第 367 拍](https://7w0nder5.github.io/7w0nder5/labs/020-uniform.html) | 最短回放窗口有 372 拍。6 Mbaud 下仿真还剩 4 拍，改成 3 Mbaud 后，按带宽估算差 337 拍。 [时钟与回放](https://github.com/7w0nder5/020-pullinlab/blob/main/fpga/uniform/README.md) |
| [018 · 焊件 B 的 30 mm 反射峰](https://7w0nder5.github.io/018-echoloom/#steel) | 焊件 B 的 b 截面上，30 mm 处的实测反射峰比主峰低 12.82 dB。门限从 −12 调到 −18 dB 后，三个截面合计多匹配一个设计深度，也多了十个未匹配峰。 [公开数据与复算](https://github.com/7w0nder5/018-echoloom/blob/main/docs/interior.md) |
| [019 · 一帧通过 CRC 的错误数据](https://7w0nder5.github.io/7w0nder5/labs/019-telemetry.html) | 211,712 次单点注错中，只有一个改写包通过了帧结构和 CRC 检查。取消 Q8 与 Gray 判决核对，序号 1 就会出现。重新勾选，接收端会拒收这包。 [24 字节诊断帧](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/summary.md) |
| [017 · 电流往任何方向转移，能挪多少？](https://7w0nder5.github.io/7w0nder5/#comparison-017) | 68 A、35 °C、40/50/62 mV 三档预算下，把供电点 P9 换到 P13，最差方向的直流余量从约 0.2902 A 增至约 0.3401 A。 [布局复算](https://github.com/7w0nder5/017-diegrid/blob/main/docs/manual.md) |
| [016 · 频偏两端都通过，中间为什么漏码？](https://7w0nder5.github.io/7w0nder5/#comparison-016) | 四次连续采集，±0.2 ppm 两端都覆盖全部理想码。中间一处漏了 122 个。试试逐次同步。 [采样相位](https://github.com/7w0nder5/016-bitforge/blob/main/docs/density.md) |

### FPGA · iCEBreaker / iCE40UP5K

[切换五组设计对照](https://7w0nder5.github.io/7w0nder5/#comparisons)，查看每组结果的成立条件。

- **LaneScope** · [重叠两个符号的运算](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/folded_equalizer.sv)，每 6 拍启动一次。换路径后重训，60 帧中有 24 帧反而多错。
- **DieGrid** · [复现限流值回绕](https://github.com/7w0nder5/017-diegrid/blob/main/rtl/counter_tb.sv)，用 254 组计数参数验证修复。
- **BitForge** · [比较不同查找表](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md)。在这组 RP2040 数据上，多存几个进位组比增加小数位更有效。

前三项按 12 MHz 约束布线。PullInLab 需要外部同步 51.2 MHz 时钟。下表列出布线后内部路径的估计上限和功能仿真范围。四项均已生成位流，尚未上板。

| 数字设计 | 估计频率 | 仿真核对范围 | 公开测量对照 |
| --- | ---: | --- | --- |
| [019 · 带序号的诊断帧](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/summary.md) | 23.08–25.01 MHz | 每 12,293 拍 24 字节 | [插损外推](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/channels.json) |
| [017 · 四路限流保护](https://github.com/7w0nder5/017-diegrid/blob/main/fpga/README.md) | 35.58 MHz | 128 拍 × 4 路 | [电容阻抗](https://github.com/7w0nder5/017-diegrid/blob/main/validation/public-capacitor.json) |
| [016 · 10 位数字校正器](https://github.com/7w0nder5/016-bitforge/blob/main/fpga/README.md) | 17.99 MHz | 1,024 个输入码 | [进位误差](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) |
| [020 · 等间隔输入与回放](https://github.com/7w0nder5/020-pullinlab/blob/main/fpga/uniform/README.md) | 56.65–58.81 MHz | 262,144 个连续输入码及 5,120 个回放窗口 | [梁的静态吸合](https://github.com/7w0nder5/020-pullinlab/blob/main/docs/beam.md) |

020 每拍接收一个 13 位码。逐点回传需要至少 665.6 Mbit/s，串口跟不上。连续输入时，每 512 点发一包，记录是否报警和首次报警的位置。固定回放时，电脑已知工况顺序，凭收到的 20,480 字节就能还原全部 81,928 字节的结果。[查看 MEMS 动态模型](https://7w0nder5.github.io/7w0nder5/labs/020-pullinlab.html#experiment)

[![LaneScope 仿真，同一帧 8,192 位，直接判决错 1,405 位，前馈与反馈均衡后错 11 位](assets/019-lanescope.png)](https://7w0nder5.github.io/019-lanescope/#eye)

### [019 · LaneScope](https://github.com/7w0nder5/019-lanescope) · PAM4 高速串行链路

上图是 370 mm 背板的仿真眼图。同样的 8,192 位数据，直接在 ADC 输出端判决，错了 **1,405** 位。加上前馈均衡后错 **33** 位，再加判决反馈后错 **11** 位。

同样的载荷换到 600 mm 链路，加入反馈后反而比单用前馈均衡**多错 95 位**。[复算六种线长](https://github.com/7w0nder5/019-lanescope/blob/main/tests/feedback-crossover.test.mjs)

在 131,072 条仿真通道中，加反馈后误码减少的通道多于误码增加的通道，但总误码数上升了。[按速率和线长拆开看 ↗](https://7w0nder5.github.io/019-lanescope/#contrast)

同一份 SystemVerilog 跑完六种系数配置，共核对 [42.52 亿个仿真周期](https://7w0nder5.github.io/019-lanescope/#precision)。在 65,536 条留出通道上，[小数从 14 位减到 12 位](https://7w0nder5.github.io/019-lanescope/#pairs)，合计少错 **1,355,408 位**。再和 [10 位小数对照](https://7w0nder5.github.io/019-lanescope/#pairs?formatA=12&formatB=10)，只差 157 位，误码率差的配对 95% 区间跨过零。

**[打开眼图 ↗](https://7w0nder5.github.io/019-lanescope/#eye)**　[复算通道 50895](https://7w0nder5.github.io/019-lanescope/#replay?channel=50895&replica=0)　[实测通道回放](https://7w0nder5.github.io/019-lanescope/#field)　[软硬件联调](https://7w0nder5.github.io/019-lanescope/#cosim)　[复核 10 小时实验](https://github.com/7w0nder5/019-lanescope/blob/main/docs/results.md)

### [017 · DieGrid](https://github.com/7w0nder5/017-diegrid) · 多芯粒供电与电热耦合

[![DieGrid 仿真，端口 3 增加两颗去耦电容后，峰值压降从 77.91 mV 升到 85.80 mV，超过 80 mV 预算](assets/diegrid.svg)](https://7w0nder5.github.io/017-diegrid/#reversal)

**多加两颗电容，为什么供电反而越限了？** 图中两次仿真使用相同的负载。青线是原设计，橙线在约 12.9 ns 时越过 80 mV。换用另一组器件和接入位置，峰值降至 **53.71 mV**。

**[打开波形 ↗](https://7w0nder5.github.io/017-diegrid/#reversal)**　[试着换电容](https://7w0nder5.github.io/017-diegrid/#budget)　[查看电热反馈](https://7w0nder5.github.io/017-diegrid/#protect)　[复核 7 小时实验](https://github.com/7w0nder5/017-diegrid/blob/main/docs/validation.md)

| [018 · EchoLoom](https://github.com/7w0nder5/018-echoloom) · 超声阵列成像 | [016 · BitForge](https://github.com/7w0nder5/016-bitforge) · SAR ADC 设计 |
| :--- | :--- |
| [![EchoLoom](assets/018-echoloom.png)](https://7w0nder5.github.io/018-echoloom/#refraction) | [![BitForge](assets/bitforge.png)](https://7w0nder5.github.io/016-bitforge/#gradient) |
| 用同一组仿真回波成像，按直线声路计算时，最亮点落在没有反射体的位置。计入折射后，峰值回到预设的 **(2, 18) mm**。 | 一颗仿真的 10 位 ADC 有 **6 个缺码**。校准后有效位数从 8.29 升至 9.93，缺码仍然存在。 |
| [对照两幅图 ↗](https://7w0nder5.github.io/018-echoloom/#refraction) · [钢件实测](https://7w0nder5.github.io/018-echoloom/#steel) · [独立复算](https://github.com/7w0nder5/018-echoloom/blob/main/docs/results.md) | [跟踪逐位判决 ↗](https://7w0nder5.github.io/016-bitforge/#gradient) · [数字校准](https://7w0nder5.github.io/016-bitforge/#gradient/fit) · [RTL 验证](https://github.com/7w0nder5/016-bitforge/blob/main/docs/rtl.md) |

### 射频与光学测量

**[014 · WaveBench](https://github.com/7w0nder5/014-wavebench)**　三个标准件都拟合得很好，为什么第四件偏了？在[射频校准实验](https://7w0nder5.github.io/014-wavebench/#kit)中更换标准件模型，独立核查误差 RMS 从 0.19219 降至 0.000741。

**[015 · LumaStack](https://github.com/7w0nder5/015-lumastack)**　54 个波长全达标，采样点之间仍藏着一个低谷。[加密光谱网格](https://7w0nder5.github.io/015-lumastack/#audit)，在 443.90625 nm 找到透射率跌破 80% 的位置。

### 检索、推理与智能体

| 项目 | 可以复查的问题 |
| :--- | :--- |
| [013 · RankLens](https://github.com/7w0nder5/013-ranklens) | 两套检索器各命中 10 条查询，哪两条丢了最后一个命中？[查看样例数据](https://github.com/7w0nder5/013-ranklens/blob/main/examples/demo.json) |
| [012 · Load Envelope](https://github.com/7w0nder5/012-load-envelope) | 流量配比变化后，哪些实测速率仍满足延迟目标？[逐档 CSV](labs/012-sample.csv) · [查看本机实验](https://github.com/7w0nder5/012-load-envelope/blob/main/docs/local-measurements.md) |
| [011 · ToolScope Audit](https://github.com/7w0nder5/011-toolscope-audit) | 从 OpenTelemetry 轨迹核对 MCP 工具权限，区分不同服务上的同名调用。[查看审计报告](labs/011-sample.md) |
| [010 · IntentClarify](https://github.com/7w0nder5/10-intentclarify) | 用 20 个场景复核何时查证、何时追问，以及用户撤回授权后是否及时停下。 |

### 应用与开发工具

**[002 · Nalmai](https://github.com/7w0nder5/02-Nalmai)**　QQ 与 AstrBot 舞萌 DX 成绩助手。用[离线演示](https://github.com/7w0nder5/02-Nalmai/blob/main/scripts/demo.py)跑通绑定、上传、回读核验和 B50 绘图。用[双连接测试](https://github.com/7w0nder5/02-Nalmai/blob/main/tests/test_wechat_storage.py)检查解绑后迟到的响应能否写回旧资料。

| 使用场景 | 项目 |
| :--- | :--- |
| 追查一次超时 | [001 · LogLoom](https://github.com/7w0nder5/01-logloom) 对齐跨时区日志，按请求 ID 导出事件时间线。 |
| 核对一条引文 | [004 · ClaimLineage](https://github.com/7w0nder5/04-claimlineage) 保存原文快照、UTF-8 字节位置和离线证据包。 |
| 审查 npm 变更 | [003 · Lockfile Sentry](https://github.com/7w0nder5/03-lockfile-sentry) 对比锁文件与安装脚本。[009 · PackVow](https://github.com/7w0nder5/09-packvow) 检查实际打包路径。 |
| 共享数据与部署 | [005 · FixtureMask](https://github.com/7w0nder5/05-fixturemask) 按 JSON Pointer 脱敏。[007 · EnvStencil](https://github.com/7w0nder5/07-envstencil) 核对环境变量名。 |
| 跨平台交付 | [008 · PathDialect](https://github.com/7w0nder5/08-pathdialect) 扫描文件名冲突。[006 · PathRoster](https://github.com/7w0nder5/06-pathroster) 核对 SHA-256 清单。 |
