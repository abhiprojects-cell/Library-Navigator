
import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./admin/layout/AdminLayout";

import Dashboard from "./admin/pages/Dashboard";
import Books from "./admin/pages/Books";
import Bookings from "./admin/pages/Bookings";
import Messages from "./admin/pages/Messages";
import Important from "./admin/pages/Important";
import AdminCreative from "./admin/pages/Admincreative";


export default function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout />}>
        {/* 👇 DEFAULT ROUTE */}
        <Route element={<Navigate to="dashboard" />} />

        <Route path="dashboard" element={<Dashboard />} />
        <Route path="books" element={<Books />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="messages" element={<Messages />} />
        <Route path="important" element={<Important />} />
        <Route path="creative" element={<AdminCreative/>}/>
      </Route>
    </Routes>
  );
 
}
