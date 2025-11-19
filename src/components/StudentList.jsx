// src/components/StudentList.jsx (التعديلات)
import StudentItem from './StudentItem';

// قبول searchTerm
function StudentList({ students, onDelete, searchTerm }) { 
  
  // 1. حالة البحث الصفري: إذا كانت هناك كلمة بحث والقائمة فارغة
  if (students.length === 0) {
    if (searchTerm) {
      // رسالة البحث الصفري [cite: 113]
      return (
        <p className="no-data">
          "<em>{searchTerm}</em>" ile eşleşen öğrenci yok.
        </p>
      );
    }
    
    // 2. حالة القائمة الفارغة العادية [cite: 90]
    return <p className="no-data">Henüz öğrenci yok yukarıdaki formu kullanın.</p>;
  }

  // 3. عرض القائمة
  return (
    <ul className="student-list">
      {students.map((student) => (
        <StudentItem 
          key={student.id} 
          student={student} 
          onDelete={onDelete} 
        /> 
      ))}
    </ul>
  );
}

export default StudentList;