"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { ChevronUp, ChevronDown } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const generatePlayerData = () => {
  const teams = ["阪神", "広島", "巨人", "DeNA", "中日", "ヤクルト"]
  const players = [
    "佐藤輝明",
    "村上宗隆",
    "岡本和真",
    "牧秀悟",
    "大島洋平",
    "山田哲人",
    "近本光司",
    "坂倉将吾",
    "丸佳浩",
    "桑原将志",
    "石川昂弥",
    "山崎晃大朗",
    "中野拓夢",
    "西川龍馬",
    "秋広優人",
    "宮崎敏郎",
    "岡林勇希",
    "塩見泰隆",
  ]

  return players.map((name, i) => ({
    playerId: `player-${i + 1}`,
    name,
    romanName: [
      "Sato Teruaki",
      "Murakami Munetaka",
      "Okamoto Kazuma",
      "Maki Shugo",
      "Oshima Yohei",
      "Yamada Tetsuto",
      "Chikamoto Koji",
      "Sakakura Masago",
      "Maru Yoshihiro",
      "Kuwabara Masashi",
      "Ishikawa Koki",
      "Yamazaki Kotaro",
      "Nakano Takumu",
      "Nishikawa Ryuma",
      "Akihiro Yuto",
      "Miyazaki Toshiro",
      "Okabayashi Yuki",
      "Shiomi Yasutaka",
    ][i],
    team: teams[i % 6],
    age: 22 + Math.floor(Math.random() * 10),
    ops: (1.05 - i * 0.03 + Math.random() * 0.05).toFixed(3),
    avg: (0.33 - i * 0.008 + Math.random() * 0.02).toFixed(3),
    hits: 180 - i * 5 + Math.floor(Math.random() * 20),
    hr: 40 - i * 2 + Math.floor(Math.random() * 5),
    rbi: 115 - i * 4 + Math.floor(Math.random() * 10),
    games: 140 + Math.floor(Math.random() * 3),
    pa: 600 - i * 10 + Math.floor(Math.random() * 20),
    ab: 540 - i * 10 + Math.floor(Math.random() * 20),
    singles: 120 - i * 4 + Math.floor(Math.random() * 15),
    doubles: 35 - i + Math.floor(Math.random() * 5),
    triples: 3 + Math.floor(Math.random() * 3),
    runs: 100 - i * 3 + Math.floor(Math.random() * 10),
    obp: (0.41 - i * 0.01 + Math.random() * 0.03).toFixed(3),
    slg: (0.62 - i * 0.015 + Math.random() * 0.04).toFixed(3),
    isop: (0.29 - i * 0.008 + Math.random() * 0.02).toFixed(3),
    isod: (0.12 - i * 0.003 + Math.random() * 0.01).toFixed(3),
    bbPct: (12.5 - i * 0.3 + Math.random() * 2).toFixed(1),
    kPct: (18.5 + i * 0.4 + Math.random() * 3).toFixed(1),
    bb: 70 - i * 2 + Math.floor(Math.random() * 10),
    ibb: 5 + Math.floor(Math.random() * 5),
    hbp: 8 + Math.floor(Math.random() * 5),
    so: 110 + i * 3 + Math.floor(Math.random() * 15),
    bbk: (0.64 - i * 0.02 + Math.random() * 0.1).toFixed(2),
    tb: 330 - i * 10 + Math.floor(Math.random() * 20),
    sb: 15 - i + Math.floor(Math.random() * 8),
    cs: 3 + Math.floor(Math.random() * 3),
    sh: 2 + Math.floor(Math.random() * 3),
    sf: 5 + Math.floor(Math.random() * 3),
    gidp: 12 + Math.floor(Math.random() * 5),
    rc: 110 - i * 4 + Math.floor(Math.random() * 15),
    xr: 115 - i * 4 + Math.floor(Math.random() * 15),
    babip: (0.34 - i * 0.005 + Math.random() * 0.03).toFixed(3),
    seca: (0.45 - i * 0.012 + Math.random() * 0.04).toFixed(3),
    ta: (0.92 - i * 0.025 + Math.random() * 0.05).toFixed(3),
    noi: (0.18 - i * 0.005 + Math.random() * 0.02).toFixed(3),
    gpa: (0.31 - i * 0.008 + Math.random() * 0.02).toFixed(3),
  }))
}

