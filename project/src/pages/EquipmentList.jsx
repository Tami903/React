import { useState, useEffect } from "react";
import Button from "../components/ui/Button.jsx";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function EquipmentList() {
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [equipments, setEquipments] = useState([]); // שמירה על הציוד
  const [borrowDate, setBorrowDate] = useState(""); // תאריך השאלה
  const [returnDate, setReturnDate] = useState(""); // תאריך החזרה
  const userId = useSelector((state) => state.user.userId);
  const navigate = useNavigate();
  // פונקציה להחזרת הציוד
  const returnEquipment = (id) => {
    setBorrowRequests(borrowRequests.map(request =>
      request.id === id ? { ...request, status: 'הוחזר' } : request
    ));
  };


  const borrowEquipment = (equipment) => {
    if (!borrowDate || !returnDate) {
      alert("יש לבחור את תאריך ההשאלה ותאריך ההחזרה");
      return;
    }

    // נתונים שנשלחים לשרת
    const borrowData = {
      equipmentId: equipment.id,
      startDate: borrowDate,
      endDate: returnDate,
    };
    console.log("userId", userId);

    // שליחה לשרת
    axios
      .post("http://localhost:3000/borrow", borrowData, {
        headers: {
          user: userId,
        },
      })
      .then((response) => {
        alert("ההשאלה בוצעה בהצלחה!");
        setBorrowRequests([
          ...borrowRequests,
          {
            id: response.data.id,
            name: equipment.name,
            borrowDate: borrowDate,
            returnDate: returnDate,
            status: "מושאל",
          },
        ]);

        setSelectedEquipment(null); // סגירת הדיאלוג לאחר ההשאלה
        navigate('/borrows/me');
      })
      .catch((error) => {
        console.error("שגיאה בהשאלה:", error);
        alert("הייתה שגיאה בעת ביצוע ההשאלה.");
      });
  };

  // שליפת נתונים מהשרת על הציוד
  useEffect(() => {
    axios.get('http://localhost:3000/equipments')
      .then(response => {
        setEquipments(response.data); // עדכון הציוד מתוך התגובה
      })
      .catch(error => {
        console.error("שגיאה בטעינת הציוד:", error);
      });
  }, []); // קריאה אחת כשדף נטע

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">גמ"ח ציוד דיגיטלי</h1>
      <p className="text-gray-600 mb-4">השאלת ציוד דיגיטלי ללמידה ועבודה</p>
      <Button className="mt-2" onClick={() => navigate('/borrows/me')}> רשימת השאלות</Button>
      {/* רשימת הציוד */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {equipments.map((item) => (
          <div key={item.id} className="border rounded-lg p-4 shadow">
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="text-gray-600">קטגוריה: {item.category}</p>
            {item.description && <p className="text-sm text-gray-500">{item.description}</p>}
            <p className={`mt-2 ${item.status === "זמין" ? "text-green-600" : "text-red-600"}`}>{item.status}</p>
            {item.status === "available" && (
              <Button className="mt-2" onClick={() => setSelectedEquipment(item)}>השאלה</Button>
            )}
          </div>
        ))}
      </div>

      {/* הצגת דיאלוג להשאלת ציוד */}
      {selectedEquipment && (
        <div className="modal">
          <div className="modal-content">
            <h2>השאלת ציוד</h2>
            <p>אתה עומד להשאיל את {selectedEquipment.name} לשימוש זמני.</p>

            {/* שדות לתאריכים */}
            <div className="mb-4">
              <label htmlFor="borrowDate" className="block">תאריך השאלה</label>
              <input
                id="borrowDate"
                type="date"
                value={borrowDate} // תאריך השאלה שנבחר
                onChange={(e) => setBorrowDate(e.target.value)} // עדכון תאריך השאלה
                className="border p-2 w-full"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="returnDate" className="block">תאריך החזרה</label>
              <input
                id="returnDate"
                type="date"
                value={returnDate} // תאריך החזרה שנבחר
                onChange={(e) => setReturnDate(e.target.value)} // עדכון תאריך החזרה
                className="border p-2 w-full"
                min={borrowDate} // הגבלת תאריך החזרה לפחות לתאריך ההשאלה
                max={new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0]} // הגבלת תאריך החזרה לא יותר מחודש קדימה
              />
            </div>

            {/* כפתורי אישור וביטול */}
            <Button
              className="mt-4"
              onClick={() => borrowEquipment(selectedEquipment)}
            >
              אישור
            </Button>
            <Button
              className="mt-4"
              onClick={() => setSelectedEquipment(null)}
            >
              ביטול
            </Button>
          </div>
        </div>
      )}


      {/* רשימת בקשות השאלה */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-4">בקשות השאלה</h2>
        {borrowRequests.length === 0 ? (
          <p>לא הוגשו בקשות השאלה עדיין.</p>
        ) : (
          <div>
            {borrowRequests.map((request) => (
              <div key={request.id} className="border rounded-lg p-4 shadow mb-4">
                <h3 className="text-lg font-semibold">{request.name}</h3>
                <p><strong>תאריך השאלה:</strong> {request.borrowDate}</p>
                <p><strong>תאריך החזרה:</strong> {request.returnDate}</p>
                <p className={`mt-2 ${request.status === "הוחזר" ? "text-green-600" : "text-red-600"}`}><strong>סטטוס:</strong> {request.status}</p>
                {request.status === "מושאל" && (
                  <Button className="mt-2" onClick={() => returnEquipment(request.id)}>החזרת ציוד</Button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EquipmentList;
