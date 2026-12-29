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
    id: 20, lab: 'rate', title: pick('MEMS 截止逻辑与时序验证','MEMS cutoff timing'),
    body: pick('将读码、选路与比较拆成流水级。iCE40 三次布线均满足 54 MHz 约束。每 135 拍推进 128 步，窗口内平均 51.2 M 步/s，步距不均匀。','Pipelined ROM reads, selection and comparison. Three iCE40 routes met 54 MHz. Advancing 128 steps per 135 clocks averages 51.2 M steps/s within a window, with uneven spacing.'),
    comparison: pick('用 5,120 帧核对切断逻辑。工况 23248 的第 779 步落在第 822 拍，若再加 3 ns 延迟，指令就会晚到。','Checked 5,120 frames. Step 779 lands on clock 822 in case 23248. Adding 3 ns makes the command late.'),
    label: pick('指令提前量 · ns','Command lead · ns'),
    rows: [pick(['理想','调度后','再加 3 ns'],['Ideal','Clocked','+3 ns']),['10.053','2.675','−0.325']],
    note: pick('相对仿真中未切断的触限时刻','Relative to the simulated uncut stop'),
    evidence: 'fpga/rate/results.json'
  },
  {
    id: 18, lab: 'steel', title: pick('超声阵列跨工件标定','Ultrasonic array calibration'),
    body: pick('在两件公开水浸试样上固定水速和取峰方法，用目标件 64 个偶数阵元自收回波重估探头有效高度和倾角。','Kept water speed and peak picking fixed across two public immersion scans. Fitted probe height and tilt on 64 even-element pulse echoes per target.'),
    comparison: pick('用奇数阵元的 2,080 对通道检验前壁到时。A 到 B 只平移时间基准仍有 437.01 ns 误差，重估倾角后降至 19.86 ns。','Tested 2,080 odd-element pairs. On B, adjusting only the offset left 437.01 ns RMS error. Refitting tilt as well cut it to 19.86 ns.'),
    label: pick('前壁到时 RMS 误差 · ns','Front-wall RMS error · ns'),
    rows: [pick(['方向','沿用','重估'],['Transfer','Frozen','Refit']),['A → B','843.34','19.86'],['B → A','843.05','57.34']],
    note: pick('每件一帧 · 128 阵元','One frame per specimen · 128 elements'),
    evidence: 'docs/immersion.md'
  },
  {
    id: 19, lab: 'comparison', title: pick('PAM4 均衡器与串口自检','PAM4 equalizer and self-test'),
    body: pick('复用一个乘法器实现六抽头均衡，每 6 拍接收一个符号。利用下一帧训练时间发送 CRC、错误计数和首个异常记录。','Shared a multiplier across six taps. Accepted a symbol every six clocks. Sent a CRC, counts and the first fault during training of the next frame.'),
    comparison: pick('固定输入下，诊断模式节省 8 个 RAM 块，多用 190 个逻辑单元。排查单个符号时仍可切回完整回放。','The diagnostic design saves eight RAM blocks for 190 extra logic cells. The full trace remains available for debugging individual decisions.'),
    label: pick('串口帧间隔 · 12 MHz','TX period · 12 MHz'),
    rows: [pick(['模式','字节','ms'],['Mode','Bytes','ms']),[pick('逐码','Trace'),'4,104','42.2352'],[pick('诊断','Summary'),'24','1.0244']],
    note: pick('TX 仿真 · 1 Mbaud','TX simulation · 1 Mbaud'),
    evidence: 'fpga/summary.json'
  },
  {
    id: 17, lab: 'pads', title: pick('芯片供电与容错布局','Power grid fault tolerance'),
    body: pick('按导通焊点与负载缓存节点解。枚举 12,870 种布局及双开路以内故障，两个负载共 952,380 个工况只需求解 64,636 次。','Cached nodal solves by active contacts and load. Tested 12,870 layouts with up to two opens, reducing 952,380 cases to 64,636 solves.'),
    comparison: pick('保持总电流 68 A，向另一计算区转移 2 A 后无共同布局。原布局在两个焊点开路时最多允许转移约 0.329 A。','At 68 A, shifting 2 A to another compute region left no common layout. Under a double outage the original layout tolerates just 0.329 A of shift.'),
    label: pick('共同达标布局数','Feasible layouts'),
    rows: [pick(['去向','调整后','共同'],['Shift to','New','Both']),[pick('计算区','Compute'),'5','0'],['I/O','5','1']],
    note: pick('35 °C 直流 · 40 / 50 / 61 mV','35 °C DC · 40 / 50 / 61 mV'),
    evidence: 'docs/manual.md'
  },
  {
    id: 16, lab: 'ideal/phases', title: pick('10 位 SAR ADC 与采样诊断','10-bit SAR ADC sampling'),
    body: pick('固定正弦频率和 131,072 点预算，设计四次等间隔触发。每次起相递增 0.087890625°，理想 ADC 的 593 个空码全部消失。','At fixed frequency and 131,072 samples, spaced four starts by 0.087890625°. All 593 empty bins filled on the ideal ADC.'),
    comparison: pick('失配阵列改用五次触发，仅剩 6 个静态零宽度码。用按时间顺序模拟的 924,057 次转换独立核对覆盖算法。','With mismatch, five starts left six zero-width codes empty. Cross-checked the coverage algorithm against 924,057 time-ordered conversions.'),
    label: pick('理想 ADC · 平均空码数','Ideal ADC · mean empty bins'),
    rows: [pick(['同一起相','随机','等间隔'],['Repeated','Random','Spaced']),['373.479','41.135','0']],
    note: pick('按均匀起相分布计算','Uniform starting phase'),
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
