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
  el('print').textContent = 'Print / Save PDF'
  el('school').textContent = 'Shanghai Jiao Tong University · Electronic Science and Technology'
  el('title').textContent = 'Selected electronics projects'
  document.title = '7w0nder5 · ' + el('title').textContent
  el('subtitle').textContent = 'All three iCE40UP5K designs met the 12 MHz target. RTL and netlist simulations matched software.'
  el('limit').textContent = 'Public data and simulation · Estimated clocks · No board tests'
}
el('print').onclick = () => window.print()

const studies = [
  {
    id: 19,
    title: pick('PAM4 流式均衡器','Streaming PAM4 equalizer'),
    body: pick('复用一个乘法器计算 4 个前馈和 2 个反馈抽头，将相邻符号的运算重叠。启动间隔从 10 拍缩至 6 拍，代价是增加 30 个逻辑单元。布线估计为 19.98 MHz，满足 12 MHz 目标。',
      'Shared one multiplier across four forward and two feedback taps. Overlapping symbols cut the initiation interval from ten to six clocks at a cost of 30 logic cells. Estimated clock reached 19.98 MHz.'),
    comparison: pick('在连续输入和随机暂停下各核对 167,963 个 RTL 输出。用公开 S 参数模拟 15 条目标路径，重训在 60 帧中共少错 34 位，其中 24 帧变差。',
      'Checked 167,963 RTL results per run with and without stalls. On 15 paths simulated from measured S-parameters, retraining saved 34 bit errors overall but hurt 24 of 60 frames.'),
    label: pick('仿真误码数 · 同载荷','Simulated bit errors'),
    rows: [pick(['种子','迁移','重训'],['Seed','Reuse','Refit']),['19019','172','159'],['19020','136','120'],['19021','240','226'],['19022','134','143']],
    note: pick('每种策略共 491,520 位','491,520 bits per strategy')
  },
  {
    id: 17,
    title: pick('多芯粒供电与限流保护','Chiplet power and protection'),
    body: pick('定位四路保护逻辑的 8 位溢出。恢复期超过 4 拍时，限流指令会从 192 回绕到 0。改用 224 饱和上限，在 254 组计数参数下分别核对 767 拍。布线估计 35.58 MHz。',
      'Fixed an 8-bit overflow in a four-lane guard. With long recovery, the command wrapped from 192 to zero. Clamped it at 224 and checked 767 cycles for each of 254 counter pairs. Estimated clock reached 35.58 MHz.'),
    comparison: pick('用公开电容扫频检验串联 RLC 模型。仅对电阻估计加权，交错留出误差大幅下降。将 200 kHz 以上数据全部留出后，两种方法表现接近。',
      'Tested a series RLC on a public capacitor sweep. Weighting resistance alone reduced error on interleaved points. The advantage nearly vanished above the training band.'),
    label: pick('阻抗幅值 MAPE','Impedance MAPE'),
    rows: [pick(['留出方式','基准','加权 R'],['Split','Base','Wt. R']),[pick('交错','Mixed'),'93.99%','6.04%'],[pick('高频','High'),'7.75%','7.73%']],
    note: pick('交错 2,140 点 · 高频 7,800 点','2,140 mixed · 7,800 high-band')
  },
  {
    id: 16,
    title: pick('SAR ADC 校正与码宽诊断','SAR ADC correction and DNL'),
    body: pick('先扩展符号位再并行求和，将 10 位校正器回放设计从 989 个逻辑单元减至 506 个。布线估计从 9.21 提至 17.99 MHz，穷举 1,024 个输入码核对校正值及饱和标志。',
      'Sign-extended weights before parallel reduction. The 10-bit replay design fell from 989 to 506 logic cells. Estimated clock rose from 9.21 to 17.99 MHz. Checked all 1,024 codes and saturation flags.'),
    comparison: pick('另用 RP2040 公开码宽数据做四折验证，只在训练段挑选进位组。对 15 种表长和位宽组合做 245,760 次 RTL 对照，逐码验证查表逻辑。',
      'Built a separate DNL predictor using four-fold validation on RP2040 data. Selected carry classes only on training codes. Ran 245,760 RTL checks over 15 table formats.'),
    label: pick('DNL 残差 RMS · LSB','DNL error · LSB RMS'),
    rows: [pick(['槽位','4 位小数','8 位小数'],['Slots','4 frac.','8 frac.']),['2','0.16580','0.16576'],['8','0.05174','0.05155'],['12','0.04304','0.04333']],
    note: pick('同一器件的 4,092 个留出码','4,092 held-out codes · one device')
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
  const lab = 'https://7w0nder5.github.io/' + p.repo + '/' + query + '#' + p.experiments[0][0]
  info.append(node('small', String(p.id).padStart(3, '0') + '   /   ' + p.tags))
  info.append(node('h2', p.name + ' · ' + study.title),node('p', study.body), node('p', study.comparison))
  const links = document.createElement('div')
  links.className = 'links'
  links.append(node('a',pick('在线实验','Lab'),lab), node('a','RTL',repo+'/blob/main/'+p.design),
    node('a','FPGA',repo + '/blob/main/fpga/README.md'),
    node('a',pick('数据对照','Data check'),repo + '/blob/main/' + p.measurement))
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
