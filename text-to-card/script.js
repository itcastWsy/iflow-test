// 获取DOM元素
const textInput = document.getElementById('textInput');
const fontFamily = document.getElementById('fontFamily');
const fontSize = document.getElementById('fontSize');
const fontSizeValue = document.getElementById('fontSizeValue');
const textColor = document.getElementById('textColor');
const bgColor = document.getElementById('bgColor');
const cardWidth = document.getElementById('cardWidth');
const cardWidthValue = document.getElementById('cardWidthValue');
const cardHeight = document.getElementById('cardHeight');
const cardHeightValue = document.getElementById('cardHeightValue');
const templateSelect = document.getElementById('templateSelect');
const generateBtn = document.getElementById('generateBtn');
const previewText = document.getElementById('previewText');
const cardPreview = document.getElementById('cardPreview');
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');

// 预设颜色选择
const presetColors = document.querySelectorAll('.preset-color');

// 预设模板
const templates = {
    "清新文艺": {
        bgColor: "#f8f9fa",
        textColor: "#588157",
        fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif",
        fontSize: 28,
        cardWidth: 500,
        cardHeight: 600
    },
    "简约黑白": {
        bgColor: "#ffffff",
        textColor: "#333333",
        fontFamily: "Georgia, serif",
        fontSize: 24,
        cardWidth: 500,
        cardHeight: 600
    },
    "温暖午后": {
        bgColor: "#fff8e1",
        textColor: "#d35400",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        fontSize: 26,
        cardWidth: 500,
        cardHeight: 600
    },
    "商务蓝": {
        bgColor: "#e3f2fd",
        textColor: "#1976d2",
        fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif",
        fontSize: 24,
        cardWidth: 550,
        cardHeight: 550
    },
    "樱花粉": {
        bgColor: "#fce4ec",
        textColor: "#e91e63",
        fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif",
        fontSize: 26,
        cardWidth: 480,
        cardHeight: 620
    }
};

// 初始化预览
function updatePreview() {
    const text = textInput.value || '在这里输入您的文本内容...';
    const font = fontFamily.value;
    const size = fontSize.value + 'px';
    const color = textColor.value;
    const bg = bgColor.value;
    const width = cardWidth.value + 'px';
    const height = cardHeight.value + 'px';
    
    previewText.textContent = text;
    previewText.style.fontFamily = font;
    previewText.style.fontSize = size;
    previewText.style.color = color;
    cardPreview.style.backgroundColor = bg;
    cardPreview.style.width = width;
    cardPreview.style.height = height;
}

// 更新字体大小显示值
fontSize.addEventListener('input', () => {
    fontSizeValue.textContent = fontSize.value + 'px';
    updatePreview();
});

// 更新卡片宽度显示值
cardWidth.addEventListener('input', () => {
    cardWidthValue.textContent = cardWidth.value + 'px';
    updatePreview();
});

// 更新卡片高度显示值
cardHeight.addEventListener('input', () => {
    cardHeightValue.textContent = cardHeight.value + 'px';
    updatePreview();
});

// 文本输入变化时更新预览
textInput.addEventListener('input', updatePreview);

// 字体变化时更新预览
fontFamily.addEventListener('change', updatePreview);

// 文字颜色变化时更新预览
textColor.addEventListener('input', updatePreview);

// 背景颜色变化时更新预览
bgColor.addEventListener('input', updatePreview);

// 预设颜色点击事件
presetColors.forEach(preset => {
    preset.addEventListener('click', () => {
        bgColor.value = preset.getAttribute('data-color');
        updatePreview();
    });
});

// 生成按钮点击事件
generateBtn.addEventListener('click', updatePreview);

// 下载图片功能
downloadBtn.addEventListener('click', () => {
    if (!textInput.value.trim()) {
        alert('请先输入文本内容！');
        return;
    }
    
    html2canvas(cardPreview).then(canvas => {
        const link = document.createElement('a');
        link.download = 'text-card-' + new Date().getTime() + '.png';
        link.href = canvas.toDataURL();
        link.click();
    });
});

// 复制图片功能
copyBtn.addEventListener('click', () => {
    if (!textInput.value.trim()) {
        alert('请先输入文本内容！');
        return;
    }
    
    html2canvas(cardPreview).then(canvas => {
        canvas.toBlob(blob => {
            const item = new ClipboardItem({ 'image/png': blob });
            navigator.clipboard.write([item]).then(() => {
                // 显示成功提示
                const successMsg = document.createElement('div');
                successMsg.className = 'copy-success';
                successMsg.textContent = '图片已复制到剪贴板！';
                document.body.appendChild(successMsg);
                
                setTimeout(() => {
                    document.body.removeChild(successMsg);
                }, 3000);
            }).catch(err => {
                console.error('复制失败:', err);
                alert('复制失败，请重试');
            });
        });
    });
});

// 初始化预览
updatePreview();

// 添加一些预设的卡片模板
const templates = [
    {
        name: "清新文艺",
        bgColor: "#f8f9fa",
        textColor: "#588157",
        fontFamily: "'PingFang SC', 'Microsoft YaHei', sans-serif",
        fontSize: 28
    },
    {
        name: "简约黑白",
        bgColor: "#ffffff",
        textColor: "#333333",
        fontFamily: "Georgia, serif",
        fontSize: 24
    },
    {
        name: "温暖午后",
        bgColor: "#fff8e1",
        textColor: "#d35400",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        fontSize: 26
    }
];

// 模板选择事件
templateSelect.addEventListener('change', () => {
    const templateName = templateSelect.value;
    if (templateName && templates[templateName]) {
        const template = templates[templateName];
        
        // 应用模板设置
        bgColor.value = template.bgColor;
        textColor.value = template.textColor;
        fontFamily.value = template.fontFamily;
        fontSize.value = template.fontSize;
        cardWidth.value = template.cardWidth;
        cardHeight.value = template.cardHeight;
        
        // 更新显示值
        fontSizeValue.textContent = template.fontSize + 'px';
        cardWidthValue.textContent = template.cardWidth + 'px';
        cardHeightValue.textContent = template.cardHeight + 'px';
        
        // 更新预览
        updatePreview();
        
        // 重置选择框
        templateSelect.value = '';
    }
});