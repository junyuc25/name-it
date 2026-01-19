/**
 * 配置文件
 * 包含 API 配置、默认设置、轮询配置和 LocalStorage 键名
 */

// API 配置
export const API_CONFIG = {
    BASE_URL: 'https://api.kie.ai/api/v1/jobs',
    CREATE_TASK_ENDPOINT: '/createTask',
    QUERY_TASK_ENDPOINT: '/recordInfo',
    MODEL_NAME: 'nano-banana-pro'
};

// 默认设置
export const DEFAULT_SETTINGS = {
    aspectRatio: '2:3',        // A4 竖版推荐
    resolution: '4K',          // 高质量
    outputFormat: 'png'        // PNG 格式
};

// 轮询配置
export const POLLING_CONFIG = {
    INTERVAL_MS: 3000,         // 每 3 秒轮询一次
    MAX_ATTEMPTS: 100,         // 最多 100 次（5 分钟）
    TIMEOUT_MS: 300000         // 5 分钟总超时
};

// LocalStorage 键名
export const STORAGE_KEYS = {
    API_KEY: 'literacy_poster_api_key',
    LAST_THEME: 'literacy_poster_last_theme',
    LAST_TITLE: 'literacy_poster_last_title'
};
