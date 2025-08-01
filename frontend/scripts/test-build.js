#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 开始测试前端项目构建...\n');

// 检查必要文件是否存在
const requiredFiles = [
  'package.json',
  'next.config.js',
  'tsconfig.json',
  'tailwind.config.js',
  'src/app/layout.tsx',
  'src/app/page.tsx',
];

console.log('📋 检查必要文件...');
for (const file of requiredFiles) {
  if (fs.existsSync(path.join(__dirname, '..', file))) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - 文件不存在`);
    process.exit(1);
  }
}

try {
  // 检查TypeScript类型
  console.log('\n🔍 检查TypeScript类型...');
  execSync('npm run type-check', { stdio: 'inherit' });
  console.log('✅ TypeScript类型检查通过');

  // 运行ESLint
  console.log('\n🔧 运行代码检查...');
  execSync('npm run lint', { stdio: 'inherit' });
  console.log('✅ 代码检查通过');

  // 构建项目
  console.log('\n🏗️  构建项目...');
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ 项目构建成功');

  console.log('\n🎉 所有测试通过！项目配置正确。');
} catch (error) {
  console.error('\n❌ 测试失败:', error.message);
  process.exit(1);
}
