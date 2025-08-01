import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/common/Navbar';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: '颜值PK - 美女评比系统',
  description: '基于ELO评分算法的互动美女颜值比较平台，用户通过二选一的方式对候选人进行评比，系统根据选择结果计算积分并生成排行榜。',
  keywords: '颜值PK,美女评比,ELO评分,排行榜,颜值比较',
  authors: [{ name: '颜值PK团队' }],
  robots: 'index, follow',
  openGraph: {
    title: '颜值PK - 美女评比系统',
    description: '基于ELO评分算法的互动美女颜值比较平台',
    type: 'website',
    locale: 'zh_CN',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="pb-8">
            {children}
          </main>
          
          {/* 页脚 */}
          <footer className="bg-white border-t border-gray-200 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center text-gray-600">
                <p className="mb-2">
                  © 2025 颜值PK. 基于ELO评分算法的美女评比平台
                </p>
                <p className="text-sm">
                  本项目仅用于技术学习和演示目的，请遵守相关法律法规和道德规范
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
