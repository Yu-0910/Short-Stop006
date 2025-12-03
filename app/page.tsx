"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

// チーム色の定義
const teamColors: Record<string, string> = {
  H: "#ffde00", // 阪神
  G: "#ff6600", // 巨人
  DB: "#0067c0", // DeNA
  C: "#d60718", // 広島
  D: "#004ea2", // 中日
  S: "#2bbb3f", // ヤクルト
  Bs: "#b79e51", // オリックス
  M: "#222", // ロッテ
  F: "#0077c8", // 日本ハム
  E: "#7a0019", // 楽天
  L: "#004098", // 西武
  Hs: "#ffdb00", // ソフトバンク
}

const teamRomanNames: Record<string, string> = {
  H: "Hanshin Tigers",
  G: "Yomiuri Giants",
  DB: "Yokohama DeNA BayStars",
  C: "Hiroshima Toyo Carp",
  D: "Chunichi Dragons",
  S: "Tokyo Yakult Swallows",
  Bs: "Orix Buffaloes",
  M: "Chiba Lotte Marines",
  F: "Hokkaido Nippon-Ham Fighters",
  E: "Tohoku Rakuten Golden Eagles",
  L: "Saitama Seibu Lions",
  Hs: "Fukuoka SoftBank Hawks",
}

// プレイヤーのローマ字名の定義
const playerRomanNames: Record<string, string> = {
  佐藤輝明: "Sato Teruaki",
  岡本和真: "Okamoto Kazuma",
  村上宗隆: "Murakami Munetaka",
  近本光司: "Chikamoto Koji",
  牧秀悟: "Maki Shugo",
  佐野恵太: "Sano Keita",
  青柳晃洋: "Aoyagi Koyo",
  菅野智之: "Sugano Tomoyuki",
  大野雄大: "Ono Yudai",
  岩崎優: "Iwasaki Yu",
  伊勢大夢: "Ise Hiromu",
  石田健大: "Ishida Kenta",
  戸郷翔征: "Togou Shosei",
  山川穂高: "Yamakawa Hotaka",
  吉田正尚: "Yoshida Masataka",
  中村晃: "Nakamura Akira",
  源田壮亮: "Genda Sosuke",
  柳田悠岐: "Yanagita Yuki",
  浅村栄斗: "Asamura Hideto",
  周東佑京: "Shuto Ukyo",
  山本由伸: "Yamamoto Yoshinobu",
  千賀滉大: "Senga Kodai",
  佐々木朗希: "Sasaki Roki",
  宮城大弥: "Miyagi Hiroya",
  森唯斗: "Mori Yuito",
  益田直也: "Masuda Naoya",
}

// 型定義
type LeaderRow = { rank: 1 | 2 | 3; name: string; team: string; teamName: string; value: string | number }
type LeadersConfig = {
  top3Metrics: string[]
  miniMetrics: string[]
  leaders: Record<string, LeaderRow[]>
}
type StandingRow = {
  pos: number
  name: string
  abbr: string
  w: number
  l: number
  pct: number
  runs: number
  ops: string
  avg: string
  hr: number
  obp: string
  slg: string
  isod: string
  isop: string
  bb_rate_hit: string
  k_rate_hit: string
  bb_k_diff_hit: string
  runs_allowed: number
  era: string
  cg: number
  bb_rate_pitch: string
  k_rate_pitch: string
  k_bb_diff_pitch: string
}

type Article = {
  id: number
  title: string
  date: string
  source: string
  image: string
}

const dummyArticles: Article[] = [
  {
    id: 1,
    title: "2024年MVP予想：セ・パ両リーグの有力候補を分析",
    date: "2024.12.15",
    source: "スポーツニッポン",
    image: "/baseball-mvp.jpg",
  },
  {
    id: 2,
    title: "ドラフト注目選手：高校生右腕トップ3の評価と適性",
    date: "2024.12.14",
    source: "日刊スポーツ",
    image: "/young-baseball-players.jpg",
  },
  {
    id: 3,
    title: "セ・リーグ優勝争い：残り10試合の展望と鍵となる対戦カード",
    date: "2024.12.13",
    source: "スポーツ報知",
    image: "/central-league-baseball.jpg",
  },
  {
    id: 4,
    title: "パ・リーグCS展望：クライマックスシリーズの行方を占う",
    date: "2024.12.12",
    source: "デイリースポーツ",
    image: "/pacific-league-playoffs.jpg",
  },
  {
    id: 5,
    title: "先発ローテーション分析：各球団のエース格投手の成績比較",
    date: "2024.12.11",
    source: "サンケイスポーツ",
    image: "/baseball-pitcher.jpg",
  },
  {
    id: 6,
    title: "本塁打王争い：残り試合での逆転の可能性を検証",
    date: "2024.12.10",
    source: "スポーツニッポン",
    image: "/baseball-home-run.jpg",
  },
  {
    id: 7,
    title: "高校野球注目選手：夏の甲子園で輝いた逸材たち",
    date: "2024.12.09",
    source: "日刊スポーツ",
    image: "/high-school-baseball-pitcher.jpg",
  },
  {
    id: 8,
    title: "チーム打率上位3球団の攻撃戦術を徹底解剖",
    date: "2024.12.08",
    source: "スポーツ報知",
    image: "/baseball-team-success.jpg",
  },
  {
    id: 9,
    title: "守備指標から見る：ゴールデングラブ賞候補選手",
    date: "2024.12.07",
    source: "デイリースポーツ",
    image: "/baseball-defense.jpg",
  },
  {
    id: 10,
    title: "新人王レース：ルーキーたちの最終成績予測",
    date: "2024.12.06",
    source: "サンケイスポーツ",
    image: "/baseball-rookie.jpg",
  },
]

