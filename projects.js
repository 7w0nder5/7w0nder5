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
  el('limit').textContent = 'Third-party measurements · Estimated timing · No physical board tests'
}
el('print').onclick = () => window.print()

const studies = [
  {
    id: 19,
    title: pick('PAM4 接收均衡器', 'PAM4 receiver equalizer'),
    body: pick('用一个乘法器分时计算 4 个前馈和 2 个反馈抽头，每符号用 10 拍。与原并行 RTL 逐项核对 2,048 个符号，全部一致。布线后估计频率从 7.51 提至 21.63 MHz。',
      'Shared one multiplier across four feedforward and two feedback taps in ten clocks per symbol. Matched the parallel RTL on 2,048 symbols. Estimated clock rose from 7.51 to 21.63 MHz.'),
    comparison: pick('用公开 S 参数拟合 0.01–10 GHz 插损，在 10.01–20 GHz 检验。加入根号项后，16 条线缆直通路径的 RMSE 中位数下降，背板最大误差却增至 4.41 dB。',
      'Fitted public S-parameter loss up to 10 GHz and tested at 10.01–20 GHz. Adding a square-root term cut median RMSE across 16 cable paths but raised peak backplane error.'),
    label: pick('留出频段误差 · dB', 'Held-out error · dB'),
    rows: [pick(['模型','线缆¹','背板²'],['Model','Cable¹','Board²']),['kf','3.648','3.420'],['a√f + bf','0.356','4.414']],
    note: pick('¹ RMSE 中位数　² 最大绝对误差','¹ Median RMSE · ² Peak absolute error')
  },
  {
    id: 17,
    title: pick('多芯粒供电与保护', 'Chiplet power and protection'),
    body: pick('在等电荷负载下仿真去耦网络，复现新增电容使压降从 77.91 mV 增至 85.80 mV 的工况。实现四路欠压与过热保护，逐拍核对 128 拍的限流、锁存和恢复逻辑。布线后估计 37.29 MHz。',
      'Simulated a rise in droop from 77.91 to 85.80 mV after adding decoupling at fixed charge. Checked limiting, latching and recovery over 128 cycles on four lanes. Estimated clock reached 37.29 MHz.'),
    comparison: pick('按频率分组留出公开的 2,200 µF 铝电解电容扫频数据。分别拟合两个频带，量化单组串联 RLC 的宽带误差。该器件与封装去耦支路分开分析。',
      'Grouped an independent 2,200 µF capacitor sweep by frequency. Fitted a series RLC separately in each band to test its bandwidth limits. The sweep covers a different part from the package network.'),
    label: pick('阻抗幅值 · 分频带拟合', 'Impedance · separate fits'),
    rows: [pick(['上限','留出点','MAPE'],['Upper','Held out','MAPE']),['10 kHz','200','2.64%'],['8 MHz','2,140','93.99%']],
    note: pick('两组均从 4 Hz 起算','Both bands start at 4 Hz')
  },
  {
    id: 16,
    title: pick('SAR ADC 数字校正', 'SAR ADC digital correction'),
    body: pick('将逐位加减改为有符号扩位后并行求和。相同布局种子下，逻辑单元从 989 减至 506，布线后估计频率从 9.21 提至 17.99 MHz。穷举 10 位输入的 1,024 个码，校正字与饱和标志全部匹配。',
      'Sign-extended the weights before summing them in parallel. With the same seed, logic cells fell from 989 to 506 and the estimated clock rose from 9.21 to 17.99 MHz. Verified all 1,024 codes and saturation flags.'),
    comparison: pick('另用公开 RP2040 码宽统计做四折验证。仅用训练集选择最强进位类，再比较单类和全类模型在留出码上的 DNL 预测误差。',
      'Separately tested a DNL model on published RP2040 statistics. Selected the strongest carry class on training codes alone and scored four held-out folds.'),
    label: pick('DNL 预测误差 · LSB', 'DNL prediction · LSB'),
    rows: [pick(['模型','RMS'],['Model','RMS']),[pick('零预测','Zero'),'0.36371'],[pick('仅 B9','B9 only'),'0.24690'],[pick('全部进位类','All classes'),'0.04332']],
    note: pick('共 4,092 个留出码','4,092 held-out codes')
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
  links.append(node('a',pick('在线实验','Lab'),lab), node('a',pick('源码','Source'),repo),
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
