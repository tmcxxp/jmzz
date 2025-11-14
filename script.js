// script.js

// 获取URL参数
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// 产品数据
const products = {
    'bearing': {
        title: '精密轴承',
        subtitle: '高精度、长寿命的工业轴承解决方案',
        breadcrumb: '精密轴承'
    },
    'gear': {
        title: '定制齿轮',
        subtitle: '根据客户需求定制的各类齿轮解决方案',
        breadcrumb: '定制齿轮'
    },
    'hydraulic': {
        title: '液压组件',
        subtitle: '高性能、高可靠性的液压系统解决方案',
        breadcrumb: '液压组件'
    },
    'transmission': {
        title: '传动部件',
        subtitle: '高效可靠的动力传输解决方案',
        breadcrumb: '传动部件'
    }
};

// 切换到指定标签页
function switchToTab(tabId) {
    // 移除所有标签按钮的active类
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 隐藏所有标签内容
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // 激活对应的标签按钮和内容
    const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    const activeContent = document.getElementById(tabId);
    
    if (activeBtn && activeContent) {
        activeBtn.classList.add('active');
        activeContent.classList.add('active');
    }
}

// 图片切换功能
function initImageGallery() {
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.addEventListener('click', function() {
            const container = this.closest('.thumbnail-container');
            const mainImage = container.previousElementSibling;
            
            // 更新主图片
            const imageUrl = this.getAttribute('data-image');
            mainImage.style.backgroundImage = `url('${imageUrl}')`;
            
            // 更新缩略图active状态
            container.querySelectorAll('.thumbnail').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

// 移动端菜单切换
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            document.querySelector('.nav-links').classList.toggle('active');
        });
    }
}

// 标签页切换初始化
function initTabs() {
    document.querySelectorAll('.tab-btn').forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchToTab(tabId);
        });
    });
}

// 平滑滚动（用于首页）
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // 关闭移动端菜单
                const navLinks = document.querySelector('.nav-links');
                if (navLinks) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });
}

// 产品详情页初始化
function initProductPage() {
    const productId = getUrlParameter('product');
    const product = products[productId];
    
    if (product) {
        // 更新页面标题和描述
        document.getElementById('product-title').textContent = product.title;
        document.getElementById('product-subtitle').textContent = product.subtitle;
        document.getElementById('breadcrumb-product').textContent = product.breadcrumb;
        document.title = `${product.title} - 精密制造`;
        
        // 切换到对应的标签页
        switchToTab(productId);
    } else {
        // 默认显示第一个标签页
        switchToTab('bearing');
    }
    
    // 初始化标签页功能
    initTabs();
    
    // 初始化图片画廊
    initImageGallery();
}

// 首页初始化
function initHomePage() {
    initSmoothScroll();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 页面加载完成');
    
    // 1. 首先加载文档配置（等待完成）
    await loadProductDocs();
    //loadProductDocs();
    console.log('✅ 文档配置加载完成');
    
    // 2. 初始化通用功能
    initMobileMenu();
    
    // 根据页面类型初始化特定功能
    if (document.querySelector('.product-tabs')) {
        // 产品详情页
        initProductPage();
    } else if (document.querySelector('.hero')) {
        // 首页
        initHomePage();
    }
    
    // 初始化图片画廊（如果存在）
    if (document.querySelector('.thumbnail-container')) {
        initImageGallery();
    }
	
	// 初始化下载弹窗
    if (document.querySelector('.download-trigger')) {
        initDownloadModal();
    }

    console.log('✅ 所有功能初始化完成');

});

let productDocs = {}; // 改为变量，而不是常量

// 从 JSON 文件加载文档配置
async function loadProductDocs() {
    try {
		//debugger;
        console.log('📁 正在加载文档配置...');
        const response = await fetch('./config/docs-config.json');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        productDocs = await response.json();
        console.log('✅ 文档配置加载成功:', productDocs);
    } catch (error) {
        console.error('❌ 加载文档配置失败:', error);
        // 使用默认数据作为后备
        //productDocs = getDefaultProductDocs();
    }
}


// 全局变量保存当前产品
let currentProduct = 'bearing';