// ダミーデータ - 打者リーダー（セ・リーグ）
const battersCL: LeadersConfig = {
  top3Metrics: ["OPS", "AVG", "HR"],
  miniMetrics: ["出塁率", "長打率", "打点", "安打", "盗塁"],
  leaders: {
    OPS: [
      { rank: 1, name: "佐藤輝明", team: "H", teamName: "阪神", value: "1.052" },
      { rank: 2, name: "岡本和真", team: "G", teamName: "巨人", value: "1.015" },
      { rank: 3, name: "村上宗隆", team: "S", teamName: "ヤクルト", value: "0.998" },
    ],
    AVG: [
      { rank: 1, name: "近本光司", team: "H", teamName: "阪神", value: ".342" },
      { rank: 2, name: "牧秀悟", team: "DB", teamName: "DeNA", value: ".338" },
      { rank: 3, name: "佐野恵太", team: "DB", teamName: "DeNA", value: ".325" },
    ],
    HR: [
      { rank: 1, name: "村上宗隆", team: "S", teamName: "ヤクルト", value: 48 },
      { rank: 2, name: "岡本和真", team: "G", teamName: "巨人", value: 45 },
      { rank: 3, name: "佐藤輝明", team: "H", teamName: "阪神", value: 42 },
    ],
    出塁率: [{ rank: 1, name: "村上宗隆", team: "S", teamName: "ヤクルト", value: ".425" }],
    長打率: [{ rank: 1, name: "佐藤輝明", team: "H", teamName: "阪神", value: ".648" }],
    打点: [{ rank: 1, name: "岡本和真", team: "G", teamName: "巨人", value: 125 }],
    安打: [{ rank: 1, name: "近本光司", team: "H", teamName: "阪神", value: 198 }],
    盗塁: [{ rank: 1, name: "近本光司", team: "H", teamName: "阪神", value: 52 }],
  },
}

// ダミーデータ - 投手リーダー（セ・リーグ）
const pitchersCL: LeadersConfig = {
  top3Metrics: ["最多勝", "防御率", "セーブ"],
  miniMetrics: ["奪三振", "WHIP", "勝率", "完投", "投球回"],
  leaders: {
    最多勝: [
      { rank: 1, name: "青柳晃洋", team: "H", teamName: "阪神", value: 16 },
      { rank: 2, name: "菅野智之", team: "G", teamName: "巨人", value: 15 },
      { rank: 3, name: "大野雄大", team: "D", teamName: "中日", value: 14 },
    ],
    防御率: [
      { rank: 1, name: "青柳晃洋", team: "H", teamName: "阪神", value: "1.85" },
      { rank: 2, name: "大野雄大", team: "D", teamName: "中日", value: "2.05" },
      { rank: 3, name: "戸郷翔征", team: "G", teamName: "巨人", value: "2.18" },
    ],
    セーブ: [
      { rank: 1, name: "岩崎優", team: "H", teamName: "阪神", value: 42 },
      { rank: 2, name: "伊勢大夢", team: "DB", teamName: "DeNA", value: 38 },
      { rank: 3, name: "石田健大", team: "S", teamName: "ヤクルト", value: 35 },
    ],
    奪三振: [{ rank: 1, name: "戸郷翔征", team: "G", teamName: "巨人", value: 215 }],
    WHIP: [{ rank: 1, name: "青柳晃洋", team: "H", teamName: "阪神", value: "0.98" }],
    勝率: [{ rank: 1, name: "青柳晃洋", team: "H", teamName: "阪神", value: ".842" }],
    完投: [{ rank: 1, name: "大野雄大", team: "D", teamName: "中日", value: 5 }],
    投球回: [{ rank: 1, name: "青柳晃洋", team: "H", teamName: "阪神", value: "195.2" }],
  },
}

