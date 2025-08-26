
//ערכית ציוד
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Container, Grid, Card, CardContent, Button, Typography, TextField, Alert, Box } from '@mui/material';

const EditEquipment = () => {
  const [equipmentsList, setEquipmentsList] = useState([]); // שמירה על רשימת הציוד
  const [editingEquipment, setEditingEquipment] = useState(null); // משתנה לאחסון הציוד שנערך כרגע
  const [error, setError] = useState(''); // משתנה להצגת הודעות שגיאה
  const navigate = useNavigate(); // מאפשר ניווט בין דפים

  // טעינת רשימת הציוד מהשרת בעת טעינת הרכיב
  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const response = await axios.get('http://localhost:3000/equipments');
        setEquipmentsList(response.data); // שמירת הנתונים שהתקבלו
      } catch (err) {
        setError('שגיאה בטעינת הציוד');
      }
    };

    fetchEquipment();
  }, []);

  // התחלת עריכה של פריט
  const handleEditClick = (equipment) => {
    setEditingEquipment(equipment);
  };

  // שמירה אחרי עריכה
  const handleSave = async () => {
    try {
      const response = await axios.put(`http://localhost:3000/admin/equipments/${editingEquipment.id}`, editingEquipment, {
        headers: { user: 'admin' }, // שולח את ה-header הזה
      });

      setEditingEquipment(null); // סגירת תיבת העריכה אחרי שמירת השינויים
      const updatedEquipments = equipmentsList.map((eq) =>
        eq.id === editingEquipment.id ? editingEquipment : eq
      );
      setEquipmentsList(updatedEquipments);
    } catch (err) {
      setError('שגיאה בשמירת הציוד');
    }
  };

  // עדכון שדות בזמן עריכה
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingEquipment({ ...editingEquipment, [name]: value });
  };

  return (
    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
      <Typography variant="h4" textAlign="center" gutterBottom>
        📋 ניהול ציוד
      </Typography>

      {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}

      {/* רשימת ציוד */}
      <Grid container spacing={3}>
        {equipmentsList.map((equipment) => (
          <Grid item xs={12} sm={6} md={4} key={equipment.id}>
            <Card sx={{ position: 'relative', height: 300, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <img src={equipment.imgUri} alt={equipment.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <CardContent 
                sx={{ 
                  position: 'absolute', 
                  bottom: 0, 
                  left: 0, 
                  right: 0, 
                  backgroundColor: 'rgba(0, 0, 0, 0.5)', 
                  textAlign: 'center', 
                  padding: '10px',
                  color: 'white',
                  borderRadius: '0 0 8px 8px' 
                }}
              >
                <Typography variant="h6">{equipment.name}</Typography>
                <Typography variant="body2">{equipment.category}</Typography>
                <Typography variant="body2" color={equipment.status === 'available' ? 'primary' : 'error'}>
                  {equipment.status === 'available' ? 'זמין' : 'לא זמין'}
                </Typography>
                
                {/* כפתור עריכה */}
                {editingEquipment?.id !== equipment.id && (
                  <Button
                    onClick={() => handleEditClick(equipment)}
                    variant="contained"
                    color="primary"
                    sx={{ marginTop: 2 }}
                  >
                    ✏️ ערוך
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* טופס עריכה */}
      {editingEquipment && (
        <Box sx={{ backgroundColor: 'white', padding: 3, marginTop: 4, borderRadius: 2, boxShadow: 3 }}>
          <Typography variant="h6" gutterBottom textAlign="center">
            עריכת פריט: {editingEquipment.name}
          </Typography>

          <TextField
            label="שם ציוד"
            name="name"
            value={editingEquipment.name}
            onChange={handleChange}
            fullWidth
            sx={{ marginBottom: 2 }}
          />

          <TextField
            label="תיאור"
            name="description"
            value={editingEquipment.description}
            onChange={handleChange}
            fullWidth
            sx={{ marginBottom: 2 }}
          />

          <TextField
            label="קטגוריה"
            name="category"
            value={editingEquipment.category}
            onChange={handleChange}
            fullWidth
            sx={{ marginBottom: 2 }}
          />

          <TextField
            label="סטטוס"
            name="status"
            value={editingEquipment.status}
            onChange={handleChange}
            fullWidth
            sx={{ marginBottom: 2 }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              onClick={handleSave}
              variant="contained"
              color="success"
              sx={{ width: '48%' }}
            >
              ✔️ שמור
            </Button>
            <Button
              onClick={() => setEditingEquipment(null)}
              variant="outlined"
              color="error"
              sx={{ width: '48%' }}
            >
              ❌ ביטול
            </Button>
          </Box>
        </Box>
      )}
    </Container>
  );
};

export default EditEquipment;

