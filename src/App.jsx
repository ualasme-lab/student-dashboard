// src/App.jsx (الكود النهائي والصحيح)

import './styles/lab-styles.css'; 
import { useState, useMemo } from 'react'; // استيراد useMemo و useState

import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentControls from './components/StudentControls';

// يجب أن يكون التعريف هنا (في الجزء العلوي)
const initialStudents = [
  { id: 1, name: 'Ali', grade: 85 },
  { id: 2, name: 'Siti', grade: 72 },
  { id: 3, name: 'Rahim', grade: 55 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  
  // حالات التحكم للمرحلة 4
  const [filter, setFilter] = useState('all'); 
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('high');

  const addStudent = (newStudent) => {
    setStudents((prevStudents) => [...prevStudents, newStudent]); 
  };
  
  const deleteStudent = (id) => {
    setStudents((prevStudents) => prevStudents.filter(student => student.id !== id));
  };

  // حساب visibleStudents (البيانات المشتقة)
  const visibleStudents = useMemo(() => {
    let list = [...students]; 

    // 1. التصفية حسب النجاح/الرسوب
    if (filter === 'pass') {
      list = list.filter(s => s.grade >= 60);
    } else if (filter === 'fail') {
      list = list.filter(s => s.grade < 60);
    }

    // 2. البحث حسب الاسم
    if (search.trim()) {
      const searchTerm = search.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(searchTerm));
    }

    // 3. الفرز
    list.sort((a, b) => {
      if (sortOrder === 'high') {
        return b.grade - a.grade; // High to Low
      } else {
        return a.grade - b.grade; // Low to High
      }
    });

    return list;
  }, [students, filter, search, sortOrder]);

  const toggleSort = () => {
    setSortOrder(prev => prev === 'high' ? 'low' : 'high');
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };
  
  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>
      
      <StudentForm onAdd={addStudent} students={students} /> 
      
      <StudentControls 
          filter={filter}
          search={search}
          sortOrder={sortOrder}
          onFilterChange={handleFilterChange}
          onSearchChange={setSearch}
          onSortToggle={toggleSort}
      />
      
      <StudentList 
          students={visibleStudents} 
          onDelete={deleteStudent}
          searchTerm={search}
      /> 
    </div>
  );
}

export default App;