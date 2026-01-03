import React from 'react';
import { Sun, Moon, Calendar, Download, LayoutDashboard } from 'lucide-react';

const Header = ({ view, setView, theme, toggleTheme, onExport }) => {
  return (
    <header className="card" style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      marginBottom: '1rem',
      borderRadius: '0 0 1rem 1rem',
      marginTop: '-1rem' 
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary)' }}>
          📚 جدولي الدراسي
        </h1>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button 
          className={`btn ${view === 'daily' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setView('daily')}
        >
          <LayoutDashboard size={18} />
          اليومي
        </button>
        <button 
          className={`btn ${view === 'weekly' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setView('weekly')}
        >
          <Calendar size={18} />
          الأسبوعي
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn btn-ghost" onClick={onExport} title="تصدير كـ PDF">
          <Download size={20} />
        </button>
        <button className="btn btn-ghost" onClick={toggleTheme} title="تغيير الوضع">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
