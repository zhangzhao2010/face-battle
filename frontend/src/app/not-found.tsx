import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[600px] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gray-200">404</h1>
          <div className="relative -mt-16">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              页面未找到
            </h2>
            <p className="text-gray-600 mb-8">
              抱歉，您访问的页面不存在或已被移除
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <Home className="h-4 w-4" />
            <span>返回首页</span>
          </Link>
          
          <Link
            href="/ranking"
            className="btn-outline inline-flex items-center space-x-2"
          >
            <Search className="h-4 w-4" />
            <span>查看排行榜</span>
          </Link>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          <p>如果您认为这是一个错误，请联系我们的技术支持</p>
        </div>
      </div>
    </div>
  );
}
