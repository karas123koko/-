import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Header from './Header';
import WeeklyView from './WeeklyView';
import DailyView from './DailyView';
import SubjectSidebar from './SubjectSidebar';
import ClassModal from './ClassModal';

const DEFAULT_SUBJECTS = [
    { id: 1, name: 'لغة عربية', color: '#10b981' }, // Emerald
    { id: 2, name: 'رياضيات', color: '#3b82f6' },   // Blue
    { id: 3, name: 'علوم', color: '#8b5cf6' },      // Violet
    { id: 4, name: 'لغة إنجليزية', color: '#f59e0b' }, // Amber
    { id: 5, name: 'دراسات', color: '#ef4444' }     // Red
];

const ScheduleManager = () => {
    // --- State ---
    const [view, setView] = useState('weekly');
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    const [subjects, setSubjects] = useState(() => {
        const saved = localStorage.getItem('subjects');
        return saved ? JSON.parse(saved) : DEFAULT_SUBJECTS;
    });

    const [schedule, setSchedule] = useState(() => {
        const saved = localStorage.getItem('schedule');
        return saved ? JSON.parse(saved) : {};
    });

    const [modalOpen, setModalOpen] = useState(false);
    const [editingSlot, setEditingSlot] = useState(null);
    const [editingDay, setEditingDay] = useState(null); // The day of the slot being edited
    const [editingSubject, setEditingSubject] = useState(null); // The subject details for the modal header

    const printableRef = useRef();

    // --- Effects ---
    useEffect(() => {
        localStorage.setItem('theme', theme);
        if (theme === 'dark') {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('subjects', JSON.stringify(subjects));
    }, [subjects]);

    useEffect(() => {
        localStorage.setItem('schedule', JSON.stringify(schedule));
    }, [schedule]);

    // --- Handlers ---

    const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

    const handleAddSubject = (newSubject) => {
        const id = Date.now();
        setSubjects([...subjects, { id, ...newSubject }]);
    };

    const handleDeleteSubject = (id) => {
        if (confirm('حذف المادة سيحذف جميع الحصص المرتبطة بها. هل أنت متأكد؟')) {
            setSubjects(subjects.filter(s => s.id !== id));
            // Cleanup schedule
            const newSchedule = { ...schedule };
            Object.keys(newSchedule).forEach(day => {
                newSchedule[day] = newSchedule[day].filter(slot => slot.subjectId !== id);
            });
            setSchedule(newSchedule);
        }
    };

    const handleDropClass = (day, subjectIdStr) => {
        const subjectId = parseInt(subjectIdStr);
        const subject = subjects.find(s => s.id === subjectId);
        if (!subject) return;

        // Create a temporary new slot
        const newSlot = {
            id: Date.now(),
            subjectId,
            time: '12:00',
            attended: false,
            paid: false,
            cost: 0,
            notes: ''
        };

        setEditingDay(day);
        setEditingSlot(newSlot);
        setEditingSubject(subject);
        setModalOpen(true);
    };

    const handleSlotClick = (slot, day) => {
        const subject = subjects.find(s => s.id === slot.subjectId);
        setEditingDay(day);
        setEditingSlot(slot);
        setEditingSubject(subject);
        setModalOpen(true);
    };

    const handleSaveSlot = (updatedSlot) => {
        setSchedule(prev => {
            const daySlots = prev[editingDay] || [];
            const exists = daySlots.find(s => s.id === updatedSlot.id);

            let newDaySlots;
            if (exists) {
                newDaySlots = daySlots.map(s => s.id === updatedSlot.id ? updatedSlot : s);
            } else {
                newDaySlots = [...daySlots, updatedSlot];
            }

            return {
                ...prev,
                [editingDay]: newDaySlots
            };
        });
    };

    const handleDeleteSlot = (slotId) => {
        setSchedule(prev => ({
            ...prev,
            [editingDay]: prev[editingDay].filter(s => s.id !== slotId)
        }));
    };

    const handleExportPDF = async () => {
        if (!printableRef.current) return;

        // Temporarily ensure light mode for better printing
        const wasDark = theme === 'dark';
        if (wasDark) {
            document.body.classList.remove('dark');
            // Force repaint wait?
            await new Promise(r => setTimeout(r, 100));
        }

        try {
            const canvas = await html2canvas(printableRef.current, {
                scale: 2,
                useCORS: true
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('schedule.pdf');
        } catch (err) {
            console.error("PDF Export failed", err);
            alert('حدث خطأ أثناء تصدير PDF');
        } finally {
            if (wasDark) document.body.classList.add('dark');
        }
    };

    return (
        <div className="container">
            <Header
                view={view}
                setView={setView}
                theme={theme}
                toggleTheme={toggleTheme}
                onExport={handleExportPDF}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1rem' }}>

                {/* Main Content Area */}
                <div ref={printableRef} style={{ background: 'var(--bg-light)', padding: '1rem', borderRadius: '1rem' }}>
                    {view === 'weekly' ? (
                        <WeeklyView
                            schedule={schedule}
                            subjects={subjects}
                            onDropClass={handleDropClass}
                            onSlotClick={handleSlotClick}
                        />
                    ) : (
                        <DailyView
                            schedule={schedule}
                            subjects={subjects}
                            onSlotClick={handleSlotClick}
                        />
                    )}
                </div>

                {/* Sidebar */}
                <div className="no-print">
                    <SubjectSidebar
                        subjects={subjects}
                        onAddSubject={handleAddSubject}
                        onDeleteSubject={handleDeleteSubject}
                    />
                </div>

            </div>

            <ClassModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                slot={editingSlot}
                subject={editingSubject}
                onSave={handleSaveSlot}
                onDelete={handleDeleteSlot}
            />
        </div>
    );
};

export default ScheduleManager;
