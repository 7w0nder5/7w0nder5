// The two strings in each pair are Chinese and English. Each route opens a
// built-in experiment. None of the links include an imported dataset.
const projects = [
  {
    implementation: 'fpga/summary.md',
    fpga: ['单乘法器每 6 拍接收一个符号。诊断模式省 8 块 RAM，多用 190 个逻辑单元，布线估计 25.01–25.22 MHz。未上板。','One multiplier accepts a symbol every six cycles. Diagnostics save eight RAM blocks at a cost of 190 logic cells. Estimated limits of 25.01–25.22 MHz. Board untested.'],
    comparison: {
      source: 'fpga/summary.md',
      title: ['串口一定要回传每个符号吗？','Do we need every symbol over UART?'],
      unit: ['12 MHz · 1 Mbaud · TX 仿真','12 MHz · 1 Mbaud · TX simulation'],
      rows: [['帧长','Bytes'],['帧起点间隔','Frame period'],['RAM 块','RAM blocks']],
      values: [[['逐码','Full trace'],'4,104 B','42.2352 ms','17'],[['诊断','Diagnostic'],'24 B','1.0244 ms','9']],
      note: ['在下一帧训练期间发送校验值、错误统计和首个异常。均衡器速度不变，逐符号排查仍需完整回放。','Send the CRC, counts and first fault during training of the next frame. Equalizer speed stays fixed. Per-symbol debugging still needs the full trace.']
    },
    measurement: 'fpga/transfer.json',
    design: 'fpga/summary_board.sv',
    id: 19, name: 'LaneScope', repo: '019-lanescope', tags: 'PAM4 · FFE / DFE · RTL',
    subject: ['高速串行链路', 'High-speed serial links'],
    question: ['同一帧数据，均衡能挽回多少误码？', 'How many bit errors can equalization recover?'],
    finding: ['370 mm 仿真背板传输 8,192 位。直接判决错 1,405 位，前馈均衡后剩 33 位，再加判决反馈只剩 11 位。', 'On a simulated 370 mm backplane, direct decisions miss 1,405 of 8,192 bits. Feedforward equalization leaves 33 errors. Decision feedback brings that down to 11.'],
    note: ['切换到量程配对，比较 12 位和 14 位小数。在 14 位系数限幅的 6,796 帧里，12 位少错 1,355,524 位。其余帧合计多错 116 位。分组差异不能单独证明因果。', 'Compare 12 and 14 fractional bits. The 12-bit format saves 1,355,524 errors on the 6,796 frames where 14-bit taps clip, and adds 116 elsewhere. This split alone cannot establish causality.'],
    experiments: [['eye','接收眼图','Receiver eye'],['comparison','串口诊断','UART diagnostics'],['transfer','跨帧校准','Next-frame calibration'],['transfer?channel=705','通道 705 反例','Channel 705'],['calibration','分段校准','Holdout GMI'],['pairs','量程配对','RTL pairs'],['replay?channel=50895&replica=0','通道 50895','Trial 50895'],['tie','等距路径','Tied paths']],
    probe: 'comparison',
    evidence: 'fpga/summary.json',
    script: 'fpga/summary.py',
    result: ['通道 705 上，5 个误判比特抵消其余 4,091 位的校准收益。排查这种问题需要逐码数据。固定 ROM 自检只传 24 字节摘要，在训练期间完成发送。TX 仿真的相邻帧间隔从 506,822 缩至 12,293 拍。','On channel 705, five wrong bits outweigh GMI gains on 4,091 correct bits. Debugging needs the full trace. For a fixed ROM self-test, sending just 24 bytes during training cuts the simulated TX frame period from 506,822 clocks to 12,293.'],
    command: 'python -B fpga/summary.py'
  },
  {
    fpga: ["修复长恢复计数下的 8 位限流回绕。254 组参数各检查 767 拍。布线估计 35.58 MHz。未上板。", "Fixed an 8-bit recovery overflow. Checked 767 cycles on each of 254 parameter pairs. Routed estimate 35.58 MHz. Board untested."],
    comparison: {
      source: 'docs/manual.md',
      title: ['总电流不变，布局还能用吗？','Does the layout survive a load shift?'],
      unit: ['35 °C · 68 A · 达标布局数','35 °C · 68 A · feasible layouts'],
      rows: [['原负载','Original'],['调整后','Shifted'],['两者同时满足','Both']],
      values: [[['2 A 到计算区','2 A to compute'],'1','5','0'],[['2 A 到 I/O','2 A to I/O'],'1','5','1']],
      note: ['从第一路移走 2 A。逐一检查完好、单开路和双开路的 40、50、61 mV 限值。均温直流模型共枚举 12,870 种布局。','Move 2 A off the first rail. Check 12,870 layouts for intact, single and double outages at 40, 50 and 61 mV in a uniform-temperature DC model.']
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
    result: ['把四路电流从 24、21、14、9 A 改到 22、23、14、9 A。分别有 1 个和 5 个布局满足全部三档预算，却没有共同解。把这 2 A 转给 I/O 则保留原布局。按导通焊点和负载缓存，两个端点的 952,380 个工况只需求解 64,636 个系统。','Change the four currents from 24, 21, 14, 9 A to 22, 23, 14, 9 A. One and five layouts meet all limits respectively, with none in common. Moving 2 A to I/O preserves the original layout. Caching by contacts and load reduces 952,380 cases to 64,636 solves.'],
    command: 'node cli.mjs place-pair pads 40 50 61 22 23 14 9'
  },
  {
    id: 18, name: 'EchoLoom', repo: '018-echoloom', tags: 'FMC · TFM · RTL',
    subject: ['超声阵列成像', 'Ultrasonic array imaging'],
    question: ['图像里最亮的点，真的有反射体吗？', 'Does the brightest pixel locate a reflector?'],
    finding: ['对同一组 20 × 20 通道回波，直线声路把峰值放在了空处。逐阵元考虑折射后，峰位回到预设的 (2, 18) mm。', 'Straight paths place the brightest peak in empty space. Correcting for refraction moves it to the simulated reflector at (2, 18) mm on the same 20 × 20 channels.'],
    note: ['点击热图同步移动两个游标，打开工程标记检查三个反射体的位置。再看钢件回放，区分合成输入和实测信号。', 'Click a map to probe both reconstructions, then show the simulated positions. Open the steel replay to compare the synthetic exercise with measured echoes.'],
    experiments: [['refraction','折射聚焦','Refraction'],['steel','钢件实测','Steel replay'],['refraction/cloud','三维点云','3D cloud']],
    probe: 'steel',
    comparison: {
      source: 'validation/pose-transfer.json',
      title: ['换一件样品，探头位置要重估吗？','Should we refit the probe pose?'],
      unit: ['前壁到时 RMS 误差 · 2,080 对留出','Front-wall RMS error · 2,080 held-out pairs'],
      rows: [['沿用原姿态','Reuse pose'],['只调截距','Refit offset'],['重估高度与倾角','Refit height and tilt']],
      values: [[['A → B','A → B'],'843.34 ns','437.01 ns','19.86 ns'],[['B → A','B → A'],'843.05 ns','440.65 ns','57.34 ns']],
      note: ['两件水浸样品均使用 128 阵元。固定水速与取峰规则，用目标件的 64 条偶数阵元自收信号拟合。评分只看奇数阵元。','Both immersion scans use 128 elements. Hold water speed and peak picking fixed. Fit 64 even-element pulse echoes on the destination scan and score odd elements only.']
    },
    design: 'rtl/echoloom_delay_sum.sv',
    evidence: 'docs/immersion.md',
    script: 'validation/pose-transfer.py',
    result: ['水浸前壁回波能分辨探头的高度和倾角。直接把 A 的姿态用于 B，前壁到时 RMS 误差为 843.34 ns。仅重估截距后为 437.01 ns，同时重估高度和倾角后为 19.86 ns。此处只验证前壁传播时间。孔槽定位使用另一组公开铝件回波。','Reusing the probe pose from A on B gives 843.34 ns RMS error for front-wall arrivals. Adjusting only the offset gives 437.01 ns. Refitting height and tilt gives 19.86 ns. This tests front-wall timing. Reflector localization uses a separate public aluminium scan.'],
    command: 'python -B validation/pose-transfer.py DATA_DIR'
  },
  {
    fpga: ["10 位校正器布线估计 17.99 MHz，未上板。独立的 12 位 DNL 预测器跑完 245,760 次 RTL 对照，覆盖所有输入码。", "The 10-bit corrector routed at an estimated 17.99 MHz. Board untested. A separate 12-bit DNL predictor passed 245,760 RTL checks."],
    comparison: {
      source: 'docs/density.md',
      title: ['固定频率，多录几次就够吗？','Does repeating a scan fill the gaps?'],
      unit: ['理想 ADC · 4 条记录共 131,072 点','Ideal ADC · 131,072 samples in four records'],
      rows: [['本次空码','Empty bins this run'],['平均空码','Expected empty bins']],
      values: [[['同一起相','Same phase'],'593','373.479'],[['独立随机','Random'],'0','41.135'],[['等间隔','Equally spaced'],'0','0']],
      note: ['本次从 0° 开始，随机试验用种子 62017。平均值按均匀起相计算。固定频率时，每次递增 0.087890625° 可覆盖全部理想码。','Start at 0° or draw phases with seed 62017. Expectations use uniform initial phase. At fixed frequency, increments of 0.087890625° cover all ideal codes.']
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
    result: ['每条记录固定 32,768 点、1,376 个正弦周期。四次等间隔起相时，理想 ADC 只要每次起相误差绝对值小于 0.0110684°，就能覆盖所有码。失配阵列四次仍漏掉码 575，五次只剩 6 个零宽度码。','Fix each record at 32,768 samples and 1,376 sine cycles. Four equally spaced starts cover all ideal codes with absolute phase errors below 0.0110684°. With mismatch, four miss code 575. Five leave only the six zero-width codes empty.'],
    command: 'node cli.mjs triggers examples/ideal.json 32768 1376 0 4'
  },
  {
    implementation: 'fpga/rate/README.md',
    pages: {rate: 'labs/020-rate.html'},
    id: 20, name: 'PullInLab', repo: '020-pullinlab', tags: 'MEMS · ADC · RTL',
    site: 'https://7w0nder5.github.io/7w0nder5/labs/020-pullinlab.html',
    subject: ['静电吸合与电容读出','MEMS pull-in and capacitive readout'],
    question: ['同样升到 4.967 V，为什么只有阶跃触限？','Why does only the step reach the stop at 4.967 V?'],
    finding: ['在默认平行板模型下，阶跃驱动使极板在 8.46 µs 触限。改成四周期斜坡后，120 µs 内最大位移只有初始间隙的 28.25%。', 'In the default parallel-plate model the step reaches the stop at 8.46 µs. With a four-cycle ramp, displacement peaks at 28.25% of the initial gap over 120 µs.'],
    note: ['第 01 区打开外部波形，载入合成示例。最大间隔先填 0.625，再改为 0.5 µs，14 个采样点仍然可用，13 个区间全部被排除。动态波形来自仿真，公开梁测量只用于静态对照。', 'Open CSV overlay in section 01 and load the synthetic data. Set Max gap to 0.625 µs, then lower it to 0.5 µs. All 14 readings remain, but no interval qualifies. Dynamics are simulated. Published beam readings cover static tests only.'],
    experiments: [['experiment','极板响应与 CSV','Response and CSV'],['rate','切断余量','Cutoff margin'],['phaseLab','采样时钟','Clock phase'],['supply','断后触限','After cutoff'],['beam','梁的静态对照','Static beam data'],['ratioLab','整数判定','Integer test']],
    probe: 'rate',
    comparison: {
      source: 'fpga/rate/README.md',
      title: ['提速后还能及时切断吗？','Will the command arrive in time?'],
      unit: ['工况 23248 · 相对原轨迹触限时刻','Case 23248 · time before the original stop'],
      rows: [['理想指令','Ideal grid'],['按实际时钟取整','Rounded to clock'],['计入附加延迟','After extra delay']],
      values: [[['加 0 ns','Add 0 ns'],'10.053 ns','2.675 ns','2.675 ns'],[['加 3 ns','Add 3 ns'],'10.053 ns','2.675 ns','−0.325 ns']],
      note: ['固定输入码。第 779 步落在第 822 拍。负值表示指令晚到。3 ns 是假设值，未计开关动作和断电后的运动。','With codes fixed, step 779 lands on clock 822. A negative margin means a late command. The extra 3 ns is hypothetical. Switching and subsequent motion are excluded.']
    },
    design: 'fpga/rate/rate_board.sv',
    fpga: ['12 MHz 输入经 PLL 升至 54 MHz。三次布线估计 56.85–58.53 MHz。逐拍对照 2,583,040 步，RTL 与通用网表各核对 81,928 字节。未上板。','A PLL takes 12 MHz to 54 MHz. Estimated limits across three routes are 56.85–58.53 MHz. Checked 2,583,040 steps and 81,928 bytes each in RTL and a generic netlist. Board untested.'],
    measurement: 'docs/beam.md',
    evidence: 'fpga/rate/results.json',
    script: 'fpga/rate/deadlines.mjs',
    result: ['读存储器、选路和阈值比较分级执行。每 135 拍推进 128 步，窗口内平均 51.2 M 步/s，步间隔为一拍或两拍。串口发送每条记录至少要 160 µs，窗口之间会等待。试着加 3 ns 延迟，检查四个工况的时间余量。','Pipelining the read, selection and threshold test lets 135 clocks advance 128 steps. Within each window this averages 51.2 M steps/s at intervals of one or two clocks. UART needs at least 160 µs per record, so windows can stall between runs. Add 3 ns and compare all four deadlines.'],
    command: 'node fpga/rate/deadlines.mjs'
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