// 弹窗下载功能
function initDownloadModal() {
	console.log('🔄 开始初始化下载弹窗...');
    const modal = document.getElementById('downloadModal');
    const closeBtn = document.querySelector('.close');
    const downloadTriggers = document.querySelectorAll('.download-trigger');
    const downloadAllBtn = document.getElementById('downloadAllBtn');
    const downloadAllInfo = document.getElementById('downloadAllInfo');
    
    let currentProduct = 'bearing';

    // 打开弹窗
    downloadTriggers.forEach(btn => {
        btn.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            currentProduct = product;
            openDownloadModal(product);
        });
    });

    // 下载全部功能
    downloadAllBtn.addEventListener('click', function() {
        downloadAllDocuments(currentProduct);
    });

    // 关闭弹窗
    closeBtn.addEventListener('click', closeDownloadModal);
    
    // 点击外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeDownloadModal();
        }
    });

    // ESC键关闭
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeDownloadModal();
        }
    });

    // 单个文档下载
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('download-file')) {
            const docItem = event.target.closest('.doc-item');
            const filename = docItem.getAttribute('data-file');
            const product = event.target.getAttribute('data-product');
            
            downloadFile(filename, product);
        }
    });

    function openDownloadModal(product) {
        console.log('打开下载弹窗，产品:', product);
        currentProduct = product;
        
        const productData = productDocs[product];
        if (!productData) {
            console.error('找不到产品数据:', product);
            return;
        }

        document.getElementById('modalTitle').textContent = productData.title;
        
        const docCount = productData.docs.length;
        downloadAllInfo.textContent = `共 ${docCount} 个文档`;
        
        const docList = document.querySelector('.doc-list');
        docList.innerHTML = productData.docs.map(doc => `
            <div class="doc-item" data-file="${doc.name}">
                <span class="doc-icon">📄</span>
                <div class="doc-info">
                    <h4>${doc.title}</h4>
                    <p>${doc.description}</p>
                </div>
                <button class="btn btn-sm download-file" data-product="${product}">下载</button>
            </div>
        `).join('');

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closeDownloadModal() {
        const modal = document.getElementById('downloadModal');
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    // 下载全部文档功能
    async function downloadAllDocuments(product) {
        const productData = productDocs[product];
        if (!productData || !productData.docs.length) {
            showDownloadStatus('没有可下载的文档', 'error');
            return;
        }

        const docs = productData.docs;
        const total = docs.length;
        let completed = 0;
        
        downloadAllBtn.disabled = true;
        downloadAllBtn.innerHTML = '⏳ 下载中...';
        
        const progressBar = document.createElement('div');
        progressBar.className = 'download-progress';
        progressBar.innerHTML = '<div class="download-progress-bar"></div>';
        downloadAllInfo.parentNode.insertBefore(progressBar, downloadAllInfo.nextSibling);
        
        showDownloadStatus(`开始下载 ${total} 个文档，请注意浏览器禁止下载多个文件时，应解除限制！`, 'info');

        try {
            for (let i = 0; i < docs.length; i++) {
                const doc = docs[i];
                
                completed++;
                const progress = (completed / total) * 100;
                progressBar.querySelector('.download-progress-bar').style.width = `${progress}%`;
                
                showDownloadStatus(`正在下载 (${completed}/${total}): ${doc.title}`, 'info');
                
                // 使用修复后的下载函数
                await downloadSingleFile(doc.name, product);
                
                await new Promise(resolve => setTimeout(resolve, 500));
            }
            
            showDownloadStatus(`✅ 全部 ${total} 个文档下载完成！`, 'success');
            
        } catch (error) {
            console.error('下载全部文档失败:', error);
            showDownloadStatus('❌ 下载过程中出现错误', 'error');
        } finally {
            downloadAllBtn.disabled = false;
            downloadAllBtn.innerHTML = '📥 下载全部文档';
            
            setTimeout(() => {
                if (progressBar.parentNode) {
                    progressBar.parentNode.removeChild(progressBar);
                }
            }, 3000);
        }
    }

    // 修复后的下载单个文件函数
    function downloadSingleFile(filename, product) {
        return new Promise((resolve, reject) => {
            try {
                let filePath;
                if (product) {
                    filePath = `./docs/${product}/${filename}`;
                } else {
                    filePath = `./docs/${filename}`;
                }
                
                console.log('下载文件:', filePath);
                
                const link = document.createElement('a');
                link.href = filePath;
                link.download = filename;
                link.style.display = 'none';
                
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // 简化处理：直接假设成功
                setTimeout(() => {
                    console.log('文件下载完成:', filename);
                    resolve();
                }, 500);
                
            } catch (error) {
                reject(error);
            }
        });
    }

    // 显示下载状态
    function showDownloadStatus(message, type = 'info') {
        const existingStatus = document.querySelector('.download-status');
        if (existingStatus) {
            existingStatus.remove();
        }
        
        const statusEl = document.createElement('div');
        statusEl.className = `download-status ${type}`;
        statusEl.textContent = message;
        
        const docList = document.querySelector('.doc-list');
        docList.parentNode.insertBefore(statusEl, docList);
        
        setTimeout(() => {
            if (statusEl.parentNode) {
                statusEl.remove();
            }
        }, 5000);
    }
}

// 文件下载功能
function downloadFile(filename, product = null) {
	
	console.log('downloadFile:', product);
	
	// 构建文件路径 - 添加产品子目录
    let filePath;
    if (product) {
        filePath = `./docs/${product}/${filename}`;  // 添加产品子目录
    } else {
        filePath = `./docs/${filename}`;  // 默认路径
    }
    
    console.log('下载路径:', filePath); // 调试用
    
    // 创建隐藏的下载链接
    const link = document.createElement('a');
    link.href = filePath;
    link.download = filename;
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // 下载提示
    console.log('正在下载:', filePath); // 调试用

    showDownloadToast(`正在下载: ${filename}`);
}

// 下载提示
function showDownloadToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        z-index: 10001;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// 英雄区域视频初始化
function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    const videoLoading = document.getElementById('videoLoading');
    
    if (!video) {
        console.log('❌ 未找到英雄区域视频');
        return;
    }
    
    console.log('🎥 初始化英雄区域视频');
    
    // 视频加载事件
    video.addEventListener('loadeddata', function() {
        console.log('✅ 视频数据加载完成');
        if (videoLoading) {
            videoLoading.style.display = 'none';
        }
    });
    
    video.addEventListener('canplay', function() {
        console.log('✅ 视频可以播放');
        video.style.opacity = '1';
    });
    
    video.addEventListener('waiting', function() {
        console.log('⏳ 视频缓冲中');
        if (videoLoading) {
            videoLoading.style.display = 'block';
        }
    });
    
    video.addEventListener('playing', function() {
        console.log('▶️ 视频开始播放');
        if (videoLoading) {
            videoLoading.style.display = 'none';
        }
    });
    
    // 错误处理
    video.addEventListener('error', function(e) {
        console.error('❌ 视频加载错误:', e);
        if (videoLoading) {
            videoLoading.innerHTML = '❌ 视频加载失败，显示备用背景';
        }
        
        // 3秒后隐藏加载提示
        setTimeout(() => {
            if (videoLoading) {
                videoLoading.style.display = 'none';
            }
        }, 3000);
    });
    
    // 自动播放处理（应对浏览器策略）
    const playPromise = video.play();
    
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log('⚠️ 自动播放被阻止:', error);
            // 显示播放按钮让用户手动触发
            showVideoPlayButton();
        });
    }
    
    // 滚动时暂停视频以节省资源
    let isScrolling;
    window.addEventListener('scroll', function() {
        if (!video.paused) {
            video.style.opacity = '0.7';
        }
        
        clearTimeout(isScrolling);
        isScrolling = setTimeout(function() {
            if (!video.paused) {
                video.style.opacity = '1';
            }
        }, 100);
    });
}

