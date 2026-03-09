import {
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Books from "./pages/Books";
import PageNotFound from "./pages/PageNotFound";
import Login from "./pages/Login";
import BookDetail from "./pages/BookDetail";
import Creative from "./pages/Creative";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import CommunityChat from "./components/CommunityChat";
import LibrarySeats from "./pages/LibrarySeates";
import VerifyOTP from "./pages/VerifyOTP";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="books" element={<Books />} />
        <Route path="login" element={<Login />} />
        <Route path="books/:id" element={<BookDetail />} />
        <Route path="creative" element={<Creative />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/chat" element={<CommunityChat/>}/>
        <Route path="/seats" element={<LibrarySeats/>}/>
        <Route path="*" element={<PageNotFound />} />
      </Route>,
    ),
  );

  return <RouterProvider router={router} />;
}

export default App;
