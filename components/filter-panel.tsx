"use client"

import React, { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { type SchoolData } from '@/lib/csv-parser'

interface FilterPanelProps {
  data: SchoolData[]
  filters: {
    state: string
    year: string
    schoolType: string
    buildingType: string
    waterFacility: string
  }
  onFiltersChange: (filters: any) => void
}

export default function FilterPanel({ data, filters, onFiltersChange }: FilterPanelProps) {
  const uniqueValues = useMemo(() => {
    return {
      states: [...new Set(data.map(d => d['State / UT']))].sort(),
      years: [...new Set(data.map(d => d.Year))].sort((a, b) => a - b),
      schoolTypes: [...new Set(data.map(d => d['School type & area']))].sort(),
      buildingTypes: [...new Set(data.map(d => d['Building type']))].sort(),
      waterFacilities: [...new Set(data.map(d => d['Safe drinking water']))].sort(),
    }
  }, [data])

  const resetFilters = () => {
    onFiltersChange({ state: '', year: '', schoolType: '', buildingType: '', waterFacility: '' })
  }

  return (
    <Card className="p-4 space-y-4 sticky top-24">
      <div>
        <h3 className="font-semibold text-sm mb-3">Filters</h3>
        <Button 
          onClick={resetFilters} 
          variant="outline" 
          size="sm"
          className="w-full"
        >
          Reset All
        </Button>
      </div>

      {/* State Filter */}
      <div>
        <label className="text-xs font-medium text-muted-foreground block mb-2">
          State / UT
        </label>
        <select
          value={filters.state}
          onChange={(e) => onFiltersChange({ ...filters, state: e.target.value })}
          className="w-full px-2 py-1 rounded border border-border bg-card text-sm"
        >
          <option value="">All States</option>
          {uniqueValues.states.map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      {/* Year Filter */}
      <div>
        <label className="text-xs font-medium text-muted-foreground block mb-2">
          Year
        </label>
        <select
          value={filters.year}
          onChange={(e) => onFiltersChange({ ...filters, year: e.target.value })}
          className="w-full px-2 py-1 rounded border border-border bg-card text-sm"
        >
          <option value="">All Years</option>
          {uniqueValues.years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {/* School Type Filter */}
      <div>
        <label className="text-xs font-medium text-muted-foreground block mb-2">
          School Type
        </label>
        <select
          value={filters.schoolType}
          onChange={(e) => onFiltersChange({ ...filters, schoolType: e.target.value })}
          className="w-full px-2 py-1 rounded border border-border bg-card text-sm"
        >
          <option value="">All Types</option>
          {uniqueValues.schoolTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Building Type Filter */}
      <div>
        <label className="text-xs font-medium text-muted-foreground block mb-2">
          Building Type
        </label>
        <select
          value={filters.buildingType}
          onChange={(e) => onFiltersChange({ ...filters, buildingType: e.target.value })}
          className="w-full px-2 py-1 rounded border border-border bg-card text-sm"
        >
          <option value="">All Types</option>
          {uniqueValues.buildingTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Water Facility Filter */}
      <div>
        <label className="text-xs font-medium text-muted-foreground block mb-2">
          Safe Drinking Water
        </label>
        <select
          value={filters.waterFacility}
          onChange={(e) => onFiltersChange({ ...filters, waterFacility: e.target.value })}
          className="w-full px-2 py-1 rounded border border-border bg-card text-sm"
        >
          <option value="">All</option>
          {uniqueValues.waterFacilities.map(facility => (
            <option key={facility} value={facility}>{facility}</option>
          ))}
        </select>
      </div>
    </Card>
  )
}
