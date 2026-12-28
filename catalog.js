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
    experiments: [['eye','接收眼图','Receiver eye'],['calibration','分段校准','Holdout GMI'],['pairs','量程配对','RTL pairs'],['replay?channel=50895&replica=0','通道 50895','Trial 50895'],['tie','等距路径','Tied paths']],
    evidence: 'docs/results.md',
    script: "tests/feedback-crossover.test.mjs",
    result: ["保持 8,192 位载荷与速率不变，复算六条线长。370 mm 时反馈比单用 FFE 少错 22 位，600 mm 时却多错 95 位。末列用已知正确历史判决做诊断。", "Replay the same 8,192 bits at six lengths. Feedback saves 22 errors over FFE at 370 mm but adds 95 at 600 mm. The oracle column uses known past decisions for diagnosis."],
    command: "node --test tests/feedback-crossover.test.mjs"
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
    experiments: [['reversal','瞬态压降','Transient'],['pads','双开路布局','Double outages'],['budget','电容预算','Capacitor budget'],['protect','电热保护','Thermal protection']],
    evidence: 'docs/validation.md',
    script: "tests/droop-interaction.test.mjs",
    result: ["把接入电容与错峰开关拆成 2×2 对照。核对四组负载电荷和直流压降，计算两个因素共同作用时额外增加的峰值压降。", "Cross capacitor placement with switching timing in four runs. Verify equal charge and DC droop before measuring the interaction in peak droop."],
    command: "node --test tests/droop-interaction.test.mjs"
  },
  {
    id: 18, name: 'EchoLoom', repo: '018-echoloom', tags: 'FMC · TFM · RTL',
    subject: ['超声阵列成像', 'Ultrasonic array imaging'],
    question: ['图像里最亮的点，真的有反射体吗？', 'Does the brightest pixel locate a reflector?'],
    finding: ['对同一组 20 × 20 通道回波，直线声路把峰值放在了空处。逐阵元考虑折射后，峰位回到预设的 (2, 18) mm。', 'Straight paths place the brightest peak in empty space. Correcting for refraction moves it to the simulated reflector at (2, 18) mm on the same 20 × 20 channels.'],
    note: ['点击热图同步移动两个游标，打开工程标记检查三个反射体的位置。再看钢件回放，区分合成输入和实测信号。', 'Click a map to probe both reconstructions, then show the simulated positions. Open the steel replay to compare the synthetic exercise with measured echoes.'],
    experiments: [['refraction','折射聚焦','Refraction'],['steel','钢件实测','Steel replay'],['refraction/cloud','三维点云','3D cloud']],
    evidence: 'docs/results.md',
    script: "tests/sound-speed.test.mjs",
    result: ["固定同一帧 20×20 通道回波，只把重建所用的下层声速改动 ±5%。观察最强峰的深度从 18 mm 移到 17 或 19 mm。", "Reuse one 20×20 capture and vary the assumed lower-layer speed by ±5%. The strongest peak moves from 18 mm to 17 or 19 mm."],
    command: "node --test tests/sound-speed.test.mjs"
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
    experiments: [['gradient','逐位判决','SAR decisions'],['sparse','空码筛查','Empty bins'],['gradient/fit','数字校准','Calibration'],['gradient/static','静态线性','Linearity']],
    evidence: 'docs/rtl.md',
    script: "tests/static-vs-dynamic.test.mjs",
    result: ["同一段正弦采样里，哪些码只是没出现，哪些码的输入区间宽度确实为零？把采样计数、静态转移曲线和校准前后的 ENOB 放在一起核对。", "Compare unseen sine-wave codes with zero-width intervals in the static transfer curve. The check also reports ENOB before and after calibration."],
    command: "node --test tests/static-vs-dynamic.test.mjs"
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
