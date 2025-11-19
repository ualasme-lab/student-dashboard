// src/components/StudentControls.jsx (استبدال كامل للمحتوى)

function StudentControls({ 
    filter, 
    search, 
    sortOrder, 
    onFilterChange, 
    onSearchChange, 
    onSortToggle 
}) {
  
  // دالة مساعدة لتحديد class الزر النشط
  const getFilterClass = (btnFilter) => {
    return `filter-btn ${filter === btnFilter ? 'active' : ''}`;
  };

  return (
    // <div className="controls"> [cite: 100]
    <div className="controls">
      
      {/* 1. أزرار التصفية (Filters) [cite: 102] */}
      <div className="filters">
        <button 
          className={getFilterClass('all')} 
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button 
          className={getFilterClass('pass')} 
          onClick={() => onFilterChange('pass')}
        >
          Pass
        </button>
        <button 
          className={getFilterClass('fail')} 
          onClick={() => onFilterChange('fail')}
        >
          Fail
        </button>
      </div>

      {/* 2. حقل البحث (Search) [cite: 103] */}
      <input 
        className="input search" 
        placeholder="Search by name" 
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* 3. زر الفرز (Sort) [cite: 106] */}
      <button 
        className="btn sort-btn"
        onClick={onSortToggle}
      >
        Sort: {sortOrder === 'high' ? 'High Low' : 'Low High'}
      </button>

    </div>
  );
}

export default StudentControls;