// ダミーデータ - 打者リーダー（パ・リーグ）
const battersPL: LeadersConfig = {
  top3Metrics: ["OPS", "AVG", "HR"],
  miniMetrics: ["出塁率", "長打率", "打点", "安打", "盗塁"],
  leaders: {
    OPS: [
      { rank: 1, name: "山川穂高", team: "L", teamName: "西武", value: "1.088" },
      { rank: 2, name: "吉田正尚", team: "Bs", teamName: "オリックス", value: "1.045" },
      { rank: 3, name: "中村晃", team: "Hs", teamName: "ソフトバンク", value: "1.012" },
    ],
    AVG: [
      { rank: 1, name: "吉田正尚", team: "Bs", teamName: "オリックス", value: ".355" },
      { rank: 2, name: "源田壮亮", team: "L", teamName: "西武", value: ".340" },
      { rank: 3, name: "柳田悠岐", team: "Hs", teamName: "ソフトバンク", value: ".332" },
    ],
    HR: [
      { rank: 1, name: "山川穂高", team: "L", teamName: "西武", value: 52 },
      { rank: 2, name: "中村晃", team: "Hs", teamName: "ソフトバンク", value: 46 },
      { rank: 3, name: "浅村栄斗", team: "E", teamName: "楽天", value: 43 },
    ],
    出塁率: [{ rank: 1, name: "吉田正尚", team: "Bs", teamName: "オリックス", value: ".445" }],
    長打率: [{ rank: 1, name: "山川穂高", team: "L", teamName: "西武", value: ".685" }],
    打点: [{ rank: 1, name: "山川穂高", team: "L", teamName: "西武", value: 135 }],
    安打: [{ rank: 1, name: "吉田正尚", team: "Bs", teamName: "オリックス", value: 205 }],
    盗塁: [{ rank: 1, name: "周東佑京", team: "Hs", teamName: "ソフトバンク", value: 65 }],
  },
}

// ダミーデータ - 投手リーダー（パ・リーグ）
const pitchersPL: LeadersConfig = {
  top3Metrics: ["最多勝", "防御率", "セーブ"],
  miniMetrics: ["奪三振", "WHIP", "勝率", "完投", "投球回"],
  leaders: {
    最多勝: [
      { rank: 1, name: "山本由伸", team: "Bs", teamName: "オリックス", value: 18 },
      { rank: 2, name: "千賀滉大", team: "Hs", teamName: "ソフトバンク", value: 17 },
      { rank: 3, name: "佐々木朗希", team: "M", teamName: "ロッテ", value: 16 },
    ],
    防御率: [
      { rank: 1, name: "山本由伸", team: "Bs", teamName: "オリックス", value: "1.68" },
      { rank: 2, name: "千賀滉大", team: "Hs", teamName: "ソフトバンク", value: "1.82" },
      { rank: 3, name: "佐々木朗希", team: "M", teamName: "ロッテ", value: "1.95" },
    ],
    セーブ: [
      { rank: 1, name: "宮城大弥", team: "Bs", teamName: "オリックス", value: 45 },
      { rank: 2, name: "森唯斗", team: "Hs", teamName: "ソフトバンク", value: 40 },
      { rank: 3, name: "益田直也", team: "M", teamName: "ロッテ", value: 37 },
    ],
    奪三振: [{ rank: 1, name: "佐々木朗希", team: "M", teamName: "ロッテ", value: 238 }],
    WHIP: [{ rank: 1, name: "山本由伸", team: "Bs", teamName: "オリックス", value: "0.89" }],
    勝率: [{ rank: 1, name: "山本由伸", team: "Bs", teamName: "オリックス", value: ".900" }],
    完投: [{ rank: 1, name: "千賀滉大", team: "Hs", teamName: "ソフトバンク", value: 6 }],
    投球回: [{ rank: 1, name: "山本由伸", team: "Bs", teamName: "オリックス", value: "205.1" }],
  },
}

// ダミーデータ - 順位表（セ・リーグ）
const standingsCL: StandingRow[] = [
  {
    pos: 1,
    name: "阪神タイガース",
    abbr: "阪神",
    w: 85,
    l: 58,
    pct: 0.594,
    runs: 725,
    ops: ".785",
    avg: ".275",
    hr: 185,
    obp: ".345",
    slg: ".440",
    isod: ".070",
    isop: ".165",
    bb_rate_hit: "9.8%",
    k_rate_hit: "20.5%",
    bb_k_diff_hit: "-10.7%",
    runs_allowed: 598,
    era: "3.42",
    cg: 12,
    bb_rate_pitch: "7.5%",
    k_rate_pitch: "22.8%",
    k_bb_diff_pitch: "15.3%",
  },
  {
    pos: 2,
    name: "読売ジャイアンツ",
    abbr: "巨人",
    w: 82,
    l: 61,
    pct: 0.573,
    runs: 702,
    ops: ".768",
    avg: ".268",
    hr: 178,
    obp: ".338",
    slg: ".430",
    isod: ".070",
    isop: ".162",
    bb_rate_hit: "9.2%",
    k_rate_hit: "21.3%",
    bb_k_diff_hit: "-12.1%",
    runs_allowed: 612,
    era: "3.58",
    cg: 9,
    bb_rate_pitch: "8.1%",
    k_rate_pitch: "21.5%",
    k_bb_diff_pitch: "13.4%",
  },
  {
    pos: 3,
    name: "横浜DeNAベイスターズ",
    abbr: "DeNA",
    w: 78,
    l: 65,
    pct: 0.545,
    runs: 685,
    ops: ".752",
    avg: ".265",
    hr: 165,
    obp: ".332",
    slg: ".420",
    isod: ".067",
    isop: ".155",
    bb_rate_hit: "8.8%",
    k_rate_hit: "22.1%",
    bb_k_diff_hit: "-13.3%",
    runs_allowed: 625,
    era: "3.68",
    cg: 7,
    bb_rate_pitch: "8.5%",
    k_rate_pitch: "20.8%",
    k_bb_diff_pitch: "12.3%",
  },
  {
    pos: 4,
    name: "広島東洋カープ",
    abbr: "広島",
    w: 75,
    l: 68,
    pct: 0.524,
    runs: 668,
    ops: ".742",
    avg: ".262",
    hr: 158,
    obp: ".328",
    slg: ".414",
    isod: ".066",
    isop: ".152",
    bb_rate_hit: "8.5%",
    k_rate_hit: "22.8%",
    bb_k_diff_hit: "-14.3%",
    runs_allowed: 645,
    era: "3.82",
    cg: 5,
    bb_rate_pitch: "8.8%",
    k_rate_pitch: "20.2%",
    k_bb_diff_pitch: "11.4%",
  },
  {
    pos: 5,
    name: "中日ドラゴンズ",
    abbr: "中日",
    w: 68,
    l: 75,
    pct: 0.476,
    runs: 632,
    ops: ".725",
    avg: ".255",
    hr: 142,
    obp: ".320",
    slg: ".405",
    isod: ".065",
    isop: ".150",
    bb_rate_hit: "8.2%",
    k_rate_hit: "23.5%",
    bb_k_diff_hit: "-15.3%",
    runs_allowed: 665,
    era: "3.95",
    cg: 8,
    bb_rate_pitch: "9.2%",
    k_rate_pitch: "19.8%",
    k_bb_diff_pitch: "10.6%",
  },
  {
    pos: 6,
    name: "東京ヤクルトスワローズ",
    abbr: "ヤクルト",
    w: 62,
    l: 81,
    pct: 0.434,
    runs: 615,
    ops: ".712",
    avg: ".250",
    hr: 138,
    obp: ".315",
    slg: ".397",
    isod: ".065",
    isop: ".147",
    bb_rate_hit: "8.0%",
    k_rate_hit: "24.2%",
    bb_k_diff_hit: "-16.2%",
    runs_allowed: 688,
    era: "4.12",
    cg: 4,
    bb_rate_pitch: "9.5%",
    k_rate_pitch: "19.2%",
    k_bb_diff_pitch: "9.7%",
  },
]

