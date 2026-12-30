'use strict'
const copy = {
  skip: ['跳到项目目录', 'Skip to projects'],
  jump: ['全部项目 ↓', 'All projects ↓'],
  discipline: ['工程作品集', 'Engineering portfolio'],
  school: ['上海交通大学 · 电子科学与技术', 'Shanghai Jiao Tong University · Electronic Science and Technology'],
  heading: ['电子仿真与工程验证', 'Electronics simulation and validation'],
  summary: ['我用公开的超声回波重建焊缝截面，也用仿真波形检查串口发送器在哪一拍接受请求、PAM4 接收机在哪个符号上判错。', 'I reconstructed weld sections from public ultrasound data. I also used simulations to trace when a UART accepts a request and where a PAM4 receiver misreads a symbol.'],
  quick: ['实验记录','Lab notes'],
  qClock: ['串口发送器的第 367 拍','UART busy at cycle 367'],
  qClockAction: ['比较第 367 和 368 拍的忙信号 →','Compare busy at cycles 367 and 368 →'],
  qEcho: ['焊件 B 的 30 mm 反射峰','The 30 mm peak in weld B'],
  qEchoAction: ['调低门限，看哪些峰进了表 →','Lower the threshold and check the peak list →'],
  qLink: ['插入 E5 后仍通过 CRC 的帧','A valid CRC after inserting E5'],
  qLinkAction: ['对照包尾多出的字节 23 →','Find the stray byte 23 →'],
  resume: ['下载 PDF ↓','Download PDF ↓'],
  sheet: ['一页项目选集 →', 'One-page overview →'],
  share: ['复制项目链接', 'Copy project link'],
  proof: ['复算脚本 ↗', 'Reproduce this result ↗'],
  compare: ['设计取舍', 'Design trade-offs'],
  labs: ['精选实验', 'Featured labs'],
  offline: ['七个实验台均可离线运行', 'All seven labs run offline'],
  directory: ['项目目录', 'Project index'],
  query: ['按名称、技术或编号搜索', 'Find a name, topic or number'],
  clear: ['清空搜索条件', 'Clear filters'],
  empty: ['没有匹配的项目。', 'No matching projects.'],
  footer: ['目录和内置实验可离线打开。查看源码或访问独立站需要联网。', 'The index and bundled labs work offline. Source links and hosted labs need a connection.'],
  source: ['来源与校验值', 'Sources and checksums'],
  run: ['打开实验', 'Run lab'],
  online: ['独立站 ↗', 'Lab site ↗'],
  code: ['源码 ↗', 'Source ↗'],
  evidence: ['复核记录 ↗', 'Evidence ↗'],
  data: ['实验入口', 'Experiments'],
  example: ['在项目源码根目录运行', 'From the source repository root'],
  close: ['关闭', 'Close'],
  scope: ['筛选项目', 'Filter projects'],
  switch: ['Switch to English', '切换到中文'],
  detail: ['查看项目', 'Details'],
  read: ['使用说明 ↗', 'Guide ↗'],
  shortcut: ['复制命令', 'Copy command'],
  copied: ['已复制', 'Copied'],
  selected: ['命令已选中，请手动复制', 'Command selected. Copy to clipboard.']
}
const groups = [
  ['全部','All'],
  ['电子实验','Electronics'],
  ['检索与评估','Search & evaluation'],
  ['应用与工具','Apps & tools']
]
const labs = projects.filter(p => p.experiments)
const byId = id => document.getElementById(id)
const dialog = document.querySelector('dialog')
const query = byId('query')
let language = new URLSearchParams(location.search).get('lang') === 'en' ? 1 : 0
let featured = labs[0]
let filter = 0
const localize = pair => pair[language]
const t = id => localize(copy[id])
const number = p => String(p.id).padStart(3, '0')
const group = p => p.experiments ? 1 : p.id >= 10 ? 2 : 3
const repository = p => 'https://github.com/7w0nder5/' + p.repo
const preview = p => 'assets/' + p.repo + '.png'
const route = (p, online, experiment = p.experiments[0]) =>
  experimentUrl(p, experiment[0], languageQuery(), online)

