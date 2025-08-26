import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';

// ייבוא דפים קיימים
import Login from './pages/Login';
import Register from './pages/Register';
import EquipmentList from './pages/EquipmentList';
import BorrowsPage from './pages/BorrowsPage';
import AdminBorrows from './pages/AdminBorrows';
import OverdueBorrowsPage from './pages/OverdueBorrows';
import AdminEquipments from './pages/AdminEquipments';
import EditEquipment from './pages/EditEquipment';
import LoanForm from './pages/LoanForm';


// קומפוננטות
function App() {
  return (
    <Provider store={store}>
  <Router>
        <Routes>
          {/* דפי משתמשים */}
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} />
          <Route path="/equipments" element={<EquipmentList />} />
          <Route path="/edit-equipment/:id" element={<EditEquipment />} />
          <Route path="/borrows/me" element={<BorrowsPage />} />
          <Route path="/loan-form" element={<LoanForm />} />

          {/* דפי ניהול */}
          <Route path="/borrows" element={<AdminBorrows />} />
          <Route path="/borrows/overdue" element={<OverdueBorrowsPage />} />
          <Route path="/equipments" element={<AdminEquipments />} />
          <Route path="/equipments/edit/:id" element={<EditEquipment />} />
        </Routes>
        </Router>
    </Provider>
  );
}

export default App;