"use client"

import React, { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { 
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, LineChart, Line, AreaChart, Area, ScatterChart, Scatter, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts'
import { type SchoolData } from '@/lib/csv-parser'

interface DashboardChartsProps {
  data: SchoolData[]
}

const COLORS = [
  '#3B82F6', // Vibrant Blue
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#F59E0B', // Amber
  '#10B981', // Emerald
  '#06B6D4', // Cyan
  '#EF4444', // Red
  '#6366F1', // Indigo
]

const CHART_COLORS = {
  primary: '#3B82F6',    // Blue
  secondary: '#8B5CF6',  // Purple
  accent: '#EC4899',     // Pink
  warning: '#F59E0B',    // Amber
  success: '#10B981',    // Emerald
  info: '#06B6D4',       // Cyan
  danger: '#EF4444',     // Red
  muted: '#6B7280',      // Gray
}

export default function DashboardCharts({ data }: DashboardChartsProps) {
  const facilitiesData = useMemo(() => {
    const facilities = {
      'Internet': data.filter(d => d['Internet in school'] !== 'No net').length,
      'Girl Toilets': data.filter(d => d['Toilets for girls & boys'].includes('Separate')).length,
      'Computers': data.filter(d => d['Computers for students'] !== 'Zero').length,
      'Disabled Facilities': data.filter(d => d['Facilities for disabled'] !== 'Not enrolled').length,
      'Safe Water': data.filter(d => d['Safe drinking water'] !== 'None' && d['Safe drinking water'] !== 'Unsafe').length,
    }
    return Object.entries(facilities).map(([name, value]) => ({
      name,
      value,
      percentage: Math.round((value / data.length) * 100),
    }))
  }, [data])

  const stateData = useMemo(() => {
    const stateMap = new Map<string, number>()
    data.forEach(d => {
      stateMap.set(d['State / UT'], (stateMap.get(d['State / UT']) || 0) + 1)
    })
    return Array.from(stateMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10)
  }, [data])

  const schoolTypeData = useMemo(() => {
    const typeMap = new Map<string, number>()
    data.forEach(d => {
      typeMap.set(d['School type & area'], (typeMap.get(d['School type & area']) || 0) + 1)
    })
    return Array.from(typeMap.entries()).map(([name, value]) => ({ name, value }))
  }, [data])

  const yearData = useMemo(() => {
    const yearMap = new Map<number, number>()
    data.forEach(d => {
      yearMap.set(d.Year, (yearMap.get(d.Year) || 0) + 1)
    })
    return Array.from(yearMap.entries())
      .map(([year, value]) => ({ year: year.toString(), value }))
      .sort((a, b) => parseInt(a.year) - parseInt(b.year))
  }, [data])

  const facilitiesQualityData = useMemo(() => {
    const facilities = {
      'Internet Access': (data.filter(d => d['Internet in school'] !== 'No net').length / data.length) * 100,
      'Girl Toilets': (data.filter(d => d['Toilets for girls & boys'].includes('Separate')).length / data.length) * 100,
      'Computers': (data.filter(d => d['Computers for students'] !== 'Zero').length / data.length) * 100,
      'Disabled Access': (data.filter(d => d['Facilities for disabled'] !== 'Not enrolled').length / data.length) * 100,
      'Safe Water': (data.filter(d => d['Safe drinking water'] !== 'None' && d['Safe drinking water'] !== 'Unsafe').length / data.length) * 100,
      'Qualified Teachers': (data.filter(d => d['Teachers qualified & present'].includes('All') || d['Teachers qualified & present'].includes('Most')).length / data.length) * 100,
    }
    return Object.entries(facilities).map(([name, value]) => ({
      name,
      value: Math.round(value),
    }))
  }, [data])

  const buildingTypeQualityData = useMemo(() => {
    const typeMap = new Map<string, { total: number; qualified: number }>()
    data.forEach(d => {
      const type = d['Building type']
      const current = typeMap.get(type) || { total: 0, qualified: 0 }
      current.total++
      if ((d['Teachers qualified & present'].includes('All') || d['Teachers qualified & present'].includes('Most')) &&
          d['Internet in school'] !== 'No net') {
        current.qualified++
      }
      typeMap.set(type, current)
    })
    return Array.from(typeMap.entries()).map(([name, { total, qualified }]) => ({
      name,
      quality: Math.round((qualified / total) * 100),
      schools: total,
    }))
  }, [data])

  const studentTeacherData = useMemo(() => {
    const ratioMap = new Map<string, number>()
    data.forEach(d => {
      const ratio = d['Student-teacher ratio']
      ratioMap.set(ratio, (ratioMap.get(ratio) || 0) + 1)
    })
    return Array.from(ratioMap.entries())
      .map(([ratio, count]) => ({
        ratio,
        schools: count,
      }))
      .slice(0, 8)
  }, [data])

  const seatingData = useMemo(() => {
    const seatingMap = new Map<string, number>()
    data.forEach(d => {
      const seating = d['Seating in class']
      seatingMap.set(seating, (seatingMap.get(seating) || 0) + 1)
    })
    return Array.from(seatingMap.entries())
      .map(([seating, count]) => ({
        seating,
        schools: count,
      }))
  }, [data])

  return (
    <div className="space-y-6">
      {/* Facilities Overview */}
      <Card className="p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">Facility Distribution</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {facilitiesData.map((facility, idx) => (
            <div key={facility.name} className="text-center">
              <div className="text-2xl font-bold" style={{ color: COLORS[idx % COLORS.length] }}>
                {facility.percentage}%
              </div>
              <div className="text-xs text-muted-foreground mt-1">{facility.name}</div>
              <div className="text-xs font-medium mt-1">{facility.value} schools</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top States */}
        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Schools by State (Top 10)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--color-card))',
                  border: '1px solid hsl(var(--color-border))',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" fill={CHART_COLORS.primary} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* School Type Distribution */}
        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">School Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={schoolTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name.split(' ')[0]}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {schoolTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--color-card))',
                  border: '1px solid hsl(var(--color-border))',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Facility Quality Radar Chart */}
        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Facility Quality Overview (%)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={facilitiesQualityData}>
              <PolarGrid stroke="hsl(var(--color-border))" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar 
                name="Quality %" 
                dataKey="value" 
                stroke={CHART_COLORS.secondary}
                fill={CHART_COLORS.secondary}
                fillOpacity={0.6}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--color-card))',
                  border: '1px solid hsl(var(--color-border))',
                  borderRadius: '8px',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        {/* Seating Arrangements */}
        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Seating Arrangements in Class</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={seatingData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={2}
                dataKey="schools"
                label={({ seating, schools }) => `${seating}: ${schools}`}
              >
                {seatingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--color-card))',
                  border: '1px solid hsl(var(--color-border))',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Building Type Quality Score */}
        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Building Type Quality Score</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={buildingTypeQualityData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={100} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--color-card))',
                  border: '1px solid hsl(var(--color-border))',
                  borderRadius: '8px',
                }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="quality" fill={CHART_COLORS.warning} radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Student-Teacher Ratios */}
        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Student-Teacher Ratios</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={studentTeacherData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="ratio" type="category" tick={{ fontSize: 10 }} width={80} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--color-card))',
                  border: '1px solid hsl(var(--color-border))',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="schools" fill={CHART_COLORS.success} radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* School Coverage Growth Over Time */}
      <Card className="p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">School Coverage Growth Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={yearData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={CHART_COLORS.info} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={CHART_COLORS.info} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--color-card))',
                border: '1px solid hsl(var(--color-border))',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={CHART_COLORS.info}
              fillOpacity={1}
              fill="url(#colorValue)"
              name="Number of Schools"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Facility Comparison Summary */}
      <Card className="p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">Facility Comparison</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {facilitiesData.map((facility, idx) => (
            <div key={facility.name} className="text-center p-4 rounded-lg bg-card border border-border">
              <div className="text-2xl font-bold" style={{ color: COLORS[idx % COLORS.length] }}>
                {facility.percentage}%
              </div>
              <div className="text-xs text-muted-foreground mt-1">{facility.name}</div>
              <div className="text-xs font-medium mt-1">{facility.value} schools</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
