/**
 * 主应用程序
 * 协调所有模块，处理用户交互
 */

import { UIController } from './uiController.js';
import { NanoBananaProClient, validateApiKey } from './apiClient.js';
import { generatePrompt, validatePromptParams } from './promptGenerator.js';
import { STORAGE_KEYS } from './config.js';

/**
 * 儿童识字小报生成器主应用类
 */
class LiteracyPosterApp {
    constructor() {
        this.ui = new UIController();
        this.apiClient = null;
        this.currentImageUrl = null;

        this.init();
    }

    /**
     * 初始化应用
     */
    init() {
        // 加载保存的 API Key
        this.loadSavedApiKey();

        // 绑定事件监听器
        this.attachEventListeners();

        // 设置初始状态
        this.ui.setState('input');
    }

    /**
     * 从 localStorage 加载保存的 API Key
     */
    loadSavedApiKey() {
        const savedApiKey = localStorage.getItem(STORAGE_KEYS.API_KEY);
        if (savedApiKey) {
            this.ui.elements.apiKeyInput.value = savedApiKey;
        }
    }

    /**
     * 保存 API Key 到 localStorage
     * @param {string} apiKey - API Key
     */
    saveApiKey(apiKey) {
        localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
    }

    /**
     * 绑定所有事件监听器
     */
    attachEventListeners() {
        // 生成按钮
        this.ui.elements.generateBtn.addEventListener('click', () => {
            this.handleGenerate();
        });

        // 预览提示词按钮
        this.ui.elements.previewPromptBtn.addEventListener('click', () => {
            this.handlePreviewPrompt();
        });

        // 下载按钮
        this.ui.elements.downloadBtn.addEventListener('click', () => {
            this.handleDownload();
        });

        // 重置按钮
        this.ui.elements.resetBtn.addEventListener('click', () => {
            this.handleReset();
        });

        // 重试按钮
        this.ui.elements.retryBtn.addEventListener('click', () => {
            this.handleGenerate();
        });

        // 模态框关闭按钮
        this.ui.elements.modalClose.addEventListener('click', () => {
            this.ui.hidePromptPreview();
        });

        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (e.target === this.ui.elements.promptModal) {
                this.ui.hidePromptPreview();
            }
        });

        // API Key 失焦时保存
        this.ui.elements.apiKeyInput.addEventListener('blur', () => {
            const apiKey = this.ui.elements.apiKeyInput.value.trim();
            if (apiKey) {
                this.saveApiKey(apiKey);
            }
        });
    }

    /**
     * 处理生成按钮点击
     */
    async handleGenerate() {
        // 验证表单
        const validation = this.ui.validateForm();
        if (!validation.valid) {
            this.ui.showValidationErrors(validation.errors);
            return;
        }

        const { apiKey, theme, title, aspectRatio, resolution, outputFormat } = validation.values;

        // 验证 API Key
        if (!validateApiKey(apiKey)) {
            this.ui.displayError('API Key 格式不正确');
            return;
        }

        // 验证提示词参数
        const promptValidation = validatePromptParams({ theme, title });
        if (!promptValidation.valid) {
            this.ui.showValidationErrors(promptValidation.errors);
            return;
        }

        // 生成提示词
        const prompt = generatePrompt({ theme, title });

        // 初始化 API 客户端
        this.apiClient = new NanoBananaProClient(apiKey);

        // 保存 API Key
        this.saveApiKey(apiKey);

        // 开始生成
        this.ui.setState('generating');
        this.ui.updateProgress({ progress: 0, message: '正在提交任务...' });

        try {
            const result = await this.apiClient.generateImage(
                {
                    prompt,
                    aspectRatio,
                    resolution,
                    outputFormat
                },
                (progressData) => {
                    // 处理进度更新
                    if (progressData.stage === 'creating') {
                        this.ui.updateProgress({ progress: 5, message: progressData.message });
                    } else if (progressData.stage === 'polling') {
                        this.ui.updateProgress({
                            progress: progressData.progress || 10,
                            message: `正在生成... (${progressData.attempts || 0}/${progressData.maxAttempts || 0})`
                        });
                    }
                }
            );

            // 生成成功
            if (result.success && result.imageUrls && result.imageUrls.length > 0) {
                this.currentImageUrl = result.imageUrls[0];
                this.ui.updateProgress({ progress: 100, message: '生成完成！' });

                setTimeout(() => {
                    this.ui.displayResult(this.currentImageUrl);
                }, 500);
            } else {
                throw new Error('未获取到生成结果');
            }
        } catch (error) {
            console.error('生成错误:', error);
            this.ui.displayError(error.message || '生成失败，请重试');
        }
    }

    /**
     * 处理预览提示词按钮点击
     */
    handlePreviewPrompt() {
        const validation = this.ui.validateForm();

        if (!validation.values.theme || !validation.values.title) {
            alert('请先输入主题和标题');
            return;
        }

        const { theme, title } = validation.values;
        const prompt = generatePrompt({ theme, title });

        this.ui.showPromptPreview(prompt);
    }

    /**
     * 处理下载按钮点击
     */
    handleDownload() {
        if (this.currentImageUrl) {
            const { theme, title } = this.ui.getFormValues();
            const filename = `${theme}_${title.replace(/[《》]/g, '')}.png`;
            this.ui.downloadImage(this.currentImageUrl, filename);
        }
    }

    /**
     * 处理重置按钮点击
     */
    handleReset() {
        this.ui.resetForm();
        this.currentImageUrl = null;
    }
}

// 当 DOM 加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new LiteracyPosterApp();
});
