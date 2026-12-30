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
    body: pick('按外部 51.2 MHz 时钟逐拍读取 13 位码。每 512 点发一包，记录有无报警及首报位置。两套 iCE40 设计共六次布线，内部时序均达标。','An external 51.2 MHz clock drives the 13-bit input. Every 512 samples, the UART reports the first alarm or sends a no-alarm flag. Both iCE40 designs met internal timing in all six runs.'),
    comparison: pick('固定回放每窗发 4 字节。按工况顺序还原 5,120 帧，RTL 和功能网表仿真各核对 81,928 字节，均无溢出。','Fixed replay sends four bytes per window. RTL and netlist tests each recovered all 81,928 bytes across 5,120 frames without overruns.'),
    label: pick('回放最短窗口 · 372 拍','Shortest sweep window · clocks'),
    rows: [pick(['传输','准备与就绪','余量'],['Wire','Setup','Spare']),['342','26','4']],
    note: pick('6 Mbaud · 每窗一包','6 Mbaud · one packet per window'),
    evidence: 'fpga/uniform/results.json'
  },
  {
    id: 18, lab: 'steel', title: pick('超声阵列内部缺陷定位','Ultrasonic defect localization'),
    body: pick('用公开的铝件和钢焊件回波做折射全聚焦成像。铝件上，孔和槽的峰位分别偏离设计中心 0.50 mm 和 1.77 mm。焊件只核对深度。','I used TFM with refraction correction on public ultrasound data. In aluminum, the peaks were 0.50 mm from the hole center and 1.77 mm from the notch center. For welds I checked depth only.'),
    comparison: pick('焊件 B 的三个截面共核对四处设计深度。放宽门限后，30 mm 处的弱峰进入峰表，额外峰从 5 个增至 15 个。','Lowering the threshold recovered the 30 mm peak in weld B and raised the unmatched count from 5 to 15 across three sections.'),
    label: pick('焊件 B · 深度容差 ±2 mm','Weld B · ±2 mm depth tolerance'),
    rows: [pick(['门限','匹配','额外峰'],['Gate','Matches','Extra']),['−12 dB','3 / 4','5'],['−18 dB','4 / 4','15']],
    note: pick('仅比较峰深与名义深度','Peak versus nominal depth only'),
    evidence: 'docs/interior.md'
  },
  {
    id: 19, lab: 'telemetry', title: pick('PAM4 均衡与串口错帧恢复','PAM4 packet recovery'),
    body: pick('用 17 条实测路径的 S 参数仿真 32 组接收数据。加入序号和 CRC-16 后，诊断包仍为 24 字节，帧间隔仍为 12,293 拍。','I simulated 32 streams using S-parameters from 17 measured paths. Adding sequence numbers and CRC-16 kept the packet size at 24 bytes and the period at 12,293 clocks.'),
    comparison: pick('插入 E5 后有一包仍能通过 CRC。再核对符号计数和 Q8 判决，211,712 次注错均找回下一完整包，未误收错包。','One frame passed CRC after I inserted E5. With symbol count and Q8 checks, the receiver rejected every corrupt frame and found the next intact one in all 211,712 trials.'),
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
