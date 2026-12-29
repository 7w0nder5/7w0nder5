'use strict'

const en = new URLSearchParams(location.search).get('lang') === 'en'
const pick = (zh, english) => en ? english : zh
const el = id => document.getElementById(id)
const query = en ? '?lang=en' : ''

if (en) {
  document.documentElement.lang = 'en'
  el('back').textContent = '← All projects'
  el('back').href += query
  el('home').href += query
  el('switch').textContent = '中文'
  el('switch').href = 'projects.html'
  el('pdf').href = 'assets/7w0nder5-projects-en.pdf'
  el('print').textContent = 'Print / Save PDF'
  el('school').textContent = 'Shanghai Jiao Tong University · Electronic Science and Technology'
  el('title').textContent = 'Selected electronics projects'
  document.title = '7w0nder5 · ' + el('title').textContent
  el('subtitle').textContent = 'Digital design, power integrity and sensing. Open each experiment to reproduce the comparison.'
  el('limit').textContent = 'Simulations and public data · FPGA designs have not been tested on a board.'
}
el('print').onclick = () => window.print()

const studies = [
  {
    id: 19, lab: 'transfer?channel=705', title: pick('PAM4 链路与均衡器','PAM4 equalizer'),
    body: pick('复用一个乘法器处理 4 个前馈和 2 个反馈抽头，将启动间隔从 10 拍缩至 6 拍，增加 30 个逻辑单元。', 'Shared a multiplier across six taps. Overlapping symbols cut the initiation interval from 10 to 6 cycles for 30 extra logic cells.'),
    comparison: pick('另用 256 条仿真通道选规则，512 条留出通道各用首帧已知数据校准 BCJR。次帧 GMI 比不缩放平均高 0.004847 bit/UI，111 条退步。', 'Tuned on 256 simulations. Scaled BCJR scores from known first frames on 512 held-out channels. Next-frame GMI gained 0.004847 bit/UI on average over no scaling. It fell on 111.'),
    label: pick('次帧 GMI · bit/UI','Next-frame GMI · bit/UI'),
    rows: [pick(['通道','原始','缩放'],['Channel','Raw','Scaled']),['705','1.95373','1.85919'],['628','1.80087','1.88326']],
    note: pick('留出组最大降幅与升幅','Largest drop and gain on holdout'),
    evidence: 'docs/transfer.md'
  },
  {
    id: 17, lab: 'pads', title: pick('芯片供电网络与容错布局','Power grid fault tolerance'),
    body: pick('用位掩码标记导通焊点，复用相同拓扑的求解结果。遍历 12,870 种八焊点布局，476,190 个工况只需求解 32,318 个系统。', 'Keyed nodal solves by surviving contacts. Testing 12,870 eight-pad layouts required 32,318 distinct solves across 476,190 operating cases.'),
    comparison: pick('在 68 A 均温直流模型中联合检查三档压降。35 °C 仅一个布局达标，升至 37 °C 后无解。', 'Applied three voltage budgets together at 68 A. The uniform-temperature DC model admits one layout at 35 °C and none at 37 °C.'),
    label: pick('35 °C · 压降预算','35 °C · droop budgets'),
    rows: [pick(['开路数','上限 mV','剩余布局'],['Opens','mV','Layouts']),['0','40','1,471'],['≤ 1','50','282'],['≤ 2','61','1']],
    note: pick('按表中顺序累计筛选','Survivors after each constraint'),
    evidence: 'docs/manual.md'
  },
  {
    id: 16, lab: 'ideal/phases', title: pick('10 位 SAR ADC 与采样诊断','10-bit SAR ADC and sampling'),
    body: pick('对权重先做符号扩展再并行累加。校正器回放设计由 989 个逻辑单元减至 506 个，穷举 1,024 个码核对输出与饱和标志。', 'Sign extension and a parallel adder tree cut the replay design from 989 to 506 logic cells. Verified all 1,024 codes and saturation flags.'),
    comparison: pick('固定采样点数，只换正弦周期数。理想 ADC 的 593 个空码全部消失，失配阵列剩余 6 个与静态零宽码一致。', 'One extra sine cycle filled 593 empty bins on the ideal ADC. With mismatch, six remained. All six had zero static width.'),
    label: pick('仿真 · 空码数','Simulation · empty bins'),
    rows: [pick(['周期数','理想','失配'],['Cycles','Ideal','Mismatch']),['1,376','593','593'],['1,377','0','6']],
    note: pick('32,768 点 · 0° 起相','32,768 samples · 0° initial phase'),
    evidence: 'docs/density.md'
  },
  {
    id: 18, lab: 'steel', title: pick('超声阵列成像与标定','Ultrasonic array calibration'),
    body: pick('重建公开钢件回波。固定名义孔深 25 mm，用外侧 8 个阵元拟合横向位置、声速与时零，用内侧 10 个阵元检验。', 'Fixed the nominal depth at 25 mm in a public steel scan. Fitted position, speed and time zero on eight outer elements. Tested on ten inner elements.'),
    comparison: pick('联合拟合降低训练误差，却放大留出误差。改变取峰窗后，估计声速从搜索下限跳到上限，无法据此确定材料声速。', 'The fit worsened holdout error. A gate change moved the speed estimate to the opposite search bound.'),
    label: pick('到达时间 RMS 误差 · ns','Arrival RMS error · ns'),
    rows: [pick(['收发对','名义','拟合'],['Pairs','Nominal','Fitted']),[pick('外侧 64','64 outer'),'284.18','259.84'],[pick('内侧 100','100 inner'),'57.23','207.71']],
    note: pick('同一钢件 · 7.5–10.5 µs 取峰','One specimen · 7.5–10.5 µs gate'),
    evidence: 'tests/steel-check.test.mjs'
  },
  {
    id: 20, lab: 'experiment', title: pick('MEMS 静电吸合与电容读出','MEMS pull-in and readout'),
    body: pick('模拟极板受力、运动和电容报警。终值同为 4.967 V，阶跃在 8.46 µs 触限，四周期斜坡在 120 µs 内仅走过 28.25% 的间隙。', 'At 4.967 V a simulated step hit the stop in 8.46 µs. A four-cycle ramp to the same voltage peaked at 28.25% of the gap over 120 µs.'),
    comparison: pick('合并两条波形的时间节点，逐段积分并排除过长采样间隔。用独立高斯求积核对偏差和均方根误差。', 'Integrated residuals on a shared time grid, excluded long gaps and verified the result with Gaussian quadrature.'),
    label: pick('合成波形 · RMSE','Synthetic trace · RMSE'),
    rows: [pick(['权重','范围','nm'],['Weight','Support','nm']),[pick('逐点','Sample'),pick('14 点','14 pts'),'5.00'],[pick('时间','Time'),'8.125 µs','7.53']],
    note: pick('时间统计基于线性插值','Time metrics use linear interpolation'),
    evidence: 'docs/measurement.md'
  }
]

