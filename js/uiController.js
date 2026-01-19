/**
 * UI 控制器
 * 管理所有 DOM 交互和 UI 状态切换
 */

export class UIController {
    constructor() {
        this.elements = {
            // 区域
            inputSection: document.getElementById('input-section'),
            progressSection: document.getElementById('progress-section'),
            resultSection: document.getElementById('result-section'),
            errorSection: document.getElementById('error-section'),

            // 表单输入
            apiKeyInput: document.getElementById('api-key'),
            themeInput: document.getElementById('theme'),
            titleInput: document.getElementById('title'),
            aspectRatioSelect: document.getElementById('aspect-ratio'),
            resolutionSelect: document.getElementById('resolution'),
            outputFormatSelect: document.getElementById('output-format'),

            // 按钮
            generateBtn: document.getElementById('generate-btn'),
            previewPromptBtn: document.getElementById('preview-prompt-btn'),
            downloadBtn: document.getElementById('download-btn'),
            resetBtn: document.getElementById('reset-btn'),
            retryBtn: document.getElementById('retry-btn'),

            // 进度元素
            progressFill: document.getElementById('progress-fill'),
            progressText: document.getElementById('progress-text'),

            // 结果元素
            resultContainer: document.getElementById('result-container'),
            errorMessage: document.getElementById('error-message'),

            // 模态框元素
            promptModal: document.getElementById('prompt-modal'),
            promptPreview: document.getElementById('prompt-preview'),
            modalClose: document.querySelector('.close')
        };

        this.currentState = 'input'; // input | generating | success | error
    }

    /**
     * 设置 UI 状态
     * @param {string} state - 状态（input | generating | success | error）
     */
    setState(state) {
        this.currentState = state;

        // 隐藏所有可选区域
        this.elements.progressSection.classList.add('hidden');
        this.elements.resultSection.classList.add('hidden');
        this.elements.errorSection.classList.add('hidden');

        // 根据状态显示对应区域
        switch (state) {
            case 'input':
                // Input Section 始终显示
                this.elements.generateBtn.disabled = false;
                break;
            case 'generating':
                this.elements.progressSection.classList.remove('hidden');
                this.elements.generateBtn.disabled = true;
                break;
            case 'success':
                this.elements.resultSection.classList.remove('hidden');
                this.elements.generateBtn.disabled = false;
                break;
            case 'error':
                this.elements.errorSection.classList.remove('hidden');
                this.elements.generateBtn.disabled = false;
                break;
        }
    }

    /**
     * 更新进度条和文字
     * @param {Object} params
     * @param {number} params.progress - 进度百分比（0-100）
     * @param {string} params.message - 进度消息
     */
    updateProgress({ progress = 0, message = '' }) {
        this.elements.progressFill.style.width = `${progress}%`;
        this.elements.progressText.textContent = message;
    }

    /**
     * 显示生成的图片
     * @param {string} imageUrl - 图片 URL
     */
    displayResult(imageUrl) {
        this.elements.resultContainer.innerHTML = `
            <div class="result-image-container">
                <img src="${imageUrl}" alt="生成的儿童识字小报" class="result-image">
            </div>
        `;
        this.setState('success');
    }

    /**
     * 显示错误信息
     * @param {string} errorMessage - 错误消息
     */
    displayError(errorMessage) {
        this.elements.errorMessage.textContent = errorMessage;
        this.setState('error');
    }

    /**
     * 获取表单所有输入值
     * @returns {Object} 表单值
     */
    getFormValues() {
        return {
            apiKey: this.elements.apiKeyInput.value.trim(),
            theme: this.elements.themeInput.value.trim(),
            title: this.elements.titleInput.value.trim(),
            aspectRatio: this.elements.aspectRatioSelect.value,
            resolution: this.elements.resolutionSelect.value,
            outputFormat: this.elements.outputFormatSelect.value
        };
    }

    /**
     * 重置表单到初始状态
     */
    resetForm() {
        this.elements.themeInput.value = '';
        this.elements.titleInput.value = '';
        this.elements.aspectRatioSelect.value = '2:3';
        this.elements.resolutionSelect.value = '4K';
        this.elements.outputFormatSelect.value = 'png';
        this.setState('input');
    }

    /**
     * 显示提示词预览模态框
     * @param {string} promptText - 提示词文本
     */
    showPromptPreview(promptText) {
        this.elements.promptPreview.textContent = promptText;
        this.elements.promptModal.classList.remove('hidden');
    }

    /**
     * 隐藏提示词预览模态框
     */
    hidePromptPreview() {
        this.elements.promptModal.classList.add('hidden');
    }

    /**
     * 下载图片到本地
     * @param {string} imageUrl - 图片 URL
     * @param {string} filename - 文件名
     */
    async downloadImage(imageUrl, filename) {
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = filename || '儿童识字小报.png';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('下载错误:', error);
            alert('下载失败，请右键保存图片');
        }
    }

    /**
     * 验证表单输入
     * @returns {Object} { valid: boolean, errors: string[], values: Object }
     */
    validateForm() {
        const values = this.getFormValues();
        const errors = [];

        if (!values.apiKey) {
            errors.push('请输入 API Key');
        }

        if (!values.theme) {
            errors.push('请输入主题/场景');
        }

        if (!values.title) {
            errors.push('请输入小报标题');
        }

        return {
            valid: errors.length === 0,
            errors,
            values
        };
    }

    /**
     * 显示验证错误
     * @param {string[]} errors - 错误列表
     */
    showValidationErrors(errors) {
        const errorText = errors.join('\n');
        alert(errorText);
    }
}