const stats = [
  { key: "rank", label: "順", sortable: false, description: "" },
  { key: "name", label: "選手名", sortable: false, description: "" },
  { key: "ops", label: "OPS", sortable: true, isAlphabet: true, description: "出塁率 + 長打率" },
  { key: "avg", label: "打率", sortable: true, isAlphabet: false, description: "安打 ÷ 打数" },
  { key: "hits", label: "安打", sortable: true, isAlphabet: false, description: "ヒットの総数" },
  { key: "hr", label: "HR", sortable: true, isAlphabet: true, description: "本塁打" },
  { key: "rbi", label: "打点", sortable: true, isAlphabet: false, description: "打点の総数" },
  { key: "games", label: "試合", sortable: true, isAlphabet: false, description: "出場試合数" },
  { key: "pa", label: "打席", sortable: true, isAlphabet: false, description: "打席数" },
  { key: "ab", label: "打数", sortable: true, isAlphabet: false, description: "打数" },
  { key: "singles", label: "単打", sortable: true, isAlphabet: false, description: "単打の数" },
  { key: "doubles", label: "二塁打", sortable: true, isAlphabet: false, description: "二塁打の数" },
  { key: "triples", label: "三塁打", sortable: true, isAlphabet: false, description: "三塁打の数" },
  { key: "runs", label: "得点", sortable: true, isAlphabet: false, description: "得点数" },
  {
    key: "obp",
    label: "出塁率",
    sortable: true,
    isAlphabet: false,
    description: "(安打 + 四球 + 死球) ÷ (打数 + 四球 + 死球 + 犠飛)",
  },
  { key: "slg", label: "長打率", sortable: true, isAlphabet: false, description: "塁打 ÷ 打数" },
  { key: "isop", label: "IsoP", sortable: true, isAlphabet: true, description: "長打率 - 打率（純粋な長打力）" },
  { key: "isod", label: "IsoD", sortable: true, isAlphabet: true, description: "出塁率 - 打率（選球眼の指標）" },
  { key: "bbPct", label: "BB%", sortable: true, isAlphabet: true, description: "四球率（四球 ÷ 打席）" },
  { key: "kPct", label: "K%", sortable: true, isAlphabet: true, description: "三振率（三振 ÷ 打席）" },
  { key: "bb", label: "四球", sortable: true, isAlphabet: false, description: "四球数" },
  { key: "ibb", label: "敬遠", sortable: true, isAlphabet: false, description: "敬遠四球数" },
  { key: "hbp", label: "死球", sortable: true, isAlphabet: false, description: "死球数" },
  { key: "so", label: "三振", sortable: true, isAlphabet: false, description: "三振数" },
  { key: "bbk", label: "BB/K", sortable: true, isAlphabet: true, description: "四球 ÷ 三振（選球眼の指標）" },
  { key: "tb", label: "塁打", sortable: true, isAlphabet: false, description: "総塁打数" },
  { key: "sb", label: "盗塁", sortable: true, isAlphabet: false, description: "盗塁成功数" },
  { key: "cs", label: "盗塁死", sortable: true, isAlphabet: false, description: "盗塁失敗数" },
  { key: "sh", label: "犠打", sortable: true, isAlphabet: false, description: "犠打数" },
  { key: "sf", label: "犠飛", sortable: true, isAlphabet: false, description: "犠飛数" },
  { key: "gidp", label: "併殺打", sortable: true, isAlphabet: false, description: "併殺打数" },
  { key: "rc", label: "RC", sortable: true, isAlphabet: true, description: "Runs Created（得点創出能力）" },
  { key: "xr", label: "XR", sortable: true, isAlphabet: true, description: "eXtrapolated Runs（予測得点）" },
  {
    key: "babip",
    label: "BABIP",
    sortable: true,
    isAlphabet: true,
    description: "Batting Average on Balls In Play（インプレー打率）",
  },
  { key: "seca", label: "SecA", sortable: true, isAlphabet: true, description: "Secondary Average（二次的貢献度）" },
  { key: "ta", label: "TA", sortable: true, isAlphabet: true, description: "Total Average（総合打撃評価）" },
  { key: "noi", label: "NOI", sortable: true, isAlphabet: true, description: "Net Offensive Index" },
  { key: "gpa", label: "GPA", sortable: true, isAlphabet: true, description: "Gross Production Average" },
]

const teamColors: { [key: string]: string } = {
  阪神: "#FFE500",
  広島: "#FF0000",
  巨人: "#FF6600",
  DeNA: "#0055A5",
  中日: "#002D84",
  ヤクルト: "#006AB6",
}

