import type { Metadata } from 'next';
import { Heart, Trophy, Users, Zap, Shield, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: '关于我们 - 颜值PK',
  description: '了解颜值PK平台的设计理念、技术架构和ELO评分算法原理',
};

export default function AboutPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* 页面标题 */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          关于颜值PK
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          基于ELO评分算法的互动美女颜值比较平台，通过集体智慧形成对美的评价标准
        </p>
      </div>

      {/* 产品特色 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="card p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
            <Heart className="h-6 w-6 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">简单直观</h3>
          <p className="text-gray-600">
            二选一的简单操作，让每个人都能轻松参与颜值评比
          </p>
        </div>

        <div className="card p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary-100 rounded-lg mb-4">
            <Trophy className="h-6 w-6 text-secondary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">公平评分</h3>
          <p className="text-gray-600">
            基于ELO算法的科学评分机制，确保排名的公平性和准确性
          </p>
        </div>

        <div className="card p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">实时更新</h3>
          <p className="text-gray-600">
            排行榜实时更新，每一次选择都会影响候选人的积分和排名
          </p>
        </div>

        <div className="card p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
            <Users className="h-6 w-6 text-yellow-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">集体智慧</h3>
          <p className="text-gray-600">
            汇聚众人的审美观点，形成更加客观的美丽标准
          </p>
        </div>

        <div className="card p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
            <Zap className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">快速响应</h3>
          <p className="text-gray-600">
            优化的技术架构，确保页面加载快速，操作响应及时
          </p>
        </div>

        <div className="card p-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
            <Shield className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">防作弊机制</h3>
          <p className="text-gray-600">
            多重安全措施，防止刷票和恶意操作，保证结果真实性
          </p>
        </div>
      </div>

      {/* ELO算法介绍 */}
      <div className="card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">ELO评分算法</h2>
        
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 mb-4">
            ELO评分系统最初由物理学家Arpad Elo为国际象棋设计，现在被广泛应用于各种竞技评分场景。
            我们将这一成熟的算法应用到颜值评比中，确保评分的科学性和公平性。
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">算法原理</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
            <li>每位候选人都有一个初始积分（1500分）</li>
            <li>每次比较后，根据双方实力差距调整积分</li>
            <li>战胜强者获得更多积分，败给弱者失去更多积分</li>
            <li>积分变化幅度由K值（32）控制</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">算法优势</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>自适应调整：积分会根据比较结果自动调整</li>
            <li>相对评价：不依赖绝对标准，通过相对比较确定排名</li>
            <li>稳定收敛：经过足够多的比较后，排名会趋于稳定</li>
            <li>抗干扰性：个别异常结果不会严重影响整体排名</li>
          </ul>
        </div>
      </div>

      {/* 技术架构 */}
      <div className="card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">技术架构</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">前端技术</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Next.js 13.x - React框架</li>
              <li>• TypeScript - 类型安全</li>
              <li>• Tailwind CSS - 样式框架</li>
              <li>• Axios - HTTP客户端</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">后端技术</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• FastAPI - Python Web框架</li>
              <li>• SQLAlchemy - ORM框架</li>
              <li>• MySQL - 关系型数据库</li>
              <li>• Nginx - Web服务器</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 使用说明 */}
      <div className="card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">使用说明</h2>
        
        <div className="space-y-4 text-gray-600">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">1. 参与比较</h3>
            <p>在首页点击你认为更有魅力的候选人照片，或使用键盘快捷键（←/→ 或 1/2）进行选择。</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">2. 查看排行榜</h3>
            <p>在排行榜页面查看所有候选人的实时排名，支持按积分、胜率、比赛次数排序。</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">3. 候选人详情</h3>
            <p>点击候选人姓名可查看详细信息，包括个人资料、积分变化历史等。</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">4. 防作弊机制</h3>
            <p>系统限制每个IP地址每小时最多投票30次，并检测异常投票模式。</p>
          </div>
        </div>
      </div>

      {/* 免责声明 */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-yellow-800 mb-3">免责声明</h2>
        <p className="text-yellow-700 text-sm leading-relaxed">
          本项目仅用于技术学习和演示目的。所有候选人信息均为虚构，不代表任何真实个人。
          请在使用过程中遵守相关法律法规和道德规范，理性参与，文明评比。
          平台不对用户的选择行为和评比结果承担任何责任。
        </p>
      </div>
    </div>
  );
}
