/**
 * Nano Banana Pro API 客户端
 * 处理任务创建、状态查询和轮询逻辑
 */

import { API_CONFIG, POLLING_CONFIG } from './config.js';

/**
 * Nano Banana Pro API 客户端类
 */
export class NanoBananaProClient {
    /**
     * 构造函数
     * @param {string} apiKey - API Key
     */
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = API_CONFIG.BASE_URL;
    }

    /**
     * 创建图像生成任务
     * @param {Object} params
     * @param {string} params.prompt - 生成提示词
     * @param {string} params.aspectRatio - 纵横比（默认：2:3）
     * @param {string} params.resolution - 分辨率（默认：4K）
     * @param {string} params.outputFormat - 输出格式（默认：png）
     * @returns {Promise<string>} 任务 ID
     */
    async createTask({ prompt, aspectRatio = '2:3', resolution = '4K', outputFormat = 'png' }) {
        const url = `${this.baseUrl}${API_CONFIG.CREATE_TASK_ENDPOINT}`;

        const requestBody = {
            model: API_CONFIG.MODEL_NAME,
            input: {
                prompt,
                image_input: [],
                aspect_ratio: aspectRatio,
                resolution,
                output_format: outputFormat
            }
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify(requestBody)
            });

            const data = await response.json();

            if (data.code === 200 && data.data && data.data.taskId) {
                return data.data.taskId;
            } else {
                throw new Error(data.msg || '创建任务失败');
            }
        } catch (error) {
            console.error('创建任务错误:', error);
            throw new Error(`创建任务失败: ${error.message}`);
        }
    }

    /**
     * 查询任务状态
     * @param {string} taskId - 任务 ID
     * @returns {Promise<Object>} 任务状态和结果
     */
    async queryTaskStatus(taskId) {
        const url = `${this.baseUrl}${API_CONFIG.QUERY_TASK_ENDPOINT}?taskId=${taskId}`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            const data = await response.json();

            if (data.code === 200 && data.data) {
                return {
                    state: data.data.state,
                    resultJson: data.data.resultJson,
                    failCode: data.data.failCode,
                    failMsg: data.data.failMsg,
                    costTime: data.data.costTime,
                    completeTime: data.data.completeTime
                };
            } else {
                throw new Error(data.msg || '查询任务状态失败');
            }
        } catch (error) {
            console.error('查询任务错误:', error);
            throw new Error(`查询任务状态失败: ${error.message}`);
        }
    }

    /**
     * 轮询任务直到完成或超时
     * @param {string} taskId - 任务 ID
     * @param {Function} onProgress - 进度回调函数
     * @returns {Promise<Object>} 最终结果
     */
    async pollTaskUntilComplete(taskId, onProgress) {
        let attempts = 0;
        const maxAttempts = POLLING_CONFIG.MAX_ATTEMPTS;
        const intervalMs = POLLING_CONFIG.INTERVAL_MS;

        return new Promise((resolve, reject) => {
            const pollInterval = setInterval(async () => {
                attempts++;

                try {
                    const status = await this.queryTaskStatus(taskId);

                    // 更新进度
                    if (onProgress) {
                        onProgress({
                            attempts,
                            maxAttempts,
                            state: status.state,
                            progress: Math.min((attempts / maxAttempts) * 100, 95)
                        });
                    }

                    // 检查任务状态
                    if (status.state === 'success') {
                        clearInterval(pollInterval);

                        // 解析结果 JSON
                        const result = JSON.parse(status.resultJson);
                        resolve({
                            success: true,
                            imageUrls: result.resultUrls || [],
                            costTime: status.costTime
                        });
                    } else if (status.state === 'fail') {
                        clearInterval(pollInterval);
                        reject(new Error(`任务失败: ${status.failMsg || status.failCode || '未知错误'}`));
                    } else if (attempts >= maxAttempts) {
                        clearInterval(pollInterval);
                        reject(new Error('任务超时，请稍后重试'));
                    }
                    // 状态为 'waiting' 时继续轮询
                } catch (error) {
                    clearInterval(pollInterval);
                    reject(error);
                }
            }, intervalMs);
        });
    }

    /**
     * 完整的图像生成工作流：创建任务 + 轮询结果
     * @param {Object} params - 与 createTask 相同的参数
     * @param {Function} onProgress - 进度回调函数
     * @returns {Promise<Object>} 最终结果（包含图片 URLs）
     */
    async generateImage(params, onProgress) {
        // 步骤 1：创建任务
        if (onProgress) {
            onProgress({ stage: 'creating', message: '正在创建任务...' });
        }

        const taskId = await this.createTask(params);

        // 步骤 2：轮询获取结果
        if (onProgress) {
            onProgress({ stage: 'polling', message: '任务已创建，正在生成图片...', taskId });
        }

        const result = await this.pollTaskUntilComplete(taskId, onProgress);

        return result;
    }
}

/**
 * 验证 API Key 格式
 * @param {string} apiKey - API Key
 * @returns {boolean} 是否有效
 */
export function validateApiKey(apiKey) {
    // 基本验证：非空且长度 > 10
    return apiKey && typeof apiKey === 'string' && apiKey.trim().length > 10;
}
