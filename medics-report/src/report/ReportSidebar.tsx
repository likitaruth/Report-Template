import type { ChangeEvent } from 'react'
import type { ReportData } from './types'
import { HOSPITAL_PRESETS } from './hospitalPresets'

type Props = {
  data: ReportData
  onChange: (next: ReportData) => void
  onExportPdf: () => void | Promise<void>
  onReset: () => void
}

function update<K extends keyof ReportData>(
  data: ReportData,
  key: K,
  value: ReportData[K],
): ReportData {
  return { ...data, [key]: value }
}

export function ReportSidebar({ data, onChange, onExportPdf, onReset }: Props) {
  async function onLogoFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      onChange(update(data, 'logoDataUrl', result))
    }
    reader.readAsDataURL(file)
  }

  async function onSignatureFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      onChange(update(data, 'signatureDataUrl', result))
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="sidebar-inner">
      <div className="sidebar-title">
        <div className="sidebar-h">Medical Report</div>
        <div className="sidebar-sub">Editable template • A4 preview • PDF export</div>
      </div>

      <div className="sidebar-actions">
        <button className="btn btn-primary" onClick={onExportPdf} type="button">
          Export PDF
        </button>
        <button className="btn" onClick={onReset} type="button">
          Reset
        </button>
        <label className="toggle">
          <input
            type="checkbox"
            checked={data.watermarkEnabled}
            onChange={(e) =>
              onChange(update(data, 'watermarkEnabled', e.target.checked))
            }
          />
          <span>Watermark</span>
        </label>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Hospital preset</span>
          <select
            value=""
            onChange={(e) => {
              const preset = HOSPITAL_PRESETS.find((p) => p.id === e.target.value)
              if (!preset) return
              onChange({
                ...data,
                logoDataUrl: preset.logoUrl,
                hospitalName: preset.hospitalName,
                hospitalAddressLine1: preset.hospitalAddressLine1,
                hospitalAddressLine2: preset.hospitalAddressLine2,
              })
              e.currentTarget.value = ''
            }}
          >
            <option value="" disabled>
              Select a preset…
            </option>
            {HOSPITAL_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Logo (image upload)</span>
          <input type="file" accept="image/*" onChange={onLogoFile} />
          {data.logoDataUrl ? (
            <button
              className="btn btn-small"
              type="button"
              onClick={() => onChange(update(data, 'logoDataUrl', ''))}
            >
              Remove logo
            </button>
          ) : null}
        </label>

        <label className="field">
          <span>Hospital name</span>
          <input
            value={data.hospitalName}
            onChange={(e) => onChange(update(data, 'hospitalName', e.target.value))}
            placeholder="Hospital name"
          />
        </label>

        <label className="field">
          <span>Hospital address (line 1)</span>
          <input
            value={data.hospitalAddressLine1}
            onChange={(e) =>
              onChange(update(data, 'hospitalAddressLine1', e.target.value))
            }
            placeholder="Street, city, country"
          />
        </label>

        <label className="field">
          <span>Hospital contact (line 2)</span>
          <input
            value={data.hospitalAddressLine2}
            onChange={(e) =>
              onChange(update(data, 'hospitalAddressLine2', e.target.value))
            }
            placeholder="Email: ... | Tel: ..."
          />
        </label>

        <label className="field">
          <span>Patient / Hospital No.</span>
          <input
            value={data.patientId}
            onChange={(e) => onChange(update(data, 'patientId', e.target.value))}
            placeholder="e.g. 0187"
          />
        </label>

        <label className="field">
          <span>Date</span>
          <input
            type="date"
            value={data.date}
            onChange={(e) => onChange(update(data, 'date', e.target.value))}
          />
        </label>

        <label className="field">
          <span>Patient name</span>
          <input
            value={data.patientName}
            onChange={(e) => onChange(update(data, 'patientName', e.target.value))}
            placeholder="Patient full name"
          />
        </label>

        <label className="field">
          <span>Gender</span>
          <select
            value={data.gender}
            onChange={(e) =>
              onChange(update(data, 'gender', e.target.value as ReportData['gender']))
            }
          >
            <option value="M">M</option>
            <option value="F">F</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="field">
          <span>Diagnosis (paragraph 1)</span>
          <textarea
            rows={4}
            value={data.diagnosis}
            onChange={(e) => onChange(update(data, 'diagnosis', e.target.value))}
          />
        </label>

        <label className="field">
          <span>Diagnosis (optional extension)</span>
          <textarea
            rows={3}
            value={data.diagnosisExtra}
            onChange={(e) => onChange(update(data, 'diagnosisExtra', e.target.value))}
            placeholder="Optional additional paragraph"
          />
        </label>

        <label className="field">
          <span>Recommendation</span>
          <textarea
            rows={6}
            value={data.recommendation}
            onChange={(e) =>
              onChange(update(data, 'recommendation', e.target.value))
            }
          />
        </label>

        <label className="field">
          <span>Rest / duration</span>
          <input
            value={data.restDuration}
            onChange={(e) => onChange(update(data, 'restDuration', e.target.value))}
            placeholder="e.g. 7 days"
          />
        </label>

        <label className="field">
          <span>Doctor name</span>
          <input
            value={data.doctorName}
            onChange={(e) => onChange(update(data, 'doctorName', e.target.value))}
            placeholder="e.g. Dr. Odiba"
          />
        </label>

        <label className="field">
          <span>Signature (image upload)</span>
          <input type="file" accept="image/*" onChange={onSignatureFile} />
          {data.signatureDataUrl ? (
            <button
              className="btn btn-small"
              type="button"
              onClick={() => onChange(update(data, 'signatureDataUrl', ''))}
            >
              Remove signature
            </button>
          ) : null}
        </label>
      </div>
    </div>
  )
}

