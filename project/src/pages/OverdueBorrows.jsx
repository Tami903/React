import React, { useState, useEffect } from 'react';

const BorrowsMe = () => {
  const [borrows, setBorrows] = useState([]);

  useEffect(() => {
    // כאן נניח שהיו בקשות השאלה
    const userBorrows = [
      { id: 1, itemName: 'מיקרוגל', borrowDate: '2023-02-15', returnDate: '2023-03-01', status: 'מושאל' },
      { id: 2, itemName: 'מצלמה', borrowDate: '2023-02-01', returnDate: '2023-02-28', status: 'הוחזר' }
    ];
    setBorrows(userBorrows);
  }, []);

  // פונקציה להחזרת הציוד
  const returnEquipment = (id) => {
    setBorrows(borrows.map(borrow => 
      borrow.id === id ? { ...borrow, status: 'הוחזר' } : borrow
    ));
  };

  return (
    <div className="borrows-container">
      <h1>בקשות ההשאלה שלי</h1>
      <table className="borrows-table">
        <thead>
          <tr>
            <th>שם הציוד</th>
            <th>תאריך השאלה</th>
            <th>תאריך החזרה</th>
            <th>סטטוס</th>
            <th>החזרת ציוד</th>
          </tr>
        </thead>
        <tbody>
          {borrows.map((borrow) => (
            <tr key={borrow.id}>
              <td>{borrow.itemName}</td>
              <td>{borrow.borrowDate}</td>
              <td>{borrow.returnDate}</td>
              <td>{borrow.status}</td>
              <td>
                {borrow.status === 'מושאל' && (
                  <button onClick={() => returnEquipment(borrow.id)}>החזרת ציוד</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BorrowsMe;
