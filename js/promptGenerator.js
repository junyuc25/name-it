/**
 * 提示词生成器
 * 根据用户输入和词汇数据生成符合 prompt.md 模板的完整提示词
 */

import { getVocabularyForTheme, formatVocabularyForPrompt } from './vocabularyDatabase.js';

/**
 * 生成完整的 AI 绘图提示词
 * @param {Object} params
 * @param {string} params.theme - 主题/场景（如：超市）
 * @param {string} params.title - 小报标题（如：《走进超市》）
 * @returns {string} 完整的 Markdown 格式提示词
 */
export function generatePrompt({ theme, title }) {
    // 获取主题对应的词汇
    const vocabulary = getVocabularyForTheme(theme);
    const vocabularyText = formatVocabularyForPrompt(vocabulary);

    // 根据 prompt.md 模板构建完整提示词
    const prompt = `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：${title}
* **风格**：识字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

${vocabularyText}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;

    return prompt;
}

/**
 * 验证提示词生成参数
 * @param {Object} params
 * @param {string} params.theme - 主题/场景
 * @param {string} params.title - 小报标题
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validatePromptParams({ theme, title }) {
    const errors = [];

    if (!theme || theme.trim() === '') {
        errors.push('主题/场景不能为空');
    }

    if (!title || title.trim() === '') {
        errors.push('小报标题不能为空');
    }

    if (theme && theme.length > 20) {
        errors.push('主题/场景不应超过 20 个字符');
    }

    if (title && title.length > 30) {
        errors.push('标题不应超过 30 个字符');
    }

    return {
        valid: errors.length === 0,
        errors
    };
}
