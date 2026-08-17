
/* ============================================
   贝丝线缆 — 交互脚本
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ---------- 导航栏滚动效果 ----------
    var navbar = document.getElementById('navbar');
    var backToTop = document.getElementById('backToTop');

    function handleScroll() {
        var scrollY = window.scrollY || window.pageYOffset;

        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        updateActiveNav();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ---------- 回到顶部 ----------
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---------- 移动端菜单 ----------
    var hamburger = document.getElementById('hamburger');
    var navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // 点击导航链接后关闭菜单
    var navLinks = navMenu.querySelectorAll('.nav-link');
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // ---------- 导航高亮跟随滚动 ----------
    function updateActiveNav() {
        var sections = document.querySelectorAll('section[id]');
        var allNavLinks = document.querySelectorAll('.nav-link');
        var current = '';
        var scrollPos = window.scrollY || window.pageYOffset;

        for (var i = 0; i < sections.length; i++) {
            var sectionTop = sections[i].offsetTop - 120;
            if (scrollPos >= sectionTop) {
                current = sections[i].getAttribute('id');
            }
        }

        for (var j = 0; j < allNavLinks.length; j++) {
            allNavLinks[j].classList.remove('active');
            if (allNavLinks[j].getAttribute('href') === '#' + current) {
                allNavLinks[j].classList.add('active');
            }
        }
    }

    // ---------- 滚动进入动画 ----------
    var animatedElements = document.querySelectorAll(
        '.factory-main-player, .factory-thumb-card, .product-card, .app-card, .advantage-card, .stat-item, .contact-item, .wechat-qr'
    );

    for (var k = 0; k < animatedElements.length; k++) {
        animatedElements[k].classList.add('fade-in');
    }

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            for (var e = 0; e < entries.length; e++) {
                if (entries[e].isIntersecting) {
                    entries[e].target.classList.add('visible');
                    observer.unobserve(entries[e].target);
                }
            }
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        for (var m = 0; m < animatedElements.length; m++) {
            observer.observe(animatedElements[m]);
        }
    } else {
        // 降级处理：直接显示
        for (var n = 0; n < animatedElements.length; n++) {
            animatedElements[n].classList.add('visible');
        }
    }

    // ---------- 数字递增动画 ----------
    var statNumbers = document.querySelectorAll('.stat-number[data-target]');
    var statsAnimated = false;

    function animateCounters() {
        for (var s = 0; s < statNumbers.length; s++) {
            (function (el) {
                var target = parseInt(el.getAttribute('data-target'), 10);
                var duration = 1500;
                var startTime = null;

                function step(timestamp) {
                    if (!startTime) startTime = timestamp;
                    var progress = Math.min((timestamp - startTime) / duration, 1);
                    // easeOutCubic
                    var eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(eased * target);
                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        el.textContent = target;
                    }
                }

                requestAnimationFrame(step);
            })(statNumbers[s]);
        }
    }

    if ('IntersectionObserver' in window) {
        var statsObserver = new IntersectionObserver(function (entries) {
            for (var e = 0; e < entries.length; e++) {
                if (entries[e].isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    animateCounters();
                }
            }
        }, { threshold: 0.3 });

        var aboutStats = document.querySelector('.about-stats');
        if (aboutStats) {
            statsObserver.observe(aboutStats);
        }
    }

    // ---------- 主视频播放按钮 ----------
    var factoryMainVideo = document.getElementById('factoryMainVideo');
    var factoryMainPlay = document.getElementById('factoryMainPlay');

    if (factoryMainVideo && factoryMainPlay) {
        factoryMainPlay.addEventListener('click', function() {
            factoryMainVideo.play().catch(function(err) {
                console.log('视频播放失败:', err);
            });
        });

        // 播放时隐藏按钮，暂停或结束时显示按钮
        factoryMainVideo.addEventListener('play', function() {
            factoryMainPlay.classList.add('hidden');
        });
        factoryMainVideo.addEventListener('pause', function() {
            factoryMainPlay.classList.remove('hidden');
        });
        factoryMainVideo.addEventListener('ended', function() {
            factoryMainPlay.classList.remove('hidden');
        });
    }

    // ---------- 工厂图片查看模态框 ----------
    var factoryModal = document.getElementById('factoryModal');
    var factoryModalOverlay = document.getElementById('factoryModalOverlay');
    var factoryModalClose = document.getElementById('factoryModalClose');
    var factoryModalImage = document.getElementById('factoryModalImage');
    var factoryModalTitle = document.getElementById('factoryModalTitle');
    var thumbCards = document.querySelectorAll('.factory-thumb-card');

    function openFactoryModal(imgSrc, title) {
        if (!factoryModal || !imgSrc) return;
        factoryModalImage.src = imgSrc;
        factoryModalTitle.textContent = title || '';
        factoryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeFactoryModal() {
        if (!factoryModal) return;
        factoryModal.classList.remove('active');
        document.body.style.overflow = '';
        if (factoryModalImage) {
            factoryModalImage.removeAttribute('src');
        }
    }

    // 点击缩略图卡片打开对应工艺大图
    for (var i = 0; i < thumbCards.length; i++) {
        thumbCards[i].addEventListener('click', function() {
            var imgSrc = this.getAttribute('data-image');
            var title = this.getAttribute('data-title') || '';
            openFactoryModal(imgSrc, title);
        });
    }

    // 关闭模态框
    if (factoryModalClose) {
        factoryModalClose.addEventListener('click', closeFactoryModal);
    }
    if (factoryModalOverlay) {
        factoryModalOverlay.addEventListener('click', closeFactoryModal);
    }

    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && factoryModal && factoryModal.classList.contains('active')) {
            closeFactoryModal();
        }
    });

    // ---------- 微信二维码弹窗（新增） ----------
    var wechatModal = document.getElementById('wechatModal');
    var wechatModalOverlay = document.getElementById('wechatModalOverlay');
    var wechatModalClose = document.getElementById('wechatModalClose');
    var wechatTriggers = document.querySelectorAll('.wechat-trigger');
    var wechatModalCopy = document.getElementById('wechatModalCopy');
    var copyWechatBtn = document.getElementById('copyWechatBtn');

    function openWechatModal() {
        if (!wechatModal) return;
        wechatModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeWechatModal() {
        if (!wechatModal) return;
        wechatModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // 所有 .wechat-trigger（悬浮按钮、工厂实况按钮、产品钩子）打开弹窗
    for (var w = 0; w < wechatTriggers.length; w++) {
        wechatTriggers[w].addEventListener('click', openWechatModal);
    }
    if (wechatModalClose) {
        wechatModalClose.addEventListener('click', closeWechatModal);
    }
    if (wechatModalOverlay) {
        wechatModalOverlay.addEventListener('click', closeWechatModal);
    }
    // 与工厂模态框共用 ESC 逻辑
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && wechatModal && wechatModal.classList.contains('active')) {
            closeWechatModal();
        }
    });

    // ---------- 复制微信号（新增） ----------
    var wechatIdText = 'BS-XiaoTang';

    function copyWechatId(btnEl) {
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
            showNotification('请长按复制微信号：' + wechatIdText, 'success');
            return;
        }
        navigator.clipboard.writeText(wechatIdText).then(function() {
            var originText = btnEl.textContent;
            btnEl.textContent = '已复制';
            btnEl.disabled = true;
            setTimeout(function() {
                btnEl.textContent = originText;
                btnEl.disabled = false;
            }, 1600);
            showNotification('微信号已复制，打开微信添加好友即可', 'success');
        }).catch(function() {
            showNotification('复制失败，请长按手动复制：' + wechatIdText, 'success');
        });
    }

    if (wechatModalCopy) {
        wechatModalCopy.addEventListener('click', function() {
            copyWechatId(this);
        });
    }
    if (copyWechatBtn) {
        copyWechatBtn.addEventListener('click', function() {
            copyWechatId(this);
        });
    }

    // ---------- 平滑滚动（兼容锚点偏移） ----------
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var a = 0; a < anchors.length; a++) {
        anchors[a].addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.length <= 1) return;
            var targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                var navHeight = navbar.offsetHeight;
                var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    }

    // ---------- 询价表单处理（已移除，改为微信二维码） ----------

    // ---------- 通知提示组件 ----------
    function showNotification(msg, type) {
        var existing = document.querySelector('.notification');
        if (existing) existing.remove();

        var notification = document.createElement('div');
        notification.className = 'notification notification-' + type;
        notification.textContent = msg;

        var baseStyles = {
            position: 'fixed',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%) translateY(-20px)',
            padding: '14px 32px',
            borderRadius: '8px',
            fontSize: '0.95rem',
            fontWeight: '600',
            zIndex: '9999',
            opacity: '0',
            transition: 'all 0.35s ease',
            boxShadow: '0 6px 24px rgba(0,0,0,0.15)',
            maxWidth: '90vw',
            textAlign: 'center'
        };

        if (type === 'success') {
            baseStyles.background = '#ECFDF5';
            baseStyles.color = '#065F46';
            baseStyles.border = '1px solid #A7F3D0';
        } else {
            baseStyles.background = '#FEF2F2';
            baseStyles.color = '#991B1B';
            baseStyles.border = '1px solid #FECACA';
        }

        for (var prop in baseStyles) {
            notification.style[prop] = baseStyles[prop];
        }

        document.body.appendChild(notification);

        requestAnimationFrame(function () {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(-50%) translateY(0)';
        });

        setTimeout(function () {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(-20px)';
            setTimeout(function () {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 350);
        }, 3000);
    }

});
