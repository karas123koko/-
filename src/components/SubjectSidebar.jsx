import React, { useState } from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';

const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef', '#f43f5e'];

const SubjectSidebar = ({ subjects, onAddSubject, onDeleteSubject }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newSubjectName, setNewSubjectName] = useState('');
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newSubjectName.trim()) {
            onAddSubject({ name: newSubjectName, color: selectedColor });
            setNewSubjectName('');
            setIsAdding(false);
        }
    };

    const handleDragStart = (e, subject) => {
        e.dataTransfer.setData('subjectId', subject.id);
        e.dataTransfer.effectAllowed = 'copy';
    };

    return (
        <div className="card" style={{ height: 'fit-content' }}>
            <h3 style={{ margin: '0 0 1rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                المواد الدراسية
                <button
                    className="btn btn-ghost"
                    onClick={() => setIsAdding(!isAdding)}
                    style={{ padding: '4px' }}
                >
                    <Plus size={20} />
                </button>
            </h3>

            {isAdding && (
                <form onSubmit={handleSubmit} className="animate-in" style={{ marginBottom: '1rem', padding: '10px', background: 'var(--bg-light)', borderRadius: '8px' }}>
                    <input
                        autoFocus
                        type="text"
                        placeholder="اسم المادة..."
                        value={newSubjectName}
                        onChange={(e) => setNewSubjectName(e.target.value)}
                        style={{ marginBottom: '0.5rem' }}
                    />
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                        {COLORS.map(color => (
                            <div
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                style={{
                                    width: '20px',
                                    height: '20px',
                                    borderRadius: '50%',
                                    backgroundColor: color,
                                    cursor: 'pointer',
                                    border: selectedColor === color ? '2px solid var(--text-light)' : 'none',
                                    transform: selectedColor === color ? 'scale(1.2)' : 'scale(1)'
                                }}
                            />
                        ))}
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '0.9rem' }}>إضافة</button>
                </form>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {subjects.map(subject => (
                    <div
                        key={subject.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, subject)}
                        style={{
                            padding: '0.75rem',
                            backgroundColor: 'var(--bg-light)',
                            borderRadius: '8px',
                            borderRight: `4px solid ${subject.color}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'grab'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <GripVertical size={16} color="var(--text-muted)" />
                            <span style={{ fontWeight: '600' }}>{subject.name}</span>
                        </div>
                        <button
                            className="btn btn-ghost"
                            style={{ color: 'var(--danger)', padding: '4px' }}
                            onClick={() => onDeleteSubject(subject.id)}
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}

                {subjects.length === 0 && (
                    <div style={{ textAlign: 'center', opacity: 0.6, fontSize: '0.9rem' }}>
                        لا توجد مواد. أضف مادة جديدة للبدء.
                    </div>
                )}
            </div>
        </div>
    );
};

export default SubjectSidebar;
