import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AdminBorrows = () => {
  const [borrows, setBorrows] = useState([]);
  
  useEffect(() => {
    // כאן ניתן לבצע קריאה ל-API כדי להביא את כל בקשות ההשאלה
    // לדוגמה, כאן נשתמש בנתונים דמויים
    const dummyBorrows = [
      { id: 1, itemName: 'מיקרוגל', userName: 'יוסי כהן', userPhone: '0541234567', userEmail: 'yossi@email.com', status: 'ממתין', returnDate: '2023-03-20' },
      { id: 2, itemName: 'מחשב נייד', userName: 'יעקב לוי', userPhone: '0547654321', userEmail: 'yakov@email.com', status: 'מאושר', returnDate: '2023-03-25' },
      { id: 3, itemName: 'רמקולים', userName: 'דניאל בן דוד', userPhone: '0521122334', userEmail: 'daniel@email.com', status: 'ממתין', returnDate: '2023-03-28' }
    ];
    setBorrows(dummyBorrows);
  }, []);

  const handleApprove = (id) => {
    setBorrows(borrows.map(borrow => borrow.id === id ? { ...borrow, status: 'מאושר' } : borrow));
    // ניתן להוסיף קריאה ל-API כדי לעדכן את הסטטוס בשרת
  };

  const handleReject = (id) => {
    setBorrows(borrows.map(borrow => borrow.id === id ? { ...borrow, status: 'נדחה' } : borrow));
    // ניתן להוסיף קריאה ל-API כדי לעדכן את הסטטוס בשרת
  };

  const handleExtendReturnDate = (id, newDate) => {
    setBorrows(borrows.map(borrow => borrow.id === id ? { ...borrow, returnDate: newDate } : borrow));
    // ניתן להוסיף קריאה ל-API כדי לעדכן את תאריך ההחזרה בשרת
  };

  const handleMarkAsReturned = (id) => {
    setBorrows(borrows.map(borrow => borrow.id === id ? { ...borrow, status: 'הוחזר' } : borrow));
    // ניתן להוסיף קריאה ל-API כדי לעדכן את הסטטוס בשרת
  };

  return (
    <div className="admin-borrows-container">
      <h1>פאנל ניהול בקשות השאלה</h1>
      <table className="borrows-table">
        <thead>
          <tr>
            <th>שם הציוד</th>
            <th>שם המשתמש</th>
            <th>טלפון</th>
            <th>אימייל</th>
            <th>סטטוס</th>
            <th>תאריך חזרה</th>
            <th>פעולות</th>
          </tr>
        </thead>
        <tbody>
          {borrows.map((borrow) => (
            <tr key={borrow.id}>
              <td>{borrow.itemName}</td>
              <td>{borrow.userName}</td>
              <td>{borrow.userPhone}</td>
              <td>{borrow.userEmail}</td>
              <td>{borrow.status}</td>
              <td>{borrow.returnDate}</td>
              <td>
                {borrow.status === 'ממתין' && (
                  <>
                    <button onClick={() => handleApprove(borrow.id)}>אשר</button>
                    <button onClick={() => handleReject(borrow.id)}>דחה</button>
                  </>
                )}
                {borrow.status === 'מאושר' && (
                  <>
                    <button onClick={() => handleExtendReturnDate(borrow.id, '2023-04-05')}>הארך תאריך חזרה</button>
                    <button onClick={() => handleMarkAsReturned(borrow.id)}>סמן כהוחזר</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBorrows;

