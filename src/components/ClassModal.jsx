import React, { useState, useEffect } from 'react';
import { X, Trash2, Save, Clock, DollarSign, CheckSquare, FileText } from 'lucide-react';

const ClassModal = ({ isOpen, onClose, slot, subject, onSave, onDelete }) => {
    const [formData, setFormData] = useState({
        time: '',
        cost: 0,
        paid: false,
        attended: false,
        notes: ''
    });

    useEffect(() => {
        if (slot) {
            setFormData({
                time: slot.time || '',
                cost: slot.cost || 0,
                paid: slot.paid || false,
                attended: slot.attended || false,
                notes: slot.notes || ''
            });
        }
    }, [slot]);

    if (!isOpen || !slot || !subject) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...slot, ...formData });
        onClose();
    };

    const handleDelete = () => {
        if (confirm('هل أنت متأكد من حذف هذه الحصة؟')) {
            onDelete(slot.id);
            onClose();
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(4px)'
        }} onClick={onClose}>

            <div
                className="card animate-in"
                style={{ width: '90%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}
                onClick={e => e.stopPropagation()}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: `4px solid ${subject.color}`, paddingBottom: '0.5rem' }}>
                    <h2 style={{ margin: 0 }}>{subject.name}</h2>
                    <button className="btn btn-ghost" onClick={onClose}><X /></button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Time */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                            <Clock size={16} style={{ verticalAlign: 'middle', marginLeft: '4px' }} />
                            التوقيت
                        </label>
                        <input
                            type="time"
                            required
                            value={formData.time}
                            onChange={e => setFormData({ ...formData, time: e.target.value })}
                        />
                    </div>

                    {/* Financials */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                                <DollarSign size={16} style={{ verticalAlign: 'middle', marginLeft: '4px' }} />
                                التكلفة
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={formData.cost}
                                onChange={e => setFormData({ ...formData, cost: parseInt(e.target.value) || 0 })}
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                            <label style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                cursor: 'pointer',
                                padding: '0.75rem',
                                border: `1px solid ${formData.paid ? 'var(--success)' : 'var(--border-light)'}`,
                                borderRadius: 'var(--radius)',
                                width: '100%',
                                background: formData.paid ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                                fontWeight: formData.paid ? 'bold' : 'normal'
                            }}>
                                <input
                                    type="checkbox"
                                    checked={formData.paid}
                                    onChange={e => setFormData({ ...formData, paid: e.target.checked })}
                                    style={{ width: 'auto' }}
                                />
                                تم الدفع
                            </label>
                        </div>
                    </div>

                    {/* Attendance */}
                    <div>
                        <label style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            cursor: 'pointer',
                            padding: '1rem',
                            border: `1px solid ${formData.attended ? 'var(--primary)' : 'var(--border-light)'}`,
                            borderRadius: 'var(--radius)',
                            background: formData.attended ? 'rgba(139, 92, 246, 0.1)' : 'transparent',
                            fontWeight: formData.attended ? 'bold' : 'normal'
                        }}>
                            <CheckSquare size={20} color={formData.attended ? 'var(--primary)' : 'gray'} />
                            <input
                                type="checkbox"
                                checked={formData.attended}
                                onChange={e => setFormData({ ...formData, attended: e.target.checked })}
                                style={{ display: 'none' }}
                            />
                            تم الحضور
                        </label>
                    </div>

                    {/* Notes */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                            <FileText size={16} style={{ verticalAlign: 'middle', marginLeft: '4px' }} />
                            ملاحظات
                        </label>
                        <textarea
                            rows="4"
                            placeholder="اكتب ملاحظاتك هنا..."
                            value={formData.notes}
                            onChange={e => setFormData({ ...formData, notes: e.target.value })}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="button" className="btn btn-ghost" style={{ color: 'var(--danger)' }} onClick={handleDelete}>
                            <Trash2 size={18} /> حذف
                        </button>
                        <div style={{ flex: 1 }}></div>
                        <button type="button" className="btn btn-ghost" onClick={onClose}>إلغاء</button>
                        <button type="submit" className="btn btn-primary">
                            <Save size={18} /> حفظ
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default ClassModal;