// ダミーデータ - 順位表（パ・リーグ）
const standingsPL: StandingRow[] = [
  {
    pos: 1,
    name: "オリックス・バファローズ",
    abbr: "オリックス",
    w: 88,
    l: 55,
    pct: 0.615,
    runs: 755,
    ops: ".812",
    avg: ".282",
    hr: 198,
    obp: ".352",
    slg: ".460",
    isod: ".070",
    isop: ".178",
    bb_rate_hit: "10.2%",
    k_rate_hit: "19.8%",
    bb_k_diff_hit: "-9.6%",
    runs_allowed: 575,
    era: "3.18",
    cg: 15,
    bb_rate_pitch: "7.2%",
    k_rate_pitch: "23.5%",
    k_bb_diff_pitch: "16.3%",
  },
  {
    pos: 2,
    name: "福岡ソフトバンクホークス",
    abbr: "ソフトバンク",
    w: 85,
    l: 58,
    pct: 0.594,
    runs: 738,
    ops: ".795",
    avg: ".278",
    hr: 192,
    obp: ".348",
    slg: ".447",
    isod: ".070",
    isop: ".169",
    bb_rate_hit: "9.8%",
    k_rate_hit: "20.5%",
    bb_k_diff_hit: "-10.7%",
    runs_allowed: 588,
    era: "3.32",
    cg: 13,
    bb_rate_pitch: "7.5%",
    k_rate_pitch: "22.8%",
    k_bb_diff_pitch: "15.3%",
  },
  {
    pos: 3,
    name: "埼玉西武ライオンズ",
    abbr: "西武",
    w: 80,
    l: 63,
    pct: 0.559,
    runs: 715,
    ops: ".778",
    avg: ".272",
    hr: 185,
    obp: ".342",
    slg: ".436",
    isod: ".070",
    isop: ".164",
    bb_rate_hit: "9.5%",
    k_rate_hit: "21.2%",
    bb_k_diff_hit: "-11.7%",
    runs_allowed: 605,
    era: "3.48",
    cg: 11,
    bb_rate_pitch: "8.0%",
    k_rate_pitch: "21.8%",
    k_bb_diff_pitch: "13.8%",
  },
  {
    pos: 4,
    name: "千葉ロッテマリーンズ",
    abbr: "ロッテ",
    w: 75,
    l: 68,
    pct: 0.524,
    runs: 688,
    ops: ".762",
    avg: ".268",
    hr: 172,
    obp: ".335",
    slg: ".427",
    isod: ".070",
    isop: ".159",
    bb_rate_hit: "9.0%",
    k_rate_hit: "21.8%",
    bb_k_diff_hit: "-12.8%",
    runs_allowed: 628,
    era: "3.62",
    cg: 9,
    bb_rate_pitch: "8.3%",
    k_rate_pitch: "21.2%",
    k_bb_diff_pitch: "12.9%",
  },
  {
    pos: 5,
    name: "東北楽天ゴールデンイーグルス",
    abbr: "楽天",
    w: 70,
    l: 73,
    pct: 0.49,
    runs: 665,
    ops: ".745",
    avg: ".263",
    hr: 165,
    obp: ".330",
    slg: ".415",
    isod: ".070",
    isop: ".152",
    bb_rate_hit: "8.7%",
    k_rate_hit: "22.5%",
    bb_k_diff_hit: "-13.8%",
    runs_allowed: 652,
    era: "3.78",
    cg: 7,
    bb_rate_pitch: "8.6%",
    k_rate_pitch: "20.5%",
    k_bb_diff_pitch: "11.9%",
  },
  {
    pos: 6,
    name: "北海道日本ハムファイターズ",
    abbr: "日本ハム",
    w: 65,
    l: 78,
    pct: 0.455,
    runs: 642,
    ops: ".728",
    avg: ".258",
    hr: 155,
    obp: ".325",
    slg: ".403",
    isod: ".067",
    isop: ".145",
    bb_rate_hit: "8.5%",
    k_rate_hit: "23.2%",
    bb_k_diff_hit: "-14.7%",
    runs_allowed: 678,
    era: "3.98",
    cg: 6,
    bb_rate_pitch: "9.0%",
    k_rate_pitch: "19.8%",
    k_bb_diff_pitch: "10.8%",
  },
]

