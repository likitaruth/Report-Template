import type { ReportData } from './types'

function formatDateDdMmYyyy(iso: string) {
  if (!iso) return ''
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return iso
  return `${m[3]}/${m[2]}/${m[1]}`
}

function Emblem({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 128 128"
      role="img"
      aria-label="Hospital emblem"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f5f9b" />
          <stop offset="1" stopColor="#0e3e6a" />
        </linearGradient>
      </defs>
      <circle cx="64" cy="64" r="58" fill="none" stroke="url(#g)" strokeWidth="6" />
      <circle cx="64" cy="64" r="44" fill="none" stroke="url(#g)" strokeWidth="2" />
      <path
        d="M64 22c7 10 16 16 28 18-4 8-12 14-24 18 8 6 12 14 12 24 0 20-16 34-16 34S48 102 48 82c0-10 4-18 12-24-12-4-20-10-24-18 12-2 21-8 28-18z"
        fill="rgba(31,95,155,0.14)"
        stroke="url(#g)"
        strokeWidth="2"
      />
      <path
        d="M64 32v64"
        stroke="url(#g)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M52 46c8 6 16 6 24 0M52 62c8 6 16 6 24 0M52 78c8 6 16 6 24 0"
        fill="none"
        stroke="url(#g)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="64" cy="64" r="8" fill="url(#g)" opacity="0.9" />
    </svg>
  )
}

export function ReportPreview({ data }: { data: ReportData }) {
  const logoAlt = data.hospitalName ? `${data.hospitalName} logo` : 'Hospital logo'

  return (
    <article className="report" id="report-a4">
      {data.watermarkEnabled ? (
        <div className="watermark" aria-hidden="true">
          {data.logoDataUrl ? (
            <img className="watermark-emblem watermark-img" src={data.logoDataUrl} alt="" />
          ) : (
            <Emblem className="watermark-emblem" />
          )}
        </div>
      ) : null}

      <header className="report-header">
        <div className="logo-row">
          {data.logoDataUrl ? (
            <img className="report-logo report-logo-img" src={data.logoDataUrl} alt={logoAlt} />
          ) : (
            <Emblem className="report-logo" />
          )}
        </div>

        <div className="hospital-name">{data.hospitalName}</div>
        <div className="hospital-address">
          <div>{data.hospitalAddressLine1}</div>
          <div>{data.hospitalAddressLine2}</div>
        </div>

        <div className="meta-row">
          <div>
            <span className="meta-label">Hospital No:</span>{' '}
            <span className="meta-value">{data.patientId}</span>
          </div>
          <div>
            <span className="meta-label">Date:</span>{' '}
            <span className="meta-value">{formatDateDdMmYyyy(data.date)}</span>
          </div>
        </div>
        <div className="rule" />
      </header>

      <section className="report-body">
        <div className="report-title">
          MEDICAL REPORT ON {data.patientName}{' '}
          <span className="gender">({data.gender})</span>
        </div>

        <p className="para">{data.diagnosis}</p>
        {data.diagnosisExtra.trim() ? <p className="para">{data.diagnosisExtra}</p> : null}

        {data.recommendation
          .split('\n')
          .filter((l) => l.trim().length > 0)
          .map((line, idx) => (
            <p className="para" key={idx}>
              {line}
            </p>
          ))}

        {data.restDuration.trim() ? (
          <p className="para">
            <span className="meta-label">Rest duration:</span> {data.restDuration}
          </p>
        ) : null}
      </section>

      <footer className="report-footer">
        <div className="footer-left">
          <div className="stamp" aria-hidden="true">
            <div className="stamp-inner">
              <div className="stamp-top">{data.hospitalName}</div>
              <div className="stamp-mid">{formatDateDdMmYyyy(data.date)}</div>
              <div className="stamp-bottom">{data.doctorName}</div>
            </div>
          </div>
        </div>

        <div className="signature-block">
          {data.signatureDataUrl ? (
            <img className="signature-img" src={data.signatureDataUrl} alt="Signature" />
          ) : (
            <div className="signature-line" />
          )}
          <div className="doctor-name">{data.doctorName}</div>
          <div className="doctor-role">Medical Director</div>
        </div>
      </footer>
    </article>
  )
}

