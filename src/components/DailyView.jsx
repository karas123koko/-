import React, { useMemo } from 'react';
import { Sun, Moon, DollarSign, CheckCircle } from 'lucide-react';

const TIPS = [
    { type: 'study', text: "قسّم وقت مذاكرتك لـ 25 دقيقة تركيز و 5 دقائق راحة (بومودورو)." },
    { type: 'health', text: "شرب الماء بانتظام يساعد على زيادة التركيز بنسبة 30%." },
    { type: 'mind', text: "راجع ما ذاكرته قبل النوم لتثبيت المعلومات في الذاكرة طويلة المدى." },
    { type: 'finance', text: "سجّل مصاريفك اليومية أولاً بأول لتتجنب الديون المتراكمة." },
    { type: 'motivation', text: "الاستمرارية أهم من الكثافة. قليل دائم خير من كثير منقطع." }
];

const DailyView = ({ schedule, subjects, onSlotClick }) => {
    const today = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(new Date());

    // Normalize date string just in case
    const todayNormalized = today.replace('أ', 'ا').replace('إ', 'ا'); // Simple normalization if needed, but usually 'السبت' matches.

    // Fallback if direct match fails, try to find includes
    const dayKey = Object.keys(schedule).find(d => d === today) || 'السبت'; // Default or find logic

    const todaysClasses = (schedule[dayKey] || []).sort((a, b) => a.time.localeCompare(b.time));

    const totalCost = todaysClasses.reduce((acc, curr) => acc + (parseInt(curr.cost) || 0), 0);
    const totalPaid = todaysClasses.filter(c => c.paid).reduce((acc, curr) => acc + (parseInt(curr.cost) || 0), 0);
    const debt = totalCost - totalPaid;

    const randomTip = useMemo(() => TIPS[Math.floor(Math.random() * TIPS.length)], []);
    const isNight = new Date().getHours() > 18 || new Date().getHours() < 6;

    return (
        <div className="animate-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Hero Section / Greeting */}
            <div className="card" style={{
                background: isNight ? 'linear-gradient(135deg, #1e293b, #0f172a)' : 'linear-gradient(135deg, var(--primary), var(--secondary))',
                color: 'white',
                border: 'none'
            }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {isNight ? <Moon /> : <Sun />}
                    {isNight ? 'مساء الخير يا بطل! 🌙' : 'صباح النشاط! ☀️'}
                </h2>
                <p style={{ opacity: 0.9, fontSize: '1.1rem' }}>
                    نصيحة اليوم: {randomTip.text}
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

                {/* Today's Schedule */}
                <div className="card">
                    <h3 style={{ borderBottom: '2px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                        جدول {dayKey}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {todaysClasses.length === 0 ? (
                            <p style={{ opacity: 0.6, textAlign: 'center' }}>لا توجد حصص اليوم. استمتع بوقتك! 🎉</p>
                        ) : (
                            todaysClasses.map(slot => {
                                const subject = subjects.find(s => s.id === parseInt(slot.subjectId));
                                if (!subject) return null;
                                return (
                                    <div
                                        key={slot.id}
                                        onClick={() => onSlotClick(slot, dayKey)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            padding: '1rem',
                                            borderRadius: '12px',
                                            backgroundColor: 'var(--bg-light)',
                                            borderRight: `6px solid ${subject.color}`,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{subject.name}</div>
                                            <div style={{ opacity: 0.8 }}>{slot.time}</div>
                                        </div>
                                        {slot.attended ? <CheckCircle color="var(--success)" /> : null}
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* Financial Summary */}
                <div className="card">
                    <h3 style={{ borderBottom: '2px solid var(--border-light)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <DollarSign />
                        المصاريف اليومية
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                        <div style={{ padding: '1rem', background: 'var(--bg-light)', borderRadius: '8px', textAlign: 'center' }}>
                            <div style={{ opacity: 0.7 }}>الإجمالي</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{totalCost} ج.م</div>
                        </div>
                        <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '8px', textAlign: 'center' }}>
                            <div style={{ opacity: 0.7 }}>تم دفع</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{totalPaid} ج.م</div>
                        </div>
                    </div>
                    {debt > 0 && (
                        <div style={{
                            marginTop: '1rem',
                            padding: '1rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: 'var(--danger)',
                            borderRadius: '8px',
                            textAlign: 'center',
                            fontWeight: 'bold'
                        }}>
                            متبقي عليك: {debt} ج.م
                        </div>
                    )}
                    {debt === 0 && totalCost > 0 && (
                        <div style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--success)' }}>
                            تم دفع كل مصروفات اليوم! 👏
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default DailyView;