export default function RankingPage() {
  const [sortKey, setSortKey] = useState<string>("ops")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [players] = useState(() => generatePlayerData())
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()

  const handleSort = (key: string) => {
    if (key === sortKey) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortKey(key)
      setSortOrder("desc")
    }
  }

  const sortedPlayers = [...players].sort((a, b) => {
    const aValue = a[sortKey as keyof typeof a]
    const bValue = b[sortKey as keyof typeof b]

    const aNum = typeof aValue === "string" ? Number.parseFloat(aValue) : aValue
    const bNum = typeof bValue === "string" ? Number.parseFloat(bValue) : bValue

    if (sortOrder === "desc") {
      return bNum - aNum
    } else {
      return aNum - bNum
    }
  })

  const formatRomanName = (fullName: string) => {
    const parts = fullName.split(" ")
    if (parts.length === 2) {
      return `${parts[0].charAt(0)}.${parts[1]}`
    }
    return fullName
  }

  const currentStatLabel = stats.find((s) => s.key === sortKey)?.label || "OPS"

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-[#333]">
        {/* Header */}
        <div className="container mx-auto px-4 py-1 border-b border-[#333] flex items-center justify-between">
          {/* Left: Hamburger Menu */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex flex-col gap-1 p-1 hover:opacity-80 transition-opacity"
            aria-label="メニュー"
          >
            <span className="w-5 h-0.5 bg-[#ffff44] block"></span>
            <span className="w-5 h-0.5 bg-[#ffff44] block"></span>
            <span className="w-5 h-0.5 bg-[#ffff44] block"></span>
          </button>

          {/* Center: Logo */}
          <Link href="/" className="absolute left-1/2 transform -translate-x-1/2">
            <img src="/logo.png" alt="Logo" className="w-7 h-7 cursor-pointer hover:opacity-80 transition-opacity" />
          </Link>

          {/* Right: Year Dropdown */}
          <select
            value={2024}
            onChange={(e) => router.push(`/${e.target.value}`)}
            className="latin bg-black border border-[#ffff44] text-[#ffff44] px-2 py-1 text-sm font-black focus:outline-none focus:ring-2 focus:ring-[#ffff44] hover:bg-[#1a1a1a] transition-colors"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            {Array.from({ length: 76 }, (_, i) => 2025 - i).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black bg-opacity-60 z-40" onClick={() => setIsMenuOpen(false)}></div>

          {/* Menu Panel */}
          <div className="fixed top-0 left-0 h-full w-64 bg-[#1a1a1a] border-r-2 border-[#ffff44] z-50 shadow-2xl">
            <div className="p-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[#ffff44] text-xl font-bold">メニュー</h2>
                <button onClick={() => setIsMenuOpen(false)} className="text-[#ffff44] text-2xl hover:opacity-80">
                  ×
                </button>
              </div>

              <nav className="space-y-3">
                <a
                  href="/"
                  className="block px-3 py-2 text-white hover:bg-[#2a2a2a] hover:text-[#ffff44] transition-colors border-l-2 border-transparent hover:border-[#ffff44]"
                >
                  トップページ
                </a>
                <a
                  href="/ranking/ops"
                  className="block px-3 py-2 text-white hover:bg-[#2a2a2a] hover:text-[#ffff44] transition-colors border-l-2 border-transparent hover:border-[#ffff44]"
                >
                  成績一覧
                </a>
                <div className="border-t border-[#333] my-3"></div>
                <div className="px-3 py-2 text-gray-400 text-sm">年度選択</div>
                {[2025, 2024, 2023, 2022, 2021].map((y) => (
                  <a
                    key={y}
                    href={`/${y}`}
                    className="block px-3 py-2 text-white hover:bg-[#2a2a2a] hover:text-[#ffff44] transition-colors border-l-2 border-transparent hover:border-[#ffff44] text-sm"
                  >
                    {y}年
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </>
      )}

      <main className="max-w-[1400px] mx-auto px-2 py-3">
        <div className="flex items-center gap-1.5 mb-3">
          <div className="w-0.5 h-5 bg-[#039850]" />
          <h1 className="text-base font-bold text-white">セ・リーグ　{currentStatLabel}ランキング</h1>
        </div>

        <div className="bg-[#1a1a1a] overflow-hidden border border-[#333]">
          <div className="overflow-x-auto">
            <TooltipProvider>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#2a2a2a]">
                    {stats.map((stat) => (
                      <th
                        key={stat.key}
                        className={`px-2 py-3 text-[10px] font-bold border-r border-[#333] ${
                          stat.sortable ? "cursor-pointer hover:bg-[#ffff44] hover:text-black" : ""
                        } ${sortKey === stat.key ? "bg-[#ffff44] text-black" : "bg-[#ffff44] text-black"}`}
                        style={{
                          position: stat.key === "rank" || stat.key === "name" ? "sticky" : "relative",
                          left: stat.key === "rank" ? 0 : stat.key === "name" ? "25px" : "auto",
                          zIndex: stat.key === "rank" || stat.key === "name" ? 10 : 1,
                          minWidth: stat.key === "rank" ? "25px" : stat.key === "name" ? "75px" : "45px",
                          height: "80px",
                          writingMode:
                            stat.key !== "rank" && stat.key !== "name" && !stat.isAlphabet
                              ? "vertical-rl"
                              : "horizontal-tb",
                        }}
                        onClick={() => stat.sortable && handleSort(stat.key)}
                      >
                        {stat.sortable && stat.description ? (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="flex items-center justify-center gap-0.5 h-full">
                                <span className={stat.key === "name" || stat.isAlphabet ? "latin" : ""}>
                                  {stat.label}
                                </span>
                                {stat.sortable && sortKey === stat.key && (
                                  <span className="text-black">
                                    {sortOrder === "desc" ? <ChevronDown size={10} /> : <ChevronUp size={10} />}
                                  </span>
                                )}
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="bg-[#2a2a2a] border-[#ffff44] text-white text-xs max-w-[200px]">
                              <p>{stat.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        ) : (
                          <div className="flex items-center justify-center gap-0.5 h-full">
                            <span className={stat.key === "name" || stat.isAlphabet ? "latin" : ""}>{stat.label}</span>
                            {stat.sortable && sortKey === stat.key && (
                              <span className="text-black">
                                {sortOrder === "desc" ? <ChevronDown size={10} /> : <ChevronUp size={10} />}
                              </span>
                            )}
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedPlayers.map((player, idx) => (
                    <tr
                      key={player.playerId}
                      className={`${idx % 2 === 0 ? "bg-[#1f1f1f]" : "bg-black"} hover:bg-[#2a2a2a] transition-colors border-b border-[#333]`}
                    >
                      <td
                        className="px-0.5 py-0.5 text-center tabular-nums font-normal border-r border-[#555]"
                        style={{
                          position: "sticky",
                          left: 0,
                          zIndex: 9,
                          minWidth: "25px",
                          backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "#1a1a1a",
                        }}
                      >
                        <span className="latin text-white">{idx + 1}</span>
                      </td>
                      <td
                        className="px-0.5 py-0.5 border-r-2 border-[#555]"
                        style={{
                          position: "sticky",
                          left: "25px",
                          zIndex: 9,
                          minWidth: "75px",
                          backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "#1a1a1a",
                        }}
                      >
                        <Link href={`/players/${player.playerId}`} className="flex items-center gap-0.5">
                          <div className="w-1 h-6" style={{ backgroundColor: teamColors[player.team] || "#fff" }} />
                          <div className="flex flex-col">
                            <span className="text-white hover:text-[#ffff44] leading-tight text-xs">{player.name}</span>
                            <span className="text-[8px] text-gray-400 latin leading-tight">
                              {formatRomanName(player.romanName)}
                            </span>
                          </div>
                        </Link>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.ops}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.avg}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.hits}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.hr}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.rbi}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.games}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.pa}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.ab}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.singles}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.doubles}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.triples}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.runs}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.obp}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.slg}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.isop}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.isod}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.bbPct}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.kPct}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.bb}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.ibb}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.hbp}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.so}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.bbk}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.tb}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.sb}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.cs}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.sh}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.sf}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.gidp}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.rc}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.xr}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.babip}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.seca}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.ta}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.noi}</span>
                      </td>
                      <td
                        className="px-1.5 py-0.5 text-center tabular-nums font-normal border-r border-[#444] text-white"
                        style={{ backgroundColor: idx % 2 === 0 ? "#1f1f1f" : "transparent" }}
                      >
                        <span className="bebas tabular-nums text-base tracking-tight">{player.gpa}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TooltipProvider>
          </div>
        </div>
      </main>
    </div>
  )
}
