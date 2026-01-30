// import { Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "../hooks/useAuth";
// import Login from "../pages/Login";
// import ProtectedRoute from "./ProtectedRoute";

// import AdminLayout from "../pages/admin/AdminLayout";
// import AdminDashboard from "../pages/admin/Dashboard";
// import Diamonds from "../pages/admin/Diamonds";
// import AdminBids from "../pages/admin/AdminBids";
// import BidDetails from "../pages/admin/BidDetails";
// import AdminResults from "../pages/admin/AdminResults";

// import UserLayout from "../pages/user/UserLayout";
// import ActiveBids from "../pages/user/ActiveBids";
// import MyBids from "../pages/user/MyBids";
// import PlaceBid from "../pages/user/PlaceBid";
// import UserBidHistory from "../pages/user/UserBidHistory";
// import Results from "../pages/user/Results";

// export default function AppRoutes() {
//   const { user } = useAuth();

//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />

//       <Route
//         path="/admin"
//         element={
//           <ProtectedRoute allowedRoles={["ADMIN"]}>
//             <AdminLayout />
//           </ProtectedRoute>
//         }
//       >
//         <Route index element={<AdminDashboard />} />
//         <Route path="diamonds" element={<Diamonds />} />
//         <Route path="bids" element={<AdminBids />} />
//         <Route path="bids/:bidId" element={<BidDetails />} />
//         <Route path="results" element={<AdminResults />} />
//       </Route>

//       <Route
//         path="/user"
//         element={
//           <ProtectedRoute allowedRoles={["USER"]}>
//             <UserLayout />
//           </ProtectedRoute>
//         }
//       >
//         <Route index element={<Navigate to="/user/bids" replace />} />
//         <Route path="bids" element={<ActiveBids />} />
//         <Route path="my-bids" element={<MyBids />} />
//         <Route path="bids/:bidId" element={<PlaceBid />} />
//         <Route path="bids/:bidId/history" element={<UserBidHistory />} />
//         <Route path="results" element={<Results />} />
//       </Route>

//       <Route
//         path="/"
//         element={
//           user ? (
//             <Navigate to={user.role === "ADMIN" ? "/admin" : "/user"} replace />
//           ) : (
//             <Navigate to="/login" replace />
//           )
//         }
//       />
//     </Routes>
//   );
// }

import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "../hooks/useAuth";

// admin pages
import AdminLayout from "../pages/admin/AdminLayout";
import AdminDashboard from "../pages/admin/Dashboard";
import Diamonds from "../pages/admin/Diamonds";
import CreateDiamond from "../pages/admin/CreateDiamond";
import DiamondBids from "../pages/admin/DiamondBids";
import AllBids from "../pages/admin/AllBids";
import CreateBid from "../pages/admin/CreateBid";
import CreateUser from "../pages/admin/CreateUser";
import AllUsers from "../pages/admin/AllUsers";
import BidDetails from "../pages/admin/BidDetails";
import AdminResults from "../pages/admin/AdminResults";
import BidsHistory from "../pages/admin/BidsHistory";

// user pages
import UserLayout from "../pages/user/UserLayout";
import ActiveBids from "../pages/user/ActiveBids";
import PlaceBid from "../pages/user/PlaceBid";
import UserBidHistory from "../pages/user/UserBidHistory";
import MyBids from "../pages/user/MyBids";
import Results from "../pages/user/Results";

// auth
import Login from "../pages/Login";

export default function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* public */}
      <Route path="/login" element={<Login />} />

      {/* admin - nested under layout */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="diamonds" element={<Diamonds />} />
        <Route path="diamonds/create" element={<CreateDiamond />} />
        <Route path="diamonds/:diamondId/bids" element={<DiamondBids />} />
        <Route path="diamonds/:diamondId/bids/create" element={<CreateBid />} />
        <Route path="bids" element={<AllBids />} />
        <Route path="bids/history" element={<BidsHistory />} />
        <Route path="bids/:bidId" element={<BidDetails />} />
        <Route path="users" element={<AllUsers />} />
        <Route path="users/create" element={<CreateUser />} />
        <Route path="results" element={<AdminResults />} />
      </Route>

      {/* user: /user/bids → active bids, /user/bids/:bidId → bid details, /user/bids/:bidId/history, /user/results */}
      <Route
        path="/user"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/user/bids" replace />} />
        <Route path="bids" element={<ActiveBids />} />
        <Route path="bids/:bidId" element={<PlaceBid />} />
        <Route path="bids/:bidId/history" element={<UserBidHistory />} />
        <Route path="my-bids" element={<MyBids />} />
        <Route path="results" element={<Results />} />
      </Route>

      {/* default */}
      <Route
        path="/"
        element={
          user ? (
            <Navigate to={user.role === "ADMIN" ? "/admin" : "/user"} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
}
