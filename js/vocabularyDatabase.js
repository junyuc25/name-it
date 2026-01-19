/**
 * 词汇数据库
 * 将主题映射到 15-20 个适合 5-9 岁儿童的词汇
 * 每个词汇包含拼音和汉字
 */

export const VOCABULARY_DATABASE = {
    // 超市主题
    '超市': {
        category1: {
            name: '核心角色与设施',
            words: [
                { pinyin: 'shōu yín yuán', chinese: '收银员' },
                { pinyin: 'huò jià', chinese: '货架' },
                { pinyin: 'gòu wù chē', chinese: '购物车' },
                { pinyin: 'shōu yín tái', chinese: '收银台' }
            ]
        },
        category2: {
            name: '常见物品/工具',
            words: [
                { pinyin: 'píng guǒ', chinese: '苹果' },
                { pinyin: 'xiāng jiāo', chinese: '香蕉' },
                { pinyin: 'niú nǎi', chinese: '牛奶' },
                { pinyin: 'miàn bāo', chinese: '面包' },
                { pinyin: 'shū cài', chinese: '蔬菜' },
                { pinyin: 'jī dàn', chinese: '鸡蛋' },
                { pinyin: 'yǐn liào', chinese: '饮料' },
                { pinyin: 'lā jī tǒng', chinese: '垃圾桶' }
            ]
        },
        category3: {
            name: '环境与装饰',
            words: [
                { pinyin: 'chū kǒu', chinese: '出口' },
                { pinyin: 'rù kǒu', chinese: '入口' },
                { pinyin: 'dēng', chinese: '灯' },
                { pinyin: 'zhǐ shì pái', chinese: '指示牌' },
                { pinyin: 'qiáng', chinese: '墙' }
            ]
        }
    },

    // 医院主题
    '医院': {
        category1: {
            name: '核心角色与设施',
            words: [
                { pinyin: 'yī shēng', chinese: '医生' },
                { pinyin: 'hù shì', chinese: '护士' },
                { pinyin: 'bìng chuáng', chinese: '病床' },
                { pinyin: 'zhěn liáo shì', chinese: '诊疗室' }
            ]
        },
        category2: {
            name: '常见物品/工具',
            words: [
                { pinyin: 'tīng zhěn qì', chinese: '听诊器' },
                { pinyin: 'tǐ wēn jì', chinese: '体温计' },
                { pinyin: 'zhù shè qì', chinese: '注射器' },
                { pinyin: 'yào', chinese: '药' },
                { pinyin: 'yào xiāng', chinese: '药箱' },
                { pinyin: 'lún yǐ', chinese: '轮椅' },
                { pinyin: 'kǒu zhào', chinese: '口罩' },
                { pinyin: 'bēng dài', chinese: '绷带' }
            ]
        },
        category3: {
            name: '环境与装饰',
            words: [
                { pinyin: 'guà hào chù', chinese: '挂号处' },
                { pinyin: 'jí jiù shì', chinese: '急救室' },
                { pinyin: 'hóng shí zì', chinese: '红十字' },
                { pinyin: 'chuāng hu', chinese: '窗户' }
            ]
        }
    },

    // 公园主题
    '公园': {
        category1: {
            name: '核心角色与设施',
            words: [
                { pinyin: 'huá tī', chinese: '滑梯' },
                { pinyin: 'qiū qiān', chinese: '秋千' },
                { pinyin: 'pǎo bù dào', chinese: '跑步道' },
                { pinyin: 'cháng yǐ', chinese: '长椅' }
            ]
        },
        category2: {
            name: '常见物品/工具',
            words: [
                { pinyin: 'fēng zhēng', chinese: '风筝' },
                { pinyin: 'pí qiú', chinese: '皮球' },
                { pinyin: 'zì xíng chē', chinese: '自行车' },
                { pinyin: 'lā jī tǒng', chinese: '垃圾桶' },
                { pinyin: 'shuǐ hú', chinese: '水壶' },
                { pinyin: 'mào zi', chinese: '帽子' },
                { pinyin: 'huā', chinese: '花' },
                { pinyin: 'shù', chinese: '树' }
            ]
        },
        category3: {
            name: '环境与装饰',
            words: [
                { pinyin: 'cǎo dì', chinese: '草地' },
                { pinyin: 'hú', chinese: '湖' },
                { pinyin: 'lù dēng', chinese: '路灯' },
                { pinyin: 'wéi lán', chinese: '围栏' },
                { pinyin: 'tiān kōng', chinese: '天空' }
            ]
        }
    }
};

/**
 * 根据主题获取词汇
 * @param {string} theme - 主题名称
 * @returns {Object} 词汇对象（包含 3 个类别）
 */
export function getVocabularyForTheme(theme) {
    // 精确匹配
    if (VOCABULARY_DATABASE[theme]) {
        return VOCABULARY_DATABASE[theme];
    }

    // 模糊匹配 - 检查主题是否包含关键词
    for (const key in VOCABULARY_DATABASE) {
        if (theme.includes(key) || key.includes(theme)) {
            return VOCABULARY_DATABASE[key];
        }
    }

    // 没有匹配时返回通用词汇
    return generateGenericVocabulary(theme);
}

/**
 * 生成通用词汇（当主题不在数据库中时）
 * @param {string} theme - 主题名称
 * @returns {Object} 通用词汇对象
 */
function generateGenericVocabulary(theme) {
    return {
        category1: {
            name: '核心角色与设施',
            words: [
                { pinyin: 'rén', chinese: '人' },
                { pinyin: 'dì fāng', chinese: '地方' }
            ]
        },
        category2: {
            name: '常见物品/工具',
            words: [
                { pinyin: 'dōng xi', chinese: '东西' },
                { pinyin: 'gōng jù', chinese: '工具' }
            ]
        },
        category3: {
            name: '环境与装饰',
            words: [
                { pinyin: 'huán jìng', chinese: '环境' }
            ]
        },
        _isGeneric: true,
        _warning: `主题"${theme}"暂无预设词汇，请手动补充或选择其他主题`
    };
}

/**
 * 将词汇格式化为提示词所需的文本格式
 * @param {Object} vocabulary - 词汇对象
 * @returns {string} 格式化后的文本
 */
export function formatVocabularyForPrompt(vocabulary) {
    let formatted = '';

    if (vocabulary.category1) {
        formatted += `**1. ${vocabulary.category1.name}:**\n`;
        formatted += vocabulary.category1.words
            .map(w => `${w.pinyin} ${w.chinese}`)
            .join(', ');
        formatted += '\n\n';
    }

    if (vocabulary.category2) {
        formatted += `**2. ${vocabulary.category2.name}:**\n`;
        formatted += vocabulary.category2.words
            .map(w => `${w.pinyin} ${w.chinese}`)
            .join(', ');
        formatted += '\n\n';
    }

    if (vocabulary.category3) {
        formatted += `**3. ${vocabulary.category3.name}:**\n`;
        formatted += vocabulary.category3.words
            .map(w => `${w.pinyin} ${w.chinese}`)
            .join(', ');
    }

    return formatted;
}
