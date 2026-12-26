'use client'

import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'

type MapCity = {
  name: string
  coordinates: [number, number]
  dx: number
  dy: number
  anchor: 'start' | 'end'
}

const MAP_CITIES: MapCity[] = [
  { name: 'Gurugram', coordinates: [77.03, 28.46], dx: -52, dy: 34, anchor: 'end' },
  { name: 'Delhi', coordinates: [77.21, 28.61], dx: -36, dy: -32, anchor: 'end' },
  { name: 'Noida', coordinates: [77.32, 28.57], dx: 46, dy: -22, anchor: 'start' },
  { name: 'Thane', coordinates: [72.98, 19.22], dx: -60, dy: -18, anchor: 'end' },
  { name: 'Mumbai', coordinates: [72.88, 19.08], dx: -72, dy: 8, anchor: 'end' },
  { name: 'Navi Mumbai', coordinates: [73.03, 19.03], dx: -76, dy: 36, anchor: 'end' },
  { name: 'Pune', coordinates: [73.86, 18.52], dx: -44, dy: 62, anchor: 'end' },
  { name: 'Hyderabad', coordinates: [78.49, 17.39], dx: 50, dy: 6, anchor: 'start' },
  { name: 'Bangalore', coordinates: [77.59, 12.97], dx: -54, dy: 18, anchor: 'end' },
  { name: 'Chennai', coordinates: [80.27, 13.08], dx: 52, dy: 26, anchor: 'start' },
]

export function IndiaCitiesMap() {
  return (
    <div
      className="cities-map"
      role="img"
      aria-label="Map of India marking the cities we serve: Gurugram, Delhi, Noida, Thane, Mumbai, Navi Mumbai, Pune, Hyderabad, Bangalore and Chennai"
    >
      <ComposableMap
        width={780}
        height={820}
        projection="geoMercator"
        projectionConfig={{ center: [82.3, 22.8], scale: 1220 }}
        style={{ width: '100%', height: 'auto' }}
      >
        <Geographies geography="/data/india-states.topo.json">
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography key={geo.rsmKey} geography={geo} tabIndex={-1} className="cities-map__state" />
            ))
          }
        </Geographies>

        {MAP_CITIES.map((city) => (
          <Marker key={city.name} coordinates={city.coordinates}>
            <line x1={0} y1={0} x2={city.dx} y2={city.dy} stroke="#ebada3" strokeWidth={1.1} />
            <circle r={6} fill="#f27869" stroke="#ffffff" strokeWidth={2} />
            <text
              x={city.anchor === 'end' ? city.dx - 6 : city.dx + 6}
              y={city.dy + 5}
              textAnchor={city.anchor}
              fill="#4b4b4b"
              fontSize={17}
              fontWeight={400}
            >
              {city.name}
            </text>
          </Marker>
        ))}
      </ComposableMap>
    </div>
  )
}
