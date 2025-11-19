// src/components/StudentForm.jsx
import { useState } from 'react';

// قبول onAdd و students كـ props
function StudentForm({ onAdd, students }) { 
  // 1. استخدام الحالة للمدخلات المتحكم بها
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState(''); // حالة رسالة الخطأ

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // مسح الأخطاء السابقة

    // 2. التحقق من صحة البيانات (Validation)
    if (!name.trim()) {
      setError('Name cannot be empty.');
      return;
    }

    const numGrade = Number(grade);
    if (isNaN(numGrade) || numGrade < 0 || numGrade > 100) {
      setError('Grade must be a number between 0 and 100.');
      return;
    }
    
    // 3. التحقق من تكرار الاسم (Case-insensitive) 
    const isDuplicate = students.some(
      (student) => student.name.toLowerCase() === name.trim().toLowerCase()
    );
    
    if (isDuplicate) {
      setError('Student with this name already exists.');
      return; // يعرض رسالة خطأ form-error
    }

    // 4. إذا كان التحقق ناجحًا، استدعاء onAdd [cite: 79]
    const newStudent = { 
        id: Date.now(), // استخدام Date.now() كمعرف فريد
        name: name.trim(), 
        grade: numGrade 
    };
    onAdd(newStudent);

    // 5. مسح المدخلات بعد النجاح [cite: 80]
    setName('');
    setGrade('');
  };

  return (
    // ربط دالة الإرسال بالـ form
    <form className="student-form" onSubmit={handleSubmit}> 
      <input 
        type="text" 
        placeholder="Student Name" 
        className="input" 
        value={name} // القيمة المتحكم بها
        onChange={(e) => setName(e.target.value)} // دالة التغيير المتحكم بها
      />
      <input 
        type="number" 
        placeholder="Grade (0-100)" 
        className="input input-grade" 
        value={grade} // القيمة المتحكم بها
        onChange={(e) => setGrade(e.target.value)} // دالة التغيير المتحكم بها
      />
      
      <button type="submit" className="btn">Add Student</button>
      
      {/* 6. عرض رسالة الخطأ (إذا وجدت) باستخدام class "form-error"  */}
      {error && <span className="form-error">{error}</span>}
      
    </form>
  );
}

export default StudentForm;