function node(tag, cls, text) {
  const element = document.createElement(tag)
  if (cls) element.className = cls
  if (text !== undefined) element.textContent = text
  return element
}
function button(text, cls, action) {
  const el = node('button', cls, text)
  el.type = 'button'
  el.addEventListener('click', action)
  return el
}
function link(text, href, cls = 'link') {
  const el = node('a', cls, text)
  el.href = href
  if (href.startsWith('https://')) {
    el.target = '_blank'
    el.rel = 'noopener noreferrer'
  }
  return el
}
function markSelected(groupId, index) {
  Array.from(byId(groupId).children).forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)))
}
function actionsFor(p, compact = false) {
  const row = node('div','actions')
  if (p.experiments) {
    row.append(link(t('run')+' →',route(p,false),'cta'))
    if (compact && p.probe) {
      const probe = p.experiments.find(item => item[0] === p.probe)
      row.append(link(probe[language+1] + ' →',route(p,false,probe)))
    }
    if ((!compact && !p.site) || (location.protocol === 'file:' && !compact)) row.append(link(t('online'),route(p,true)))
    if (!compact) row.append(link(t('evidence'),repository(p)+'/blob/main/'+p.evidence))
  } else if (p.local) {
    const local = link(localize(p.action),p.local,'cta')
    if (p.download) local.download = ''
    row.append(local)
  }
  if (!compact) {
    const guide = language ? (p.id === 2 || p.experiments ? 'README.en.md' : 'README.md')
      : (p.id === 2 || p.experiments ? 'README.md' : 'README.zh-CN.md')
    if (!p.experiments) row.append(link(t('read'),repository(p)+'/blob/main/'+guide))
    row.append(link(t('code'),repository(p)))
  } else {
    row.append(button(t('detail'), 'link', () => showProject(p)))
  }
  return row
}
function feature(p) {
  featured = p
  const lead = node('div','lead')
  const title = node('h3','',localize(p.question))
  title.id = 'feature-name'
  const tag = node('p','eyebrow',number(p)+'   /   '+p.name+'   /   '+localize(p.subject))
  lead.append(tag,title,node('p','blurb',localize(p.finding)),actionsFor(p,true))
  const image = node('img')
  image.src = preview(p)
  image.alt = p.name+' · '+localize(p.subject)
  const figure = link('',route(p,false),'preview')
  figure.setAttribute('aria-label',t('run')+' '+p.name)
  figure.append(image)
  byId('feature').replaceChildren(lead,figure)
  byId('feature').classList.toggle('hero-eye',p.id === 19)
  markSelected('tabs',labs.indexOf(p))
}
function list() {
  const words = query.value.trim().toLowerCase().split(/\s+/)
  const rows = projects.filter(p => {
    if (filter && group(p) !== filter) return false
    const text = [p.name,number(p),p.tags,p.repo,...p.subject,...p.finding,...p.note,...groups[group(p)],
      ...(p.question || []),...(p.result || []),...(p.fpga ? ['FPGA iCE40UP5K RTL',...p.fpga] : []),
      ...(p.comparison ? [...p.comparison.title,...p.comparison.note,...p.comparison.unit] : []),
      ...(p.experiments || []).flat()].join(' ').toLowerCase()
    return words.every(q => text.includes(q))
  })
  byId('list').replaceChildren(...rows.map(p => {
    const b = button('', 'project', () => showProject(p))
    const primary = node('span','identity')
    primary.append(node('strong','',p.name),node('span','topic',localize(p.subject)))
    const chip = node('span','category',localize(groups[group(p)]))
    b.append(node('span','num',number(p)),primary,node('span','tags',p.tags),chip,node('span','arrow','↗'))
    return b
  }))
  byId('count').textContent = rows.length+' / '+projects.length
  byId('empty').hidden = rows.length !== 0
  markSelected('filters',filter)
}
const projectHash = p => '#project-' + number(p)
const languageQuery = () => language ? '?lang=en' : ''

