// The two strings in each pair are Chinese and English. Each route opens a
// built-in experiment. None of the links include an imported dataset.
const projects = [
  {
    id: 19, name: 'LaneScope', repo: '019-lanescope', tags: 'PAM4 · FFE / DFE · RTL',
    subject: ['高速串行链路', 'High-speed serial links'],
    question: ['同一帧数据，均衡能挽回多少误码？', 'How many bit errors can equalization recover?'],
    finding: ['370 mm 仿真背板传输 8,192 位。直接判决错 1,405 位，前馈均衡后剩 33 位，再加判决反馈只剩 11 位。', 'On a simulated 370 mm backplane, direct decisions miss 1,405 of 8,192 bits. Feedforward equalization leaves 33 errors. Decision feedback brings that down to 11.'],
    note: ['切换到量程配对，比较 12 位和 14 位小数。在 14 位系数限幅的 6,796 帧里，12 位少错 1,355,524 位。其余帧合计多错 116 位。分组差异不能单独证明因果。', 'Compare 12 and 14 fractional bits. The 12-bit format saves 1,355,524 errors on the 6,796 frames where 14-bit taps clip, and adds 116 elsewhere. This split alone cannot establish causality.'],
    experiments: [['eye','接收眼图','Receiver eye'],['pairs','量程配对','RTL pairs'],['replay?channel=50895&replica=0','通道 50895','Trial 50895'],['tie','等距路径','Tied paths']],
    evidence: 'docs/results.md'
  },
  {
    id: 17, name: 'DieGrid', repo: '017-diegrid', tags: 'PDN · RLC · Chiplet',
    subject: ['多芯粒供电与电热耦合', 'Chiplet power integrity'],
    question: ['多接两颗电容，压降为何反而越限？', 'Why do two extra capacitors break the droop budget?'],
    finding: ['相同负载下，峰值压降从 77.91 mV 升到 85.80 mV，越过 80 mV 预算。改变选型与位置后，峰值降至 53.71 mV。', 'Under the same load, peak droop rises from 77.91 to 85.80 mV, crossing an 80 mV budget. Changing part values and placement lowers it to 53.71 mV.'],
    note: ['先在端口 3 对照两条波形，再换一组电容。纳秒 RLC 瞬态和直流供电平面分别求解，两者的压降不可直接相加。', 'Compare the traces at port 3 before trying a different capacitor set. The nanosecond RLC and DC plane models are solved separately. Their droops cannot be added.'],
    experiments: [['reversal','瞬态压降','Transient'],['budget','电容预算','Capacitor budget'],['protect','电热保护','Thermal protection']],
    evidence: 'docs/validation.md'
  },
  {
    id: 18, name: 'EchoLoom', repo: '018-echoloom', tags: 'FMC · TFM · RTL',
    subject: ['超声阵列成像', 'Ultrasonic array imaging'],
    question: ['图像里最亮的点，真的有反射体吗？', 'Does the brightest pixel locate a reflector?'],
    finding: ['对同一组 20 × 20 通道回波，直线声路把峰值放在了空处。逐阵元考虑折射后，峰位回到预设的 (2, 18) mm。', 'Straight paths place the brightest peak in empty space. Correcting for refraction moves it to the simulated reflector at (2, 18) mm on the same 20 × 20 channels.'],
    note: ['点击热图同步移动两个游标，打开工程标记检查三个反射体的位置。再看钢件回放，区分合成输入和实测信号。', 'Click a map to probe both reconstructions, then show the simulated positions. Open the steel replay to compare the synthetic exercise with measured echoes.'],
    experiments: [['refraction','折射聚焦','Refraction'],['steel','钢件实测','Steel replay'],['refraction/cloud','三维点云','3D cloud']],
    evidence: 'docs/results.md'
  },
  {
    id: 16, name: 'BitForge', repo: '016-bitforge', tags: 'SAR ADC · FFT · Verilog',
    subject: ['混合信号与数据转换', 'Mixed-signal conversion'],
    question: ['有效位数提高了，缺失的码回来了吗？', 'Can a better ENOB still hide missing codes?'],
    finding: ['同一条正弦记录经逐位校准后，有效位数从 8.29 升至 9.93。静态输入扫描仍有六个码的区间宽度为零。', 'Calibration raises effective resolution from 8.29 to 9.93 bits on the same sine record. Six static codes still have zero input width.'],
    note: ['对照频谱与静态线性。检查 255、508–511 和 767 号输出码，再看版图或噪声变化如何影响转换。', 'Compare the spectrum with the static transfer curve. Inspect codes 255, 508–511 and 767, then vary placement or noise.'],
    experiments: [['gradient','逐位判决','SAR decisions'],['gradient/fit','数字校准','Calibration'],['gradient/static','静态线性','Linearity']],
    evidence: 'docs/rtl.md'
  },
  {
    id: 14, name: 'WaveBench', repo: '014-wavebench', tags: 'RF · S11 · OSL',
    subject: ['射频网络测量与校准', 'RF network calibration'],
    question: ['三件标准都拟合得好，第四件为什么偏了？', 'Why can a perfect three-standard fit fail an independent check?'],
    finding: ['固定同一组模拟读数，改用含寄生参数的标准件定义后，独立核查件的全带反射误差 RMS 从 0.19219 降到 0.000741。', 'With the same synthetic readings, modelling the standard parasitics reduces the independent check RMS from 0.19219 to 0.000741.'],
    note: ['比较理想定义和随频率变化的定义，关注被留出的核查件。拟合残差很小也无法排除标准件模型的系统偏差。', 'Switch between ideal and frequency-dependent models. Read the held-out standard because a small fitting residual can hide systematic model error.'],
    experiments: [['kit','校准核查','Calibration'],['repeat','重复扫频','Repeated sweeps'],['uncertainty','不确定度','Uncertainty']],
    evidence: 'docs/standards.md'
  },
  {
    id: 15, name: 'LumaStack', repo: '015-lumastack', tags: 'TMM · Optics · Metrology',
    subject: ['光电薄膜设计与测量', 'Thin-film optics'],
    question: ['54 个波长全部达标，滤光片就能通过吗？', 'Can a filter fail between 54 passing samples?'],
    finding: ['把 12 层滤光片的波长采样加密，在 443.90625 nm 找到 79.9636% 的透射率，低于 80% 的下限。', 'A finer sweep of the 12-layer filter reveals 79.9636% transmission at 443.90625 nm, below the required 80%.'],
    note: ['切换到追加波长，比较原网格与加密读数。再检查厚度误差下的设计裕量。离散网格通过无法保证整个连续波段达标。', 'Compare the extra wavelengths with the original grid, then inspect the thickness margin. Passing a sampled grid does not certify an entire band.'],
    experiments: [['audit','复查漏检','Inspect dip'],['robust','设计裕量','Design margin'],['bias','测厚偏差','Thickness bias']],
    evidence: 'docs/validation.md'
  },
  {
    id: 13, name: 'RankLens', repo: '013-ranklens', tags: 'Python · nDCG · RAG',
    subject: ['检索回归分析', 'Retrieval regression analysis'],
    finding: ['两个排序各命中 12 条查询里的 10 条，逐条检查才发现其中两条丢失了最后一个命中。', 'Two rankings each hit 10 of 12 queries. Two losses disappear in the aggregate because two other queries gain a hit.'],
    note: ['打开合成报告，勾选命中丢失和新增命中，展开 OPS-03。导出的变化清单覆盖完整比较，省去查询正文和文档列表。', 'Check both hit filters and expand OPS-03 in the synthetic report. The compact export covers all changes and omits query text and document lists.'],
    local: 'labs/013-ranklens.html', action: ['查看离线报告', 'Open offline report'],
    command: 'python -m ranklens compare examples/demo.json keyword hybrid --hit-changes changes.json --html demo.html'
  },
  {
    id: 12, name: 'Load Envelope', repo: '012-load-envelope', tags: 'Python · SLO · Inference',
    subject: ['推理服务容量', 'Inference capacity'],
    finding: ['按业务流量占比重新加权，历史双槽位样本在 8 RPS 下的最不利达标率为 78%，低于 90% 目标。', 'At 8 RPS the historical two-slot sample achieves 78% in the worst permitted mix, below the 90% target.'],
    note: ['示例退出码为 1。逐行核对不同系统的目标速率和达标率。样本仅说明测试过的条件，空白可靠性区间不能读成零。', 'Expect exit code 1. Read the tested rates and the worst pass fraction per system. An empty reliability interval is not zero.'],
    local: 'labs/012-sample.csv', action: ['保存示例 CSV', 'Save sample CSV'], download: true,
    command: 'python -m load_envelope data/local/slots-study.json --gate-system slot-2 --gate-rate-mrps 8000 --format csv'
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
    finding: ['用 18 个案例复查信息不足时，助手何时应自行查证，何时需要追问。', 'Review 18 cases to see when an assistant should check available evidence or ask a question.'],
    note: ['命令只生成不含评分细则的提问。它不会自动运行模型。测试后对照对应题号的评审表。', 'This produces a blind prompt. It runs no model. After the session, compare its actions with the rubric for that case.'],
    command: 'python evals/prompt.py clear-request'
  },
  {
    id: 2, name: 'Nalmai', repo: '02-Nalmai', tags: 'Python · AstrBot · SQLite',
    subject: ['舞萌 DX 成绩助手', 'maimai DX score assistant'],
    finding: ['用内存里的示例数据演练绑定、成绩提交、回读确认和 B50 绘图。', 'Rehearse account binding, score submission, readback and B50 rendering with in-memory data.'],
    note: ['按仓库说明安装依赖后在 PowerShell 运行，查看 data/demo-b50.png。演示不需要真实凭据。', 'After the documented dependency setup, run the demo in PowerShell and inspect data/demo-b50.png. No real credentials are needed.'],
    command: '.\\.venv\\Scripts\\python scripts\\demo.py'
  },
  {
    id: 1, name: 'LogLoom', repo: '01-logloom', tags: 'JavaScript · UTC · Logs',
    subject: ['跨服务日志时间线', 'Service log timelines'],
    finding: ['对齐两个时区后，可以看到 worker 比 API 报超时早 115 ms 收到了任务。', 'After clock alignment, the worker receives the job 115 ms before the API timeout.'],
    note: ['一起导入 labs/01-logloom/examples 下的两份日志，将 worker 时区设为 +08:00。合并后搜索 req-1042，可看到六条事件。', 'Import both logs in labs/01-logloom/examples. Set the worker offset to +08:00, merge, then search req-1042 to see six events. The viewer uses Chinese controls.'],
    local: 'labs/01-logloom/index.html', action: ['打开日志工具', 'Open LogLoom']
  },
  {
    id: 4, name: 'ClaimLineage', repo: '04-claimlineage', tags: 'Node.js · UTF-8',
    subject: ['引文溯源', 'Citation provenance'],
    finding: ['冻结来源快照，把引文绑定到精确的 UTF-8 字节范围。', 'Anchor a quote to its UTF-8 byte range in a frozen source snapshot.'],
    note: ['在没有 demo 目录的源码副本中创建工作区并导入原文。可以核实引文是否一致，论断仍需人工判断。', 'Use a clean working copy without a demo directory. Import the source and list the snapshot ID. Assessing the claim still requires human judgment.'],
    command: 'node packages/cli/src/cli.js init demo --name "示例调查"\nnode packages/cli/src/cli.js import examples/source.txt --workspace demo\nnode packages/cli/src/cli.js list --workspace demo'
  },
  {
    id: 3, name: 'Lockfile Sentry', repo: '03-lockfile-sentry', tags: 'Node.js · npm',
    subject: ['依赖变更审查', 'Lockfile changes'],
    finding: ['对照两份 npm 锁文件，定位安装脚本、解析地址和完整性值的变化。', 'Compare npm lockfiles to identify changes to install scripts, resolved URLs and integrity fields.'],
    note: ['示例有一项新增、一项移除和一项变更，退出码为 1。优先检查被标记的 @example/runner。', 'Expect one addition, one removal and one change with exit code 1. Review the flagged @example/runner first.'],
    command: 'node src/cli.js examples/before.package-lock.json examples/after.package-lock.json'
  },
  {
    id: 9, name: 'PackVow', repo: '09-packvow', tags: 'Node.js · npm',
    subject: ['发布清单核验', 'Package inventories'],
    finding: ['连续两次打包预演结果相同，仍可能把调试文件装进包里，漏掉入口文件。', 'Two stable dry runs can still include a debug file and omit the entry point.'],
    note: ['临时私有示例包先漏掉 dist/index.js，随后修复并重新核对。演示使用本地 npm 10 或 11。', 'A temporary private package omits dist/index.js. The demo repairs the inventory and verifies it with npm 10 or 11.'],
    command: 'node scripts/demo.js'
  },
  {
    id: 5, name: 'FixtureMask', repo: '05-fixturemask', tags: 'Node.js · JSON Pointer',
    subject: ['测试样本脱敏', 'Fixture redaction'],
    finding: ['只替换策略指定的字段，保留原始样本的其余字节与数字写法。', 'Replace fields selected by policy while preserving unrelated bytes and numeric formatting.'],
    note: ['先列出 JSON 指针，再人工核对策略遗漏的字段。列出路径不会更改输入文件。', 'List JSON pointers, then check the policy for omissions. Listing paths leaves the input untouched.'],
    command: 'node ./src/cli.js pointers ./examples/customer.raw.json'
  },
  {
    id: 7, name: 'EnvStencil', repo: '07-envstencil', tags: 'Node.js · .env',
    subject: ['部署配置核对', 'Environment contracts'],
    finding: ['同时找出缺失和多余键，检查报告不显示对应的环境变量值。', 'Identify missing and unexpected names without printing environment values.'],
    note: ['第二个样本的 DATABASE_URL 为空也能通过键名核对。数据库连通性需要独立检查。', 'An empty DATABASE_URL still passes the key check in the second sample. Verify connectivity separately.'],
    command: 'node scripts/demo.js'
  },
  {
    id: 8, name: 'PathDialect', repo: '08-pathdialect', tags: 'Node.js · Unicode',
    subject: ['跨平台文件名', 'Portable file names'],
    finding: ['在交付前检查大小写冲突、Unicode 规范化差异和 Windows 保留名。', 'Inspect case collisions, Unicode normalization and reserved Windows names before handoff.'],
    note: ['先检查源码目录。规则只考察文件名，不会替你改名或改写文件内容。', 'Start with the source tree. The scan leaves names and file contents unchanged.'],
    command: 'node ./bin/pathdialect.js check ./src'
  },
  {
    id: 6, name: 'PathRoster', repo: '06-pathroster', tags: 'Node.js · SHA-256',
    subject: ['目录交付验收', 'Delivery verification'],
    finding: ['检查缺失、新增和修改的文件，即使改动前后的字节数相同。', 'Find missing, extra and modified files, including same-size content changes.'],
    note: ['把清单写在被扫描目录之外，再原样核对。清单需要独立的可信传递渠道，已有清单不会被覆盖。', 'Keep the manifest outside the scanned tree and verify the original files. Transfer the manifest through a trusted channel. Existing outputs are preserved.'],
    command: 'node ./src/cli.js create ./src --output ./src.pathroster.json\nnode ./src/cli.js verify ./src --manifest ./src.pathroster.json'
  }
]