function node(tag, text, href) {
  const item = document.createElement(tag)
  item.textContent = text
  if (href) item.href = href
  return item
}
for (const study of studies) {
  const p = projects.find(item => item.id === study.id)
  const section = document.createElement('section')
  const info = document.createElement('div')
  const repo = 'https://github.com/7w0nder5/' + p.repo
  const lab = (p.site || 'https://7w0nder5.github.io/' + p.repo + '/') + query + '#' + study.lab
  info.append(node('small', String(p.id).padStart(3, '0') + '   /   ' + p.tags))
  info.append(node('h2', p.name + ' · ' + study.title),node('p', study.body), node('p', study.comparison))
  const links = document.createElement('div')
  links.className = 'links'
  links.append(node('a',pick('复现实验','Experiment'),lab),
    node('a',pick('核对结果','Evidence'),repo + '/blob/main/' + study.evidence),
    node('a',pick('源码','Source'),repo))
  if (p.design) links.append(node('a','RTL',repo+'/blob/main/'+p.design))
  if (p.fpga) links.append(node('a','FPGA',repo + '/blob/main/fpga/README.md'))
  info.append(links)
  const table = document.createElement('table')
  table.createCaption().textContent = study.label
  for (const [i, values] of study.rows.entries()) {
    const row = table.insertRow()
    for (const [j, value] of values.entries()) {
      const cell = node(i && j ? 'td' : 'th',value)
      if (!i || !j) cell.scope = i ? 'row' : 'col'
      row.append(cell)
    }
  }
  const results = document.createElement('div')
  results.append(table,node('div',study.note))
  section.append(info,results)
  el('studies').append(section)
}
