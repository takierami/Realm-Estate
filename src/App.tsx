import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ToastProvider } from './components/ui/Toast';
import { Toaster } from 'sonner@2.0.3';

export default function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </ToastProvider>
  );
}