import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
 

const AdminPage = () => {
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");

  useEffect(() => {
    // כאן אפשר למשוך נתונים מהשרת / API
    const fetchData = async () => {
      const response = await fetch("/api/questions");
      const data = await response.json();
      setQuestions(data);
    };
    fetchData();
  }, []);

  const addQuestion = async () => {
    if (!newQuestion.trim()) return;
    const response = await fetch("/api/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newQuestion })
    });
    const data = await response.json();
    setQuestions([...questions, data]);
    setNewQuestion("");
  };

  const deleteQuestion = async (id) => {
    await fetch(`/api/questions/${id}`, { method: "DELETE" });
    setQuestions(questions.filter(q => q.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">ניהול שאלות ציוד</h1>
      <Card>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="הכנס שאלה חדשה"
            />
            <Button onClick={addQuestion}>הוסף</Button>
          </div>
          <Table>
            <thead>
              <tr>
                <th>שאלה</th>
                <th>פעולות</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q) => (
                <tr key={q.id}>
                  <td>{q.text}</td>
                  <td>
                    <Button variant="destructive" onClick={() => deleteQuestion(q.id)}>
                      מחק
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPage;
