export interface SchoolData {
  School: number
  'State / UT': string
  Year: number
  Date: string
  'Nearest primary school': string
  'Building type': string
  'Safe drinking water': string
  'Toilets for girls & boys': string
  'Students per room': string
  'Free textbooks on day-1': string
  'Seating in class': string
  'Computers for students': string
  'Internet in school': string
  'Teachers qualified & present': string
  'Student-teacher ratio': string
  'Midday meal daily': string
  'Facilities for disabled': string
  'School safety': string
  'School type & area': string
}

export function parseCSVData(csvText: string): SchoolData[] {
  const lines = csvText.trim().split('\n')
  const headers = lines[0].split(',').map(h => h.trim())
  
  return lines.slice(1).map(line => {
    const values = parseCSVLine(line)
    const obj: any = {}
    
    headers.forEach((header, index) => {
      const value = values[index]?.trim() || ''
      
      if (header === 'School' || header === 'Year') {
        obj[header] = parseInt(value)
      } else {
        obj[header] = value
      }
    })
    
    return obj as SchoolData
  }).filter(item => item.School && !isNaN(item.School))
}

function parseCSVLine(line: string): string[] {
  const result = []
  let current = ''
  let insideQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    const nextChar = line[i + 1]
    
    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        current += '"'
        i++
      } else {
        insideQuotes = !insideQuotes
      }
    } else if (char === ',' && !insideQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  
  result.push(current)
  return result
}
