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
  el('subtitle').textContent = 'Four reproducible simulations in link design, power delivery, data conversion and ultrasound.'
  el('limit').textContent = 'Simulation results for fixed inputs. Each study links to its code and test.'
}
el('print').onclick = () => window.print()

const studies = [
  {
    id: 19,
    title: pick('PAM4 接收均衡', 'PAM4 receiver equalization'),
    body: pick('在 26.5625 GBd 下固定 8,192 位载荷，扫描六种线长。以单独使用前馈均衡为基准，加入判决反馈后，370 mm 链路少错 22 位，600 mm 链路反而多错 95 位。用已知正确的历史判决复算，检查错误传播的影响。',
      'Sweep six lengths at 26.5625 GBd on the same 8,192 bits. Adding feedback to the feedforward equalizer saves 22 errors at 370 mm but adds 95 at 600 mm. Replay with correct past decisions to isolate error propagation.'),
    label: pick('误码数 / 8,192 位', 'Errors per 8,192 bits'),
    rows: [['mm', 'FFE', 'FFE + DFE'], ['370', '33', '11'], ['600', '1,418', '1,513']]
  },
  {
    id: 17,
    title: pick('多芯粒供电网络', 'Chiplet power delivery'),
    body: pick('用 RLC 瞬态模型做 2 × 2 对照，在负载总电荷和直流压降相同的条件下，分别改变去耦电容和开关时序。单独加电容就越过 80 mV 预算，两项一起改动时，峰值比按单项变化相加的预测值高 1.23 mV。',
      'Vary decoupling and switching time in a 2 × 2 RLC study at fixed charge and DC droop. Extra capacitance alone breaks the 80 mV budget. Changing both factors exceeds the additive prediction by 1.23 mV.'),
    label: pick('峰值压降 / mV', 'Peak droop / mV'),
    rows: [pick(['时序','原配置','加电容'],['Timing','Base','Added C']),
      [pick('同步','Sync'),'77.91','85.80'],[pick('错峰','Spread'),'88.63','97.74']]
  },
  {
    id: 16,
    title: pick('10 位 SAR ADC 校准', '10-bit SAR ADC calibration'),
    body: pick('用 4,096 点正弦记录估算有效位数，再从静态转移曲线逐码核对输入区间。样本中没有出现的 46 个码里，仅 6 个区间宽度为零。逐位校准改善了频谱表现，仍需单独检查静态缺码。',
      'Estimate ENOB from 4,096 sine samples and check each bin against the static transfer curve. Of 46 absent codes, only six have zero width. Digital calibration improves ENOB while the static gaps remain.'),
    label: pick('同一条正弦记录', 'Same sine record'),
    rows: [pick(['指标','校准前','校准后'],['Metric','Raw','Calibrated']),['ENOB','8.29','9.93'],[pick('缺码','Gaps'),'6','6']]
  },
  {
    id: 18,
    title: pick('双层介质超声聚焦', 'Two-layer ultrasound imaging'),
    body: pick('在同一帧 20 × 20 通道回波上对照直线声路和折射声路，最强峰从 (7, 25.5) mm 回到预设反射点 (2, 18) mm。仅将重建时的下层声速改动 ±5%，峰深就偏移 1 mm。',
      'Reconstruct a 20 × 20 echo frame with straight and refracted paths. Refraction moves the peak from (7, 25.5) mm to the target at (2, 18) mm. A ±5% lower-layer speed error shifts the depth by 1 mm.'),
    label: pick('重建声速与峰深', 'Speed bias and depth'),
    rows: [pick(['偏差','深度 / mm'],['Bias','Depth / mm']),['−5%','17'],['0%','18'],['+5%','19']]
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
  info.append(node('h2', p.name + ' · ' + study.title),node('p', study.body))
  const links = document.createElement('div')
  links.className = 'links'
  links.append(node('a',pick('在线实验','Lab'),lab), node('a',pick('源码','Source'),repo),
    node('a',pick('复算脚本','Test'),repo + '/blob/main/' + p.script))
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
  section.append(info,table)
  el('studies').append(section)
}
