#!/bin/bash
# 启动文本转卡片网站的脚本

echo "正在启动文本转卡片网站..."
echo "请在浏览器中访问 http://localhost:3000"

# 使用Node.js的serve工具或Python启动服务器
if command -v npx &> /dev/null; then
    npx serve -s . -l 3000
elif command -v python3 &> /dev/null; then
    python3 -m http.server 3000
else
    echo "请安装Python或Node.js来运行此项目"
fi