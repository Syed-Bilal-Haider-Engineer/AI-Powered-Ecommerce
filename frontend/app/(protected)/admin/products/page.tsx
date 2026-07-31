'use client';

import ProtectedRoute from '@/src/component/ProtectedRoute';
import Product from '@/src/features/admin/products/Product';

function Page() {
  return (
    <ProtectedRoute allowedRoles={['ADMIN']}>
      <Product />
    </ProtectedRoute>
  );
}

export default Page;
