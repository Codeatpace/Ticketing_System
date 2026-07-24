import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CreateTicket from './components/CreateTicket';
import TicketList from './components/TicketList';
import TicketDetail from './components/TicketDetail';
import DepartmentMaster from './components/admin/DepartmentMaster';
import CategoryMaster from './components/admin/CategoryMaster';
import SubCategoryMaster from './components/admin/SubCategoryMaster';
import UserMaster from './components/admin/UserMaster';
import './App.css';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/tickets/create"
          element={
            <PrivateRoute>
              <CreateTicket />
            </PrivateRoute>
          }
        />

        <Route
          path="/my-tickets"
          element={
            <PrivateRoute>
              <TicketList title="My Tickets" role="Ticket Creator" />
            </PrivateRoute>
          }
        />

        <Route
          path="/assigned-tickets"
          element={
            <PrivateRoute>
              <TicketList title="Assigned Tickets" role="Ticket Resolver" />
            </PrivateRoute>
          }
        />

        <Route
          path="/tickets/:id"
          element={
            <PrivateRoute>
              <TicketDetail />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/departments"
          element={
            <PrivateRoute>
              <DepartmentMaster />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <PrivateRoute>
              <CategoryMaster />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/subcategories"
          element={
            <PrivateRoute>
              <SubCategoryMaster />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <PrivateRoute>
              <UserMaster />
            </PrivateRoute>
          }
        />

        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
