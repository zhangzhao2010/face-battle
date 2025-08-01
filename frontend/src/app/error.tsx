'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 记录错误到控制台或错误监控服务
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-[600px] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            出现了一些问题
          </h1>
          
          <p className="text-gray-600 mb-6">
            应用程序遇到了意外错误，请尝试刷新页面或返回首页
          </p>

          {/* 开发环境下显示错误详情 */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mb-6 p-4 bg-gray-100 rounded-lg text-left">
              <p className="text-sm font-mono text-gray-800 break-all">
                {error.message}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <RefreshCw className="h-4 w-4" />
            <span>重试</span>
          </button>
          
          <Link
            href="/"
            className="btn-outline inline-flex items-center space-x-2"
          >
            <Home className="h-4 w-4" />
            <span>返回首页</span>
          </Link>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>
            如果问题持续存在，请联系技术支持
          </p>
          {error.digest && (
            <p className="mt-1 font-mono">
              错误ID: {error.digest}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
