import { useState } from "react";
import Button from "../components/ui/Button";

export default function LoanForm({ item }) {
  // בדיקה למניעת שגיאות אם item לא קיים
  if (!item) {
    return <p className="text-red-500">שגיאה: אין פריט להשאלה</p>;
  }

  const [loanDate, setLoanDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  // עדכון תאריכים עם הגבלת החזרה לחודש קדימה
  const handleLoanDateChange = (e) => {
    const selectedDate = new Date(e.target.value);
    if (isNaN(selectedDate)) return; // מניעת שגיאות

    setLoanDate(e.target.value);
    
    const maxReturnDate = new Date(selectedDate);
    maxReturnDate.setMonth(maxReturnDate.getMonth() + 1);
    setReturnDate(maxReturnDate.toISOString().split("T")[0]);
  };

  return (
    <Card className="p-4 max-w-md mx-auto mt-5">
      <CardContent>
        <h2 className="text-xl font-bold mb-4">השאלת פריט</h2>
        <p className="text-lg mb-2">📦 פריט: {item.name}</p>
        <p className="text-sm text-gray-500 mb-4">📝 תיאור: {item.description}</p>
        
        <div className="mb-4">
          <Label>📅 תאריך השאלה</Label>
          <Input type="date" value={loanDate} onChange={handleLoanDateChange} />
        </div>
        
        <div className="mb-4">
          <Label>📆 תאריך החזרה</Label>
          <Input type="date" value={returnDate} readOnly />
        </div>
        
        <Button className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600">
          📤 השאל
        </Button>
      </CardContent>
    </Card>
  );
}
