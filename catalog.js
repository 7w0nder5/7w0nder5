// The two strings in each pair are Chinese and English. Each route opens a
// built-in experiment. None of the links include an imported dataset.
const projects = [
  {
    fpga: ["单乘法器同时处理两个在途符号，启动间隔 6 拍，延迟 9 拍。布线估计 19.98 MHz。未上板。", "One multiplier overlaps two symbols. Initiation interval 6 clocks, latency 9 clocks. Routed estimate 19.98 MHz. Board untested."],
    comparison: {
      title: ["换一条路径，值得重训吗？", "Does retraining always help?"],
      unit: ["载荷仿真误码数", "Simulated bit errors"],
      rows: [["源路径抽头", "Transferred"], ["本地重训", "Retrained"]],
      values: [[["全部", "All"], 682, 648], [["19019", "19019"], 172, 159], [["19020", "19020"], 136, 120], [["19021", "19021"], 240, 226], [["19022", "19022"], 134, 143]],
      note: ["切换随机种子。每组用 15 条实测路径仿真 122,880 位。种子 19022 下，重训反而多错 9 位。", "Each seed covers 122,880 simulated bits on 15 measured paths. Retraining adds nine errors for seed 19022."],
    },
    measurement: 'fpga/transfer.json',
    design: 'fpga/folded_equalizer.sv',
    id: 19, name: 'LaneScope', repo: '019-lanescope', tags: 'PAM4 · FFE / DFE · RTL',
    subject: ['高速串行链路', 'High-speed serial links'],
    question: ['同一帧数据，均衡能挽回多少误码？', 'How many bit errors can equalization recover?'],
    finding: ['370 mm 仿真背板传输 8,192 位。直接判决错 1,405 位，前馈均衡后剩 33 位，再加判决反馈只剩 11 位。', 'On a simulated 370 mm backplane, direct decisions miss 1,405 of 8,192 bits. Feedforward equalization leaves 33 errors. Decision feedback brings that down to 11.'],
    note: ['切换到量程配对，比较 12 位和 14 位小数。在 14 位系数限幅的 6,796 帧里，12 位少错 1,355,524 位。其余帧合计多错 116 位。分组差异不能单独证明因果。', 'Compare 12 and 14 fractional bits. The 12-bit format saves 1,355,524 errors on the 6,796 frames where 14-bit taps clip, and adds 116 elsewhere. This split alone cannot establish causality.'],
    experiments: [['eye','接收眼图','Receiver eye'],['transfer','跨帧校准','Next-frame calibration'],['transfer?channel=705','通道 705 反例','Channel 705'],['calibration','分段校准','Holdout GMI'],['pairs','量程配对','RTL pairs'],['replay?channel=50895&replica=0','通道 50895','Trial 50895'],['tie','等距路径','Tied paths']],
    probe: 'transfer?channel=705',
    evidence: 'docs/transfer.md',
    script: 'tests/transfer.test.mjs',
    result: ['前一帧的置信度校准能沿用吗？用 256 条模拟通道选定缩放规则。其余 512 条各用已知首帧载荷定倍率，在次帧上检验 BCJR 软输出。硬判决不变。相对不缩放，GMI 平均增加 0.004847 bit/UI，仍有 111 条退步。打开通道 705，检查 5 个误判比特为何抵消其余 4,091 位的收益。轮换 15 种分组后，有 1 种选了直接沿用倍率。', 'Does calibration transfer to another frame? After choosing a rule on 256 simulated channels, calibrate each held-out BCJR channel on its known first payload. Hard decisions stay fixed. Mean next-frame GMI rose by 0.004847 bit/UI over no scaling on 512 held-out channels. It fell on 111 of them. Inspect channel 705 to see five wrong bits outweigh gains on 4,091 correct ones. One of 15 balanced splits selected direct reuse.'],
    command: 'node tools/lab.mjs transfer 705'
  },
  {
    fpga: ["修复长恢复计数下的 8 位限流回绕。254 组参数各检查 767 拍。布线估计 35.58 MHz。未上板。", "Fixed an 8-bit recovery overflow. Checked 767 cycles on each of 254 parameter pairs. Routed estimate 35.58 MHz. Board untested."],
    comparison: {
      title: ["低频拟合能外推多远？", "Does the fit extrapolate?"],
      unit: ["电容阻抗幅值 MAPE", "Impedance magnitude MAPE"],
      rows: [["原拟合", "Baseline"], ["仅加权 R", "Weight R"], ["加权 R、X", "Weight R and X"]],
      values: [[["频点留出", "Interleaved"], "93.99%", "6.04%", "8.52%"], [["高频外推", "Above 200 kHz"], "7.75%", "7.73%", "16.01%"]],
      note: ["公开扫频中，交错留出 2,140 点时差距明显。留出 200 kHz 以上全部 7,800 点时，单独加权电阻的优势缩小。", "Weighting resistance helps on 2,140 interleaved readings. Its benefit nearly vanishes on all 7,800 readings above 200 kHz."],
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
    result: ['把完好、单开路和双开路的示例上限设为 40、50、61 mV。均温 35 °C、总负载 68 A 下，12,870 个布局只有一个达标。升到 37 °C 后，最坏双开路压降超过 61 mV。这个温度只用于直流模型。', 'Set the three example budgets to 40, 50 and 61 mV. At 68 A and a uniform 35 °C only one of 12,870 layouts passes. At 37 °C its worst double outage exceeds 61 mV. The temperature applies to the DC model.'],
    command: 'node cli.mjs place-limit pads 40 50 61'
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
      source: 'docs/formats.md',
      title: ['换取峰窗，标定还能用吗？','Does the gate affect calibration?'],
      unit: ['钢件内侧 100 对 · 到时 RMS 误差','100 inner pairs · arrival RMS error'],
      rows: [['名义模型','Nominal'],['用外侧阵元拟合','Fit on outer elements']],
      values: [[['宽门','Wide'],'57.23 ns','207.71 ns'],[['跟踪门','Tracked'],'57.23 ns','89.82 ns']],
      note: ['宽门为 7.5–10.5 µs。跟踪门以名义到时为中心，前后各取 0.35 µs。训练组只改变 3 个峰，拟合声速就从搜索下限跳到上限。两组均来自同一帧公开回波。','The wide gate spans 7.5–10.5 µs. Tracking within 0.35 µs of nominal arrival changes just three training picks and moves speed from one search bound to the other. Both use the same public scan.']
    },
    design: 'rtl/echoloom_delay_sum.sv',
    evidence: 'docs/formats.md',
    script: 'tests/steel-check.test.mjs',
    result: ['这组公开钢件回波的名义孔深为 25 mm。在外侧 64 对收发路径上联合拟合横向位置、声速与时零，到时 RMS 误差从 284.18 降至 259.84 ns。在同一帧内侧 100 对未参与拟合的路径上，误差从 57.23 增至 207.71 ns。试着改变取峰时间窗。', 'At a fixed 25 mm depth in one public steel scan, fitting lateral position, sound speed and time zero cut arrival RMS error from 284.18 to 259.84 ns on 64 outer pairs. It rose from 57.23 to 207.71 ns on 100 disjoint inner pairs. Change the peak gate to test sensitivity.'],
    command: 'node cli.mjs steel-check'
  },
  {
    fpga: ["10 位校正器布线估计 17.99 MHz，未上板。独立的 12 位 DNL 预测器跑完 245,760 次 RTL 对照，覆盖所有输入码。", "The 10-bit corrector routed at an estimated 17.99 MHz. Board untested. A separate 12-bit DNL predictor passed 245,760 RTL checks."],
    comparison: {
      title: ["多存几项，还是多留几位？", "More entries or more precision?"],
      unit: ["DNL 残差 RMS / LSB", "DNL residual RMS / LSB"],
      rows: [["2 槽", "2 slots"], ["8 槽", "8 slots"], ["12 槽", "12 slots"]],
      values: [[["4 位小数", "4 frac."], "0.16580", "0.05174", "0.04304"], [["8 位小数", "8 frac."], "0.16576", "0.05155", "0.04333"], [["12 位小数", "12 frac."], "0.16577", "0.05157", "0.04332"]],
      note: ["同一颗 RP2040 的 4,092 个留出码。增加表长比加小数位更有效。这个指标只衡量码宽预测。", "Across 4,092 held-out codes on one RP2040, adding entries matters more than adding fractional bits. This tests code-width prediction."],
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
    result: ['固定 32,768 个采样点、0° 起相。把正弦周期数从 1,376 改为 1,377，理想 ADC 的空码从 593 个降至 0。失配阵列仍有 6 个空码，与静态零码宽位置一致。', 'Keep 32,768 samples and zero starting phase. Increasing sine cycles from 1,376 to 1,377 clears all 593 empty bins in the ideal ADC. The mismatched converter keeps six, exactly at the independently verified zero-width codes.'],
    command: 'node --test tests/phases.test.mjs'
  },
  {
    id: 20, name: 'PullInLab', repo: '020-pullinlab', tags: 'MEMS · ADC · RTL',
    site: 'https://7w0nder5.github.io/7w0nder5/labs/020-pullinlab.html',
    subject: ['静电吸合与电容读出','MEMS pull-in and capacitive readout'],
    question: ['同样升到 4.967 V，为什么只有阶跃触限？','Why does only the step reach the stop at 4.967 V?'],
    finding: ['在默认平行板模型下，阶跃驱动使极板在 8.46 µs 触限。改成四周期斜坡后，120 µs 内最大位移只有初始间隙的 28.25%。', 'In the default parallel-plate model the step reaches the stop at 8.46 µs. With a four-cycle ramp, displacement peaks at 28.25% of the initial gap over 120 µs.'],
    note: ['第 01 区打开外部波形，载入合成示例。最大间隔先填 0.625，再改为 0.5 µs，14 个采样点仍然可用，13 个区间全部被排除。动态波形来自仿真，公开梁测量只用于静态对照。', 'Open CSV overlay in section 01 and load the synthetic data. Set Max gap to 0.625 µs, then lower it to 0.5 µs. All 14 readings remain, but no interval qualifies. Dynamics are simulated. Published beam readings cover static tests only.'],
    experiments: [['experiment','极板响应与 CSV','Response and CSV'],['phaseLab','采样时钟','Clock phase'],['supply','断后触限','After cutoff'],['beam','梁的静态对照','Static beam data'],['ratioLab','整数判定','Integer test']],
    probe: 'supply',
    comparison: {
      source: 'docs/measurement.md',
      title: ['采样点之间有多少误差？','How much error lies between readings?'],
      unit: ['14 个合成点 · 切换最大允许间隔','14 synthetic samples · select the gap limit'],
      rows: [['逐点 RMSE','Sample RMSE'],['可用时长','Valid duration'],['时间 RMSE','Time RMSE']],
      values: [[['0.625 µs','0.625 µs'],'5.00 nm','8.125 µs','7.53 nm'],[['0.5 µs','0.5 µs'],'5.00 nm','0 µs','—']],
      note: ['样表每 0.625 µs 取一点。允许线性插值时，折线会略过模型曲率。把上限改为 0.5 µs 后，13 段全被排除。横线表示缺少可用区间。','Readings are 0.625 µs apart. Linear interpolation misses the curvature of the simulation. A 0.5 µs limit excludes all 13 intervals. The dash means there is no supported duration.']
    },
    design: 'fpga/experiment.sv',
    fpga: ['回放 5,120 条记录。三次布线估计 44.31–45.79 MHz，满足 12 MHz 离线回放，低于模型按原速逐格运行所需的 51.2 MHz。未上板。','Replayed 5,120 records offline. Three place-and-route runs estimated 44.31–45.79 MHz. These meet the 12 MHz replay target and fall below the 51.2 MHz needed for real-time model steps. No board test.'],
    measurement: 'docs/beam.md',
    evidence: 'docs/measurement.md',
    script: 'tests/measurement.test.mjs',
    result: ['合成样表的逐点 RMSE 为 5.00 nm。合并两条折线的全部拐点，在有数据支持的 8.125 µs 上逐段积分，时间 RMSE 为 7.53 nm。采样间的峰值取决于插值假设。', 'Sample RMSE is 5.00 nm on the synthetic trace. Splitting at every knot of both traces and integrating over 8.125 µs gives 7.53 nm RMS. Between-sample peaks depend on interpolation.'],
    command: 'node tools/measurement.mjs examples/synthetic-displacement.csv'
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
