import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  className?: string;
}

export default function Tag({ children, className = '' }: TagProps) {
  return (
<<<<<<< HEAD
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700 border border-gray-200 ${className}`}>
=======
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-gray-700 border border-gray-200 ${className}`}>
>>>>>>> 996518641490e9264d5a93bfd853634fe014080a
      {children}
    </span>
  );
}
