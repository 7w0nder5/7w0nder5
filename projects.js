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
    id: 20, lab: 'uniform', title: pick('等间隔采样与串口传输','Continuous capture and UART'),
    body: pick('用外部 51.2 MHz 同步时钟逐拍接收 13 位码，每 512 点上报首个报警。iCE40 两套顶层共六次布线均满足内部时序约束。','Designed a 13-bit input for an external 51.2 MHz clock. Reported the first alarm per 512 samples. All six iCE40 routes met internal timing.'),
    comparison: pick('固定回放每窗发送 4 字节。按实验顺序还原 5,120 帧，RTL 与功能网表各核对 81,928 字节，全程无溢出。','In a separate fixed sweep, sent four bytes per window. Reconstructed all 81,928 reference bytes across 5,120 frames in RTL and netlist tests with no overruns.'),
    label: pick('回放最短窗口 · 372 拍','Shortest sweep window · clocks'),
    rows: [pick(['传输','准备与就绪','余量'],['Wire','Setup','Spare']),['342','26','4']],
    note: pick('6 Mbaud · 仅发送事件','6 Mbaud · events only'),
    evidence: 'fpga/uniform/results.json'
  },
  {
    id: 18, lab: 'steel', title: pick('超声阵列内部缺陷定位','Ultrasonic defect localization'),
    body: pick('用折射全聚焦法重建公开铝件与钢焊件回波。铝件孔、槽峰位距名义中心 0.50、1.77 mm。焊件按名义深度单独评分。','Reconstructed public immersion scans with refracted total focusing. Hole and notch peaks in aluminium lay 0.50 and 1.77 mm from nominal centers. Scored weld depths separately.'),
    comparison: pick('焊件 B 的三截面共四处名义深度。放宽门限找回 30 mm 弱峰，额外峰从 5 个增到 15 个。','Across three sections of weld B, lowering the threshold recovered the 30 mm peak. Extra peaks rose from five to fifteen.'),
    label: pick('焊件 B · 深度容差 ±2 mm','Weld B · ±2 mm depth tolerance'),
    rows: [pick(['门限','匹配','额外峰'],['Gate','Matches','Extra']),['−12 dB','3 / 4','5'],['−18 dB','4 / 4','15']],
    note: pick('仅比较峰深与名义深度','Peak versus nominal depth only'),
    evidence: 'docs/interior.md'
  },
  {
    id: 19, lab: 'telemetry', title: pick('PAM4 均衡与串口错帧恢复','PAM4 packet recovery'),
    body: pick('将序号与 CRC-16 纳入 24 字节诊断包，保持 12,293 拍的串口帧间隔。用 17 条实测路径的 S 参数仿真 32 组接收流。','Added sequencing and CRC-16 to a 24-byte diagnostic packet without changing the 12,293-clock frame period. Simulated 32 streams using 17 measured paths.'),
    comparison: pick('复现插入一字节仍通过校验的错包。联合检查符号计数与 Q8 判决后，211,712 次注错中均找回下一完整包，无错包被接收。','Found an insertion that passed CRC. Checking counts and Q8 decisions rejected all altered packets and recovered the next intact packet in 211,712 trials.'),
    label: pick('插入 E5 · 首次异常','Insert E5 · first fault'),
    rows: [pick(['数据','Q8','判决'],['Data','Q8','Gray']),[pick('原包','Original'),'−499','01'],[pick('错包','Edited'),'−6658','01']],
    note: pick('低于 −512 应判为 00','Below −512 requires 00'),
    evidence: 'fpga/transport.json'
  },
  {
    id: 17, lab: 'pads', title: pick('芯片供电与容错布局','Power grid fault tolerance'),
    body: pick('在 68 A 均温直流模型中检查完好、单开路与双开路压降，按任意区域间可转移电流的最坏值选取焊点。','Screened layouts for intact, single and double outages in a 68 A DC grid. Ranked them by the worst redistribution limit across all regions.'),
    comparison: pick('将 P9 换为 P13，可转移量提升 17.2%。限制条件由完好时的节点 240 变为 P1、P4 同时开路时的节点 0。','Replacing P9 with P13 raised the limit by 17.2%. The bottleneck moved from node 240 with all pads intact to node 0 when P1 and P4 opened.'),
    label: pick('全方向转移量 · 35 °C','Redistribution limit · 35 °C'),
    rows: [pick(['保留 P9','改用 P13'],['Keep P9','Use P13']),['0.290223 A','0.340091 A']],
    note: pick('压降预算 40 / 50 / 62 mV','Budgets of 40 / 50 / 62 mV'),
    evidence: 'docs/manual.md'
  },
  {
    id: 16, lab: 'ideal/phases', title: pick('10 位 SAR ADC 采样诊断','10-bit SAR ADC sampling'),
    body: pick('推导频偏抵消触发步长的条件。四条连续记录在 ±0.2 ppm 两端都覆盖全部理想码，区间内部却漏掉 122 个码。','Derived where frequency drift cancels the trigger step. Four consecutive records covered every ideal code at both endpoints but missed 122 codes inside the range.'),
    comparison: pick('逐条恢复相位基准。频偏绝对值 ≤0.2 ppm、起相误差 ≤0.1 ns 时，模型内四条记录可覆盖全部 1,024 码。','Restoring the phase reference per record guarantees all 1,024 ideal codes in the model within 0.2 ppm and 0.1 ns trigger error.'),
    label: pick('连续采集 · 漏采码数','Continuous · missed codes'),
    rows: [pick(['频偏 ppm','漏码'],['Offset, ppm','Missed']),['±0.2','0'],['≈ −0.177428','122']],
    note: pick('0° 起相 · 无附加触发误差','0° start · no added trigger error'),
    evidence: 'docs/density.md'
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
  const lab = experimentUrl(p, study.lab, query, true)
  info.append(node('small', String(p.id).padStart(3, '0') + '   /   ' + p.tags))
  info.append(node('h2', p.name + ' · ' + study.title),node('p', study.body), node('p', study.comparison))
  const links = document.createElement('div')
  links.className = 'links'
  links.append(node('a',pick('复现实验','Experiment'),lab),
    node('a',pick('核对结果','Evidence'),repo + '/blob/main/' + study.evidence),
    node('a',pick('源码','Source'),repo))
  if (p.design) links.append(node('a','RTL',repo+'/blob/main/'+p.design))
  if (p.fpga) links.append(node('a','FPGA',repo + '/blob/main/' + (p.implementation || 'fpga/README.md')))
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
