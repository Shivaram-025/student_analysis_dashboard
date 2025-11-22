"use client"

import React, { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { type SchoolData } from '@/lib/csv-parser'

interface StatsOverviewProps {
  data: SchoolData[]
}

export default function StatsOverview({ data }: StatsOverviewProps) {
  const stats = useMemo(() => {
    const total = data.length
    
    const withInternet = data.filter(d => d['Internet in school'] !== 'No net').length
    const internetPct = total > 0 ? Math.round((withInternet / total) * 100) : 0
    
    const withGirlsToilets = data.filter(d => d['Toilets for girls & boys'].includes('Separate')).length
    const girlsToiletsPct = total > 0 ? Math.round((withGirlsToilets / total) * 100) : 0
    
    const withDisabledFacilities = data.filter(d => d['Facilities for disabled'] !== 'Not enrolled' && d['Facilities for disabled'] !== 'Nothing').length
    const disabledPct = total > 0 ? Math.round((withDisabledFacilities / total) * 100) : 0
    
    const withMidayMeal = data.filter(d => d['Midday meal daily'] === 'Hot & tasty').length
    const midayMealPct = total > 0 ? Math.round((withMidayMeal / total) * 100) : 0

    return {
      total,
      internet: { count: withInternet, pct: internetPct },
      girlsToilets: { count: withGirlsToilets, pct: girlsToiletsPct },
      disabledFacilities: { count: withDisabledFacilities, pct: disabledPct },
      midayMeal: { count: withMidayMeal, pct: midayMealPct },
    }
  }, [data])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <Card className="p-4 bg-card border border-border">
        <div className="text-xs font-medium text-muted-foreground mb-2">Total Schools</div>
        <div className="text-2xl font-bold">{stats.total}</div>
      </Card>

      <Card className="p-4 bg-card border border-border">
        <div className="text-xs font-medium text-muted-foreground mb-2">With Internet</div>
        <div className="text-2xl font-bold">{stats.internet.pct}%</div>
        <div className="text-xs text-muted-foreground mt-1">{stats.internet.count} schools</div>
      </Card>

      <Card className="p-4 bg-card border border-border">
        <div className="text-xs font-medium text-muted-foreground mb-2">Girl's Toilets</div>
        <div className="text-2xl font-bold">{stats.girlsToilets.pct}%</div>
        <div className="text-xs text-muted-foreground mt-1">{stats.girlsToilets.count} schools</div>
      </Card>

      <Card className="p-4 bg-card border border-border">
        <div className="text-xs font-medium text-muted-foreground mb-2">Disabled Facilities</div>
        <div className="text-2xl font-bold">{stats.disabledFacilities.pct}%</div>
        <div className="text-xs text-muted-foreground mt-1">{stats.disabledFacilities.count} schools</div>
      </Card>

      <Card className="p-4 bg-card border border-border">
        <div className="text-xs font-medium text-muted-foreground mb-2">Quality Midday Meal</div>
        <div className="text-2xl font-bold">{stats.midayMeal.pct}%</div>
        <div className="text-xs text-muted-foreground mt-1">{stats.midayMeal.count} schools</div>
      </Card>
    </div>
  )
}
