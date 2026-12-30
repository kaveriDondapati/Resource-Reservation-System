function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(value))
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(value))
}

function statusLabel(status) {
  if (status === 'CONFIRMED') return 'Confirmed'
  if (status === 'CANCELLED') return 'Cancelled'
  if (status === 'PENDING') return 'Pending'
  if (status === 'COMPLETED') return 'Completed'
  return status || 'Unknown'
}

function statusClass(status) {
  if (status === 'CONFIRMED') return 'confirmed'
  if (status === 'CANCELLED') return 'cancelled'
  if (status === 'PENDING') return 'pending'
  if (status === 'COMPLETED') return 'completed'
  return 'neutral'
}

export default function BookingHistoryTable({ rows, showUser = false, onCancel, tableClassName = '' }) {
  return (
    <div className="booking-history-table-wrap">
      <table className={`booking-history-table ${tableClassName}`}>
        <thead>
          <tr>
            <th>Booking ID</th>
            {showUser && <th>User</th>}
            <th>Resource</th>
            <th>Booking Date</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Purpose</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.id}>
              <td>#{item.id}</td>
              {showUser && <td>{item.username}</td>}
              <td><strong>{item.resourceName}</strong></td>
              <td>{formatDate(item.startTime)}</td>
              <td>{formatDateTime(item.startTime)}</td>
              <td>{formatDateTime(item.endTime)}</td>
              <td>{item.purpose || '—'}</td>
              <td>
                <span className={`booking-status ${statusClass(item.status)}`}>
                  {statusLabel(item.status)}
                </span>
              </td>
              <td>
                {item.status === 'CONFIRMED' ? (
                  <button type="button" className="booking-cancel-button" onClick={() => onCancel(item.id)}>Cancel</button>
                ) : (
                  <span className="booking-no-action">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