function showProject(p) {
  history.pushState({ fromList: true }, '', projectHash(p))
  syncDetail()
}
function syncDetail() {
  const p = projects.find(item => projectHash(item) === location.hash)
  if (!p) {
    if (dialog.open) dialog.close()
    return
  }
  if (p.experiments) feature(p)
  const title = node('h2','',p.name)
  title.id = 'detail-name'
  const detail = byId('detail')
  detail.replaceChildren(node('p','eyebrow',number(p)+'  /  '+p.tags), title,
    node('h3','',localize(p.subject)), node('p','',localize(p.finding)),
    node('p','note',localize(p.note)))
  if (p.experiments) {
    const links = node('div','routes')
    for (const item of p.experiments) links.append(link(item[language+1]+' →',route(p,false,item)))
    const proof = node('div','proof',localize(p.result)+' ')
    proof.append(link(t('proof'),repository(p)+'/blob/main/'+p.script))
    detail.append(proof)
    if (p.fpga) {
      const base = repository(p)+'/blob/main/'
      const board = node('div','proof',localize(p.fpga)+' ')
      board.append(link(localize(['实现与时序 ↗','Implementation ↗']),base+(p.implementation || 'fpga/README.md')),
        ' · ',link(localize(['公开测量对照 ↗','Measured data ↗']),base+p.measurement))
      detail.append(board)
    }
    detail.append(node('h4','',t('data')),links)
  }
  if (p.command) {
    const code = node('pre','',p.command)
    code.tabIndex = 0
    const copyButton = button(t('shortcut'),'copy',async () => {
      try {
        await navigator.clipboard.writeText(p.command)
        copyButton.textContent = t('copied')
      } catch {
        const range = document.createRange()
        range.selectNodeContents(code)
        const selection = getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        copyButton.textContent = t('selected')
      }
    })
    const bar = node('div','code-title')
    bar.append(node('h4','',t('example')),copyButton)
    detail.append(bar,code)
  }
  const address = 'https://7w0nder5.github.io/7w0nder5/' + languageQuery() + projectHash(p)
  const share = button(t('share'), 'share', async () => {
    try {
      await navigator.clipboard.writeText(address)
      share.textContent = t('copied')
    } catch {
      const field = node('input', 'share')
      field.readOnly = true
      field.value = address
      field.setAttribute('aria-label', t('share'))
      share.replaceWith(field)
      field.select()
    }
  })
  detail.append(actionsFor(p),share)
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
const selections = new Map()
function comparisonCard(p) {
  const c = p.comparison
  const card = node('article', 'study')
  card.id = 'comparison-' + number(p)
  card.append(node('div','eyebrow',number(p)+' / '+p.name),node('h3','',localize(c.title)))
  const options = node('div','options')
  options.setAttribute('role','group')
  options.setAttribute('aria-label',localize(c.title))
  const stats = node('dl','stats')
  stats.setAttribute('aria-live','polite')
  function select(index) {
    selections.set(p.id,index)
    Array.from(options.children).forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)))
    stats.replaceChildren(...c.rows.flatMap((label,i)=>[
      node('dt','',localize(label)),node('dd','',c.values[index][i+1])
    ]))
  }
  c.values.forEach(([label],i)=>options.append(button(localize(label),'',()=>select(i))))
  select(selections.get(p.id) ?? 0)
  card.append(options,node('p','metric',localize(c.unit)),stats,node('p','explain',localize(c.note)),
    link(localize(['核对数据 ↗','Check data ↗']),repository(p)+'/blob/main/'+(c.source || p.measurement)))
  return card
}
function paint() {
  byId('comparisons-list').replaceChildren(...projects.filter(p=>p.comparison).map(comparisonCard))
  document.documentElement.lang = language ? 'en' : 'zh-CN'
  document.title = '7w0nder5 · '+t('heading')
  document.querySelectorAll('[data-copy]').forEach(el => { el.textContent = t(el.dataset.copy) })
  document.querySelectorAll('[data-demo]').forEach(a => {
    const p = projects.find(item => item.id === Number(a.dataset.demo))
    a.href = experimentUrl(p, p.probe, languageQuery(), false)
  })
  byId('resume').href = 'assets/7w0nder5-projects' + (language ? '-en' : '') + '.pdf'
  byId('sheet').href = 'projects.html' + languageQuery()
  byId('language').textContent = language ? '中文' : 'EN'
  byId('language').setAttribute('aria-label',t('switch'))
  byId('tabs').setAttribute('aria-label',t('labs'))
  byId('filters').setAttribute('aria-label',t('scope'))
  byId('close').setAttribute('aria-label',t('close'))
  query.placeholder = t('query')
  query.setAttribute('aria-label',t('query'))
  byId('tabs').replaceChildren(...labs.map(p => {
    const b = button('','tab',() => feature(p))
    b.append(node('span','num',number(p)),node('span','',p.name))
    return b
  }))
  byId('filters').replaceChildren(...groups.map((name,index) =>
    button(localize(name),'filter',() => {filter=index;list()})))
  feature(featured)
  list()
}
byId('tabs').addEventListener('keydown',event => {
  if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return
  event.preventDefault()
  const buttons = Array.from(byId('tabs').children)
  let i = buttons.indexOf(event.target)
  if (event.key === 'Home') i = 0
  else if (event.key === 'End') i = buttons.length-1
  else i = (i+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length
  buttons[i].focus()
  feature(labs[i])
})
byId('clear').onclick = () => { query.value=''; filter=0; list(); query.focus() }
query.addEventListener('input',list)
byId('language').onclick = () => {
  language = 1 - language
  const url = new URL(location.href)
  if (language) url.searchParams.set('lang','en')
  else url.searchParams.delete('lang')
  history.replaceState(history.state, '', url.href)
  paint()
}
window.addEventListener('hashchange', syncDetail)
// The native close event can arrive after Forward has restored another detail.
function dismissProject() {
  if (!dialog.open) return
  dialog.close()
  if (history.state?.fromList) history.back()
  else history.replaceState(null,'',location.href.split('#')[0])
}
dialog.addEventListener('cancel', event => {
  event.preventDefault()
  dismissProject()
})
byId('close').onclick = dismissProject
dialog.addEventListener('click',e => {
  if (e.target !== dialog) return
  const b = dialog.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dismissProject()
})
document.addEventListener('keydown',e => {
  if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey || dialog.open) return
  if (e.key==='/' && e.target!==query) {
    e.preventDefault()
    query.focus()
    query.select()
  }
  if (e.key==='Enter' && e.target===query) {
    e.preventDefault()
    document.querySelector('.project')?.click()
  }
})
paint()
syncDetail()
