import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { updateEquipmentStatus } from '../store/updateEquipmentStatus'; 

const BorrowsPage = () => {
  const [borrows, setBorrows] = useState([]);
  const userId = useSelector((state) => state.user.userId); 
  
  useEffect(() => {
    const fetchBorrows = async () => {
      try {
        const response = await axios.get("http://localhost:3000/borrows/me", {
          headers: {
            user:userId // שליחת userId כ-Bearer Token
          }
        });
        
      console.log("response.data",response.data);
        setBorrows(response.data);
      } catch (error) {
        console.error("שגיאה בטעינת הבקשות להשאלה:", error);
      }
    };

    if (userId) {
      fetchBorrows();
    }
  }, [userId]);
 
  const handleReturn = async (borrowId, equipmentId) => {
    try {
      await axios.put(`http://localhost:3000/borrow/${borrowId}/return`, {}, {
        headers: { user: userId }
      });
  
      // עדכון הסטטוס ברשימת הבקשות
      setBorrows(prevBorrows => prevBorrows.map(borrow =>
        borrow.id === borrowId ? { ...borrow, status: 'הוחזר' } : borrow
      ));
  
      // עדכון הסטטוס גם בציוד
      updateEquipmentStatus(equipmentId, "זמין");
    } catch (error) {
      console.error("שגיאה בהחזרת הציוד:", error);
    }
  };
  
  

  return (
    <div className="borrows-container">
      <h1>הבקשות להשאלה שלי</h1>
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
              <td>{borrow.equipmentId}</td>
              <td>{borrow.startDate}</td>
              <td>{borrow.endDate}</td>
              <td>{borrow.status}</td>
              <td>
              {borrow.status === "borrowed" && (  // ✅ **מציג כפתור רק אם הסטטוס הוא 'borrowed'**
                  <button onClick={() => handleReturn(borrow.id)}>החזר ציוד</button>  // ✅ **כפתור לשליחת הבקשה**
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BorrowsPage;
