"use client"
import { useState } from "react"
import { GoogleMap, LoadScript, Marker, Polygon } from "@react-google-maps/api"

export default function HazadokoKun() {
  const [address, setAddress] = useState("")
  const [searched, setSearched] = useState(false)
  const [mapCenter, setMapCenter] = useState({ lat: 35.68, lng: 139.76 })
  const [selectedHazard, setSelectedHazard] = useState("")

  const hazardAreas = {
    地震: [
      { lat: 35.6, lng: 139.6 },
      { lat: 35.8, lng: 139.7 },
      { lat: 35.75, lng: 139.9 },
    ],
    洪水: [
      { lat: 35.68, lng: 139.7 },
      { lat: 35.78, lng: 139.9 },
      { lat: 35.88, lng: 139.65 },
    ],
    高潮: [
      { lat: 35.55, lng: 139.7 },
      { lat: 35.75, lng: 139.85 },
      { lat: 35.7, lng: 139.95 },
    ],
    津波: [
      { lat: 35.5, lng: 139.6 },
      { lat: 35.7, lng: 139.85 },
      { lat: 35.65, lng: 139.95 },
    ],
    土砂災害: [
      { lat: 35.55, lng: 139.55 },
      { lat: 35.75, lng: 139.65 },
      { lat: 35.7, lng: 139.75 },
    ],
    火災: [
      { lat: 35.6, lng: 139.68 },
      { lat: 35.8, lng: 139.8 },
      { lat: 35.75, lng: 139.9 },
    ],
    風害: [
      { lat: 35.65, lng: 139.6 },
      { lat: 35.8, lng: 139.75 },
      { lat: 35.78, lng: 139.95 },
    ],
    地盤沈下: [
      { lat: 35.7, lng: 139.55 },
      { lat: 35.9, lng: 139.7 },
      { lat: 35.85, lng: 139.9 },
    ],
  }

  const hazardColors: Record<string, string> = {
    地震: "#f9731655",
    洪水: "#3b82f655",
    高潮: "#06b6d455",
    津波: "#0ea5e955",
    土砂災害: "#16a34a55",
    火災: "#ef444455",
    風害: "#a855f755",
    地盤沈下: "#eab30855",
  }

  const handleSearch = () => {
    if (!address.trim()) return
    const randomLocs = [
      { name: "〒169-0072 東京都新宿区大久保3-8-2（早稲田周辺）", coords: { lat: 35.7119, lng: 139.706 } },
      { name: "〒101-0062 東京都千代田区神田駿河台3-2-1（御茶ノ水周辺）", coords: { lat: 35.6978, lng: 139.7646 } },
    ]
    const random = randomLocs[Math.floor(Math.random() * randomLocs.length)]
    setMapCenter(random.coords)
    setSearched(true)
  }

  const risks = [
    { name: "地震", color: "#f97316", score: 82 },
    { name: "洪水", color: "#3b82f6", score: 74 },
    { name: "高潮", color: "#06b6d4", score: 69 },
    { name: "津波", color: "#0ea5e9", score: 58 },
    { name: "土砂災害", color: "#16a34a", score: 55 },
    { name: "火災", color: "#ef4444", score: 63 },
    { name: "風害", color: "#a855f7", score: 47 },
    { name: "地盤沈下", color: "#eab308", score: 38 },
  ]

  // 折れ線グラフデータ
  const years = [1, 3, 5, 10, 20]
  const base = Math.floor(Math.random() * 10) + 10
  const probs = years.map((_, i) => base + i * (Math.random() * 6 + 5))
  const smoothedProbs = probs.map((v, i) => Math.min(100, Math.max(v, probs[i - 1] || v)))

  const damage = (Math.floor(Math.random() * 600) + 400) * 10000
  const aiComment = `この地域では${selectedHazard || "複数の"}リスクが上昇傾向にあり、20年以内に${Math.round(
    smoothedProbs[4],
  )}%の確率で災害発生が見込まれます。近くに野球場があります`

  const solutions = [
    "・洪水に備え止水板や排水ポンプを設置する",
    "・高潮対策として防潮堤を強化する",
    "・津波避難計画を地域で共有する",
    "・地震に強い免震構造を採用する",
    "・風害対策で屋根・窓を補強する",
    "・地盤調査を行い基礎を補強する",
  ]
  const chosenSolutions = solutions.sort(() => 0.5 - Math.random()).slice(0, 3)

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 font-sans">
      {/* 左側：地図＋検索 */}
      <div className="flex flex-col justify-between w-[60%] bg-white p-6 border-r border-green-100 shadow-lg">
        <div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <img
              src="/logo.png"
              alt="ハザどこ？くん"
              style={{
                width: "65px",
                height: "65px",
                borderRadius: "12px",
                objectFit: "cover",
                boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
              }}
            />
            <div>
              <h1 style={{ fontSize: "2.3rem", fontWeight: "800", color: "#15803d", margin: 0 }}>ハザどこ？くん</h1>
              <p style={{ margin: 0, color: "#475569", fontSize: "0.9rem" }}>あなたの街の未来リスクを予測</p>
            </div>
          </div>

          <label className="text-green-800 font-semibold text-sm mb-1 block">住所を入力</label>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="例：東京都千代田区..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="flex-1 px-3 py-2 border-2 border-green-200 rounded-lg focus:border-green-400 outline-none"
            />
            <button
              onClick={handleSearch}
              className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg px-4 py-2 shadow-md"
            >
              🔍 検索
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.keys(hazardColors).map((hazard) => (
              <button
                key={hazard}
                onClick={() => setSelectedHazard(hazard)}
                className={`px-3 py-1.5 text-sm rounded-lg border ${
                  selectedHazard === hazard
                    ? "bg-green-500 text-white border-green-500"
                    : "bg-white text-green-700 border-green-200 hover:bg-green-50"
                }`}
              >
                {hazard}
              </button>
            ))}
          </div>
        </div>

        {/* 地図 */}
        <div className="h-[60%] rounded-xl shadow-lg border border-green-100 overflow-hidden">
          <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}>
            <GoogleMap mapContainerStyle={{ width: "100%", height: "100%" }} center={mapCenter} zoom={12.5}>
              {searched && (
                <>
                  <Marker position={mapCenter} />
                  {selectedHazard && hazardAreas[selectedHazard]?.length > 0 && (
                    <Polygon
                      paths={hazardAreas[selectedHazard]}
                      options={{
                        fillColor: hazardColors[selectedHazard],
                        fillOpacity: 0.5,
                        strokeColor: hazardColors[selectedHazard],
                        strokeWeight: 3,
                      }}
                    />
                  )}
                </>
              )}
            </GoogleMap>
          </LoadScript>
        </div>
      </div>

      {/* 右側：結果表示 */}
      <div className="w-[40%] p-6 flex flex-col justify-between bg-green-50">
        {!searched ? (
          <div className="text-center text-green-400 mt-[40%]">
            <div className="text-5xl mb-3">🌱</div>
            <p>← 住所を入力して「検索」を押してください。</p>
          </div>
        ) : (
          <>
            {/* リスクスコア */}
            <div className="bg-white rounded-xl p-4 shadow-md border border-green-100 mb-4">
              <h3 className="text-green-800 font-bold mb-3"> 各災害リスクスコア</h3>
              <div className="grid grid-cols-2 gap-3">
                {risks.map((r) => (
                  <div key={r.name}>
                    <div className="flex justify-between text-sm">
                      <span>{r.name}</span>
                      <span style={{ color: r.color }}>{r.score}</span>
                    </div>
                    <div className="h-2 bg-green-50 rounded-full overflow-hidden">
                      <div style={{ width: `${r.score}%`, background: r.color }} className="h-full rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 📈 発生確率の折れ線グラフ */}
            <div className="bg-white rounded-xl p-4 shadow-md border border-green-100 mb-4">
              <h3 className="text-green-800 font-bold mb-3"> 発生確率の推移</h3>
              <svg width="100%" height="140" viewBox="0 0 320 140">
                <line x1="40" y1="110" x2="280" y2="110" stroke="#86efac" strokeWidth="2" />
                <line x1="40" y1="110" x2="40" y2="20" stroke="#86efac" strokeWidth="2" />
                {years.map((y, i) => (
                  <text key={y} x={40 + i * 50} y="128" textAnchor="middle" fontSize="10" fill="#16a34a">
                    {y}年
                  </text>
                ))}
                {[0, 25, 50, 75, 100].map((v) => (
                  <text key={v} x="10" y={110 - (v / 100) * 80 + 4} fontSize="10" fill="#16a34a">
                    {v}%
                  </text>
                ))}
                <polyline
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={smoothedProbs.map((p, i) => `${40 + i * 50},${110 - (p / 100) * 80}`).join(" ")}
                />
                {smoothedProbs.map((p, i) => (
                  <circle
                    key={i}
                    cx={40 + i * 50}
                    cy={110 - (p / 100) * 80}
                    r="4"
                    fill="#10b981"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>
            </div>

            {/* AIコメント・対策案 */}
            <div className="bg-white rounded-xl p-4 shadow-md border border-green-100">
              <p className="font-semibold text-green-800 mb-2"> 想定被害額：{damage.toLocaleString()}円</p>
              <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded-md mb-3">
                <p className="text-green-700 text-sm leading-relaxed">🤖 {aiComment}</p>
              </div>
              <h4 className="font-bold text-green-800 mb-2"> 対策案</h4>
              <ul className="text-green-700 text-sm space-y-1 list-disc pl-5">
                {chosenSolutions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
