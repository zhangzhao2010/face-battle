'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export default function ErrorMessage({
  title = '出错了',
  message,
  onRetry,
  className,
}: ErrorMessageProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center p-8 text-center', className)}>
      <div className="mb-4 rounded-full bg-red-100 p-3">
        <AlertCircle className="h-8 w-8 text-red-600" />
      </div>
      
      <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
      
      <p className="mb-6 max-w-md text-sm text-gray-600">{message}</p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <RefreshCw className="h-4 w-4" />
          <span>重试</span>
        </button>
      )}
    </div>
  );
}

// 简单的错误提示组件
export function SimpleError({ message, className }: { message: string; className?: string }) {
  return (
    <div className={cn('flex items-center space-x-2 text-red-600', className)}>
      <AlertCircle className="h-4 w-4" />
      <span className="text-sm">{message}</span>
    </div>
  );
}
