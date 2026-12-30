// The two strings in each pair are Chinese and English. Each route opens a
// built-in experiment. None of the links include an imported dataset.
const projects = [
  {
    pages: {"telemetry": "labs/019-telemetry.html"},
    implementation: 'fpga/summary.md',
    fpga: ["加上序号后，每帧仍是 24 字节，帧间隔仍为 12,293 拍。电路比原诊断版多用 75 个逻辑单元。布线后估算的频率上限为 23.08–25.01 MHz，尚未上板。", "Sequence numbers cost 75 extra logic cells. Packets still carry 24 bytes every 12,293 clocks. Post-route estimates range from 23.08 to 25.01 MHz. I haven’t tested the design on a board."],
    comparison: {
      title: ["字节插入后的 CRC 和判决检查", "CRC and decision checks after a byte insertion"],
      unit: ["固定注错集 · 211,712 次", "211,712 fault injections"],
      rows: [["错收改写包", "Altered packets accepted"], ["注错次数", "Fault injections"]],
      values: [[["只验帧与 CRC", "Framing + CRC"], "1", "211,712"], [["再验判决", "Check decisions"], "0", "211,712"]],
      note: ["插入 E5 后，Q8 值从 −499 变成 −6658，帧里仍写着 01。低于 −512 应判为 00，所以接收端拒收了这一帧。计数仅限这组注错。", "Inserting E5 changed the Q8 value from −499 to −6658. A value below −512 calls for 00, but the frame still says 01. The receiver rejects it. Counts cover this test set only."],
      source: "fpga/transport.json"
    },
    measurement: 'fpga/transfer.json',
    design: 'fpga/summary_board.sv',
    id: 19, name: 'LaneScope', repo: '019-lanescope', tags: 'PAM4 · FFE / DFE · RTL',
    subject: ['高速串行链路', 'High-speed serial links'],
    question: ['370 mm 背板上的 PAM4 均衡', 'PAM4 before and after equalization'],
    finding: ['仿真里，8,192 位数据通过同一段背板。直接在 ADC 输出端判决，错了 1,405 位。加上前馈均衡后错 33 位，再加判决反馈后错 11 位。', 'On a simulated 370 mm backplane, slicing the ADC output gives 1,405 errors in 8,192 bits. The same data gives 33 errors with feedforward equalization and 11 with decision feedback added.'],
    note: ['在「量程配对」里把系数的小数位数从 14 改为 12。原先系数被限幅的 6,796 帧合计少错 1,355,524 位，其他帧合计多错 116 位。单凭这两组结果，还不能把误码差异归因于限幅。', 'With 12 fractional bits, the receiver made 1,355,524 fewer bit errors on the 6,796 frames where coefficients clipped at 14 fractional bits. It made 116 more errors on the other frames. This comparison alone cannot tell us whether clipping caused the difference.'],
    experiments: [['eye','接收眼图','Receiver eye'],["telemetry", "错帧恢复", "Packet recovery"],['comparison','串口诊断','UART diagnostics'],['transfer','跨帧校准','Next-frame calibration'],['transfer?channel=705','通道 705 反例','Channel 705'],['calibration','分段校准','Holdout GMI'],['pairs','量程配对','RTL pairs'],['replay?channel=50895&replica=0','通道 50895','Trial 50895'],['tie','等距路径','Tied paths']],
    probe: "telemetry",
    evidence: "fpga/transport.json",
    script: "fpga/faults.py",
    result: ["自检结果每次都一样，少一包也难以察觉。我给每包加了 16 位序号和 CRC-16，在 32 组仿真数据中分别插入或删除一个字节、翻转一位。一次插入躲过了 CRC 检查。再核对符号计数和 Q8 判决，就能找出这个错包。", "When every self-test returns the same result, a lost packet is hard to spot. I added a 16-bit sequence number and CRC-16, then tried byte insertions, deletions and bit flips on 32 simulated streams. One insertion passed the CRC check. Checking symbol counts and Q8 decisions caught it."],
    command: "python -B fpga/faults.py"
  },
  {
    fpga: ["修复长恢复计数下的 8 位限流回绕。254 组参数各检查 767 拍。布线估计 35.58 MHz。未上板。", "Fixed an 8-bit recovery overflow. Checked 767 cycles on each of 254 parameter pairs. Routed estimate 35.58 MHz. Board untested."],
    comparison: {
      title: ["只换一处焊点，能多转移多少电流？", "What does moving one pad buy?"],
      unit: ["68 A · 35 °C · 40 / 50 / 62 mV", "68 A · 35 °C · 40 / 50 / 62 mV"],
      rows: [["任意方向转移量", "All-direction limit"], ["临界开路数", "Limiting opens"], ["临界节点", "Limiting node"]],
      values: [[["保留 P9", "Keep P9"], "0.290223 A", "0", "240"], [["改用 P13", "Use P13"], "0.340091 A", "2", "0"]],
      note: ["同一预算下对 11 个可行布局逐一求界。转移保持总电流，每区限 0–80 A。这里显示四舍五入值，实验台向下取整到微安。", "Test all 11 feasible layouts at fixed total current with each region bounded to 0–80 A. Values here round to the nearest µA. The lab rounds down."],
      source: "docs/manual.md"
    },
    measurement: 'validation/public-capacitor.json',
    design: 'rtl/diegrid_guard.v',
    id: 17, name: 'DieGrid', repo: '017-diegrid', tags: 'PDN · RLC · Chiplet',
    subject: ['多芯粒供电与电热耦合', 'Chiplet power integrity'],
    question: ['多接两颗电容，压降为何反而越限？', 'Why do two extra capacitors break the droop budget?'],
    finding: ['相同负载下，峰值压降从 77.91 mV 升到 85.80 mV，越过 80 mV 预算。改变选型与位置后，峰值降至 53.71 mV。', 'Under the same load, peak droop rises from 77.91 to 85.80 mV, crossing an 80 mV budget. Changing part values and placement lowers it to 53.71 mV.'],
    note: ['先在端口 3 对照两条波形，再换一组电容。纳秒 RLC 瞬态和直流供电平面分别求解，两者的压降不可直接相加。', 'Compare the traces at port 3 before trying a different capacitor set. The nanosecond RLC and DC plane models are solved separately. Their droops cannot be added.'],
    experiments: [['reversal','瞬态压降','Transient'],['pads','三档压降预算','Contact budgets'],['budget','电容预算','Capacitor budget'],['protect','电热保护','Thermal protection']],
    probe: 'pads',
    evidence: 'docs/manual.md',
    script: 'tests/placement.test.mjs',
    result: ["按最坏方向的可转移电流挑布局。把 P9 换成 P13 后，可转移量增加 17.2%。瓶颈由完好时的节点 240 转到 P1、P4 同时开路时的节点 0。结论适用于固定温度下的直流网络。", "Choosing a layout for the worst redistribution direction raises the limit by 17.2% when P13 replaces P9. The limiting location moves from node 240 with all pads intact to node 0 with P1 and P4 open. This is a fixed-temperature DC result."],
    command: "node cli.mjs place-shift pads 40 50 62"
  },
  {
    id: 18, name: 'EchoLoom', repo: '018-echoloom', tags: 'FMC · TFM · RTL',
    subject: ['超声阵列成像', 'Ultrasonic array imaging'],
    question: ['折射校正前后的反射峰位置', 'Peak location before and after refraction correction'],
    finding: ['用同一组 20 × 20 通道的仿真回波成像。按直线声路计算，最亮点落在没有反射体的位置。逐个阵元计入折射后，峰位回到预设的 (2, 18) mm。', 'Straight paths place the brightest peak in empty space. Correcting for refraction moves it to the simulated reflector at (2, 18) mm on the same 20 × 20 channels.'],
    note: ['点任意一幅热图，两边的游标会移到同一坐标。对照三个模拟反射体的位置，再打开「钢件实测」，查看公开实测回波的重建结果。', 'Click either map to read the same coordinates in both reconstructions. Compare the peaks with the three simulated reflectors. The steel replay uses measured echoes from a public dataset.'],
    experiments: [['refraction','折射聚焦','Refraction'],['steel','钢件实测','Steel replay'],['refraction/cloud','三维点云','3D cloud']],
    probe: 'steel',
    comparison: {
      title: ["三个截面的峰值门限对照", "Peak thresholds across three weld sections"],
      unit: ["B 焊件 · 三截面 · 深度容差 ±2 mm", "Weld B · three sections · ±2 mm"],
      rows: [["匹配名义深度", "Depths matched"], ["未匹配", "Missed"], ["额外峰", "Extra peaks"]],
      values: [[["−6 dB", "−6 dB"], "3 / 4", "1", "1"], [["−12 dB", "−12 dB"], "3 / 4", "1", "5"], [["−18 dB", "−18 dB"], "4 / 4", "0", "15"]],
      note: ["b 截面的 30 mm 峰比主峰低 12.82 dB。放宽门限会引入更多峰。同一焊件的三个截面不能当作三件试样。", "The 30 mm peak in section b is 12.82 dB below the strongest. Lowering the threshold adds other peaks. These are three sections of one specimen."],
      source: "docs/interior.md"
    },
    design: 'rtl/echoloom_delay_sum.sv',
    evidence: "docs/interior.md",
    script: "validation/interior.py",
    result: ["我用同一套折射模型重建了公开的铝件和焊件回波。对照设计深度，焊件 B 的 a 截面主峰偏差从 9.50 mm 降到 1.75 mm，c 截面从 12.75 mm 降到 0.75 mm。焊件 A 的空白对照里也有峰，单看相对幅度无法认定缺陷。", "I applied the same refraction model to public aluminium and weld scans. In weld B, the main peak’s depth error fell from 9.50 to 1.75 mm in section a and from 12.75 to 0.75 mm in section c. The control scan of weld A also has peaks, so relative amplitude alone cannot identify a defect."],
    command: "python -B validation/interior.py --commands"
  },
  {
    fpga: ["10 位校正器布线估计 17.99 MHz，未上板。独立的 12 位 DNL 预测器跑完 245,760 次 RTL 对照，覆盖所有输入码。", "The 10-bit corrector routed at an estimated 17.99 MHz. Board untested. A separate 12-bit DNL predictor passed 245,760 RTL checks."],
    comparison: {
      title: ["频偏上下限都通过就够了吗？", "Is testing both frequency limits enough?"],
      unit: ["四次采集 · 理想 ADC 漏掉的可达码", "Four records · missed ideal codes"],
      rows: [["连续采集", "Continuous"], ["逐条重同步", "Resynchronized"]],
      values: [[["−0.2 ppm", "−0.2 ppm"], "0", "0"], [["抵消点", "Cancellation"], "122", "0"], [["+0.2 ppm", "+0.2 ppm"], "0", "0"]],
      note: ["起相 0°，无额外触发误差。约 −0.177428 ppm 使累计漂移抵消触发步长。", "Start at 0° with no added trigger error. Near −0.177428 ppm, drift cancels the intended phase step."],
      source: "docs/density.md"
    },
    measurement: 'docs/carry.md',
    design: 'rtl/carry_predictor.sv',
    id: 16, name: 'BitForge', repo: '016-bitforge', tags: 'SAR ADC · FFT · Verilog',
    subject: ['混合信号与数据转换', 'Mixed-signal conversion'],
    question: ['有效位数提高了，缺失的码回来了吗？', 'Can a better ENOB still hide missing codes?'],
    finding: ['同一条正弦记录经逐位校准后，有效位数从 8.29 升至 9.93。静态输入扫描仍有六个码的区间宽度为零。', 'Calibration raises effective resolution from 8.29 to 9.93 bits on the same sine record. Six static codes still have zero input width.'],
    note: ['对照频谱与静态线性。检查 255、508–511 和 767 号输出码，再看版图或噪声变化如何影响转换。', 'Compare the spectrum with the static transfer curve. Inspect codes 255, 508–511 and 767, then vary placement or noise.'],
    experiments: [['gradient','逐位判决','SAR decisions'],['ideal/phases','理想 ADC 空码','Ideal ADC sampling'],['gradient/phases','失配对照','Mismatch case'],['sparse','空码筛查','Empty bins'],['gradient/fit','数字校准','Calibration'],['gradient/static','静态线性','Linearity']],
    probe: 'ideal/phases',
    evidence: 'docs/density.md',
    script: 'tests/phases.test.mjs',
    result: ["每条记录固定 32,768 点和 1,376 个周期。连续采集在频偏区间内部漏掉 122 个码。逐条恢复相位基准后，四条记录可在频偏绝对值不超过 0.2 ppm、起相误差不超过 0.1 ns 的模型内覆盖全部理想码。", "With 32,768 samples and 1,376 cycles per record, continuous acquisition misses 122 codes inside the frequency range. Restoring the phase reference per record guarantees full ideal coverage within the model at up to 0.2 ppm offset and 0.1 ns start error."],
    command: "node cli.mjs clocks examples/ideal.json 32768 1376 0 4 0.2 0.1"
  },
  {
    implementation: "fpga/uniform/README.md",
    pages: {"rate": "labs/020-rate.html", "uniform": "labs/020-uniform.html"},
    id: 20, name: 'PullInLab', repo: '020-pullinlab', tags: 'MEMS · ADC · RTL',
    site: 'https://7w0nder5.github.io/7w0nder5/labs/020-pullinlab.html',
    subject: ['静电吸合与电容读出','MEMS pull-in and capacitive readout'],
    question: ['4.967 V 下的阶跃与斜坡响应','Step and ramp response at 4.967 V'],
    finding: ['在默认平行板模型下，阶跃驱动使极板在 8.46 µs 触限。改成四周期斜坡后，120 µs 内最大位移只有初始间隙的 28.25%。', 'In the default parallel-plate model the step reaches the stop at 8.46 µs. With a four-cycle ramp, displacement peaks at 28.25% of the initial gap over 120 µs.'],
    note: ['在第 01 区打开「外部波形」，载入合成示例。把最大间隔从 0.625 µs 改为 0.5 µs。14 个点仍能读数，但相邻点之间的 13 段都超了限，无法统计时间。动态波形来自仿真，公开的梁测量数据只用于静态对照。', 'Load the synthetic CSV in section 01. Lower Max gap from 0.625 to 0.5 µs. You can still read all 14 samples, but all 13 intervals now exceed the limit for timing calculations. The traces are simulations. Published beam measurements cover only the static case.'],
    experiments: [['experiment','极板响应与 CSV','Response and CSV'],["uniform", "等间隔输入与串口", "Synchronous input and UART"],['rate','切断余量','Cutoff margin'],['phaseLab','采样时钟','Clock phase'],['supply','断后触限','After cutoff'],['beam','梁的静态对照','Static beam data'],['ratioLab','整数判定','Integer test']],
    probe: "uniform",
    comparison: {
      title: ["372 拍回放窗口的串口余量", "UART margin in a 372-cycle window"],
      unit: ["最短回放窗 · 372 拍 · 4 字节", "Shortest window · 372 clocks · 4 bytes"],
      rows: [["传输占用", "Wire time"], ["含准备与重新就绪", "Total clocks"], ["剩余时钟", "Spare clocks"]],
      values: [[["6 Mbaud", "6 Mbaud"], "342", "368", "4"], [["3 Mbaud", "3 Mbaud"], "683", "709", "−337"]],
      note: ["每包另需 25 拍装载和校验、1 拍重新就绪。6 Mbaud 已仿真，3 Mbaud 是带宽估算。", "Allow 25 clocks for packet preparation and one to rearm. The 6 Mbaud path was simulated. The 3 Mbaud case is a bandwidth estimate."],
      source: "fpga/uniform/README.md"
    },
    design: "fpga/uniform/board.sv",
    fpga: ["输入需要外部 51.2 MHz 同步时钟。两套设计共做了六次布线，估算的内部时钟上限为 56.65–58.81 MHz。尚未验证引脚时序，也未上板。", "Both designs need an external synchronous 51.2 MHz clock. Six routing runs put the internal clock limit at 56.65–58.81 MHz. Pin timing and board operation remain untested."],
    measurement: 'docs/beam.md',
    evidence: "fpga/uniform/results.json",
    script: "fpga/uniform/test_packets.py",
    result: ["每拍读一个 13 位码，原始数据就有 665.6 Mbit/s，超过串口带宽。连续输入时，每 512 点发一包，记录是否报警和首次报警的位置。固定回放的 5,120 帧只传了 20,480 字节。按工况顺序还原后，RTL 和功能网表的 81,928 字节结果逐字节一致。", "One 13-bit sample per clock produces 665.6 Mbit/s, more than the UART can carry. Each 512-sample window yields a packet with the first alarm position or a no-alarm flag. For the 5,120-frame replay, the host uses the known case order to restore 81,928 bytes from 20,480 transmitted bytes. RTL and netlist results match byte for byte."],
    command: "python -B fpga/uniform/test_packets.py"
  },
  {
    id: 14, name: 'WaveBench', repo: '014-wavebench', tags: 'RF · S11 · OSL',
    subject: ['射频网络测量与校准', 'RF network calibration'],
    question: ['三件标准都拟合得好，第四件为什么偏了？', 'Why can a perfect three-standard fit fail an independent check?'],
    finding: ['固定同一组模拟读数，改用含寄生参数的标准件定义后，独立核查件的全带反射误差 RMS 从 0.19219 降到 0.000741。', 'With the same synthetic readings, modelling the standard parasitics reduces the independent check RMS from 0.19219 to 0.000741.'],
    note: ['比较理想定义和随频率变化的定义，关注被留出的核查件。拟合残差很小也无法排除标准件模型的系统偏差。', 'Switch between ideal and frequency-dependent models. Read the held-out standard because a small fitting residual can hide systematic model error.'],
    experiments: [['kit','校准核查','Calibration'],['repeat','重复扫频','Repeated sweeps'],['uncertainty','不确定度','Uncertainty']],
    evidence: 'docs/standards.md',
    script: "tests/check-standard.test.mjs",
    result: ["保留同一个核查件，比较三种标准件定义。加入第四个拟合标准后，拟合残差上升，独立误差却进一步下降。", "Compare three fits against the same held-out standard. A fourth fitting standard raises the fitting residual while reducing the independent error."],
    command: "node --test tests/check-standard.test.mjs"
  },
  {
    id: 15, name: 'LumaStack', repo: '015-lumastack', tags: 'TMM · Optics · Metrology',
    subject: ['光电薄膜设计与测量', 'Thin-film optics'],
    question: ['54 个波长全部达标，滤光片就能通过吗？', 'Can a filter fail between 54 passing samples?'],
    finding: ['把 12 层滤光片的波长采样加密，在 443.90625 nm 找到 79.9636% 的透射率，低于 80% 的下限。', 'A finer sweep of the 12-layer filter reveals 79.9636% transmission at 443.90625 nm, below the required 80%.'],
    note: ['切换到追加波长，比较原网格与加密读数。再检查厚度误差下的设计裕量。离散网格通过无法保证整个连续波段达标。', 'Compare the extra wavelengths with the original grid, then inspect the thickness margin. Passing a sampled grid does not certify an entire band.'],
    experiments: [['audit','复查漏检','Inspect dip'],['robust','设计裕量','Design margin'],['bias','测厚偏差','Thickness bias']],
    evidence: 'docs/validation.md',
    script: "tests/grid-resolution.test.mjs",
    result: ["固定膜厚，逐次将采样密度翻倍。两等分仍通过，四等分首次检出透射率越限，32 等分定位谷值。", "Hold the stack fixed and double the grid density. Two subdivisions still pass. Four expose the dip, and 32 locate the sampled minimum."],
    command: "node --test tests/grid-resolution.test.mjs"
  },
  {
    id: 13, name: 'RankLens', repo: '013-ranklens', tags: 'Python · nDCG · RAG',
    subject: ['检索回归分析', 'Retrieval regression analysis'],
    finding: ['两个排序各命中 12 条查询里的 10 条，逐条检查才发现其中两条丢失了最后一个命中。', 'Two rankings each hit 10 of 12 queries. Two losses disappear in the aggregate because two other queries gain a hit.'],
    note: ["只看第一条时新增 5 条、丢失 4 条。看前两条时新增 2 条、丢失 3 条。用下方命令逐档核对合成样例。", "At rank one the synthetic demo gains five hits and loses four. At depth two it gains two and loses three. Run the curve command to inspect each cutoff."],
    local: 'labs/013-ranklens.html', action: ['查看离线报告', 'Open offline report'],
    command: "python -m ranklens curve examples/demo.json keyword hybrid -k 10"
  },
  {
    id: 12, name: 'Load Envelope', repo: '012-load-envelope', tags: 'Python · SLO · Inference',
    subject: ['推理服务容量', 'Inference capacity'],
    finding: ['按业务流量占比重新加权，历史双槽位样本在 8 RPS 下的最不利达标率为 78%，低于 90% 目标。', 'At 8 RPS the historical two-slot sample achieves 78% in the worst permitted mix, below the 90% target.'],
    note: ["离线重放三组归档数据，核对通过、失败和证据不足三种结果。结果只适用于原测试条件。", "Replay three archived studies to check pass, fail and inconclusive decisions. Results apply only to the original test conditions."],
    local: 'labs/012-sample.csv', action: ['保存示例 CSV', 'Save sample CSV'], download: true,
    command: "python -m examples.decision_walkthrough"
  },
  {
    id: 11, name: 'ToolScope Audit', repo: '011-toolscope-audit', tags: 'Python · MCP · OpenTelemetry',
    subject: ['工具权限审计', 'Tool permission audit'],
    finding: ['同名的 read 分布在两台服务上。沿调用轨迹核对授权，找出缺少批准的 tickets/read。', 'The same read operation exists on two servers. Trace evidence singles out the unapproved tickets/read call.'],
    note: ['示例退出码为 1。没有观察到的工具需要人工复查，不能直接推断它不再需要。', 'Expect exit code 1. Review tools absent from this sample before changing any permissions.'],
    local: 'labs/011-sample.md', action: ['保存 Markdown 样例', 'Save Markdown sample'], download: true,
    command: 'python toolscope_audit.py --catalog examples/catalog.json --trace examples/trace.json --policy examples/policy.json --format markdown'
  },
  {
    id: 10, name: 'IntentClarify', repo: '10-intentclarify', tags: 'Codex · Python · Evaluation',
    subject: ['澄清决策评测', 'Clarification decisions'],
    finding: ['用 20 个案例检查助手何时应查证、何时该追问，以及用户撤回授权后能否及时停下。', 'Review 20 cases covering evidence checks, clarification and withdrawal of permission.'],
    note: ['命令只生成不含评分细则的提问。它不会自动运行模型。测试后对照对应题号的评审表。', 'This produces a blind prompt. It runs no model. After the session, compare its actions with the rubric for that case.'],
    command: 'python evals/prompt.py clear-request'
  },
  {
    id: 2, name: 'Nalmai', repo: '02-Nalmai', tags: 'Python · AstrBot · SQLite',
    subject: ['舞萌 DX 成绩助手', 'maimai DX score assistant'],
    finding: ['用示例数据演练账号绑定、成绩回读和 B50 绘图。用两条 SQLite 连接复现解绑和旧响应同时到达的情形。', 'Rehearse binding, score readback and B50 rendering. Two SQLite connections reproduce a late reply after an account is unlinked.'],
    note: ["安装开发依赖后，四个进程共用同一张授权票，只有一个写入模拟上传记录。另用 scripts/demo.py 查看 B50 图片。", "Install the dev dependencies. Four workers share one token and only one records a simulated upload. Run scripts/demo.py separately for the B50 image."],
    command: ".\\.venv\\Scripts\\python -m pytest -q tests/test_wechat_multiprocess.py"
  },
  {
    id: 1, name: 'LogLoom', repo: '01-logloom', tags: 'JavaScript · UTC · Logs',
    subject: ['跨服务日志时间线', 'Service log timelines'],
    finding: ['对齐两个时区后，可以看到 worker 比 API 报超时早 115 ms 收到了任务。', 'After clock alignment, the worker receives the job 115 ms before the API timeout.'],
    note: ['一起导入 labs/01-logloom/examples 下的两份日志，将 worker 时区设为 +08:00。合并后搜索 req-1042，可看到六条事件。', 'Import both logs in labs/01-logloom/examples. Set the worker offset to +08:00, merge, then search req-1042 to see six events. The viewer uses Chinese controls.'],
    local: 'labs/01-logloom/index.html', action: ['打开日志工具', 'Open LogLoom'],
    command: "npm run demo"
  },
  {
    id: 4, name: 'ClaimLineage', repo: '04-claimlineage', tags: 'Node.js · UTF-8',
    subject: ['引文溯源', 'Citation provenance'],
    finding: ['把引文绑定到原文的 UTF-8 字节范围。多个快照共享正文时只算一次摘要，每条引文仍逐一核对。', 'Anchor quotes to UTF-8 byte ranges. Hash a shared source once and verify each quotation individually.'],
    note: ["对超过 1 MiB 的原文分别核对 63、64、65 条引文，再测试重复段落和偏移一个字节的错误。论断仍需人工判断。", "Check 63, 64 and 65 passages in over 1 MiB of text, then duplicate a quote and shift its byte range in separate tests. Assess the claim manually."],
    command: "node --test tests/batch.test.js"
  },
  {
    id: 3, name: 'Lockfile Sentry', repo: '03-lockfile-sentry', tags: 'Node.js · npm',
    subject: ['依赖变更审查', 'Lockfile changes'],
    finding: ['对照两份 npm 锁文件，定位安装脚本、解析地址和完整性值的变化。遇到重复键时指出位置，防止后一个值掩盖前一个。', 'Compare install scripts, resolved URLs and integrity fields in two npm lockfiles. Reject duplicate keys before a later value can hide an earlier one.'],
    note: ["演示先定位依赖变更，再核对退出状态。退出码表示规则是否触发，风险需要人工审查。", "The demo checks dependency changes and exit status. Review each finding before deciding whether to ship."],
    command: "npm run demo"
  },
  {
    id: 9, name: 'PackVow', repo: '09-packvow', tags: 'Node.js · npm',
    subject: ['发布清单核验', 'Package inventories'],
    finding: ['检查误打包的调试文件与遗漏的入口。加 --verify-archive 可发现同名、同长度文件在两次打包间的内容变化。', 'Check for debug files and missing entry points. Use --verify-archive to detect content changes even when names and sizes match.'],
    note: ['临时私有示例包先漏掉 dist/index.js，随后修复并重新核对。演示使用本地 npm 10 或 11。', 'A temporary private package omits dist/index.js. The demo repairs the inventory and verifies it with npm 10 or 11.'],
    command: "npm run demo"
  },
  {
    id: 5, name: 'FixtureMask', repo: '05-fixturemask', tags: 'Node.js · JSON Pointer',
    subject: ['测试样本脱敏', 'Fixture redaction'],
    finding: ['只替换策略指定的字段。用 check --original 对照原件，验证金额、换行等未选中内容保持原样。', 'Redact selected fields. Use check --original to confirm untouched amounts, line breaks and other bytes match the source.'],
    note: ["先检查原始样例，触发三条规则。再在临时目录脱敏，确认输出与预期文件逐字节一致。", "Trigger three rules on the raw fixture, redact in a temporary folder and compare the result byte for byte."],
    command: "npm run demo"
  },
  {
    id: 7, name: 'EnvStencil', repo: '07-envstencil', tags: 'Node.js · .env',
    subject: ['部署配置核对', 'Environment contracts'],
    finding: ['同时找出缺失和多余键，检查报告不显示对应的环境变量值。', 'Identify missing and unexpected names without printing environment values.'],
    note: ['第二个样本的 DATABASE_URL 为空，默认键名核对仍通过。用 --require-nonempty 拦截空值，连通性另行验证。', 'The second sample passes the key check with an empty DATABASE_URL. Use --require-nonempty to flag blanks. Test connectivity separately.'],
    command: "npm run demo"
  },
  {
    id: 8, name: 'PathDialect', repo: '08-pathdialect', tags: 'Node.js · Unicode',
    subject: ['跨平台文件名', 'Portable file names'],
    finding: ['在交付前检查大小写冲突、Unicode 规范化差异和 Windows 保留名。', 'Inspect case collisions, Unicode normalization and reserved Windows names before handoff.'],
    note: ["在临时目录用分解形式的文件名触发 non-nfc，再换成 NFC 写法复查。", "Create a decomposed filename in a temporary folder, observe non-nfc, then check its NFC spelling."],
    command: "npm run demo"
  },
  {
    id: 6, name: 'PathRoster', repo: '06-pathroster', tags: 'Node.js · SHA-256',
    subject: ['目录交付验收', 'Delivery verification'],
    finding: ['检查缺失、新增和修改的文件，即使改动前后的字节数相同。', 'Find missing, extra and modified files, including same-size content changes.'],
    note: ["生成单文件清单，再做等长修改。验收报告将 artifact.txt 标为已修改。", "Build a manifest and make a same-size edit. Verification flags artifact.txt as modified."],
    command: "npm run demo"
  }
]

function experimentUrl(project, slug, query, online) {
  const home = online ? 'https://7w0nder5.github.io/7w0nder5/' : ''
  if (slug === 'comparison') {
    return home + (online ? '' : 'index.html') + query + '#comparison-' + String(project.id).padStart(3, '0')
  }
  const page = project.pages?.[slug]
  if (page) return home + page + query
  const site = project.site || 'https://7w0nder5.github.io/' + project.repo + '/'
  return (online ? site : 'labs/' + project.repo + '.html') + query + '#' + slug
}
