import { createBrowserRouter } from 'react-router';
import RootLayout from '../layouts/RootLayout';
import Home from '../pages/Home/Home/Home';
import Coverage from '../pages/Coverage/Coverage';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../pages/Auth/Login/Login';
import Register from '../pages/Auth/Register/Register';

import PrivateRouter from './PrivateRouter';
import Rider from '../pages/Rider/Rider';

import DashboardLayout from '../layouts/DashboardLayout';
import MyParcels from '../pages/Dashboard/MyParcels/MyParcels';
import Payment from '../pages/Dashboard/Payment/Payment';
import PaymentSuccess from '../pages/Dashboard/Payment/PaymentSuccess';
import PaymentCanceled from '../pages/Dashboard/Payment/PaymentCanceled';
import PaymentHistory from '../pages/Dashboard/PaymentHistory/PaymentHistory';
import ApproveRiders from '../pages/Dashboard/ApproveRiders/ApproveRiders';
import UsersManagement from '../pages/Dashboard/UsersManagement/UsersManagement';
import AdminRoute from './AdminRoute';
import AssignRiders from '../pages/Dashboard/AssignRiders/AssignRiders';
import SendParcel from '../pages/sendParcel/SendParcel';
import AssignedDeliveries from '../pages/Dashboard/AssignedDeliveries/AssignedDeliveries';
import RiderRoute from './RiderRoute';
import CompletedDeliveries from '../pages/Dashboard/Completed Deliveries/CompletedDeliveries';
import ParcelTrack from '../pages/ParcelTrack/ParcelTrack';
export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'rider',
        element: (
          <PrivateRouter>
            <Rider />
          </PrivateRouter>
        ),
        loader: () => fetch('/warehouses.json').then(res => res.json()),
      },
      {
        path: 'send-parcel',
        element: (
          <PrivateRouter>
            <SendParcel />
          </PrivateRouter>
        ),
        loader: () => fetch('/warehouses.json').then(res => res.json()),
      },
      {
        path: 'coverage',
        element: (
          <PrivateRouter>
            <Coverage />
          </PrivateRouter>
        ),
        loader: () => fetch('/warehouses.json').then(res => res.json()),
      },
      {
        path: 'parcel-track/:trackingId',
        Component: ParcelTrack,
      },
    ],
  },
  {
    path: 'dashboard',
    element: (
      <PrivateRouter>
        <DashboardLayout />
      </PrivateRouter>
    ),
    children: [
      {
        path: 'my-parcels',
        Component: MyParcels,
      },
      {
        path: 'payment/:parcelId',
        Component: Payment,
      },
      {
        path: 'payment-success',
        Component: PaymentSuccess,
      },
      {
        path: 'payment-cancelled',
        Component: PaymentCanceled,
      },
      {
        path: 'payment-history',
        Component: PaymentHistory,
      },
      // riders only routes
      {
        path: 'assigned-deliveries',
        element: (
          <RiderRoute>
            <AssignedDeliveries />,
          </RiderRoute>
        ),
      },
      {
        path: 'completed-deliveries',
        element: (
          <RiderRoute>
            <CompletedDeliveries />,
          </RiderRoute>
        ),
      },
      // admin only rout es
      {
        path: 'approve-riders',
        element: (
          <AdminRoute>
            <ApproveRiders />
          </AdminRoute>
        ),
      },
      {
        path: 'assign-riders',
        element: (
          <AdminRoute>
            <AssignRiders />
          </AdminRoute>
        ),
      },
      {
        path: 'users-management',
        element: (
          <AdminRoute>
            <UsersManagement />
          </AdminRoute>
        ),
      },
    ],
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      },
    ],
  },
]);
