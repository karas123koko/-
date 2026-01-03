import React from 'react';
import { DollarSign, CheckCircle, XCircle, FileText } from 'lucide-react';

const DAYS = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

const WeeklyView = ({ schedule, subjects, onDropClass, onSlotClick }) => {

    const handleDragOver = (e) => {
        e.preventDefault();
        e.currentTarget.style.backgroundColor = 'var(--bg-light)';
    };

    const handleDragLeave = (e) => {
        e.currentTarget.style.backgroundColor = '';
    };

    const handleDrop = (e, day) => {
        e.preventDefault();
        e.currentTarget.style.backgroundColor = '';
        const subjectId = e.dataTransfer.getData('subjectId');
        if (subjectId) {
            onDropClass(day, subjectId);
        }
    };

    return (
        <div className="animate-in" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem',
            padding: '1rem 0'
        }}>
            {DAYS.map(day => (
                <div
                    key={day}
                    className="card"
                    style={{
                        minHeight: '400px',
                        padding: '1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        borderTop: '4px solid var(--primary)'
                    }}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, day)}
                >
                    <h3 style={{ textAlign: 'center', margin: '0 0 1rem 0', color: 'var(--primary)' }}>{day}</h3>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {(schedule[day] || []).sort((a, b) => a.time.localeCompare(b.time)).map((slot) => {
                            const subject = subjects.find(s => s.id === parseInt(slot.subjectId));
                            if (!subject) return null;

                            return (
                                <div
                                    key={slot.id}
                                    onClick={() => onSlotClick(slot, day)}
                                    style={{
                                        backgroundColor: subject.color + '20', // 20% opacity
                                        borderRight: `4px solid ${subject.color}`,
                                        padding: '0.75rem',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        userSelect: 'none',
                                        transition: 'transform 0.2s',
                                        position: 'relative'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{subject.name}</div>
                                    <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{slot.time}</div>

                                    {/* Mini Indicators */}
                                    <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                                        {slot.attended ? <CheckCircle size={14} color="var(--success)" /> : null}
                                        {!slot.paid && slot.cost > 0 ? <DollarSign size={14} color="var(--danger)" /> : null}
                                        {slot.notes ? <FileText size={14} color="var(--text-muted)" /> : null}
                                    </div>
                                </div>
                            );
                        })}

                        {(schedule[day] || []).length === 0 && (
                            <div style={{
                                textAlign: 'center',
                                opacity: 0.5,
                                marginTop: '2rem',
                                border: '2px dashed var(--border-light)',
                                borderRadius: '8px',
                                padding: '1rem'
                            }}>
                                اسحب المواد هنا
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default WeeklyView;