// タブ定義
const tabRows = [
  [
    { id: 0, label: "今週の成績", type: "weekly", league: null },
    { id: 1, label: "予想投手", type: "probables", league: null },
    { id: 2, label: "記事", type: "articles", league: null },
  ],
  [
    { id: 3, label: "セ個人成績", type: "combined", league: "CL" },
    { id: 4, label: "パ個人成績", type: "combined", league: "PL" },
  ],
  [
    { id: 5, label: "セ順位表", type: "standings", league: "CL" },
    { id: 6, label: "パ順位表", type: "standings", league: "PL" },
  ],
]

const leagueColors = {
  CL: "#039850", // セ・リーグ（緑）
  PL: "#10b8ce", // パ・リーグ（青）
}

const scrollToPitchingSection = (league: string) => {
  const element = document.getElementById(`pitching-section-${league}`)
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

export default function Home() {
  const [activeTab, setActiveTab] = useState(3)
  const [sortBy, setSortBy] = useState<string>("ops")
  const [selectedYear, setSelectedYear] = useState(2024)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isArticleExpanded, setIsArticleExpanded] = useState(false)
  const [startX, setStartX] = useState(0)
  const [deltaX, setDeltaX] = useState(0)

  const router = useRouter()

  // キーボード操作
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActiveTab((prev) => Math.min(prev + 1, tabRows.flat().length - 1))
      if (e.key === "ArrowLeft") setActiveTab((prev) => Math.max(prev - 1, 0))
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  // スワイプ操作
  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX)
    setDeltaX(0)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setDeltaX(e.touches[0].clientX - startX)
  }

  const handleTouchEnd = () => {
    const THRESHOLD = 50
    if (Math.abs(deltaX) > THRESHOLD) {
      if (deltaX < 0) setActiveTab((prev) => Math.min(prev + 1, tabRows.flat().length - 1))
      else setActiveTab((prev) => Math.max(prev - 1, 0))
    }
    setDeltaX(0)
  }

  // データ取得
  const battingData: Record<string, LeadersConfig> = {
    CL: battersCL,
    PL: battersPL,
  }

  const pitchingData: Record<string, LeadersConfig> = {
    CL: pitchersCL,
    PL: pitchersPL,
  }

  const standingsData: Record<string, StandingRow[]> = {
    CL: standingsCL,
    PL: standingsPL,
  }

  const getDataForPanel = (tabId: number) => {
    const currentTab = tabRows.flat().find((t) => t.id === tabId)
    if (!currentTab) return null

    if (currentTab.type === "batter") {
      return battingData[currentTab.league!] || null
    } else if (currentTab.type === "pitcher") {
      return pitchingData[currentTab.league!] || null
    } else if (currentTab.type === "standings") {
      return standingsData[currentTab.league!] || null
    } else if (currentTab.type === "combined") {
      // Return a special object indicating this is a combined tab
      return { type: "combined", league: currentTab.league }
    }
    return null
  }

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const year = Number.parseInt(e.target.value, 10)
    setSelectedYear(year)
    router.push(`/${year}`)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black bg-opacity-70 z-[100]" onClick={() => setIsMenuOpen(false)} />

          {/* Menu Panel */}
          <div className="fixed top-0 left-0 h-full w-64 bg-[#1a1a1a] border-r-2 border-[#ffff44] z-[101] shadow-2xl overflow-y-auto">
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
                  className="block px-3 py-2 text-white hover:bg-[#2a2a2a] hover:text-[#ffff44] transition-colors border-l-2 border-transparent hover:border-[#ffff44] text-sm"
                >
                  トップページ
                </a>
                <a
                  href="/ranking/ops"
                  className="block px-3 py-2 text-white hover:bg-[#2a2a2a] hover:text-[#ffff44] transition-colors border-l-2 border-transparent hover:border-[#ffff44] text-sm"
                >
                  成績一覧
                </a>
                <a
                  href="/draft"
                  className="block px-3 py-2 text-white hover:bg-[#2a2a2a] hover:text-[#ffff44] transition-colors border-l-2 border-transparent hover:border-[#ffff44] text-sm"
                >
                  ドラフト情報
                </a>

                <div>
                  <button
                    onClick={() => setIsArticleExpanded(!isArticleExpanded)}
                    className="w-full flex items-center justify-between px-3 py-2 text-white hover:bg-[#2a2a2a] hover:text-[#ffff44] transition-colors border-l-2 border-transparent hover:border-[#ffff44] text-sm"
                  >
                    <span>記事</span>
                    <span className="text-[#ffff44]">{isArticleExpanded ? "▼" : "▶"}</span>
                  </button>

                  {isArticleExpanded && (
                    <div className="ml-4 mt-2 space-y-2">
                      {/* Central League */}
                      <div className="border-l-2 border-[#039850] pl-2">
                        <div className="text-[#039850] text-xs font-bold mb-1">セ・リーグ</div>
                        <a href="/articles/giants" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          読売ジャイアンツ
                        </a>
                        <a
                          href="/articles/swallows"
                          className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]"
                        >
                          東京ヤクルトスワローズ
                        </a>
                        <a
                          href="/articles/baystars"
                          className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]"
                        >
                          横浜DeNAベイスターズ
                        </a>
                        <a href="/articles/dragons" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          中日ドラゴンズ
                        </a>
                        <a href="/articles/tigers" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          阪神タイガース
                        </a>
                        <a href="/articles/carp" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          広島東洋カープ
                        </a>
                      </div>

                      {/* Pacific League */}
                      <div className="border-l-2 border-[#10b8ce] pl-2">
                        <div className="text-[#10b8ce] text-xs font-bold mb-1">パ・リーグ</div>
                        <a
                          href="/articles/fighters"
                          className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]"
                        >
                          北海道日本ハムファイターズ
                        </a>
                        <a href="/articles/eagles" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          東北楽天ゴールデンイーグルス
                        </a>
                        <a href="/articles/lions" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          埼玉西武ライオンズ
                        </a>
                        <a href="/articles/marines" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          千葉ロッテマリーンズ
                        </a>
                        <a
                          href="/articles/buffaloes"
                          className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]"
                        >
                          オリックス・バファローズ
                        </a>
                        <a href="/articles/hawks" className="block px-2 py-1 text-xs text-white hover:text-[#ffff44]">
                          福岡ソフトバンクホークス
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </nav>
            </div>
          </div>
        </>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 bg-black border-b border-[#333] backdrop-blur-sm">
        <div className="flex items-center justify-between px-4 py-1">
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
            value={selectedYear}
            onChange={handleYearChange}
            className="latin bg-black border border-[#ffff44] text-[#ffff44] px-2 py-1 text-sm font-black focus:outline-none focus:ring-2 focus:ring-[#ffff44] hover:bg-[#1a1a1a] transition-colors"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            {Array.from({ length: 76 }, (_, i) => 2025 - i).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="relative">
        <div className="space-y-0.5">
          {tabRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="grid gap-0.5"
              style={{
                gridTemplateColumns: `repeat(${row.length}, 1fr)`,
              }}
            >
              {row.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-0.5 px-1 text-[11px] font-medium transition-all duration-200 border border-[#555] ${
                    activeTab === tab.id ? "bg-[#ffff44] text-black" : "bg-[#1a1a1a] text-white hover:bg-[#2a2a2a]"
                  }`}
                >
                  <span className="block whitespace-nowrap">{tab.label}</span>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeTab * 100}%)` }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {tabRows.flat().map((tab) => {
              const data = getDataForPanel(tab.id)
              return (
                <div key={tab.id} className="min-w-full">
                  {(() => {
                    if (tab.type === "weekly") {
                      return <div className="p-4 text-white text-center">今週の成績（準備中）</div>
                    }
                    if (tab.type === "probables") {
                      return <div className="p-4 text-white text-center">予想投手（準備中）</div>
                    }
                    if (tab.type === "articles") {
                      return <ArticlesPanel />
                    }

                    if (tab.type === "combined") {
                      const batterData = battingData[tab.league!]
                      const pitcherData = pitchingData[tab.league!]

                      return (
                        <div className="space-y-4">
                          {/* Batting Stats */}
                          <div id={`batting-${tab.league}`}>
                            <LeadersPanel
                              title={`${tab.league === "CL" ? "セ・リーグ" : "パ・リーグ"} 打撃成績`}
                              leagueName={tab.league === "CL" ? "Central League" : "Pacific League"}
                              config={batterData as LeadersConfig}
                            />
                          </div>

                          {/* Pitching Stats */}
                          <div id={`pitching-section-${tab.league}`}>
                            <LeadersPanel
                              title={`${tab.league === "CL" ? "セ・リーグ" : "パ・リーグ"} 投球成績`}
                              leagueName={tab.league === "CL" ? "Central League" : "Pacific League"}
                              config={pitcherData as LeadersConfig}
                            />
                          </div>
                        </div>
                      )
                    }

                    if (!data) {
                      return null
                    }

                    if (tab.type === "batter") {
                      return (
                        <LeadersPanel
                          title={`${tab.league === "CL" ? "セ・リーグ" : "パ・リーグ"} 打撃成績`}
                          leagueName={tab.league === "CL" ? "Central League" : "Pacific League"}
                          config={data as LeadersConfig}
                        />
                      )
                    }
                    if (tab.type === "pitcher") {
                      return (
                        <LeadersPanel
                          title={`${tab.league === "CL" ? "セ・リーグ" : "パ・リーグ"} 投球成績`}
                          leagueName={tab.league === "CL" ? "Central League" : "Pacific League"}
                          config={data as LeadersConfig}
                        />
                      )
                    }
                    if (tab.type === "standings") {
                      return (
                        <StandingsPanel
                          title={`${tab.league === "CL" ? "セ・リーグ" : "パ・リーグ"} 順位表`}
                          leagueName={tab.league === "CL" ? "Central League" : "Pacific League"}
                          rows={data as StandingRow[]}
                        />
                      )
                    }
                    return null
                  })()}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function LeadersPanel({
  title,
  leagueName,
  config,
}: {
  title: string
  leagueName: string
  config: LeadersConfig
}) {
  const league = title.includes("セ・リーグ") ? "CL" : "PL"
  const isPitching = title.includes("投球")
  const isBatting = title.includes("打撃")

  const scrollToPitching = () => {
    const element = document.getElementById(`pitching-section-${league}`)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="container mx-auto px-4 py-1.5 max-w-7xl">
      {/* Title */}
      <div
        className="mb-1.5 border-l-4 pl-2 flex items-center justify-between"
        style={{ borderColor: leagueColors[league] }}
      >
        <div>
          <h2
            className="text-[10px] font-black text-white"
            style={{ fontFamily: "Noto Sans JP, sans-serif", fontWeight: 900 }}
          >
            {title}
          </h2>
          <p className="latin text-[9px] text-[#bdbdbd] mt-0">{leagueName}</p>
        </div>
        {isBatting && (
          <button
            onClick={scrollToPitching}
            className="text-xs text-[#ffff44] hover:text-white transition-colors border border-[#ffff44] px-2 py-0.5 rounded flex items-center gap-1"
          >
            投手成績へ
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        )}
      </div>

      {/* TOP3 Cards */}
      <div className="mb-3">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {config.top3Metrics.map((metric) => {
            const rows = config.leaders[metric] || []
            return <Top3Card key={metric} metric={metric} rows={rows} league={league} />
          })}
        </div>
      </div>

      {/* Mini Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {config.miniMetrics.map((metric) => {
          const item = config.leaders[metric]?.[0]
          if (!item) return null
          return <MiniCard key={metric} metric={metric} item={item} league={league} />
        })}
      </div>
    </div>
  )
}

function Top3Card({ metric, rows, league }: { metric: string; rows: LeaderRow[]; league: "CL" | "PL" }) {
  return (
    <div className="bg-black border border-[#555] overflow-hidden">
      {/* Indicator */}
      <div className="bg-black px-3 py-0.5 flex items-center justify-center relative border-b border-[#555]">
        <span className="latin text-[#ffff44] text-xs font-black tracking-wider border-2 border-[#ffff44] px-2 py-0.5">
          {metric}
        </span>
        {/* Right-aligned link */}
        <Link
          href={`/ranking/${encodeURIComponent(metric)}`}
          className="absolute right-3 text-[#e8e8e8] text-[10px] hover:text-white transition-colors"
          style={{ fontFamily: "Noto Sans JP, sans-serif", fontWeight: 400 }}
        >
          成績一覧
        </Link>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#333]">
        {rows.map((row) => (
          <LeaderRow key={`${metric}-${row.rank}`} row={row} league={league} />
        ))}
      </div>
    </div>
  )
}

function LeaderRow({ row, league }: { row: LeaderRow; league: "CL" | "PL" }) {
  const romanName = playerRomanNames[row.name] || row.name

  return (
    <div className="flex items-center gap-1.5 px-3 hover:bg-[#1a1a1a] transition-colors py-0">
      {/* Rank Badge - slightly larger */}
      <div
        className="w-4 h-4 flex items-center justify-center text-white font-black text-xs shrink-0"
        style={{ backgroundColor: "#2a2a2a", fontFamily: "Bebas Neue, sans-serif" }}
      >
        {row.rank}
      </div>

      {/* Team color bar - wider */}
      <div
        className="shrink-0"
        style={{ width: "4px", height: "16px", backgroundColor: teamColors[row.team] || "#666" }}
      />

      {/* Player Info */}
      <Link
        href={`/players/${encodeURIComponent(row.name)}`}
        className="flex-1 min-w-0 hover:opacity-80 transition-opacity flex items-center gap-2"
      >
        <div
          className="text-white font-bold text-sm truncate underline decoration-transparent hover:decoration-white transition-colors"
          style={{ fontFamily: "Noto Sans JP, sans-serif", fontWeight: 700 }}
        >
          {row.name}
        </div>
        <div className="text-[#bdbdbd] text-[10px] whitespace-nowrap">{romanName}</div>
      </Link>

      {/* Value - smaller font */}
      <div
        className="latin text-white font-black text-base tabular-nums shrink-0"
        style={{ fontFamily: "Bebas Neue, sans-serif", fontVariantNumeric: "tabular-nums" }}
      >
        {row.value}
      </div>
    </div>
  )
}

function MiniCard({ metric, item, league }: { metric: string; item: LeaderRow; league: "CL" | "PL" }) {
  const romanName = playerRomanNames[item.name] || item.name

  return (
    <div className="bg-[#1a1a1a] border border-[#555] p-0 hover:border-[#ffff44] transition-colors">
      {/* Badge */}
      <div className="flex items-center gap-2 mb-0.5 px-2 pt-0.5">
        <span className="latin bg-[#ffff44] text-black px-2 py-0.5 text-base font-black">1</span>
        <span
          className="text-[#ffff44] px-2 py-0.5 text-xs font-black border-2 border-[#ffff44] bg-black tracking-wider"
          style={{ fontFamily: "Noto Sans JP, sans-serif", fontWeight: 900 }}
        >
          {metric}
        </span>
        {/* Right-aligned link */}
        <Link
          href={`/ranking/${encodeURIComponent(metric)}`}
          className="text-[#e8e8e8] text-[10px] hover:text-white transition-colors ml-auto"
          style={{ fontFamily: "Noto Sans JP, sans-serif", fontWeight: 400 }}
        >
          成績一覧
        </Link>
      </div>

      {/* Separator Line */}
      <div className="border-t border-[#555] pt-0"></div>

      {/* Content */}
      <div className="flex items-center gap-1.5 px-2 py-0">
        <div
          className="shrink-0"
          style={{ width: "4px", height: "16px", backgroundColor: teamColors[item.team] || "#666" }}
        />
        <Link
          href={`/players/${encodeURIComponent(item.name)}`}
          className="flex-1 min-w-0 hover:opacity-80 transition-opacity flex items-center gap-2"
        >
          <div
            className="text-white font-bold text-sm truncate underline decoration-transparent hover:decoration-white transition-colors"
            style={{ fontFamily: "Noto Sans JP, sans-serif", fontWeight: 700 }}
          >
            {item.name}
          </div>
          <div className="text-[#bdbdbd] text-[10px] whitespace-nowrap">{romanName}</div>
        </Link>
        <div
          className="latin text-white font-black text-base tabular-nums shrink-0"
          style={{ fontFamily: "Bebas Neue, sans-serif", fontVariantNumeric: "tabular-nums" }}
        >
          {item.value}
        </div>
      </div>
    </div>
  )
}

function ArticlesPanel() {
  return (
    <div className="p-4">
      <div className="space-y-2">
        {dummyArticles.map((article) => (
          <a
            key={article.id}
            href={`/articles/${article.id}`}
            className="block bg-[#1a1a1a] hover:bg-[#2a2a2a] transition-all duration-200 overflow-hidden group"
          >
            {/* 常に横並びレイアウト */}
            <div className="flex flex-row">
              {/* サムネイル画像 - より小さく */}
              <div className="w-20 flex-shrink-0">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-16 object-cover"
                />
              </div>

              {/* 本文エリア */}
              <div className="p-1.5 flex-1">
                {/* タイトル */}
                <h3 className="text-xs font-bold text-white mb-0.5 line-clamp-2 group-hover:text-[#ffff44] transition-colors">
                  {article.title}
                </h3>

                {/* 日付とソース */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-400 bebas tabular-nums">{article.date}</span>
                  <span className="text-[10px] text-gray-500">|</span>
                  <span className="text-[10px] text-gray-400">{article.source}</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

function StandingsPanel({ title, leagueName, rows }: { title: string; leagueName: string; rows: StandingRow[] }) {
  const league = title.includes("セ・リーグ") ? "CL" : "PL"
  const k_bb_diff_pitch = "k_bb_diff_pitch" // This line was added to fix the undeclared variable error

  return (
    <div className="container mx-auto px-4 py-1.5">
      {/* Title */}
      <div className="mb-1.5 border-l-4 pl-2" style={{ borderColor: leagueColors[league] }}>
        <h2
          className="text-sm font-black text-white"
          style={{ fontFamily: "Noto Sans JP, sans-serif", fontWeight: 900 }}
        >
          {title}
        </h2>
        <p className="latin text-[10px] text-[#bdbdbd] mt-0">{leagueName}</p>
      </div>

      {/* Table Container with horizontal scroll */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-black" style={{ minWidth: "1900px" }}>
          <thead>
            <tr className="bg-[#ffff44] text-black">
              <th className="sticky left-0 bg-[#ffff44] text-black px-4 py-2">順位</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">チーム名</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">勝</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">負</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">勝率</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">得点</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">失点</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">防御率</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">セーブ</th>
              <th className="bg-[#ffff44] text-black px-4 py-2">完投</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.pos} className="border-b border-[#555]">
                <td className="px-4 py-2">{row.pos}</td>
                <td className="px-4 py-2">{row.name}</td>
                <td className="px-4 py-2">{row.w}</td>
                <td className="px-4 py-2">{row.l}</td>
                <td className="px-4 py-2">{row.pct.toFixed(3)}</td>
                <td className="px-4 py-2">{row.runs}</td>
                <td className="px-4 py-2">{row.runs_allowed}</td>
                <td className="px-4 py-2">{row.era}</td>
                <td className="px-4 py-2">{row.cg}</td>
                <td className="px-4 py-2">{row.bb_rate_pitch}</td>
                <td className="px-4 py-2">{row.k_rate_pitch}</td>
                <td className="px-4 py-2">{row.k_bb_diff_pitch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
