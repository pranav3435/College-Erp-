import React, { useState, useEffect } from 'react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

const Timetable = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/timetable')
      .then(res => res.json())
      .then(data => {
        setClasses(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching timetable:", err);
        setLoading(false);
      });
  }, []);

  const getClassForSlot = (dayIndex, timeIndex) => {
    return classes.find(c => c.j === dayIndex && c.i === timeIndex);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <i className="fa-solid fa-spinner fa-spin fa-3x" style={{ color: 'var(--erp-primary)' }}></i>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px', color: 'var(--erp-text)' }}>Weekly Timetable</h1>
          <p style={{ color: 'var(--erp-text-muted)' }}>Manage and schedule classes across all departments.</p>
        </div>
        <button className="erp-btn erp-btn--primary">
          <i className="fa-solid fa-plus" style={{ marginRight: '8px' }}></i>
          Schedule Class
        </button>
      </div>

      <div className="erp-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div className="erp-card__header" style={{ padding: '20px', borderBottom: '1px solid var(--erp-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>Teachers Timetable</h2>
            <span className="erp-pill erp-pill--active">Active</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="erp-btn erp-btn--outline erp-btn--sm"><i className="fa-solid fa-chevron-left"></i></button>
            <button className="erp-btn erp-btn--outline erp-btn--sm">Today</button>
            <button className="erp-btn erp-btn--outline erp-btn--sm"><i className="fa-solid fa-chevron-right"></i></button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr>
                <th style={{ width: '100px', padding: '16px', borderRight: '1px solid var(--erp-border)', borderBottom: '1px solid var(--erp-border)', textAlign: 'center', color: 'var(--erp-text-muted)', fontWeight: '500' }}>
                  <i className="fa-solid fa-calendar-day"></i>
                </th>
                {days.map(day => (
                  <th key={day} style={{ padding: '16px', borderBottom: '1px solid var(--erp-border)', borderRight: '1px solid var(--erp-border)', textAlign: 'center', fontWeight: '600', color: 'var(--erp-text)' }}>
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((time, timeIndex) => (
                <tr key={time}>
                  <td style={{ padding: '16px', borderRight: '1px solid var(--erp-border)', borderBottom: '1px solid var(--erp-border)', textAlign: 'center', fontSize: '13px', color: 'var(--erp-text-muted)', fontWeight: '500' }}>
                    {time}
                  </td>
                  {days.map((day, dayIndex) => {
                    const cellClass = getClassForSlot(dayIndex, timeIndex);
                    // Map Tailwind classes from backend to PVGERP classes/styles
                    const getBgColor = (color) => {
                      if (color.includes('primary')) return 'var(--erp-primary-light)';
                      if (color.includes('success')) return '#d4edda'; // light success
                      if (color.includes('danger')) return '#f8d7da'; // light danger
                      if (color.includes('warning')) return '#fff3cd'; // light warning
                      return 'var(--erp-surface)';
                    };
                    
                    return (
                      <td key={`${day}-${time}`} style={{ 
                        padding: '8px', 
                        borderRight: '1px solid var(--erp-border)', 
                        borderBottom: '1px solid var(--erp-border)',
                        height: '100px',
                        verticalAlign: 'top',
                        position: 'relative'
                      }}>
                        {cellClass && (
                          <div style={{ 
                            height: '100%', 
                            padding: '12px', 
                            borderRadius: '6px', 
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            backgroundColor: getBgColor(cellClass.color),
                            border: '1px solid rgba(0,0,0,0.05)'
                          }}>
                            <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--erp-text)', marginBottom: '4px', margin: 0 }}>{cellClass.title}</h4>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--erp-text-muted)' }}>
                              <i className="fa-solid fa-user"></i>
                              <span>{cellClass.meta.split('•')[0].trim()}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--erp-text-muted)' }}>
                              <i className="fa-solid fa-location-dot"></i>
                              <span>{cellClass.meta.split('•')[1].trim()}</span>
                            </div>
                          </div>
                        )}
                        {!cellClass && (
                           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0, transition: 'opacity 0.2s' }}
                           onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                           onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                           >
                              <i className="fa-solid fa-plus" style={{ color: 'var(--erp-text-muted)', cursor: 'pointer' }}></i>
                           </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Timetable;
