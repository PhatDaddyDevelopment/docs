export const ExportLookup = ({ cats, data }) => {
  const [cat, setCat] = useState(2)
  const [sel, setSel] = useState('s-AddMoney')
  const [copied, setCopied] = useState('')
  const [query, setQuery] = useState('')

  // ?export=s-AddMoney (links from the All Exports page) opens that export
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get('export')
    const hit = data.find((e) => e[2] + '-' + e[1] === want)
    if (hit) {
      setCat(hit[0])
      setSel(want)
    }
  }, [])

  const key = (e) => e[2] + '-' + e[1]
  const side = (e) => (e[2] === 's' ? 'server' : 'client')
  const list = data.filter((e) => e[0] === cat).sort((a, b) => a[1].localeCompare(b[1]) || a[2].localeCompare(b[2]))
  const item = list.find((e) => key(e) === sel) || list[0]
  const call = `exports.pdd_bridge:${item[1]}(${item[3]})`
  const box = 'w-full rounded-lg border border-zinc-950/20 dark:border-white/20 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 px-3 py-2 text-sm'

  // Search: every word must match the name, category, side or description
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const rank = (e) => (e[1].toLowerCase().startsWith(words[0]) ? 0 : e[1].toLowerCase().includes(words[0]) ? 1 : 2)
  const hits = words.length
    ? data
        .filter((e) => words.every((w) => `${e[1]} ${cats[e[0]]} ${side(e)} ${e[4]}`.toLowerCase().includes(w)))
        .sort((a, b) => rank(a) - rank(b) || a[1].localeCompare(b[1]))
    : []
  const pick = (e) => {
    setCat(e[0])
    setSel(key(e))
    setQuery('')
  }

  const pickCat = (value) => {
    if (value === 'all') {
      window.location.assign('/pdd-bridge/all-exports')
      return
    }
    const next = Number(value)
    const first = data.filter((e) => e[0] === next).sort((a, b) => a[1].localeCompare(b[1]))[0]
    setCat(next)
    setSel(key(first))
  }

  return (
    <div className="not-prose">
      <div className="relative mb-3">
        <input
          type="search"
          autoComplete="off"
          aria-label="Search exports"
          placeholder="Search: a name or a topic, like money or police"
          className={box}
          value={query}
          onChange={(ev) => setQuery(ev.target.value)}
          onKeyDown={(ev) => {
            if (ev.key === 'Escape') setQuery('')
            if (ev.key === 'Enter' && hits[0]) pick(hits[0])
          }}
        />
        {words.length > 0 && (
          <div className="absolute inset-x-0 z-10 mt-1 max-h-80 overflow-auto rounded-lg border border-zinc-500 bg-white dark:bg-zinc-900 p-1">
            {hits.slice(0, 8).map((e) => (
              <button
                key={key(e)}
                type="button"
                className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-1.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800"
                onClick={() => pick(e)}
              >
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {e[1]}
                  <span className="block text-xs font-normal text-zinc-600 dark:text-zinc-400">{cats[e[0]]}</span>
                </span>
                <span className="rounded-md border border-zinc-500 px-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">{side(e)}</span>
              </button>
            ))}
            {hits.length === 0 && <div className="px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400">✕ Nothing matches. Try a shorter word.</div>}
            {hits.length > 8 && <div className="px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400">{hits.length - 8} more. Add a word to narrow it.</div>}
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="text-sm text-zinc-600 dark:text-zinc-400">
          Category
          <select className={box} value={cat} onChange={(ev) => pickCat(ev.target.value)}>
            <option value="all">All exports (A to Z) →</option>
            {cats.map((c, i) => (
              <option key={c} value={i}>{c}</option>
            ))}
          </select>
        </label>
        <label className="text-sm text-zinc-600 dark:text-zinc-400">
          Export
          <select className={box} value={key(item)} onChange={(ev) => setSel(ev.target.value)}>
            {list.map((e) => (
              <option key={key(e)} value={key(e)}>{e[1]} ({side(e)})</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-5 rounded-xl border border-zinc-950/10 dark:border-white/10 p-5" aria-live="polite">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xl font-semibold text-zinc-900 dark:text-white">{item[1]}</span>
          <span className="rounded-md border border-zinc-500 px-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">{side(item)}</span>
        </div>
        <p className="my-3 text-zinc-700 dark:text-zinc-300">{item[4]}</p>
        <div className="flex items-start gap-3 rounded-lg bg-zinc-100 dark:bg-zinc-900 p-3">
          <code className="flex-1 break-all text-sm text-zinc-900 dark:text-zinc-100">{call}</code>
          <button
            type="button"
            className="rounded-md border border-zinc-950/20 dark:border-white/20 px-2 text-xs text-zinc-900 dark:text-zinc-100"
            onClick={() => navigator.clipboard.writeText(call).then(() => setCopied(call))}
          >
            {copied === call ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  )
}
