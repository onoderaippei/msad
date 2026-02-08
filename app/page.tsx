"use client"

import { useState } from "react"
import { GoogleMap, LoadScript, Marker, Polygon } from "@react-google-maps/api"

export default function HazadokoKun() {
  const [address, setAddress] = useState("")
  const [searched, setSearched] = useState(false)
  const [mapCenter, setMapCenter] = useState({ lat: 35.68, lng: 139.76 })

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

  type HazardType = keyof typeof hazardAreas

  const [selectedHazard, setSelectedHazard] = useState<HazardType | null>(null)

  const hazardColors: Record<HazardType, string> = {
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
      { coords: { lat: 35.7119, lng: 139.706 } },
      { coords: { lat: 35.6978, lng: 139.7646 } },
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

  const years = [1, 3, 5, 10, 20]
  const base = Math.floor(Math.random() * 10) + 10
  const probs = years.map((_, i) => base + i * (Math.random() * 6 + 5))
  const smoothedProbs = probs.map((v, i) => Math.min(100, Math.max(v, probs[i - 1] || v)))

  const damage = (Math.floor(Math.random() * 600) + 400) * 10000

  const aiComment = `この地域では${
    selectedHazard ?? "複数の"
  }リスクが上昇傾向にあり、20年以内に${Math.round(
    smoothedProbs[4],
  )}%の確率で災害発生が見込まれます。`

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
    <div className="flex h-screen w-screen overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="w-[60%] p-6 bg-white border-r">
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="住所を入力"
          className="border p-2 w-full mb-2"
        />
        <button onClick={handleSearch} className="bg-green-500 text-white px-4 py-2 rounded">
          検索
        </button>

        <div className="flex gap-2 mt-4 flex-wrap">
          {(Object.keys(hazardAreas) as HazardType[]).map((hazard) => (
            <button
              key={hazard}
              onClick={() => setSelectedHazard(hazard)}
              className={`px-3 py-1 rounded ${
                selectedHazard === hazard ? "bg-green-500 text-white" : "bg-gray-100"
              }`}
            >
              {hazard}
            </button>
          ))}
        </div>

        <div className="h-[60%] mt-4">
          <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}>
            <GoogleMap center={mapCenter} zoom={12} mapContainerStyle={{ width: "100%", height: "100%" }}>
              {searched && (
                <>
                  <Marker position={mapCenter} />
                  {selectedHazard && (
                    <Polygon
                      paths={hazardAreas[selectedHazard]}
                      options={{
                        fillColor: hazardColors[selectedHazard],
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

      <div className="w-[40%] p-6 bg-green-50">
        <p className="font-bold mb-2">想定被害額：{damage.toLocaleString()} 円</p>
        <p className="mb-2">🤖 {aiComment}</p>
        <ul className="list-disc pl-5">
          {chosenSolutions.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
