我是 **7w0nder5**，上海交通大学电子科学与技术专业学生。我用浏览器里的仿真实验研究高速互连、芯片供电和测量误差。

**[在线作品集 · 19 个项目](https://7w0nder5.github.io/7w0nder5/)**　**[一页项目选集](https://7w0nder5.github.io/7w0nder5/projects.html)**　[离线 ZIP](https://github.com/7w0nder5/7w0nder5/archive/refs/heads/main.zip)　[English](README.en.md)

从 [PAM4 均衡](https://7w0nder5.github.io/7w0nder5/#project-019)、[芯片供电](https://7w0nder5.github.io/7w0nder5/#project-017)、[ADC 校准](https://7w0nder5.github.io/7w0nder5/#project-016) 或 [超声成像](https://7w0nder5.github.io/7w0nder5/#project-018) 进入实验。每项都附仿真条件和复算脚本。[离线使用说明](OFFLINE.md)

| 设计问题 | 打开实验后看什么 |
| --- | --- |
| [019 · 校准能改善下一段数据吗](https://7w0nder5.github.io/019-lanescope/#calibration) | 前段选出的 1.414 倍让后段 GMI 从 1.99076 降到 1.99046 bit/UI。试试更换种子。 |
| [017 · 如果两个供电焊点同时开路](https://7w0nder5.github.io/017-diegrid/#pads) | 对照 12,870 个八焊点布局。双开路最坏压降减少 1.583 mV，完好压降却增加 3.726 mV。 |
| [016 · 有空码就能判缺码吗](https://7w0nder5.github.io/016-bitforge/#sparse) | 改变独立采样数，对照空码总数和全码筛查后需要复查的数量。 |

### FPGA · iCEBreaker / iCE40UP5K

[切换三组设计对照](https://7w0nder5.github.io/7w0nder5/#comparisons)，试着改随机种子、留出整段高频，或减少定点权重的小数位。

- **LaneScope** · [重叠两个符号的运算](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/folded_equalizer.sv)，每 6 拍启动一次。换路径后重训，60 帧中有 24 帧反而多错。
- **DieGrid** · [复现限流值回绕](https://github.com/7w0nder5/017-diegrid/blob/main/rtl/counter_tb.sv)，用 254 组计数参数验证修复。
- **BitForge** · [比较不同查找表](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md)。在这组 RP2040 数据上，多存几个进位组比增加小数位更有效。

三项设计均已生成位流，满足 12 MHz 时序目标。RTL 和综合后网表的串口仿真均与软件参考一致。频率为布线后估计，尚未上板。

| 数字设计 | 估计频率 | 仿真核对范围 | 公开测量对照 |
| --- | ---: | --- | --- |
| [019 · 单乘法器均衡器](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/README.md) | 19.98 MHz | 1,024 个载荷符号 | [插损外推](https://github.com/7w0nder5/019-lanescope/blob/main/fpga/channels.json) |
| [017 · 四路限流保护](https://github.com/7w0nder5/017-diegrid/blob/main/fpga/README.md) | 35.58 MHz | 128 拍 × 4 路 | [电容阻抗](https://github.com/7w0nder5/017-diegrid/blob/main/validation/public-capacitor.json) |
| [016 · 10 位数字校正器](https://github.com/7w0nder5/016-bitforge/blob/main/fpga/README.md) | 17.99 MHz | 1,024 个输入码 | [进位误差](https://github.com/7w0nder5/016-bitforge/blob/main/docs/carry.md) |

[![LaneScope 仿真，同一帧 8,192 位，直接判决错 1,405 位，前馈与反馈均衡后错 11 位](assets/019-lanescope.png)](https://7w0nder5.github.io/019-lanescope/#eye)

### [019 · LaneScope](https://github.com/7w0nder5/019-lanescope) · PAM4 高速串行链路

**同一段背板，接收机能挽回多少误码？** 上图的 370 mm 仿真链路传了 8,192 位。直接判决错 **1,405** 位，加前馈均衡后错 **33** 位，再加判决反馈后错 **11** 位。

同样的载荷换到 600 mm 链路，加入反馈后反而比单用前馈均衡**多错 95 位**。[复算六种线长](https://github.com/7w0nder5/019-lanescope/blob/main/tests/feedback-crossover.test.mjs)

换成 131,072 条模拟通道一起看，反馈让更多通道受益，总错误数却增加了。[按速率和线长拆开看 ↗](https://7w0nder5.github.io/019-lanescope/#contrast)

同一份 SystemVerilog 跑完六种系数配置，共核对 [42.52 亿个仿真周期](https://7w0nder5.github.io/019-lanescope/#precision)。在 65,536 条留出通道上，[小数从 14 位减到 12 位](https://7w0nder5.github.io/019-lanescope/#pairs)，合计少错 **1,355,408 位**。再和 [10 位小数对照](https://7w0nder5.github.io/019-lanescope/#pairs?formatA=12&formatB=10)，只差 157 位，误码率差的配对 95% 区间跨过零。

**[打开眼图 ↗](https://7w0nder5.github.io/019-lanescope/#eye)**　[复算通道 50895](https://7w0nder5.github.io/019-lanescope/#replay?channel=50895&replica=0)　[实测通道回放](https://7w0nder5.github.io/019-lanescope/#field)　[软硬件联调](https://7w0nder5.github.io/019-lanescope/#cosim)　[复核 10 小时实验](https://github.com/7w0nder5/019-lanescope/blob/main/docs/results.md)

### [017 · DieGrid](https://github.com/7w0nder5/017-diegrid) · 多芯粒供电与电热耦合

[![DieGrid 仿真，端口 3 增加两颗去耦电容后，峰值压降从 77.91 mV 升到 85.80 mV，超过 80 mV 预算](assets/diegrid.svg)](https://7w0nder5.github.io/017-diegrid/#reversal)

**多加两颗电容，为什么供电反而越限了？** 图中两次仿真使用相同的负载。青线是原设计，橙线在约 12.9 ns 时越过 80 mV。换用另一组器件和接入位置，峰值降至 **53.71 mV**。

**[打开波形 ↗](https://7w0nder5.github.io/017-diegrid/#reversal)**　[试着换电容](https://7w0nder5.github.io/017-diegrid/#budget)　[查看电热反馈](https://7w0nder5.github.io/017-diegrid/#protect)　[复核 7 小时实验](https://github.com/7w0nder5/017-diegrid/blob/main/docs/validation.md)

| [018 · EchoLoom](https://github.com/7w0nder5/018-echoloom) · 超声阵列成像 | [016 · BitForge](https://github.com/7w0nder5/016-bitforge) · SAR ADC 设计 |
| :--- | :--- |
| [![EchoLoom](assets/018-echoloom.png)](https://7w0nder5.github.io/018-echoloom/#refraction) | [![BitForge](assets/bitforge.png)](https://7w0nder5.github.io/016-bitforge/#gradient) |
| 同一组回波，直线模型把最亮点放在了空处。加入折射后，峰值回到预设的 **(2, 18) mm**。 | 一颗仿真的 10 位 ADC 有 **6 个缺码**。校准后有效位数从 8.29 升至 9.93，缺码仍然存在。 |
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
