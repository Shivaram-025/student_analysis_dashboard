"use client"

import DashboardCharts from '@/components/dashboard-charts'
import FilterPanel from '@/components/filter-panel'
import StatsOverview from '@/components/stats-overview'
import { Button } from '@/components/ui/button'
import { parseCSVData, type SchoolData } from '@/lib/csv-parser'
import { Upload } from 'lucide-react'
import React, { useEffect, useState } from 'react'

export default function Dashboard() {
  const [data, setData] = useState<SchoolData[]>([])
  const [filteredData, setFilteredData] = useState<SchoolData[]>([])
  const [filters, setFilters] = useState({
    state: '',
    year: '',
    schoolType: '',
    buildingType: '',
    waterFacility: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  // Load initial data from embedded CSV
  useEffect(() => {
    const initialData = loadInitialData()
    setData(initialData)
    setFilteredData(initialData)
  }, [])

  // Apply filters whenever they change
  useEffect(() => {
    const filtered = data.filter(item => {
      if (filters.state && item['State / UT'] !== filters.state) return false
      if (filters.year && item.Year !== parseInt(filters.year)) return false
      if (filters.schoolType && item['School type & area'] !== filters.schoolType) return false
      if (filters.buildingType && item['Building type'] !== filters.buildingType) return false
      if (filters.waterFacility && item['Safe drinking water'] !== filters.waterFacility) return false
      return true
    })
    setFilteredData(filtered)
  }, [filters, data])

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    try {
      const text = await file.text()
      const parsed = parseCSVData(text)
      setData(parsed)
      setFilteredData(parsed)
      setFilters({ state: '', year: '', schoolType: '', buildingType: '', waterFacility: '' })
    } catch (error) {
      console.error('Error parsing CSV:', error)
      alert('Error parsing CSV file. Please check the format.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold">Student Facility Analysis</h1>
              <p className="text-muted-foreground mt-1">
                Comprehensive Dashboard for Educational Access & Excess
              </p>
            </div>
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                disabled={isLoading}
                className="hidden"
              />
              <Button asChild disabled={isLoading}>
                <span className="flex items-center gap-2">
                  <Upload size={18} />
                  {isLoading ? 'Loading...' : 'Upload CSV'}
                </span>
              </Button>
            </label>
          </div>
          <div className="text-sm text-muted-foreground">
            Total Schools: <span className="font-semibold text-foreground">{filteredData.length}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <div className="lg:col-span-1">
            <FilterPanel 
              data={data} 
              filters={filters} 
              onFiltersChange={setFilters}
            />
          </div>

          {/* Dashboard Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Stats Overview */}
            <StatsOverview data={filteredData} />

            {/* Charts */}
            <DashboardCharts data={filteredData} />
          </div>
        </div>
      </div>
    </main>
  )
}

// Initial data embedded in component
function loadInitialData(): SchoolData[] {
  const csvData = `School,State / UT,Year,Date,Nearest primary school,Building type,Safe drinking water,Toilets for girls & boys,Students per room,Free textbooks on day-1,Seating in class,Computers for students,Internet in school,Teachers qualified & present,Student-teacher ratio,Midday meal daily,Facilities for disabled,School safety,School type & area
1,Delhi,2015,10-03-2015,<1 km,Full brick,RO / purified,Separate + water + lock,≤30,Yes every child,Own desk-chair,1 per 10 kids,Fast Wi-Fi lab,All trained + daily,≤30:1,Hot & tasty,Ramp + braille + aide,Locked gate + first-aid + nurse,Private – City
2,Bihar,2015,12-04-2015,>5 km,Mud/temporary,None,Zero,70+,Parents buy,Standing,Zero,No net,Untrained/absent,60+,Never,Not enrolled,No rules,Govt – Village
3,Kerala,2016,18-01-2016,<1 km,Full brick,RO / purified,Separate + water + lock,≤30,Yes every child,Own desk-chair,1 per 10 kids,Fast Wi-Fi lab,All trained + daily,≤30:1,Hot & tasty,Ramp + braille + aide,Full safety,Govt – City
4,Assam,2016,25-02-2016,3–5 km,Half-brick,Hand-pump,One side broken,51–70,Delayed,Floor mat,1–2 for whole school,No net,Half missing,41–60:1,Cold/poor,Nothing,Open + no kit,Govt – Village
5,Maharashtra,2017,14-03-2017,1–3 km,Full brick,Hand-pump,Separate + water + lock,31–50,Yes every child,Shared bench,1 per 30,Slow,Most trained,31–40:1,Hot & tasty,Only ramp,Gate only,Govt – City`
  
  return parseCSVData(csvData)
}
