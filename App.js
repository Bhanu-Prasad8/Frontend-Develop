import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import UserList from './components/UserList';
import UserProfile from './components/UserProfile';
import './App.css';

function App() {
  const [users, setUsers] = useState([
    { 
      id: 1, 
      name: 'Dave Richards', 
      email: 'dave@mail.com', 
      phone: '+91 8332883854',
      firstName: 'Dave',
      lastName: 'Richards'
    },
    { 
      id: 2, 
      name: 'Abhishek Hari', 
      email: 'hari@mail.com', 
      phone: '+91 9876543210',
      firstName: 'Abhishek',
      lastName: 'Hari'
    },
    { 
      id: 3, 
      name: 'Nishta Gupta', 
      email: 'nishta@mail.com', 
      phone: '+91 8765432109',
      firstName: 'Nishta',
      lastName: 'Gupta'
    }
  ]);

  const addUser = (newUser) => {
    const user = {
      ...newUser,
      id: users.length + 1,
      name: newUser.name,
    };
    setUsers([...users, user]);
  };

  const deleteUser = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route 
            path="/" 
            element={<UserList users={users} addUser={addUser} deleteUser={deleteUser} />} 
          />
          <Route 
            path="/user/:id" 
            element={<UserProfile users={users} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
