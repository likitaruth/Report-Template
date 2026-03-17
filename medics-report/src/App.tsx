import { useEffect, useMemo, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { DEFAULT_REPORT, STORAGE_KEY } from './report/defaults'
import type { ReportData } from './report/types'
import { ReportPreview } from './report/ReportPreview'
import { ReportSidebar } from './report/ReportSidebar'

function safeJsonParse<T>(value: string | null): T | null {
  if (!value) return null
  try {
    return JSON.parse(value) as T
  } catch {
    return null
  }
}

function App() {
  const [data, setData] = useState<ReportData>(() => {
    const saved = safeJsonParse<Partial<ReportData>>(localStorage.getItem(STORAGE_KEY))
    return saved ? ({ ...DEFAULT_REPORT, ...saved } as ReportData) : DEFAULT_REPORT
  })

  const reportRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const pdfFileName = useMemo(() => {
    const safeId = (data.patientId || 'patient').replace(/[^\w-]+/g, '-')
    return `medical-report-${safeId}.pdf`
  }, [data.patientId])

  async function exportPdf() {
    const node = reportRef.current
    if (!node) return

    const canvas = await html2canvas(node, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' })

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, pageHeight, undefined, 'FAST')
    pdf.save(pdfFileName)
  }

  function reset() {
    setData(DEFAULT_REPORT)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <ReportSidebar
          data={data}
          onChange={setData}
          onExportPdf={exportPdf}
          onReset={reset}
        />
      </aside>

      <main className="preview-area">
        <div className="preview-scroll">
          <div className="preview-stage">
            <div className="a4-frame" ref={reportRef}>
              <ReportPreview data={data} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