// 显示播放按钮（当自动播放被阻止时）
function showVideoPlayButton() {
    const playButton = document.createElement('button');
    playButton.innerHTML = '▶ 播放视频背景';
    playButton.className = 'video-play-button';
    playButton.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 255, 255, 0.9);
        color: #00529b;
        border: none;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        z-index: 4;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    playButton.addEventListener('mouseenter', function() {
        this.style.background = 'white';
        this.style.transform = 'translate(-50%, -50%) scale(1.05)';
    });
    
    playButton.addEventListener('mouseleave', function() {
        this.style.background = 'rgba(255, 255, 255, 0.9)';
        this.style.transform = 'translate(-50%, -50%) scale(1)';
    });
    
    playButton.addEventListener('click', function() {
        const video = document.getElementById('heroVideo');
        video.play().catch(e => console.error('播放失败:', e));
        this.style.display = 'none';
    });
    
    const videoBackground = document.querySelector('.video-background');
    if (videoBackground) {
        videoBackground.appendChild(playButton);
    }
}

// 增强文字交互效果
function initHeroTextEffects() {
    const heroContent = document.querySelector('.hero-content');
    const video = document.getElementById('heroVideo');
    
    if (!heroContent || !video) return;
    
    // 鼠标移动视差效果
    heroContent.addEventListener('mousemove', function(e) {
        const { left, top, width, height } = this.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        
        const title = this.querySelector('h1');
        const text = this.querySelector('p');
        
        // 轻微的视差效果
        title.style.transform = `translateX(${x * 10}px) translateY(${y * 5}px)`;
        text.style.transform = `translateX(${x * 5}px) translateY(${y * 3}px)`;
    });
    
    heroContent.addEventListener('mouseleave', function() {
        const title = this.querySelector('h1');
        const text = this.querySelector('p');
        
        title.style.transform = 'translateX(0) translateY(0)';
        text.style.transform = 'translateX(0) translateY(0)';
    });
    
    // 滚动时文字透明度变化
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        heroContent.style.transform = `translateY(${rate}px)`;
        heroContent.style.opacity = 1 - scrolled / 500;
    });
}

// 在首页初始化中添加
function initHomePage() {
    initSmoothScroll();
    initHeroVideo();
    initHeroTextEffects(); // 新增文字效果
    console.log('✅ 英雄区域文字效果初始化完成');
}
