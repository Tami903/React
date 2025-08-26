import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
 
const AdminEquipments = () => {
  const [equipments, setEquipments] = useState([]);
  
  useEffect(() => {
    // כאן ניתן לקרוא ל-API כדי להוריד את כל הציוד הקיים
    // לצורך הדוגמה, אשתמש בנתונים מדומים
    const dummyEquipments = [
      { id: 1, name: 'מיקרוגל', description: 'מיקרוגל לשימוש בבית' },
      { id: 2, name: 'מחשב נייד', description: 'מחשב נייד דל' },
      { id: 3, name: 'רמקולים', description: 'רמקולים איכותיים' }
    ];
    setEquipments(dummyEquipments);
  }, []);

  return (
    <div className="admin-equipments-container">
      <h1>פאנל ניהול ציוד</h1>
      <button onClick={() => alert('תהליך הוספת ציוד חדש')}>הוסף ציוד חדש</button>
      <table className="equipments-table">
        <thead>
          <tr>
            <th>שם הציוד</th>
            <th>תיאור הציוד</th>
            <th>עריכה</th>
          </tr>
        </thead>
        <tbody>
          {equipments.map((equipment) => (
            <tr key={equipment.id}>
              <td>{equipment.name}</td>
              <td>{equipment.description}</td>
              <td>
                <Link to={`/admin/equipments/${equipment.id}`}>
                  <button>ערוך</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminEquipments;
