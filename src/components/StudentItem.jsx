// src/components/StudentItem.jsx (استبدال كامل للمحتوى)

function StudentItem({ student, onDelete }) { 
  // 1. حساب حالة النجاح/الرسوب
  const isPassed = student.grade >= 60;
  
  // 2. تحديد class الـ <li> الجذر
  const statusClass = isPassed ? 'student-pass' : 'student-fail';

  // تصحيح بناء الجملة: استخدام Backticks (`) لـ Template Literals
  const listItemClass = `student-item ${statusClass}`;

  return (
    // استخدام class المشروط
    <li className={listItemClass}> 
      <div>
        <span className="student-name">{student.name}</span>
        <span className="student-grade">{student.grade}</span>
        
        {/* 3. عرض حالة النجاح/الرسوب */}
        <span className="student-status">
          ({isPassed ? 'Pass' : 'Fail'})
        </span>
      </div>
      
      {/* 4. زر الحذف */}
      <button 
        className="delete-btn"
        // استدعاء onDelete عند النقر
        onClick={() => onDelete(student.id)} 
      >
        Delete
      </button>
    </li>
  );
}

export default StudentItem;