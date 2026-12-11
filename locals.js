/*******************************************************************************

    locals.js - 搭配用户脚本插件`GitHub 中文化插件`的页面匹配规则, 翻译忽略规则,
                词条库文件
    Copyright (C) 2016-2021 楼教主 (https://github.com/52cik)
    Copyright (C) 2021-当前 沙漠之子 (https://github.com/maboloshi)

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

    Home: https://github.com/maboloshi/github-chinese
*/
var I18N = {};

I18N.conf = {

    /**
     * 匹配 pathname 页面的正则
     *
     * 注册页面 /signup
     * 登录二步验证 /login/oauth
     * 登录页面 /login
     * 密码重置 /password_reset
     * 组织页面 /orgs
     * 探索页面 /explore
     * 订阅页面 /notifications/subscriptions
     * 通知页面 /notifications
     * 关注页面 /watching
     * 星标页面 /stars
     * 议题页面 /issues
     * 拉取请求 /pulls
     * 搜索页面 /search
     * 趋势页面 /trending
     * 展示页面 /showcases
     * 导入仓库 /new/import
     * ...
     */
    rePagePath: /^\/($|home|dashboard|feed|copilot|spark|signup|account_verifications|login\/oauth|login|logout|sessions?|password_reset|orgs|explore|topics|notifications\/subscriptions|notifications|watching|stars|issues|pulls|repos|search|trending|showcases|new\/(import|project)|new|import|settings\/(profile|admin|appearance|accessibility|notifications|billing|emails|security_analysis|security-log|security|auth|sessions|keys|ssh|gpg|organizations|enterprises|blocked_users|interaction_limits|code_review_limits|repositories|issue-types|issue-fields|codespaces|models|codespaces\/allow_permissions|deleted_repositories|packages|copilot|pages|replies|installations|apps\/authorizations|reminders|sponsors-log|apps|(?:personal-access-|)tokens|developers|applications\/new|applications|connections\/applications|education\/benefits|credentials)|settings|installations\/new|marketplace|apps|account\/(organizations\/new|enterprises\/new(?=\/?$)|choose|upgrade|billing\/history)|projects|redeem|discussions|collections|sponsors|sponsoring|github-copilot\/(signup|free_signup|code-review-waitlist|pro)|codespaces|developer\/register|features|security|sitemap|education|mcp)|^\/users\/[^\/]+\/(projects|packages|succession\/invitation)/,

    // 仓库路径
    rePagePathRepo: /^\/[^\/]+\/[^\/]+\/(issues|pulls|pull|tree|watchers|stargazers|new|edit|delete|upload|find|models|wiki|branches|discussions|activity|rules|releases|packages|tags|labels|milestones?|compare|commit|blob|blame|actions(\/metrics\/(usage|performance))?|runs|deployments|security|pulse|community|forks|fork|import|graphs\/(contributors|community|traffic|commit-activity|code-frequency)|network$|network\/(dependencies|dependents|updates|members)|settings\/(access|code_review_limits|interaction_limits|branches|branch_protection_rules|tag_protection|rules|actions(?:\/rules(?:\/insights)?)?|models\/access-policy|hooks|copilot\/(code_review|coding_agent|internet_access|mcp|dreaming)|suggestions|environments|codespaces|pages|security_analysis|dependabot_rules|keys|secrets|variables|installations|notifications|key_links)|settings|transfer|projects\/new|projects|pkgs|contribute|subscription|invitations|codespaces|attestations|custom-properties|reported_content|agents|tasks)/,

    // 组织路径
    rePagePathOrg: /^\/[^\/]+\/[^\/]+\/(repositories\/new|repositories|sponsoring|discussions|projects|packages|teams|new-team|people|outside-collaborators|pending_collaborators|dashboard|billing_managers\/new|invitations?|settings\/(profile|billing|roles|member_privileges|teams|import-export|blocked_users|interaction_limits|code_review_limits|moderators|repository-defaults|rules\/insights|rules|codespaces|copilot|actions\/rules\/insights|actions|hooks|discussions|packages|pages|projects|security_analysis|security|dependabot_rules|domains|secrets|variables|oauth_application_policy|installations|personal-access-token|reminders|sponsors-log|audit-log|deleted_repositories|applications\/new|applications|apps\/new|apps|publisher|policies\/repositories|custom-properties|issue-fields|sandboxes)|topics|domain\/new|audit-log\/event_settings|billing\/(history|plans)|policies\/applications)|^\/[^\/]+\/(enterprise_plan|sponsoring)/,

    // 特定页面，启用`字符数据`监测
    characterDataPage: ['repository/new', 'repository/edit', 'new', 'new/import', 'orgs/repositories/new', 'repository', 'repository/blob', 'repository/pull', 'marketplace', 'homepage', 'dashboard', 'repository/issues', 'repository/projects', 'repository/milestones', 'repository/labels', 'repository/commit', 'repository/actions', 'repository/pulls', 'repository/releases', 'repository/tags', 'copilot', 'spark', 'repository/settings/rules', 'orgs/settings/rules/insights', 'orgs/settings/actions/rules/insights', 'issues', 'pulls', 'repos', 'settings/billing', 'settings/blocked_users', 'settings/issue-fields'],

    // 特定页面，忽略突变元素规则
    ignoreMutationSelectorPage: {
        'repository/settings/codespaces': ['#days'], // GitHub 用星期摘要中的英文名称更新选择
        'page-profile': [
            'article.markdown-body', // 用户资料页 README 正文是用户内容（#759）
        ],
        'repository/new': [".cm-scroller"], // 代码编辑器
        'repository/edit': [".cm-scroller", "table"], // 代码编辑器
        'repository/pull': [
            "td.blob-code", // 代码差异 分屏/同屏
            '.js-full-logs-container', // 工作流运行日志
            'span.PRIVATE_TreeView-item-content-text', // 文件树文件夹/文件名
            'span.ActionList-item-label', // PR 文件树文件夹/文件名
            'div.commit-title', // 提交标题（经典 UI）
            'div.commit-desc', // 提交说明（经典 UI）
            'span.ws-pre-wrap', // 提交说明
            "h4[class^='Title-module__heading']", // 提交标题
            'div[class^="CommitHeader-module__commitMessageContainer"]', // PR changes 页提交消息容器
        ],
        'repository/compare': [
            "tbody", // 代码差异
            ".js-preview-body", // 新建拉取请求 - 正文编辑器预览
            'span.PRIVATE_TreeView-item-content-text', // 文件树文件夹/文件名
        ],
        'repository/commit': ["td.blob-code", "div.diff-text-inner", 'span.PRIVATE_TreeView-item-content-text'], // 代码差异 分屏/同屏
        'repository/blob': [
            "#highlighted-line-menu-positioner", // 代码视图 存在
            "#repos-sticky-header", // 代码视图 置顶标题
            'nav[data-testid="breadcrumbs"]', // 面包屑导航
            'div[data-testid="breadcrumbs-filename"]', // 面包屑导航 文件名部分
        ],
        'repository/blame': ["#highlighted-line-menu-positioner"], // 代码视图
        'repository': [
            ".AppHeader-context",
            "table",
            "article.markdown-body",
        ],
        'repository/tree': [
            'article.markdown-body', // Markdown 正文
            'nav[data-testid="breadcrumbs"]', // 面包屑导航
            'div[data-testid="breadcrumbs-filename"]', // 面包屑导航 文件名部分
            'tr.react-directory-row', // 文件列表中文件夹和文件条目
        ],
        'repository/releases': [
            'div.Box-body>div.markdown-body', // 发行版正文
            ".Box-footer", // 附件清单
        ],
        'repository/issues': [
            'div[aria-live="polite"]>div.markdown-body', // 新建议题 - 正文编辑器预览
            '.markdown-body[data-team-hovercards-enabled="true"]', // 某个议题 - 正文以及正文编辑器、添加评论编辑器预览
        ],
        'repository/actions': [
            'table.highlight', // 工作流文件 源码视图
            '.js-full-logs-container', // 工作流运行日志
        ],
        'repository/security': [
            'td.blob-code',
        ],
        'copilot':[
            '.cm-line',
        ],
        'spark':[
            '.cm-line',
        ],
        '*': [
            '.highlight',
            '.notranslate',
            '[translate="no"]',
            // input / textarea 交给通用遍历的标签分支处理：只翻 placeholder / aria-label，
            // 文本域子文本（默认值）在 handleTextNode 拦截，contenteditable 仍整体排除（#727）
            '[contenteditable=""]',
            '[contenteditable="true"]',
            '[contenteditable="plaintext-only"]',
			'div.styled-input-content', // 筛选条
            'div[data-testid="quick-search-input-overlay"]', // 顶部搜索栏 关键词
            'header div[class*="searchButtonGroup"] span[class*="placeholder__"]:not(:has(kbd))', // 顶部搜索栏 查询词回显（占位提示含 kbd，仍需翻译）
            'a[data-hovercard-type="user"]', // 用户名链接是标识符，不翻译（#759）
            'a.user-mention', // @用户名同理（#759）
        ],
    },

    // 特定页面，忽略元素规则
    ignoreSelectorPage: {
        'repository/settings/codespaces': ['#days'],
        'page-profile': [
            'span.p-nickname', // 用户昵称
            'span.p-name', // 同上
            'article.markdown-body', // 用户资料页 README 正文是用户内容（#759）
        ],
        'page-profile/followers': [
            'span.f4.Link--primary',
            "span.Link--secondary.pl-1",
        ],
        'page-profile/repositories': [
            'a[itemprop="name codeRepository"]', // 仓库名称
        ],
        'page-profile/stars': [
            '.mb-1.d-inline-block > h3', // 仓库名称
        ],
        'repository': [
            '.AppHeader-context-full', // 顶部 <username>/<repo_name>
            'strong[itemprop="name"]', // 仓库名称
            // 'ul.list-style-none', // 右侧 部署列表 无效
            'div[data-testid="latest-commit"]', // 最新的提交
            'tr.react-directory-row', // 文件列表中文件夹和文件条目
            'p.f4.my-3', // 仓库简介正文
            '#translate-me',
            '.my-3.d-flex.flex-items-center', // 仓库简介中的链接
            'article.markdown-body', // 自述文件正文
            'li.mt-2',
        ],
        'repository/tree': [
            '.AppHeader-context-full', // 顶部 <username>/<repo_name>
            'div.react-tree-show-tree-items', // 左侧文件树项目
            'span.PRIVATE_TreeView-item-content-text', // 左侧文件树项目 - 子文件夹
            'article.markdown-body', // Markdown 正文
            'nav[data-testid="breadcrumbs"]', // 面包屑导航
            'div[data-testid="breadcrumbs-filename"]', // 面包屑导航 文件名部分
            'tr.react-directory-row', // 文件列表中文件夹和文件条目
        ],
        'repository/blob': [
            '.AppHeader-context-full', // 顶部 <username>/<repo_name>
            'article.markdown-body', // Markdown 正文
            'div.react-tree-show-tree-items', // 左侧文件树项目
            '[id^="offset"]', // 符号-->引用
            '#highlighted-line-menu-positioner', // 代码视图
            '#filter-results', // 右侧 符号筛选
            '.Text__StyledText-sc-17v1xeu-0', // 右侧 符号筛选
            'nav[data-testid="breadcrumbs"]', // 面包屑导航
            'div[data-testid="breadcrumbs-filename"]', // 面包屑导航 文件名部分
        ],
        'repository/issues': [
            'div[aria-live="polite"]>div.markdown-body', // 新建议题 - 正文编辑器预览
            '.markdown-body[data-team-hovercards-enabled="true"]', //  某个议题 - 正文以及正文编辑器、添加评论编辑器预览
        ],
        'repository/commit': [
            'td.blob-code', // 代码差异 分屏/同屏
            'span.ws-pre-wrap', // 提交说明
            "h4[class^='Title-module__heading']", // 提交标题
            'span.PRIVATE_TreeView-item-content-text', // 文件树文件夹/文件名
        ],
        'repository/pull': [
            'td.blob-code', // 代码差异 分屏/同屏
            '.js-full-logs-container', // 工作流运行日志
            'span.PRIVATE_TreeView-item-content-text', // 文件树文件夹/文件名
            'span.ActionList-item-label', // PR 文件树文件夹/文件名
            'div.commit-title', // 提交标题（经典 UI）
            'div.commit-desc', // 提交说明（经典 UI）
            'span.ws-pre-wrap', // 提交说明
            "h4[class^='Title-module__heading']", // 提交标题
            'div[class^="CommitHeader-module__commitMessageContainer"]', // PR changes 页提交消息容器
        ],
        'repository/compare': [
            'td.blob-code', // 代码差异 分屏/同屏
            'span.PRIVATE_TreeView-item-content-text', // 文件树文件夹/文件名
        ],
        'repository/edit': [
            '.cm-scroller', // 代码编辑器
            'table', // 代码差异预览
        ],
        'repository/new': [
            '.cm-scroller', // 代码编辑器
            'table', // 代码差异预览
        ],
        'repository/actions': [
            'table.highlight', // 工作流文件 源码视图
            '.js-full-logs-container', // 工作流运行日志
        ],
        'repository/releases': [
            'div.Box-body>div.markdown-body', // 发布版正文
        ],
        'repository/wiki': [
            '#wiki-body', // wiki 正文
            'ul.list-style-none.mx-4.px-1', // 右侧目录
        ],
        'repository/security': [
            'td.blob-code',
        ],
        'orgs': [
            'a[itemprop="name codeRepository"]', // 仓库名称
        ],
        'search': [
            'span.search-match', // 搜索匹配信息
            'div.code-list', // 代码片段预览
            'optgroup > option', // 下拉菜单列表
        ],
        'dashboard': [
            '.js-notice-dismiss', // 右侧栏 广告
            '.TimelineItem', // 右侧栏 最新变化
            'section.comment-body', // 发布版正文
        ],
        'gist': [
            '.gist-content[itemprop="about"]', // Gist 简介
            'div.js-blob-code-container', // 代码框
            'table.js-diff-table', // 代码差异
        ],
        'topics': [
            'h3.f3.color-fg-muted.text-normal.lh-condensed', // 仓库名称
        ],
        'marketplace': [
            '.markdown-body',
        ],
        'copilot':[
            '.cm-line',
        ],
        'spark': [
            '.Table',
            '.monaco-editor',
        ],
        '*': [
            '.comment-body', '.js-preview-body',
            '.markdown-title',
            'header div[class*="searchButtonGroup"] span[class*="placeholder__"]:not(:has(kbd))', // 顶部搜索栏 查询词回显（占位提示含 kbd，仍需翻译）
            'CODE', 'SCRIPT', 'STYLE', 'LINK', 'IMG', 'MARKED-TEXT', 'PRE', 'KBD', 'SVG', 'MARK', // 特定元素标签
            '.highlight',
            '.notranslate',
            '[translate="no"]',
            // 同 ignoreMutationSelectorPage：input / textarea 由通用遍历的标签分支负责
            '[contenteditable=""]',
            '[contenteditable="true"]',
            '[contenteditable="plaintext-only"]',
			'div.styled-input-content', // 筛选条
            'span[class^="suggestionName__"]', // 顶部搜索栏 建议
            'a[data-hovercard-type="user"]', // 用户名链接是标识符，不翻译（#759）
            'a.user-mention', // @用户名同理（#759）
        ],
    },

    // 以下兼容 1.9.2 版本，且冻结 等待 1.9.3 明显 Bug 修复
    /**
     * 要翻译的页面正则(不含仓库页)
     *
     * 2021-10-07 11:53:34
     * GitHub 网站更新 调整 Class 过滤规则
     * 且过滤 Class 并不是总是生效，增加 PathName 规则补充
     */
    rePageClass: /\b(page-(profile|new-repo|create-org)|session-authentication)\b/,

    /**
     * 忽略区域的 class 正则
     *
     * 代码编辑器 内容 代码高亮 CodeMirror
     * 代码编辑器 最小单元 cm-line ͼ.*
     * 代码高亮 blob-code
     * 仓库名和用户名 repo-and-owner (已知出现在：应用安装授权页和设置页 选定仓库)
     * 文件,目录位置栏 |js-path-segment|final-path
     * 文件列表 files js-navigation-container js-active-navigation-container
     * 评论内容等 js-comment-body
     * 评论预览 js-preview-body
     * 评论编辑区域 comment-form-textarea
     * 文件搜索模式 js-tree-finder-virtual-filter
     * 仓库文件列表 js-navigation-open Link--primary
     * 快捷键 按键 js-modifier-key
     * 洞察-->流量-->热门内容列表 capped-list-label
     * realease 页面 描述主体 markdown-body my-3
     * 仓库页 仓库描述 f4 my-3
     * 提交的用户名 commit-author$
     * 搜索页 搜索结果 search-match
     * 追溯 视图 代码 react-code-text
     * tree 视图 文件名 react-directory-filename-column 提交信息 react-directory-commit-message
     * 代码差异页面 代码 pl-s1|pl-smi|pl-token|pl-c1|pl-kos|pl-k|pl-c|pl-en
     */
    reIgnoreClass: /(GlobalNav|QueryBuilder|cm-line|ͼ.*|pl-s1|pl-smi|pl-token|pl-c1|pl-kos|pl-k|pl-c|pl-en|CodeMirror|blob-code|highlight-.*|repo-and-owner|js-path-segment|final-path|files js-navigation-container|js-comment-body|js-preview-body|comment-form-textarea|markdown-title|js-tree-finder-virtual-filter|js-navigation-open Link--primary|js-modifier-key|capped-list-label|blob-code blob-code-inner js-file-line|markdown-body my-3|f4 my-3|commit-author$|search-match|react-directory-filename-column|react-directory-commit-message|react-code-text|zausi)/,

    /**
     * 忽略区域的 itemprop 属性正则
     * name 列表页 仓库名
     * author 仓库页 作者名称
     * additionalName 个人主页 附加名称
     */
    reIgnoreItemprop: /(name|author|additionalName)/,

    /**
     * 忽略区域的 特定元素id 正则
     * /blob页面 offset  符号-->引用
     * /blob页面 右侧 符号筛选 filter-results
     * fix repo详情页文件路径breadcrumb
     */
    reIgnoreId: /(__primerPortalRoot__|search-suggestions-dialog|readme|^offset|breadcrumb|file-name-id|filter-results)/,

    /**
     * 忽略区域的 标签 正则
     * /i 规则不区分大小写
     */
    reIgnoreTag: ['CODE', 'SCRIPT', 'STYLE', 'LINK', 'IMG', 'MARKED-TEXT', 'PRE', 'KBD', 'QBSEARCH-INPUT'],
    // marked-text --> 文件搜索模式/<user-name>/<repo-name>/find/<branch> 文件列表条目
    // ^script$ --> 避免勿过滤 notifications-list-subscription-form
    // ^pre$ --> 避免勿过滤

};

I18N["zh-CN"] = {};

/*
 * 页面词典按需构建：脚本求值时只登记 builder，
 * 首次访问某个页面类型时才展开它（以及它继承的公共块），
 * 避免每次页面加载都把两百多个页面全部展开成对象。
 */
function defineI18nPage(locale, name, build) {
    let value;
    let ready = false;
    Object.defineProperty(locale, name, {
        enumerable: true,
        configurable: true,
        get() {
            if (!ready) {
                value = build();
                ready = true;
            }
            return value;
        },
    });
}

function defineI18nAlias(locale, name, source) {
    Object.defineProperty(locale, name, {
        enumerable: true,
        configurable: true,
        get() {
            return locale[source];
        },
    });
}

defineI18nPage(I18N["zh-CN"], "public", () => ({ // 公共区域翻译
    "static": { // 静态翻译
        // 错误页面
            "Find code, projects, and people on GitHub:": "在 GitHub 上查找代码、项目和人员：",
            "Access has been restricted": "访问被限制",
                "You have triggered a rate limit.": "您已触发速率限制。",
                "Please wait a few minutes before you try again;": "请稍等几分钟再重试；",
                "in some cases this may take up to an hour.": "在某些情况下，这可能最多需要一个小时。",
            "No server is currently available to service your request.": "当前服务器无法为您的请求提供服务。",
            "This page is taking too long to load.": "此页面加载时间过长。",
            "We had issues producing the response to your request.": "我们在响应您的请求时遇到了问题。",
            "Sorry about that. Please try refreshing and contact us if the problem persists.": "对此我们很抱歉。请尝试刷新，如果问题仍然存在，请联系我们。",
            "Error": "错误",
            "Looks like network is down!": "看起来网络未连接！",
            "Failed to fetch data,": "加载数据失败",
            "click here to reload the page.": "点击此处刷新页面。",
            "Contact Support": "联系 GitHub 支持",
            "GitHub Status": "GitHub 状态",

        // 底部红条
            "You can’t perform that action at this time.": "此时无法执行该操作。",

        // 速率限制 - 短时间频繁访问网页，至少包括 https://github.com/issues
            "Whoa there!": "请停一下！",
            "You have exceeded a secondary rate limit.": "您已经超出次要速率限制。",
            "Please wait a few minutes before you try again;": "请稍等几分钟再重试；",
            "in some cases this may take up to an hour.": "在某些情况下，这可能最多需要一个小时。",

        // 议题、拉取请求、讨论浮动信息卡（在任一引用这些链接的页面都会出现
            "You opened this issue": "您打开了这个议题",
            "You opened this pull request": "您打开了这个拉取请求",
            "You commented on this issue": "您对此议题发表了评论",
            "You commented on and opened this issue": "您打开了这个议题并发表评论",
            "You commented on this pull request": "您对此拉取请求发表了评论",
            "You commented on and opened this pull request": "您打开了这个拉取请求并发表评论",
            "You were mentioned on and commented on this issue": "您在此议题上被提及并发表评论",
            "You were mentioned on and commented on this pull request": "您在此拉取请求上被提及并发表评论",
            "You were mentioned on and opened this pull request": "您被提及并打开了此拉取请求",
            "You are assigned to this pull request": "您被指派处理此拉取请求",
            "You are assigned to and opened this pull request": "您打开并被指派处理此拉取请求",
            "You left a review": "您发表了审查意见",
            "Changes requested": "请求更改", // 拉取请求
            "Review required": "需要审查", // 拉取请求
            "Approved": "已批准", // 拉取请求
            "replied": "已回复", // 讨论

        // 顶部栏 (未登录)
            "Platform": "平台",
                "AI CODE CREATION": "AI 代码生成",
                    // Copilot
                        "Write better code with AI": "借助 AI 写出更好的代码",
                    "GitHub Copilot app": "GitHub Copilot 应用",
                        "Direct agents from issue to merge": "让智能体从议题直达合并",
                    // Spark
                        "Build and deploy intelligent apps": "构建和部署智能应用",
                    "GitHub Models": "GitHub 模型",
                        "Manage and compare prompts": "管理和比较提示词",
                    "MCP Registry": "MCP 互联",
                        "Integrate external tools": "集成外部工具",
                "DEVELOPER WORKFLOWS": "开发者工作流",
                    // 操作
                        "Automate any workflow": "自动化任何工作流",
                    // 代码空间
                        "Instant dev environments": "即时开发环境",
                    // 议题
                        "Plan and track work": "计划和追踪工作",
                    "Code Review": "代码审查",
                        "Manage code changes": "管理代码更改",
                    "Code Quality": "代码质量",
                        "Enforce quality at merge": "在合并时强制检查质量",
                "APPLICATION SECURITY": "应用安全",
                    "GitHub Advanced Security": "GitHub 高级安全",
                        "Find and fix vulnerabilities": "查找并修复漏洞",
                    "Code security": "代码安全",
                        "Secure your code as you build": "边开发边保障代码安全",
                    "Secret protection": "密钥保护",
                        "Stop leaks before they start": "在泄露发生前就阻止它们",

                "EXPLORE": "探索",
                    "Why GitHub": "为什么选择 GitHub",
                    "Changelog": "更新日志",
                    "GitHub Marketplace": "GitHub 市场",

                "View all features": "查看全部功能",

            "Solutions": "解决方案",
                "BY COMPANY SIZE": "企业规模",
                    "Enterprises": "企业",
                    "Small and medium teams": "中小团队",
                    "Startups": "初创公司",
                    "Nonprofits": "非营利组织",
                "BY USE CASE": "使用案例",
                    "App Modernization": "应用现代化",
                    "DevSecOps": "开发安全运维",
                    "DevOps": "开发运维",
                    "CI/CD": "持续集成/持续部署",
                    "View all use cases": "查看全部使用案例",
                "BY INDUSTRY": "行业",
                    "Healthcare": "医疗健康",
                    "Financial services": "金融服务",
                    "Manufacturing": "制造业",
                    "Government": "政府",
                    "View all industries": "查看所有行业",
                "View all solutions": "查看全部解决方案",

            "Resources": "资源",
                "EXPLORE BY TOPIC": "按主题探索",
                    "Software Development": "软件开发",
                    "View all topics": "查看所有主题",
                "EXPLORE BY TYPE": "按类型探索",
                    "Customer Stories": "客户案例",
                    "Customer stories": "客户案例",
                    "Events & webinars": "活动与网络研讨会",
                    "Ebooks & reports": "电子书与报告",
                    "Business insights": "商业洞察",
                    "GitHub Skills": "GitHub 技能课程",
                "SUPPORT & SERVICES": "支持与服务",
                    "Partners": "合作洽谈",
                    "Customer support": "客户支持",
                    "Community forum": "社区论坛",
                    "Trust center": "信任中心",
                "View all resources": "查看全部资源",

            "Open Source": "开源",
                "COMMUNITY": "社区",
                    "GitHub Sponsors": "GitHub 赞助者",
                        "Fund open source developers": "资助开源开发人员",
                "PROGRAMS": "项目",
                    "Security Lab": "安全实验室",
                    "Maintainer Community": "维护者社区",
                    "Accelerator": "加速器计划",
                    "Archive Program": "归档计划",
                "REPOSITORIES": "仓库",
                    "Topics": "主题",
                    "Trending": "热门",
                    "Collections": "集合",

            "Enterprise": "企业",
                "ENTERPRISE SOLUTIONS": "企业级解决方案",
                    "Enterprise platform": "企业平台",
                        "AI-powered developer platform": "AI 驱动的开发者平台",
                "AVAILABLE ADD-ONS": "可选附加组件",
                    // GitHub 高级安全
                        "Enterprise-grade security features": "企业级安全功能",
                    "Copilot for Business": "Copilot 企业版",
                        "Enterprise-grade AI features": "企业级 AI 功能",
                    "Premium Support": "高级支持",
                        "Enterprise-grade 24/7 support": "企业级 24 小时全天候支持",
            "Pricing": "定价",
            "Search": "搜索",
            "Sign in": "登录",
            "Sign up": "注册",

        // 搜索栏
            "Search or jump to...": "搜索或跳转到…",
            "Type": "请键入",
            "to search": "去搜索",
            "Command palette": "命令面板",
            "Saved": "已保存",
                "saved:": "已保存：",
            "All of GitHub": "整个 GitHub",
            "Autocomplete": "自动完成",
            "Search all of GitHub": "搜索整个 GitHub",
            "Search in this directory": "在文件夹中搜索",
            "Search in this repository": "在该仓库中搜索",
            "Search in this owner": "在该所有者中搜索",
            "Search in this organization": "在该组织中搜索",
            "Owners": "所有者",
            "Languages": "语言",
            "Search syntax tips": "搜索语法提示",
            "Jump to": "跳转到",

            "Ask Copilot": "询问 Copilot",
            "Start a new Copilot thread": "启动新的 Copilot 对话",

            // 未登录时
                "Enterprise": "企业",
                "Security": "安全",
                "Pricing": "定价",

        // 左上角下拉栏 (已登录)
            "Open menu": "打开菜单",
            "Close menu": "关闭菜单",
            "Homepage": "主页",
            "Home": "主页",
            "Feed": "动态",
            "Issues": "议题",
            "All issues": "所有议题",
            "Pull requests": "拉取请求",
            "All pull requests": "所有拉取请求",
            "Projects": "项目",
            "Discussions": "讨论",
            "Codespaces": "代码空间",
            "Explore": "探索",
            "Marketplace": "市场",
            "MCP registry": "MCP 互联",

            "Top repositories": "热门仓库",
                "Search for repositories": "搜索仓库",
                "Close search": "关闭搜索",
                // 团队
                "Search for teams": "搜索团队",

            "Teams have moved to": "团队已迁移至",

        // 顶部提示横幅
            "Don't get locked out of your account.": "不要被锁定在您的账户之外。",
            "Download your recovery codes": "下载您的恢复码",
            "add a passkey": "添加通行密钥",
            "so you don't lose access when you get a new device.": "这样您在登录新设备时就不会失去访问权限。",
            "GitHub users are": "GitHub 用户",  //下半句正则
            "now required": "现在被要求",  //下半句正则
            "Enable 2FA": "启用 2FA",

            "You only have a single verified email address. We recommend verifying at least one more email address to ensure you can recover your account if you lose access to your primary email.": "您只有一个经过验证的电子邮件地址。我们建议您至少再验证一个电子邮件地址，以确保在失去主邮箱访问权限时可以恢复账户。",
            "Email settings": "电子邮件设置",
            "Your recovery codes have not been saved in the past year. Make sure you still have them stored somewhere safe by viewing and downloading them again.": "如果您在过去一年中没有保存恢复密码。请确保将其保存在安全的地方，并再次查看和下载。",
                "View recovery codes": "查看恢复码",
            "You can also": "您也可以",
            "view this object as it appeared at the time of the comment": "查看此对象在评论时的状态",

            // 临时信息
            "On April 24 we'll start using GitHub Copilot interaction data for AI model training unless you opt out.": "除非您选择退出，否则我们将于 4 月 24 日开始使用 GitHub Copilot 的互动数据来训练 AI 模型。",
                "Review this update": "查看此更新",
                "and manage your preferences in your": "并管理您的偏好在",
                "GitHub account settings": "GitHub 账户设置",

        "Your issues": "您的议题",
        "Your pull requests": "您的拉取请求",

        // 右上角通知按钮提示
            "You have no unread notifications": "您没有未读通知",
            "You have unread notifications": "您有未读通知",

        // 右上角新建按钮下拉菜单
            "Create new...": "新建…",
            "Create new…": "新建…",
                "New repository": "新建仓库",
                "Import repository": "导入仓库",
                "New spark": "新建 spark",
                "New agent task": "新建智能体任务",
                "New codespace": "新建代码空间",
                "New gist": "新建代码片段",
                "New organization": "新建组织",
                "New project": "新建项目",
                "This organization": "本组织", // 组织
                "New team": "新建团队", // 组织
                // 新建议题 对话框
                    "Create new issue": "新建议题",
                    "Copy link": "复制链接",
                    "Templates and forms": "模板和表单",
                    "Blank issue": "空白议题",
                        "Create a new issue from scratch": "从头开始创建新议题",

        // 右上角 Copilot 下拉菜单
            "Agents":"智能体",
            "Chat with Copilot": "与 Copilot 聊天",
            "Learn more about Copilot coding agent": "了解更多关于 Copilot 编程智能体的信息",
            "Start a new task with Copilot": "使用 Copilot 启动新任务",
            "Describe a coding task to work on": "描述要完成的编程任务",
            "Open Copilot…": "打开 Copilot…",
                "Start a pull request": "创建拉取请求",
                "New conversation in": "新聊天",
                "New conversation": "新聊天",
                    "Assistive": "小窗",
                    "Spaces": "空间",
                    "Immersive": "全屏",
                "Download for": "下载插件",

            "Select a branch": "选择分支",
            "Find a branch...": "查找分支…",

            "Create a custom agent": "创建自定义智能体",

            "Navigate to Copilot": "导航到 Copilot",

            "Open agents panel": "打开智能体面板",
                "Start a task with Copilot coding agent": "使用 Copilot 编程智能体开始任务",
                    "Describe your task in natural language. Copilot will work in the background and open a pull request for your review.": "请用自然语言描述您的任务。Copilot 会在后台工作，并创建一个拉取请求供您审查。",

                "Agent tasks": "智能体任务",
                    "Switch branches": "切换分支",
                        "Filter branches": "查找分支",
                        "default": "默认",

                "Recent tasks": "近期任务",
            "Ask Copilot…": "询问 Copilot…",

                "About this page": "关于此页面",
                "In immersive chat": "在沉浸式聊天中",
                "In a space": "在空间",
                "Download for…": "下载插件…",

        // 右上角个人图标下拉菜单
            "Open user navigation menu": "打开用户导航菜单",
            "Account switcher": "账户切换",
                "Add account": "添加账户",
                "Switch account": "切换账户",
                "Sign out...": "登出…",
            "Set status": "状态设置",
            "Create new repository": "新建仓库", // 小屏模式
            "Profile": "个人资料",
            "Gists": "代码片段",

            "Settings": "设置",
            "Copilot settings": "Copilot 设置",
            "Feature preview": "功能预览",
            "Feature Preview": "功能预览",
                "Get early access to new features and give feedback": "测试新功能并提交反馈",
                "Help us improve this and make your experience even better.": "帮我们改进此功能，提升您的体验。",
                "On": "开启",
                "Off": "关闭",
                // 对话框
                "Feature preview dialog": "功能预览对话框",
                "Enable": "启用",
                "Enabled": "启用",
                "Disable": "禁用",
                "Disabled": "已禁用",
                "Documentation": "文档",

                "Colorblind themes": "色盲主题",
                    "Varying by gender and geography, color blindness can affect on average 8% of men and up to 0.5% of women. Our previous colorblind theme has been split into two new themes:": "色盲会因性别和地域的不同而有所不同，平均而言，色盲会影响约 8% 的男性和约 0.5% 的女性。我们之前的色盲主题被分为两个新主题：",
                    "Light/dark Protanopia & Deuteranopia for red/green color blindness.": "明/暗 - 红绿色盲主题适用于红绿色盲。",
                    "Light/dark Tritanopia for blue/yellow color blindness.": "明/暗 - 蓝色盲主题适用于蓝黄色盲。",
                "Command Palette": "命令面板",
                    "Quickly navigate and jump between your organizations or repositories and search recent issues, pull requests, projects and more with the new command palette. You can also execute time saving commands all without lifting your fingers off the keyboard!": "使用新的命令面板，可以快速导航并跳转到您所在的组织或仓库，并搜索最近的议题、拉取请求、项目等等。您还可以执行节省时间的命令，而无需将手指从键盘上移开！",
                    "To open the command palette:": "打开命令面板：",
                        "other:": "其他：",
                "Organization Custom Instructions": "组织自定义指令",
                    "Organization administrators can apply custom instructions across all Copilot chats in github.com.": "组织管理员可以在 GitHub.com 的所有 Copilot 聊天中应用自定义指令。",
                "New Pull Requests Dashboard": "新版拉取请求仪表板",
                    "The updated pull requests overview (github.com/pulls) introduces saved views, smart default filters, and enhanced search, making it easier to organize and find pull requests across your repos, teams, and orgs. Once enabled, please refresh to see the changes.": "更新后的拉取请求概览（github.com/pulls）引入了保存的视图、智能默认过滤器和增强的搜索功能，使您更轻松地组织并查找仓库、团队和组织中的拉取请求。启用后，请刷新以查看更改。",
                "New Repository Pull Requests Dashboard": "新版仓库拉取请求仪表板",
                    "The updated repository pull requests page unifies the experience with the new sidebar view and enhanced search, making it easier to organize and find pull requests.": "更新后的仓库拉取请求页面通过新版侧栏视图和增强的搜索功能统一了使用体验，使您更轻松地整理和查找拉取请求。",
                "New Dashboard Experience": "新仪表板体验",
                    "The updated home dashboard introduces enhanced agent workflows, making it easier to create and manage agent sessions, issues, and pull requests directly from your personalized dashboard. Once enabled, please refresh to see the changes.": "更新后的主页仪表板引入了增强的智能体工作流，使您可以更轻松地直接从个性化仪表板创建和管理智能体会话、议题和拉取请求。启用后，请刷新以查看更改。",
                "Rich Jupyter Notebook Diffs": "Jupyter Notebook 的丰富差异视图",
                    "Enables rich diffs of Jupyter Notebooks in pull requests": "在拉取请求中启用 Jupyter Notebook 的丰富差异视图",
                    "Note: commenting on rich diff views of notebooks is not yet supported": "注意：尚不支持对 Jupyter Notebook 的丰富差异视图进行评论",
                "New Pull Requests Overview": "新版拉取请求概览",
                    "Try the new pull request landing page, which replaces Conversation, and is designed to help you gain context faster and understand what actions you need to take next.": "尝试新版拉取请求页面，取代了对话功能，有助于更快获取信息和理解接下来的任务。",
                "Semantic issue search": "语义议题搜索",
                    "Find issues using the new semantic search. Enter natural language queries on a repo’s Issues page to discover relevant, semantically-indexed results. You can also combine filters and keywords for traditional searches.": "使用新的语义搜索查找问题。在仓库的问题页面上输入自然语言查询，以发现相关的语义索引结果。您还可以结合过滤器和关键字进行传统搜索。",
                "New Files Changed Experience": "新版文件更改体验",
                    "Feature enabling the new Files Changed Page": "启用新版更改的文件页",
                "New Files Changed Perf Experiment": "新版更改的文件性能优化",
                    "Performance improvement for reviewing large pull requests in the New Files Changed experience. When enabled, the new experience uses virtualization to reduces the number of DOM elements and event listeners the browser has to manage. This can significantly improve memory utilization and the responsiveness of the page.": "这项性能优化针对“新版文件更改体验”中审查大型拉取请求的场景。启用后，新体验将采用虚拟化技术，减少浏览器需要管理的 DOM 元素数量和事件监听器数量，从而显著改善内存占用并提升页面响应速度。",
                    "Note: this features only works when the New Files Changed Experience feature preview is enabled.": "注意：此功能仅在启用“新版文件更改体验”功能预览时才生效。",
                "Slash Commands": "斜杠命令",
                    "Slash commands make it easier to type more complex Markdown, such as tables, tasklists, and code blocks.": "斜线命令可以让您更轻松地输入更复杂的 Markdown，如表格、任务列表和代码块。",
                    "Simply type": "只需在议题、拉取请求和讨论中键入",
                    "on Issues, PRs and Discussions to check out a list of available commands!": "，即可查看可用命令的列表！",
                "Feature disabled.": "功能已禁用。",
                    "Please": "请",
                    "give feedback": "提交反馈",
                    "so we can improve it!": "以便我们加以改进！",
                "Semantic issue search": "语义议题搜索",
                    "Find issues using the new semantic search. Enter natural language queries on a repo’s Issues page to discover relevant, semantically-indexed results. You can also combine filters and keywords for traditional searches.": "使用新的语义议题搜索功能查找议题。在仓库的议题页面输入自然语言查询，即可发现语义索引的相关结果。您还可以结合过滤器和关键词进行传统搜索。",
                // 出错提示
                    "Sorry, something went wrong and we were not able to fetch the feature previews": "对不起，出了点问题，我们无法获取功能预览",
                "Changes saved! Please": "更改已保存！请",
                    "reload": "刷新",
                    "the page to view the changes.": "页面以查看更改。",
            "Appearance": "外观",
            "Accessibility": "无障碍",
            "Upgrade": "升级",
            "Try Enterprise": "试用企业版",
                "Free": "免费",
            "Sign out": "退出",

        // 状态设置对话框
        // 出现位置: 个人资料页, Gist 个人主页, 仓库页右上角个人图标下拉菜单
            "Edit status": "编辑状态",
            "What's happening": "发生了什么",
            "What's happening?": "发生了什么？",
            "You can enter up to": "最多可输入",
            "Select an emoji": "选择表情符号",
            "Select an Emoji": "选择表情符号",
            "Clear emoji": "清除表情符号",

            "Suggestions": "建议",
                "On vacation": "在度假",
                "Out sick": "生病",
                "Working from home": "在家工作",
                "Focusing": "专注中",

            "Busy": "繁忙中",
                "When others mention you, assign you, or request your review, GitHub will let them know that you have limited availability.": "当其他人提及您、指派您或请求您审查时，GitHub 会告知他们您忙不过来了。",
                "I may be slow to respond.": "我的回复可能比较慢。",

            "Clear status": "清除状态",
                "Expiration": "有效期",
                "Never": "永不",
                "in 30 minutes": "30 分钟",
                "in 1 hour": "1 小时",
                "in 4 hours": "4 小时",
                "after today": "今日之后",
                "after this week": "本周之后",
                "after a month": "本月之后",
                "In 30 minutes": "30 分钟后",
                "In 1 hour": "1 小时后",
                "In 4 hours": "4 小时后",
                "After today": "今天结束后",
                "After this week": "本周结束后",
                "After a month": "1 个月后",
                "How long until this status will automatically clear.": "多久后状态自动清除。",
                "Your status will be cleared after the selected time.": "在所选时间后，您的状态将被清除。",
            "Visible to": "可见",
                "Everyone": "任何人",
                    "Limit status visibility to a single organization.": "将状态可见范围限制为单个组织。",
                    "Scope status visibility to a single organization.": "将状态可视范围扩大到单个组织。",
            "Filter emoji": "筛选表情符号",
                "Search results": "筛选结果",

        // 保存视图图标选择器
        "Change icon": "更改图标",
            "Gray color": "灰色",
            "Blue color": "蓝色",
            "Green color": "绿色",
            "Orange color": "橙色",
            "Red color": "红色",
            "Pink color": "粉色",
            "Purple color": "紫色",
            "People icon": "人员图标",
            "Smiley icon": "笑脸图标",
            "Mention icon": "提及图标",
            "Clock icon": "时钟图标",
            "Git pull request icon": "拉取请求图标",
            "Zap icon": "闪电图标",
            "Issue opened icon": "打开的议题图标",
            "Person icon": "个人图标",
            "Comment discussion icon": "讨论图标",
            "Organization icon": "组织图标",
            "Briefcase icon": "公文包图标",
            "File diff icon": "文件差异图标",
            "Code review icon": "代码审查图标",
            "Codescan icon": "代码扫描图标",
            "Terminal icon": "终端图标",
            "Tools icon": "工具图标",
            "Beaker icon": "烧杯图标",
            "Alert icon": "警告图标",
            "Eye icon": "眼睛图标",
            "Telescope icon": "望远镜图标",
            "Bookmark icon": "书签图标",
            "Calendar icon": "日历图标",
            "Meter icon": "仪表图标",
            "Moon icon": "月亮图标",
            "Sun icon": "太阳图标",
            "Flame icon": "火焰图标",
            "Bug icon": "缺陷图标",
            "North star icon": "北极星图标",
            "Rocket icon": "火箭图标",
            "Squirrel icon": "松鼠图标",
            "Hubot icon": "Hubot 图标",
            "Dependabot icon": "Dependabot 图标",
            "Repo icon": "仓库图标",
            "Repo locked icon": "加锁仓库图标",
            "Link icon": "链接图标",
            "Repo forked icon": "复刻仓库图标",
            "Repo template icon": "模板仓库图标",
            "Archive icon": "归档图标",
            "Home icon": "主页图标",
            "Inbox icon": "收件箱图标",
            "Gear icon": "设置图标",
            "Copilot icon": "Copilot 图标",
            "Globe icon": "地球图标",
            "Comment icon": "评论图标",
            "Apply": "应用",

        // 底部条
            "Terms": "服务条款",
            "Privacy": "隐私",
            "Security": "安全",
            "Status": "状态",
            "Community": "社区",
            "Docs": "文档",
            "Contact": "联系我们",
            "Manage cookies": "管理 Cookies",
            "Do not share my personal information": "请勿分享我的个人信息",

        // 左侧栏底部条
            "About": "关于",
            "Blog": "博客",
            "Manage Cookies": "管理 Cookies",

        // 无障碍与页脚
            "Skip to content": "跳到主要内容",
            "Footer": "页脚",
            "Footer navigation": "页脚导航",
            "Global navigation menu": "全局导航菜单",
            "GitHub Homepage": "GitHub 主页",
            "More editors": "更多编辑器",
            "Dismiss this message": "关闭此消息",

        // 其他
            "Contact GitHub": "联系 GitHub",
            "Training": "培训",

        // 描述、评论编辑器翻译
            "Add a comment": "添加评论",
            "Add a body": "添加内容",
            "Write": "撰写",
                "Use Markdown to format your comment": "使用 Markdown 格式编写评论",
                "Add your comment here...": "在此添加您的评论…",
                "Add your answer here...": "在此添加您的答复…", // 具体讨论页
                "Text field is empty": "文本框为空",
            "Preview": "预览",
                "Nothing to preview": "没有可预览的内容。",
                "This file is empty.": "这是一个空文件。",
                "Try again with a file that’s not empty.": "使用非空文件重试。",
            "Leave a comment": "发表评论",
            "Write a reply": "发表回复", // 具体讨论页
            "Write a comment": "发表评论", // 具体讨论页
            "Suggest an answer": "提出答复", // 具体讨论页
            "Ask a question, start a conversation, or make an announcement": "提出问题、开始讨论或发布公告", // 新建讨论
            "Nothing to preview": "没有什么可预览",
            "This repository has been archived.": "此仓库已归档。", // 已归档仓库 某个提交的评论框
            "Add review comment": "添加审查意见", // 具体拉取请求 文件审查意见
            "Failed to save comment: Body can't be blank": "保存评论失败：正文内容不能为空", // 具体拉取请求 文件审查意见
            "Start a review": "开始审查", // 具体拉取请求 文件审查意见
            // 取消按钮 提醒信息
            "Are you sure you want to discard your unsaved changes?": "您确定要放弃未保存的更改吗？",

            "Apply Suggestion": "添加建议",
            "Add a title": "添加标题",
                "Title": "标题",
            "Add a description": "添加描述",
                "Add your description here...": "在此添加您的描述…",
                "Add an optional description...": "添加可选描述…",
            "There was an error trying to commit changes: Failed to submit suggested changes": "提交更改时出错：提交建议更改失败",

            // 网络错误
                "There was a problem saving your comment. Please try again.": "保存您的评论时出现问题。请再试一次。",

            // 拉取请求 代码审查 回复对话框
                "Add a suggestion, <Ctrl+g>": "添加建议, <Ctrl+g>",
                "Heading": "标题",
                "Bold": "粗体",
                "Italic": "斜体",
                "Quote": "摘引",
                "Link": "链接",
                "Menu": "菜单", // Android UA 下出现
                "Numbered list": "有序列表",
                "Unordered list": "无序列表",
                "Task list": "任务列表",
                "Attach files": "附件",
                "Mention": "提及",
                "Reference": "引用",
                "Saved replies": "快捷回复",
                    "Select a reply": "选择回复",
                    "Create a new saved reply": "创建新的快速回复",
                "Slash commands": "斜杠命令",
                    "Alerts": "警示",
                        "Add a markdown alert to emphasize important information": "添加 MarkDown 警示标记，强调重要信息",
                    "Code block": "代码块",
                        "Insert a code block formatted for a chosen syntax": "插入针对所选语法格式化的代码块",
                    "Details": "详细信息",
                        "Add a details tag to hide content behind a visible heading": "添加详情标签，将内容隐藏在可见标题后面",
                    // "快速回复": "",
                        "Insert one of your saved replies": "插入您快速回复",
                    "Table": "表格",
                        "Add markdown table": "添加 Markdown 表格",
                    "Templates": "模板",
                        "Insert one of your issue templates": "插入您的议题模板",

                    "Slash": "斜杠",
                    // 代码块
                        "No Syntax": "无语法",
                    // 快速回复
                        "No saved replies": "尚无快速回复",
                        "You can create one in your": "您可以创建一个在您的",
                        "settings": "设置",
                    // 表格
                        "Columns": "列",
                        "1 column": "1 列",
                        "2 columns": "2 列",
                        "3 columns": "3 列",
                        "4 columns": "4 列",
                        "5 columns": "5 列",

                        "Rows": "行",
                        "1 row": "1 行",
                        "2 rows": "2 行",
                        "3 rows": "3 行",
                        "4 rows": "4 行",
                        "5 rows": "5 行",

                    // 模板
                        "No issue templates": "尚无议题模板",
                        "Learn more about": "了解更多关于",
                        "issue templates": "议题模板",

                // 小屏 插入链接 对话框
                    "Insert Link": "插入链接",
                    "Link Text": "链接文本",
                    "Add": "添加",

            "Attach files by": "通过",
            "dragging & dropping,": "拖放，",
            "selecting or pasting them.": "选择或粘贴来附加文件。",
            "Markdown is supported": "支持 Markdown 语法",
                "is supported": "语法支持",
            "Styling with Markdown is supported.": "支持 Markdown 语法。",
            "Paste, drop, or click to add files": "粘贴、拖放或点击添加文件",
            "Write with Copilot": "使用 Copilot 撰写",
            "Type your description here…": "在此输入描述…",
            "Assignee": "受理人",
            "Label": "标签",
            "Create more": "添加更多",
            "Start typing to create an item, or type # to select a repository": "开始输入以创建项目，或输入 # 选择仓库",
            "Uploading your files…": "正在上传您的文件…",
            // 文件过大
                "This video is too big.": "该影片过大。",
                "Try again": "请上传",
                "with a file size less than 10MB.": "体积小于10MB的文件",

            "Close issue": "关闭议题", // issue页 评论框
                "Close as completed": "完成后关闭",
                    "Done, closed, fixed, resolved": "已完成、已关闭、已修复、已解决",
                "Close as not planned": "非计划中关闭",
                    "Won't fix, can't repro, duplicate, stale": "不会修复，无法重现，重复，陈旧",
                    "Won't fix, can't repro, stale": "不会修复，无法重现，陈旧", // 新版议题页
                // 因重复而关闭（新版议题页）
                    "Duplicate of another issue": "重复议题",
            "Close with comment": "评论并关闭", // 议题/拉取请求 评论框
            "Close pull request": "关闭拉取请求", // 拉取请求页 评论框
            "Reopen discussion": "重新打开讨论", // discussion页 评论框
            "Close discussion": "关闭讨论", // discussion页 评论框
                "Close as resolved": "因解决而关闭",
                    "The discussion has been resolved": "讨论已解决",
                "Close as outdated": "因过时而关闭",
                    "The discussion is no longer relevant": "讨论不再相关",
                "Close as duplicate": "因重复而关闭",
                    "The discussion is a duplicate of another": "讨论与另一个讨论重复",
            "Comment": "评论",
            "comment": "评论",
            "Submit new issue": "提交新议题",
            "Comment on this commit": "评论",
            "Close and comment": "提交并关闭",
            "Reopen and comment": "提交并重新打开",
            "Reopen issue": "重新打开议题", // 具体议题
            "Reopen with comment": "重新打开评论", // 具体议题
            "Reopen pull request": "重新打开拉取请求", //具体拉取请求
            "Add single comment": "评论", // 具体提交页 进行某条代码评论
            "Reply": "回复", // 具体讨论页
            "Answer": "答复", // 具体讨论页
            "Start discussion": "开始讨论", // 新建讨论
            "discussion": "讨论", // 新建讨论
            "discussions": "讨论", // 新建讨论

            "Spammy": "仅自己可见",
                "This user is marked as spammy. Their comments will onlyshow in staff mode.": "该用户已被封号，评论仅自己可见。",

        // 添加到清单
            "Add to list": "添加到清单",
                "You don't have any lists yet.": "您尚无任何清单。",
                "Lists": "清单",
                    "Search lists": "搜索清单",
                    "🔮 Future ideas": "🔮 超前想法",
                    "🚀 My stack": "🚀 技术栈",
                    "✨ Inspiration": "✨ 灵感",
                    "No results found.": "未找到结果。",
                "Create list": "创建清单",
                    "Create a list to organize your starred repositories.": "创建一个清单来组织您的星标仓库。",
                    "⭐️ Name this list": "⭐️ 清单名称",
                    "Write a description": "简单描述",
                    // 小贴士
                        "type": "输入",
                        "to add emoji to the name or description.": "在名称或描述中添加表情符号",
                    "Lists are currently in beta.": "清单目前处于测试阶段。",
                    "Share feedback and report bugs.": "分享反馈意见和报告错误。",
                    "Creating...": "创建中…",
                    // 私有
                        "Enabling this makes the list visible only to you.": "启用此选项将使该列表仅对您可见。",

        // 全局快捷键对话框 - 快捷键 ? 打开
            "Keyboard shortcuts": "键盘快捷键",
            "Site-wide shortcuts": "全局快捷键",
                "Open command palette": "打开命令面板",
                "Open command palette in command mode": "在命令模式下打开命令面板",
                "Focus search bar": "聚焦搜索栏", // gist
                "Open search bar": "打开搜索栏",
                "Go to notifications": "跳转到通知",
                "Go to dashboard": "跳转到仪表板",
                "Go to your issues": "跳转到议题",
                "Go to your pull requests": "跳转到拉取请求",
                "Bring up this help dialog": "弹出这个帮助对话框",
                "Move selection down": "向下移动选择",
                "Move selection up": "向上移动选择",
                "Toggle selection": "切换选择",
                "Open selection": "打开选择",
                "Expand and move focus into focused link's hovercard": "展开并将焦点移至聚焦链接的悬浮卡",
                "Show keyboard shortcuts dialog": "显示键盘快捷键对话框",
            "Copilot Chat": "Copilot 聊天",
                "Open Copilot Chat (assistive mode)": "打开 Copilot 聊天（辅助模式）",
                "Open Copilot Chat (immersive mode)": "打开 Copilot 聊天（沉浸模式）",
            "View all keyboard shortcuts": "查看所有键盘快捷键",

        // 命令面板 - ctrl k 或 ctrl alt k 打开
            "Clear Command Palette": "清除命令面板",
            "Tip:": "小贴士：",
                "Go to your accessibility settings to change your keyboard shortcuts": "跳转到您的无障碍设置，以更改您的键盘快捷键",
                "to search discussions": "搜索讨论", // 键入 #
                "to search issues": "搜索议题", // 键入 #
                "to search pull requests": "搜索拉取请求", // 键入 #
                "to search projects": "搜索项目", // 键入 !
                "to search people and organizations": "搜索成员和组织", // 键入 @
                "to search teams": "搜索团队", // 键入 @
                "to activate command mode": "激活命令模式", // 键入 >
                "Type is:issue to filter to issues": "键入 is:issue 以筛选议题",
                "Type is:pr to filter to pull requests": "键入 is:pr 以筛选拉取请求",
                "Type is:open to filter to open content": "键入 is:open 以筛选打开的内容",
                "Type author:@me to search your content": "键入 author:@me 以筛选您的内容",
                "for help and tips": "寻求帮助和提示", // 键入 ?

            "Pages": "GitHub Pages",
            "Dashboard": "仪表板",
            "Notifications": "通知",
            // "Discussions": "讨论",
            "Actions": "Actions",
            "Insights": "洞察",
            "Organizations": "组织",
            "Repositories": "仓库",
            "Packages": "软件包",
            "Users": "用户",
            "to jump to": "去跳转",

            "Top result": "最佳结果",
            "No results matched your search": "没有与您的搜索相符的结果",
            "Try a different search query.": "请尝试其他搜索查询。",
            "Learn more about searching and filtering issues and pull requests.": "了解更多关于搜索和筛选议题及拉取请求的信息。",
            // [/in ([\w]+/[\w]+)/, "在 $1"],

            // # 模式
                "Search issues and pull requests": "搜索议题和拉取请求",
                "Search issues, pull requests, discussions, and projects": "搜索议题、拉取请求、讨论和项目",
                "Issues, pull requests, and discussions": "议题、拉取请求和讨论",

            // ! 模式
                "Search projects": "搜索项目",

            // @ 模式
                "Search or jump to a repository": "搜索或跳转到仓库",
                "Search or jump to a user, organization, or repository": "搜索或跳转到用户、组织或仓库",

            // / 文件模式
                "Search files": "搜索文件",
                "Files": "文件",

            // > 命令模式
                "Run a command": "运行命令",
                "Run command": "运行命令",
                "Commands": "命令",
                "Global Commands": "全局命令",
                "Type > to filter": "键入 > 去筛选",
                "– New repository": "- 新建仓库",
                "– Import repository": "- 导入仓库",
                "– New project": "- 新建项目",
                "– New discussion": "- 新建讨论",
                "– New organization": "- 新建组织",
                "– New gist": "- 新建代码片段",
                "– New issue": "- 新建议题",
                "– New file": "- 新建文件",
                "– Change tab size rendering": "- 切换制表符尺寸",
                "– Switch theme": "- 切换主题",

                "New issue": "新建议题",
                "New discussion": "新建讨论",
                "New file": "新建文件",
                "Change tab size rendering": "切换制表符尺寸",
                "Change tab size r...": "切换制表符尺寸",
                    "2 spaces": "2 个空格",
                    "3 spaces": "3 个空格",
                    "4 spaces": "4 个空格",
                    "5 spaces": "5 个空格",
                    "6 spaces": "6 个空格",
                    "7 spaces": "7 个空格",
                    "8 spaces": "8 个空格",
                    "9 spaces": "9 个空格",
                    "10 spaces": "10 个空格",
                    "12 spaces": "12 个空格",
                "Switch theme": "切换主题",
                    "Default dark": "暗 - 默认",
                    "Default light": "亮 - 默认",
                    "Dark dimmed": "昏暗",
                    "Switch theme to dark high contrast": "切换主题为 暗 - 高对比",
                    "Sync with system settings": "与系统设置同步",

            // ? 模式
                "Modes": "模式",
                "Search for": "搜索",
                "across all of GitHub": "在整个 GitHub 中",
                "issues, pull requests, discussions,": "议题、拉取请求、讨论",
                "organizations, repositories,": "组织、仓库",
                "projects": "项目",
                "files": "文件",
                "issues": "议题",
                "pull requests": "拉取请求",
                "organizations": "组织",
                "repositories": "仓库",
                "users": "用户",
                "Activate": "激活",
                "command mode": "命令模式",

                "Use filters in issues, pull requests, discussions, and projects": "在议题、拉取请求、讨论和项目中使用过滤器",
                "Search your issues, pull requests, and discussions": "搜索您的议题、拉取请求和讨论",
                "Filter to pull requests": "筛选拉取请求",
                "Filter to issues": "筛选议题",
                "Filter to discussions": "筛选讨论",
                "Filter to projects": "筛选项目",
                "Filter to open issues, pull requests, and discussions": "筛选打开的议题、拉取请求和讨论",

            // 议题页面
                "Edit issue title": "编辑议题标题",
                "Edit issue body": "编辑议题内容",
                "Transfer issue…": "转移议题…",
                "Delete issue…": "删除议题…",

        // 公共词 高频词
            "Follow": "关注",
            "Unfollow": "取消关注",
            "Star": "星标",
            "Stars": "星标",
            "Unstar": "已加星标",
            "Starred": "已加星标",
            "Fork": "复刻",
            "Save": "保存",
            "Saving…": "保存中…",
            "Saving...": "保存中…",
            "Save changes": "保存更改",
            "Update": "更新",
            "Updating": "更新中",
            "Updating…": "更新中…",
            "Updating...": "更新中…",
            "Delete": "删除",
            "Cancel": "取消",
            "Edit": "编辑",
            "Added on": "添加于",
            "Loading": "加载中",
            "Loading…": "载入中…",
            "Loading...": "载入中…",
            "Copy": "复制",
            "Copied!": "✅ 复制成功!",
            "Copy to clipboard": "复制到剪切板",
            "Interaction limits": "互动限制",
            "More options": "更多选项",
            "Got it!": "知道了！",
            "Skip this step": "跳过此步骤",
            "Pending": "待处理",
            "Unsubscribe": "取消订阅",
            "General": "常规",
            "(optional)": "（可选）",
            "Filters": "筛选",
            "Clear filter": "清除筛选",
            "Explore GitHub Sponsors": "探索 GitHub 赞助者",
            "Update profile": "更新个人资料",
            "Connect with Patreon": "关联 Patreon 账户",
            "Automatically feature my top funders of all time": "自动展示我的历史最高资助者",
            "I want to manually add my featured sponsors": "我要手动添加精选赞助者",
            "Add or remove": "添加或移除",
            "Give feedback": "反馈",
            "Give us your feedback": "向我们提供反馈意见",
            "Download": "下载",
            "View": "查看",
            "Create": "创建",

            "Close": "关闭",
            "Closed": "已关闭",
            "Open": "打开",
            "Reopen": "重新打开",

            "and": "和",
            ", and": "，和",
            "or": "或",
            ", or": "，或",
            "to": "到",
            "by": "由",
            "on": "于",
            "Use": "使用",
            "New": "新",

            "Learn more": "了解更多",
            "Learn More": "了解更多",
            "Learn more.": "了解更多。",
            ",": "，",
            ".": "。",

            "Prev": "上一页",
            "Previous": "上一页",
            "Next": "下一页",

            "Less": "更少",
            "More": "更多",

            "Show more": "显示更多",
            "Show less": "显示更少",

            "Load more…": "载入更多…",
            "Loading more…": "载入更多…",
            "Loading more...": "载入更多…",

            // 名词
                "Public": "公开",
                "Private": "私有",
                "Public archive": "公共归档",
                "Private archive": "私有归档",
                "Public template": "公共模板",
                "Public mirror": "公共镜像",
                "Code": "代码",
                "Overview": "概况",
                "Followers": "关注者",
                "Collaborators": "协作者",
                "collaborators": "协作者",
                "Sponsors": "赞助者",
                "Sponsoring": "赞助",
                "commit": "提交",
                "commits": "提交",
                "Organization": "组织",
                "People": "成员",
                "Teams": "团队",

            // 相对时间
                "just now": "刚刚",
                "now": "当前",
                "yesterday": "昨天",
                "last month": "上个月",

        // 验证标记浮动信息
            "This commit was created on GitHub.com and signed with GitHub’s": "此提交在 GitHub.com 上创建并签名，使用 GitHub 的",
            "This commit was created on GitHub.com and signed with GitHub's": "此提交在 GitHub.com 上创建并签名，使用 GitHub 的",
            "This commit was created on GitHub.com and signed with GitHub’s verified signature": "此提交在 GitHub.com 上创建并签名，使用 GitHub 的",
            "This commit was signed with the committer's": "此提交已签名，使用提交者的",
            "This tag was signed with the committer's": "此标签已签署，使用提交者的", // /<user-name>/<repo-name>/releases
            "This commit was signed with the committer’s": "此提交已签名，使用提交者的",
            "This tag was signed with the committer’s": "此标签已签署，使用提交者的", //
            "This commit is signed with the committer’s": "此提交已签名，使用提交者的",
            "’s contribution has been verified via GPG key.": "的贡献已通过 GPG 密钥验证。",
            "verified signature": "已验证签名",
            "The key has expired": "密钥已过期",
            "This commit is not signed, but one or more authors requires that any commit attributed to them is signed.": "此提交未签名，但一位或多位作者要求对归属于他们的任何提交进行签名。",
            "We had a problem verifying this signature. Please try again later.": "我们在验证此签名时遇到问题。请稍后再试。",
            "We were unable to verify this signature.": "我们无法验证此签名。",
            "This user has not yet uploaded their public signing key.": "此用户尚未上传其公共签名密钥。",

            "GPG key ID:": "GPG 密钥 ID：",
            "GPG Key ID:": "GPG 密钥 ID：",
            "SSH key Fingerprint:": "SSH 密钥指纹：",
            "SSH Key Fingerprint:": "SSH 密钥指纹：",
            "Learn about vigilant mode": "了解警戒模式",
            "The email in this signature doesn’t match the committer email.": "此签名中的电子邮箱与提交者的电子邮箱不相符。",
            "No user is associated with the committer email.": "提交者的电子邮箱未与用户相关联。",

            "Verified": "已验证",
            "Expired": "已过期",
            "Partially verified": "部分验证",
                "We cannot verify signatures from co-authors, and some of the co-authors attributed to this commit require their commits to be signed.": "我们无法验证来自共同作者的签名，并且此提交的某些共同作者要求对其提交进行签名。",
            "Unverified": "未验证",
                "Upload your public signing GPG key": "上传您的公共签名 GPG 密钥",
                "to verify your signature.": "以验证您的签名。",

        // 邮箱验证提示
            "Please verify your email address to access all of GitHub's features.": "请验证您的电子邮箱地址以便开启所有 GitHub 功能。",
            "Configure email settings": "修改电子邮箱设置",
            "Your email was verified.": "您的电子邮箱地址验证成功！",

        // 标签提示
            "New feature or request": "新功能或要求",

        // 更换新手机, 要求重新下载恢复码的全局提醒
            "Don't get locked out - if you get a new phone this season, be sure to transfer your authenticator app data to the new phone. Enable cloud back up if your authenticator app supports it and consider": "不要被锁在门外——如果您在这个季节买了一部新手机，请务必将您的身份验证器应用数据传输到新手机。如果您的身份验证器应用支持云备份，请启用它并考虑",
            "redownloading your recovery codes": "重新下载您的恢复码",
            ", just to be safe.": "，以确保安全。",

        // 刷新会话提示条
            "You signed in with another tab or window.": "您使用其他标签页或窗口登录。",
            "Reload": "重新加载",
            "to refresh your session.": "以刷新您的会话",

        // Cookie 设置
            "Manage cookie preferences": "管理 Cookie 偏好设置",
            "Most GitHub websites use cookies. Cookies are small text files placed on your device to store data so web servers can use it later. GitHub and our third-party partners use cookies to remember your preferences and settings, help you sign in, show you personalized ads, and analyze how well our websites are working. For more info, see the Cookies and similar technologies section of the": "大多数 GitHub 网站都使用 Cookie。Cookie 是保存在您的设备上的小型文本文件，用于存储数据，以便 Web 服务器稍后使用。GitHub 和我们的第三方合作伙伴使用 Cookie 来记住您的偏好和设置、帮助您登录、向您显示个性化广告以及分析我们网站的运行情况。有关更多信息，请参阅隐私声明中的",
            "Privacy Statement": "Cookie 和类似技术部分",
            "Accept": "接受",
            "Reject": "拒绝",
            "Reset all": "重置全部",
            "Required": "必要的",
            "GitHub uses required cookies to perform essential website functions and to provide the services. For example, cookies are used to log you in, save your language preferences, provide a shopping cart experience, improve performance, route traffic between web servers, detect the size of your screen, determine page load times, improve user experience, and for audience measurement. These cookies are necessary for our websites to work.": "GitHub 使用必需的 Cookie 来执行基本网站功能并提供服务。例如，Cookie 用于登录、保存您的语言偏好、提供购物车体验、提高性能、在 Web 服务器之间路由流量、检测屏幕大小、确定页面加载时间、改善用户体验以及用于受众测量。这些 Cookie 是我们网站正常运行所必需的。",
            "Analytics": "分析",
            "We allow third parties to use analytics cookies to understand how you use our websites so we can make them better. For example, cookies are used to gather information about the pages you visit and how many clicks you need to accomplish a task. We also use some analytics cookies to provide personalized advertising.": "我们允许第三方使用分析性 Cookie 来了解您如何使用我们的网站，以便我们改进网站。例如，Cookie 用于收集有关您访问的页面以及完成任务所需的点击次数的信息。我们还使用一些分析性 Cookie 来提供个性化广告。",
            "Social Media": "社交媒体",
            "GitHub and third parties use social media cookies to show you ads and content based on your social media profiles and activity on GitHub's websites. This ensures that the ads and content you see on our websites and on social media will better reflect your interests. This also enables third parties to develop and improve their products, which they may use on websites that are not owned or operated by GitHub.": "GitHub 和第三方使用社交媒体 Cookie 根据您的社交媒体个人资料和 GitHub 网站上的活动向您显示广告和内容。这可以确保您在我们的网站和社交媒体上看到的广告和内容将更好地反映您的兴趣。还使第三方能够开发和改进它们的产品，它们可能会在不由 GitHub 拥有或运营的网站上使用这些产品。",
            "Advertising": "广告",
            "In addition, GitHub and third parties use advertising cookies to show you new ads based on ads you've already seen. Cookies also track which ads you click or purchases you make after clicking an ad. This is done to show you ads that are more relevant to you and for business purposes with our advertising partners. For example, cookies are used to detect when you click an ad and to show you ads based on your social media interests and website browsing history.": "此外，GitHub 和第三方使用广告 Cookie 根据您已经看过的广告向您显示新广告。Cookie 还会跟踪您点击的广告或点击广告后进行的购买。这样做是为了向您显示与您更相关的广告，并用于与我们的广告合作伙伴开展业务。例如，Cookie 用于检测您何时点击广告，并根据您的社交媒体兴趣和网站浏览历史记录向您显示广告。",

        // 日历
            "Jan": "1月",
            "Feb": "2月",
            "Mar": "3月",
            "Apr": "4月",
            "May": "5月",
            "Jun": "6月",
            "Jul": "7月",
            "Aug": "8月",
            "Sep": "9月",
            "Oct": "10月",
            "Nov": "11月",
            "Dec": "12月",

            "January"   : "1月",
            "February"  : "2月",
            "March"     : "3月",
            "April"     : "4月",
            "June"      : "6月",
            "July"      : "7月",
            "August"    : "8月",
            "September" : "9月",
            "October"   : "10月",
            "November"  : "11月",
            "December"  : "12月",

            "Sun"  : "周日",
            "Mon"  : "周一",
            "Tue"  : "周二",
            "Wed"  : "周三",
            "Thu"  : "周四",
            "Fri"  : "周五",
            "Sat"  : "周六",

        // 语言名称（仅适配热门语言
            "Arabic": "阿拉伯文",
            "Chinese": "中文",
            "English": "英文",
            "French": "法文",
            "German": "德文",
            "Greek, Modern": "希腊文",
            "Italian": "意大利文",
            "Japanese": "日文",
            "Korean": "韩文",
            "Latin": "拉丁文",
            "Portuguese": "葡萄牙文",
            "Russian": "俄文",
            "Sichuan Yi, Nuosu": "彝文", // 存疑
            "Spanish, Castilian": "西班牙文",
            "Thai": "泰文",
            "Tibetan": "藏文",
            "Vietnamese": "越南文",
            "Zhuang, Chuang": "壮文", // 存疑

        // Copilot 窗口
            // 顶部
            "All repositories": "所有仓库",
            "Back": "返回",
            "Conversation options": "选项",
                "Enable custom instructions": "启用个人指导",
                "Disable custom instructions": "禁用个人指导",
                "Personal instructions": "个人指导",
                    "Set up Copilot to align with your workflows and preferences. These instructions will only impact your personal conversation.": "设置 Copilot 以符合您的工作流和偏好。这些指导仅影响您的个人对话。",
                    "Your instructions": "您的指导",
                        "Role": "角色",
                        "Communication": "通信",
                        "Code preferences": "代码偏好",
                    "characters": "字符",
                "Delete conversation": "删除对话",
                "View all conversations": "查看全部对话",
                    "There are no conversations at the moment.":"目前没有对话。",
                    "Start a new conversation":"开始新对话",
                    "Active conversations": "最近对话",
                    "All conversations": "所有对话",
                    // 删除
                        "Are you sure? This can’t be undone.": "您确定吗？此操作无法撤销。",
            "Continue in immersive": "全屏对话",
            "Close chat": "关闭",

            "public": "公共",
            "repository": "仓库",

            "Ask Copilot": "询问 Copilot",
                "Select a repository to get started. Ask questions about your codebase to get answers fast and learn your way around.": "选择一个仓库即可开始。询问有关代码库的问题，以快速获得答案并了解相关知识。",
                "uses AI. Check for mistakes.": "使用 AI。请检查错误。",
            "Search repositories to chat about": "搜索要讨论的仓库",
            "Recent repositories": "最近访问",
            "General purpose chat": "普通对话",

            "Loading Conversation": "加载中",
            "Chatting about code and programming": "讨论关于代码和编程",
            // 对话框
            "Ask about the repository:": "询问关于此仓库的信息：",
            "Ask about the tree comparison:": "询问关于比较的信息：",
            "How can I help you?": "有什么可以帮忙？",
            "Attach": "附件",
            "Attach files or symbols": "附加文件或符号",
                "Fetching files, folders, and symbols…": "正在获取文件（夹）和符号…",
            "Add an extension": "添加扩展",
                //"Files and symbols…": "文件和符号…",
                "Files, folders, and symbols": "文件（夹）和符号…",
                    "First attach a repository": "请先附加仓库",
                    "Select files, folders, and symbols": "选择文件（夹）和符号",
                    "Choose a repository to browse for files, folders, and symbols.": "选择仓库以浏览文件（夹）和符号。",
                    //"Attach files and symbols": "附加文件和符号",
                        //"Choose which files and symbols you want to chat about. Use fewer references for more accurate responses.": "选择您想要讨论的文件和符号。使用较少的参考资料即可获得更准确的回复。",
                        "Choose what you want to chat about. Use fewer references for more accurate responses.": "选择您想要讨论的内容。使用较少的参考资料即可获得更准确的回复。",
                        "Search files and symbols": "搜索文件和符号",
                        "Current attachments": "当前附件",
                        "Symbols": "符号",
                "Repository…": "仓库…",
                    "Attach a repository": "附加仓库",
                        "Search repositories": "搜索仓库",
                        "Fetching repositories…": "正在获取仓库",
                "Repository": "仓库",
                "Repositories…": "仓库…",
                    "Select a repository": "选择仓库",
                    "Select repositories": "选择仓库",
                    "Items will be filtered as you type": "输入时将自动筛选项目",
                    "Select folders and files in": "选择以下仓库中的文件夹和文件：",
                        "Choose repositories to chat about.": "选择以聊天",
                        "Choose a repository to chat about.": "选择以聊天",
                "Remove topic": "移除主题",
                "Add repositories, files, and spaces": "添加仓库、文件和空间",
                "Add files, and spaces": "添加文件和空间",
                "Upload from computer": "上传本机文件",
                "Files and folders": "文件和文件夹",
                "Spaces…": "空间…",
                    "Select a space": "选择一个空间",
                    "Recent spaces": "最近使用的空间",
                    "Filter items": "筛选项目",
                    "No spaces found": "未找到空间",
                    "You can create a new space to get started.": "您可以创建一个新空间以开始使用。",
                    "Create a new space": "创建新空间",
                "Create your first space": "创建您的第一个空间",
                "Extensions…": "扩展…",
                "Extensions": "扩展",
                    "Chat with your favorite tools and services": "使用您最喜欢的工具和服务聊天",
                    "Browse the marketplace to find extensions for the tools and services you rely on": "浏览市场以查找您所依赖的工具和服务的扩展",
                    "Browse marketplace": "前往市场",
            "Add attachment": "添加附件",
            "Remove topic": "移除主题",
            "Convert to file": "转成文件",
            "Remove": "移除",
            "Attachments options": "附件选项",
                "Remove attachments": "移除附件",
            "Send now": "发送",
            "Stop response": "停止响应",
            // 反馈
            "Rate your experience": "反馈",
            "Give feedback on Issues": "反馈议题意见",
                "Hate": "很差",
                "Dislike": "差",
                "Neutral": "一般",
                "Like": "好",
                "Love": "很好",
            "Message": "留言",
                "Tell us what you liked or what could be better": "请告诉我们您喜欢什么，或者哪里可以改进",
            "Please don't include sensitive, confidential, or personal data. Your feedback helps us improve our services in line with our": "请不要包含敏感、机密或个人数据。您的反馈有助于我们改进服务，相关处理遵循我们的",
            "Privacy Policy": "隐私政策",
            "Cancel": "取消",
            "Send": "发送",

            "View token usage": "查看 Token 消耗",
                "Included credits": "包含额度",
                    "Learn more about Included credits": "了解更多关于包含额度的信息",
                    "AI credits included with your plan, reset monthly. Enable additional usage to continue with pay-as-you-go credits once you run out of your included usage.": "套餐内包含的 AI 额度，每月重置。启用额外用量后，套餐内用量耗尽时可继续使用按量付费额度。",
                    "Included credits. AI credits included with your plan, reset monthly. Enable additional usage to continue with pay-as-you-go credits once you run out of your included usage.": "包含额度。套餐内包含的 AI 额度，每月重置。启用额外用量后，套餐内用量耗尽时可继续使用按量付费额度。",
                "Resets": "重置于",
                "Refresh for latest usage": "刷新以获取最新用量",
            // 响应状态
                "Copilot is responding…": "Copilot 响应中…",
                "creating plan": "创建计划中",
                "getting data": "获取数据中",
                "Using the GitHub API to search pull requests": "正在使用 GitHub API 搜索拉取请求",
                "Using the GitHub API to get latest release": "正在使用 GitHub API 获取最新发行版",
                    "Copilot used the": "Copilot 已使用",
                    "Issue API": "议题 API",
                    "tool": "工具",

            // 聊天内容 - 创建拉取请求
                "Are you sure?": "您确定吗？",
                    "Are you sure you wish to execute the \"Create pull request with Copilot coding agent\" tool?": "您确定要执行“使用 Copilot 编程智能体创建拉取请求”工具吗？",
                    "Allow": "允许",
                    "Dismiss": "关闭",

                "accepted": "允许",
                    "the action": "此操作",

            // 引用
                "More reference options": "更多引用选项",
                    "Attach to chat": "附加至聊天",
                    "Raw": "源码",
                    "Show content": "显示内容",
                        "above": "上方",
                        "below": "下方",
                    "Reference details": "引用信息",
                        "contributor": "贡献者",
                        "contributors": "贡献者",
                        "updated": "更新于",

            // 报错
                "Copilot was interrupted before it could finish this message.": "Copilot 在完成此消息之前被中断。",

            "Please don’t include sensitive, confidential, or personal data. Your anonymous feedback helps us improve our services in line with our": "请不要包含敏感、机密或个人数据。您的匿名反馈有助于我们改进服务，根据",
            "Privacy Policy": "隐私政策",
            "Send": "发送",
            "Task": "任务",
            "Create task": "创建任务",
            "uses AI. Check for mistakes.": "使用 AI。请检查错误。",

            "Copy code": "复制代码",
            "Copied!": "复制成功！",

            "Good response": "点赞",
                "positive feedback submitted": "已提交正面反馈",
            "Bad response": "点踩",
            "Retry": "请重试",

            "Give additional feedback": "提交额外反馈",
                "Would you like to participate in our research?": "您愿意参与我们的研究吗？",
                "You will be compensated for your time": "您的时间将得到补偿。",
                "Book a session": "预约",
                "No, thanks": "不，谢谢",

            "Chats": "聊天",
            "No chats yet": "还没有聊天",
            "Ask Copilot anything on the right to start your first chat.": "在右侧询问 Copilot 任何问题，开始您的第一次聊天。",

            "Agent sessions": "智能体会话",
                "New agent session": "新建智能体会话",
                "No agents running": "没有智能体任务运行",
                "You can now ask Copilot to work on a task for you in the background, creating a pull request which you can review.": "您现在可以请求 Copilot 在后台处理任务，创建一个拉取请求供您审查。",
                "Agent mode": "智能体模式",
                "Agents now support a broader set of functionality, like helping you create an implementation plan or conducting deep research on a codebase.": "智能体现支持更广泛的能力，例如帮助您制定实现计划或在代码库上执行深度研究。",
                "Learn more about Copilot cloud agent": "了解更多关于 Copilot 云端智能体",
                "Copilot cloud agent": "Copilot 云端智能体",
                "Got it": "知道了",

            "Explore the latest Copilot launches from Universe ’25": "探索 Universe ’25 的最新 Copilot 启动",
            "See what’s new": "查看最新内容",
            "Explore GitHub’s latest tools shaping agentic software and developer choice.": "探索 GitHub 最新的工具，塑造智能化的软件和开发者选择。",

            "Select a custom agent": "选择自定义智能体",
                "Create an agent": "新建智能体",

            "Start task": "开始任务",

            "Recent agent sessions": "最近智能体会话",
            "Recent sessions": "最近任务",
                "No sessions found. Create one by sending a prompt above.": "没有找到任务。通过发送提示来创建一个。",

            // 空间
            "Duplicate": "复制",
            "Duplicate Space": "复制空间",
            "Spaces are now available through the GitHub MCP in VSCode.": "空间现在可以通过 VSCode 的 GitHub MCP 使用。",
            "Spaces are available in VSCode! Get started using Spaces with the GitHub MCP server.": "空间现已支持 VSCode！通过 GitHub MCP 服务器开始使用空间。",
            "Install": "安装",
            "Spaces organize your files, pull requests, issues, and standards so Copilot can give more relevant help for your work.": "空间组织您的文件、拉取请求、议题和标准，以便 Copilot 为您的工作提供更相关的帮助。",
            "Create space": "创建空间",
            "Search...": "搜索…",
            "Shared with me":"与我共享的空间",
            "Start your first space": "开始您的第一个空间",
            "Need help? Read the docs": "需要帮助？阅读文档",
            "Generate code": "生成代码",
            "Produce code that follows your team's patterns.": "生成符合团队规范的代码。",
            "Share knowledge": "分享知识",
            "Centralize docs so your team can quickly find answers.": "集中管理文档，让团队快速找到答案。",
            "Plan projects": "规划项目",
            "Create requirements and issues your team can ship.": "创建团队可交付的需求与议题。",
            "New Space": "新空间",
            "Space name": "空间名称",
            "Choose a name that describes your project or use case": "选择一个描述您的项目或用例的名称",
            "Only you will be able to see this space.": "只有您可以看到此空间。",
            "Create Space": "创建空间",
            "Install MCP": "安装 MCP",
            "Add a short description to explain this space's purpose (e.g., 'Frontend design system' or 'API docs hub').": "添加一个简短的描述，解释此空间的用途（例如，'前端设计系统'或'API 文档中心'）。",
            "Add files": "添加文件",
            "Define Copilot’s role, focus, and what to avoid in this space. Ex. “You are a [role]. Follow our [framework/patterns] to [type of task]. Avoid [practices or tools] unless specified”.": "定义 Copilot 的角色、焦点和在此空间中避免的内容。例如，“您是 [角色]。遵循我们的 [框架/规范] 来 [任务类型]。除非另有说明，否则避免 [实践或工具]。”",
            "Sources": "来源",
            "Conversations": "对话",
            "Add sources": "添加来源",
                "Add repository": "添加仓库",
                "Add files from repository": "从仓库添加文件",
                "Link files, pull requests, and issues": "链接文件、拉取请求和议题",
                "Local": "本地",
                "Upload a file": "上传文件",
                "Add text content": "添加文本内容",
            "Add sources to get started": "添加来源以开始",
            "Provide files, docs, issues, or repositories so Copilot can give more relevant answers.": "提供文件、文档、议题或仓库，以便 Copilot 为您提供更相关的答案。",
            "Start a new conversation in this space by typing in the input box at the top.": "通过在顶部输入框中输入，开始在此空间中的新对话。",
            "Space not found": "空间未找到",
            "This URL may be incorrect, you're signed out of your organization, or the Space may have been deleted.": "此 URL 可能不正确，您已退出组织，或空间可能已被删除。",
            "Manage session": "管理会话",
            "View pull request": "查看拉取请求",
            "View verbose logs": "查看详细日志",
            "More actions": "更多操作",
            "Copilot started work": "Copilot 开始工作",
            "Summary": "摘要",
            "Copy head branch name to clipboard": "复制头分支名称到剪贴板",
            "Edit title": "编辑标题",
            "Dismiss banner": "关闭",

        // React 版全局导航（原 reactGlobalNavLabels 并入公共词库，随普通文本节点翻译）
            "Repository navigation": "仓库导航",
            "Wiki": "Wiki",
            "Security and quality": "安全和质量",
            "Releases": "发行版",
            "Models": "模型",
            "Open quick search dialog, type / to search": "打开快速搜索对话框，键入 / 搜索",
            "Quick search": "快速搜索",
            "Search or jump to…": "搜索或跳转到…",
            "Search or jump to": "搜索或跳转到",
            "Search suggestions": "搜索建议",
            "Clear search": "清除搜索",
            "Recent": "最近",
            "Breadcrumbs": "面包屑导航",
            "Search code, repositories, users, issues, pull requests...": "搜索代码、仓库、用户、议题、拉取请求...",
            "Clear": "清除",
            "Saved searches": "保存搜索",
            "Use saved searches to filter your results more quickly": "使用保存的搜索快速筛选结果",
            "Create saved search": "创建保存的搜索",
            "Provide feedback": "提供反馈",
            "Submit feedback": "提交反馈",
            "Name": "名称",
            "Query": "查询",
            "0 suggestions.": "0 条建议。",
            "To see all available qualifiers, see our documentation.": "要查看全部可用限定符，请参阅文档。",
            "Following": "正在关注",
            "Activity": "活动",
            "Branches": "分支",
            "Tags": "标签",
            "Open Copilot chat": "打开 Copilot 聊天",
            "Chat with Copilot, Start a new Copilot thread": "与 Copilot 聊天，启动新的 Copilot 对话",
            "Billing": "账单",
            "Copilot": "GitHub Copilot",
            "User navigation": "用户导航",
            "Products selector": "产品选择器",
            "Products selector navigation": "产品选择器导航",
            "Git LFS": "Git LFS",
            "Sandbox": "沙箱",
            "Spark": "Spark",
            "Breadcrumb": "面包屑导航",
            "Sponsors dashboard navigation": "赞助者仪表板导航",
            "Sponsors Navigation": "赞助者导航",

    },
    "regexp": [ // 正则翻译
        // React 新版搜索弹层
        [/Jump to (.+), repository/, "跳转到 $1 仓库"],

        [/^Settings: ([^\s/]+\/[^\s/]+)$/, "设置：$1"],
        [/^([\d,]+) repositor(?:y|ies) found$/, "找到 $1 个仓库"],
        [/^(\d+) characters? remaining$/, "还可输入 $1 个字符"],
        // Copilot 窗口
        [/Chatting about ([^ ]+)/, "关于 $1 的对话"],
        [/Chatting with (\d+) attachments?/, "附加 $1 个附件"],
        //[/Public code references from 4 repositories/, ""],
        [/Public code references from (\d+) repositor(y|ies)/, "公共代码，引用自 $1 个仓库"],
        [/(\d+) references?/, "$1 条引用"],
        [/(\d+) lines? \((\d+) loc\) ·/, "$1 行（$2 非空行）·"],  // loc = 代码行（line of code）= 行数 - 空行数（lines - blank lines）
        [/Using the GitHub API to search for issues assigned to user ([^ ]+)/, "使用 GitHub API 搜索分配给用户 $1 的议题"],
        [/Chatting with (\d+) attachments?/, "附件 $1 个"],
        [/Choose items from ([^ ]+) to chat about. Use fewer references for more accurate responses./, "从 $1 中选择项目来进行交流。使用较少的引用以获得更准确的回答。"],
        [/Choose files, folders, and symbols from ([^ ]+) to chat about. Use fewer references for more accurate responses./, "选择 $1 中的文件（夹）和符号进行聊天。引用越少，回复越准确。"],
        [/Delete conversation: \"(.+)\"/, "删除对话：“$1”"],
        // 智能体
        [/Branch: (.+)/, "分支：$1"],
        [/Agent: (.+)/, "智能体：$1"],
        [/Resets on /, "重置于 "],
        [/^AI credits$/, "AI 额度"],

        /**
         * 匹配时间格式
         *
         * 月 日 或 月 日, 年
         * Mar 19, 2015 – Mar 19, 2016
         * January 26 – March 19
         * March 26
         *
         * 不知道是否稳定, 暂时先试用着. 2016-03-19 20:46:45
         *
         * 更新于 2021-10-04 15:19:18
         * 增加 带介词 on 的格式，on 翻译不体现
         * on Mar 19, 2015
         * on March 26
         *
         * 更新于 2021-10-10 13:44:36
         * on 星期(简写), 月 日 年  // 个人访问令牌 有效期
         * on Tue, Nov 9 2021
         *
         * 2021-10-19 12:04:19 融合更多规则
         *
         * 4 Sep
         * 30 Dec 2020
         *
         * on 4 Sep
         * on 30 Dec 2020
         *
         * 2021-11-22 12:51:57 新增 格式
         *
         * 星期(全称), 月 日, 年 // 仓库-->洞察-->流量 图示标识
         * Sunday, November 14, 2021
         *
         * 星期(全称), 日 月 年// 仓库-->洞察-->贡献者 和 仓库-->洞察-->代码频率
         * Sunday, 4 Jul 2023
         *
         * 更新于 2023-07-04 13:19:21
         * 新增前缀词, 减少二次组织翻译
         *  Updated Jul 4            // 仪表板页面 仓库标签卡
         *  Commits on Jul 4, 2023   // 提交页面、仓库拉取请求页->提交卡
         *  Joined on Jul 4, 2023    // 追星者，关注者页面
         *
         * 更新于 2023-11-11 16:48:02
         * 个人资料页->贡献卡
         * 日期带后缀
         * on March 19th.
         * on August 22nd.
         * on August 21st.
         *
         * Tip:
         * 正则中的 ?? 前面的字符 重复0次或1次
         * 正则中的 ?: 非捕获符号(即关闭圆括号的捕获能力) 使用方法 (?: 匹配规则) -->该匹配不会被捕获 为 $数字
         */
        [/(^Updated (?:on )?|^Commits on |^Joined on |on )?(?:(Sun(?:day)?|Mon(?:day)?|Tue(?:sday)?|Wed(?:nesday)?|Thu(?:rsday)?|Fri(?:day)?|Sat(?:urday)?)?,? )?(?:(\d{1,2})(?:st.|nd.|rd.|th.)?)? ?(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?) ?(\d{1,2})?,? (\d{4})?/g, function (all, prefix, week, date1, month, date2, year) {
            var prefixKey = {
                "Updated "   : "更新于 ",
                "Commits on ": "提交于 ",
                "Joined on " : "加入于 ",
                //"Submitted ": "提交于 ", // 教育
            };
            var weekKey = {
                "Sun"  : "周日",
                "Mon"  : "周一",
                "Tue"  : "周二",
                "Wed"  : "周三",
                "Thu"  : "周四",
                "Fri"  : "周五",
                "Sat"  : "周六"
            };
            var monthKey = {
                "Jan": "1月",
                "Feb": "2月",
                "Mar": "3月",
                "Apr": "4月",
                "May": "5月",
                "Jun": "6月",
                "Jul": "7月",
                "Aug": "8月",
                "Sep": "9月",
                "Oct": "10月",
                "Nov": "11月",
                "Dec": "12月"
            };

            // 处理日期
            var date = date1 ? date1 : date2;
            var formattedDate = (year ? year + '年' : '') + monthKey[month.substring(0, 3)] + (date ? date + '日' : '');

            // 处理星期
            var formattedWeek = week ? '，' + weekKey[week.substring(0, 3)] : '';

            // 返回翻译结果
            return (prefixKey[prefix] ? prefixKey[prefix] : '') + formattedDate + formattedWeek;
        }],
        /**
         * 相对时间格式处理
         *
         * 更新于 2021-11-21 16:47:14
         * 1. 添加 前缀词
         *    over xxx ago // 里程碑页面 最后更新时间
         *    about xxx ago // 里程碑页面 最后更新时间
         *    almost xxx ago // 里程碑页面 最后更新时间
         *    less than xxx ago // 导出账户数据
         * 2. xxx之内的相对时间格式
         *  in 6 minutes // 拉取请求页面
         *
         * 更新于 2021-11-22 11:54:30
         * 1. 修复 Bug: 意外的扩大了匹配范围(不带前缀与后缀的时间) 干扰了带有相对时间的其他规则
         *  7 months
         */
         [/^just now|^now|^last month|^yesterday|\b(?:(over|about|almost|in) |)(an?|\d+) ?(second|minute|hour|day|month|year)s?\b( ago\b|)/, function (all, prefix, count, unit, suffix, _offset, text) {
            if (all === 'now') {
                return '现在';
            }
            if (all === 'just now') {
                return '刚刚';
            }
            if (all === 'last month') {
                return '上个月';
            }
            if (all === 'yesterday') {
                return '昨天';
            }
            // 无 ago 或 in 的时长只匹配整个文本，避免误译 a second monitor 等短语。
            if (!suffix && prefix !== 'in' && all !== text) {
                return all;
            }
            if (count[0] === 'a') {
                count = '1';
            } // a, an 修改为 1

            var unitKey = {second: '秒', minute: '分钟', hour: '小时', day: '天', month: '个月', year: '年'};

            if (suffix) {
                return (prefix === 'about' || prefix === 'almost' ? '大约 ' : prefix === 'less than' ? '不到 ' : '') + count + ' ' + unitKey[unit] + (prefix === 'over' ? '多之前' : '之前');
            } else {
                return count + ' ' + unitKey[unit] + (prefix === 'in' ? '之内' : '之前');
            }
        }],
        /**
         * 匹配时间格式 2
         *
         * in 5m 20s
         */
        [/^(?:(in) |)(?:(\d+)m |)(\d+)s/,function (all, prefix, minute, second) {
            all = minute ? minute + '分' + second + '秒' : second + '秒';
            return (prefix ? all + '之内' : all);
        }],

        // 其他翻译
        [/to enable two-factor authentication as an additional security measure. Your activity on GitHub includes you in this requirement. You will need to enable two-factor authentication on your account before ?(.+?), or be restricted from account actions./, "启用双因素身份验证（2FA）作为额外安全措施。您在 GitHub 上的活动让您接收到此要求。您将需要在 $1 前启用双因素身份验证，否则会被限制账户操作。"],
    ],
    "time-regexp": [ // 时间正则翻译专项
        /**
         * 匹配时间格式
         *
         * 月 日 或 月 日, 年
         * Mar 19, 2015 – Mar 19, 2016
         * January 26 – March 19
         * March 26
         *
         * 不知道是否稳定, 暂时先试用着. 2016-03-19 20:46:45
         *
         * 更新于 2021-10-04 15:19:18
         * 增加 带介词 on 的格式，on 翻译不体现
         * on Mar 19, 2015
         * on March 26
         *
         * 更新于 2021-10-10 13:44:36
         * on 星期(简写), 月 日 年  // 个人访问令牌 有效期
         * on Tue, Nov 9 2021
         *
         * 2021-10-19 12:04:19 融合更多规则
         *
         * 4 Sep
         * 30 Dec 2020
         *
         * on 4 Sep
         * on 30 Dec 2020
         *
         * 2021-11-22 12:51:57 新增 格式
         *
         * 星期(全称), 月 日, 年 // 仓库-->洞察-->流量 图示标识
         * Sunday, November 14, 2021
         *
         * Tip:
         * 正则中的 ?? 前面的字符 重复0次或1次
         * 正则中的 ?: 非捕获符号(即关闭圆括号的捕获能力) 使用方法 (?: 匹配规则) -->该匹配不会被捕获 为 $数字
         */
        [/(?:on |)(?:(\d{1,2}) |)(?:(Sun(?:day)?|Mon(?:day)?|Tue(?:sday)?|Wed(?:nesday)?|Thu(?:rsday)?|Fri(?:day)?|Sat(?:urday)?), |)(?:(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May(?:)??|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?:,? |$))(\d{4}|)(\d{1,2}|)(?:,? (\d{4})|)/g, function (all, date1, week, month, year1, date2, year2) {
            var weekKey = {
                "Sun"  : "周日",
                "Mon"  : "周一",
                "Tue"  : "周二",
                "Wed"  : "周三",
                "Thu"  : "周四",
                "Fri"  : "周五",
                "Sat"  : "周六",
            };
            var monthKey = {
                "Jan": "1月",
                "Feb": "2月",
                "Mar": "3月",
                "Apr": "4月",
                "May": "5月",
                "Jun": "6月",
                "Jul": "7月",
                "Aug": "8月",
                "Sep": "9月",
                "Oct": "10月",
                "Nov": "11月",
                "Dec": "12月"
            };
            var date = date1 ? date1 : date2;
            var year = year1 ? year1 : year2;
            return (year ? year + '年' : '') + monthKey[month.substring(0, 3)] + (date ? date + '日' : '') + (week ? ', ' + weekKey[week.substring(0, 3)] : '');
        }],
        /**
         * 相对时间格式处理
         *
         * 更新于 2021-11-21 16:47:14
         * 1. 添加 前缀词
         *    over xxx ago // 里程碑页面 最后更新时间
         *    about xxx ago // 里程碑页面 最后更新时间
         *    almost xxx ago // 里程碑页面 最后更新时间
         *    less than xxx ago // 导出账户数据
         * 2. xxx之内的相对时间格式
         *  in 6 minutes // 拉取请求页面
         *
         * 更新于 2021-11-22 11:54:30
         * 1. 修复 Bug: 意外的扩大了匹配范围(不带前缀与后缀的时间) 干扰了带有相对时间的其他规则
         *  7 months
         */
        [/^just now|^now|^last year|^last month|^last week|^yesterday|(?:(over|about|almost|in) |)(an?|\d+)(?: |)(seconds?|minutes?|hours?|days?|months?(?!ly)|years?(?!ly)|weeks?(?!ly))(?!\w)( ago|)(?!\s+after\b)/, function (all, prefix, count, unit, suffix) {
            if (all === 'now') {
                return '现在';
            }
            if (all === 'just now') {
                return '刚刚';
            }
            if (all === 'last year') {
                return '最近 1 年';
            }
            if (all === 'last month') {
                return '上个月';
            }
            if (all === 'last week') {
                return '上周';
            }
            if (all === 'yesterday') {
                return '昨天';
            }
            if (count[0] === 'a') {
                count = '1';
            } // a, an 修改为 1

            unit = unit.replace(/s$/, '');
            var unitKey = {second: '秒', minute: '分钟', hour: '小时', day: '天', month: '个月', year: '年', week: '周'};

            if (suffix) {
                return (prefix === 'about' || prefix === 'almost' ? '大约 ' : prefix === 'less than' ? '不到 ' : '') + count + ' ' + unitKey[unit] + (prefix === 'over' ? '多之前' : '之前');
            } else {
                return count + ' ' + unitKey[unit] + (prefix === 'in' ? '之内' : '之前');
            }
        }],
        [/(\d+)(y|h|d|w|m)/, function (all, count, suffix) {
            var suffixKey = {y: '年', h: '小时', d: '天', w: '周', m: '个月'};

            return count + ' ' + suffixKey[suffix] + '之前';
        }],
    ],
    "title": {
        "static": {
            "GitHub · Where software is built": "GitHub · 软件构建的地方",
            "Page not found · GitHub": "找不到页面 · GitHub",
        },
        "regexp": [],
    },
}));

defineI18nPage(I18N["zh-CN"], "orgs-public", () => ({ // 组织公共部分
    "static": { // 静态翻译
        "Because of that, your organization is hidden from the public. If you believe this is a mistake,": "因此，您的组织已对公众隐藏。如果您认为这是一个错误，",
        "contact support": "联系支持",
        "to have your organization’s status reviewed.": "以便审核您组织的状态。",
    },
    "regexp": [ // 正则翻译
        [/Invite someone to/, "邀请加入到组织"],
        [/New team in/, "新建团队在组织"],
        [/New repository in/, "新建仓库在组织"],
        [/The (.+) organization has been flagged\./, "$1 组织已被标记。"],
        [/This organization was marked as archived by an administrator on (.+). It is no longer maintained./, (match, p1) => {
            const dateRegExp = I18N["zh-CN"]["public"]["time-regexp"];
            const translatedDate = dateRegExp.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), p1);
            return `该组织已由管理员于 ${translatedDate} 归档。不再维护。`;
        }],
        [/You are now a member of ([^ ]+)!/, "您现在是 $1 的成员了！"],
    ],
}));

defineI18nPage(I18N["zh-CN"], "page-profile-public", () => ({ // 个人首页（含组织）
    "static": { // 静态翻译
        // 左侧用户信息栏
            "Change your avatar": "修改头像",
            "they/them": "他们",
            "she/her": "她",
            "he/him": "他",
            "You have blocked this user": "您已拉黑此用户",
            "Follow": "关注",
            "Sponsor": "赞助",
            "follower": "关注者",
            "followers": "关注者",
            "following": "关注",
            "Followed by": "共同关注者：",
            "Joined": "加入于",
            "Achievements": "成就",
            "Highlights": "高光时刻",
                "Label: Pro": "标签：专业版",
            "Developer Program Member": "开发者计划成员",
            "security advisory credits": "个安全咨询分",
            "security advisory credit": "个安全咨询分",
            "Organizations": "组织",
            "Block or Report user": "拉黑或举报",
            "Unblock or report user": "取消拉黑或举报",
            "- same time": "- 时间相同",

            // 编辑个人资料
                "Edit profile": "编辑个人资料",
                "Name": "名称",
                "Display": "显示",
                    "badge.": "徽章。",
                "Bio": "个人简介",
                "Add a bio": "添加个人简介",
                    "You can": "您可以",
                    "@mention": "@用户名或组织名",
                    "other users and organizations to link to them.": "链接到其他用户和组织。",
                "Pronouns": "代词",
                    "Don't specify": "不说明",
                    "they/them": "他们",
                    "she/her": "她",
                    "he/him": "他",
                    "Custom": "自定义",
                "Company": "公司",
                "Location": "位置",
                "Display current local time": "显示当前当地时间",
                "same time": "相同时间",
                "Website": "网站",
                "Social accounts": "社交账户",
                "Link to social profile": "链接到社交账户",
                "Link to social profile 1": "链接到社交账户",
                "Link to social profile 2": "链接到社交账户",
                "Link to social profile 3": "链接到社交账户",
                "Link to social profile 4": "链接到社交账户",

            // 成就浮动界面
                // 北极代码库贡献者
                    "Arctic Code Vault Contributor": "北极代码库贡献者",
                        "History": "历史",
                        "100% unlocked": "100% 解锁",
                        "· Unlocked": "· 解锁于",
                        "these repositories, and more, were archived": "这些仓库以及更多仓库已归档",
                // YOLO
                    "You want it? You merge it.": "您想要它？您合并它。",
                    "inaccessible": "已删库",
                    "Merged without a review": "未经审查即合并",
                // Pull Shark
                    "Pull Shark": "合纵连横",
                    "Bronze unlocked": "青铜已解锁",
                    "Bronze and Silver unlocked": "青铜和白银已解锁",
                    "· First unlocked": "· 首次解锁于",
                    "2nd pull request merged": "2 个拉取请求被合并",
                    "16th pull request merged": "16 个拉取请求被合并",
                    "128th pull request merged": "128 个拉取请求被合并",
                    "1024th pull request merged": "1024 个拉取请求被合并",
                // Starstruck
                    "Starstruck": "追星族",
                    "⭐️ 16 stars": "⭐️ 16 个星标",
                    "⭐️ 128 stars": "⭐️ 128 个星标",
                    "⭐️ 512 stars": "⭐️ 512 个星标",
                    "⭐️ 4096 stars": "⭐️ 4096 个星标",
                // Pair Extraordinaire
                    "Pair Extraordinaire": "珠璧联辉",
                    "Unlocked": "解锁于",
                    "Coauthored with": "与下列用户共同合作",
                    "Coauthored with an unknown user": "与未知用户共同合作",
                // Quickdraw
                    "Quickdraw": "电光石火",
                    "Gitty up!": "赶快开始！",
                    "Closed within 5 minutes of opening": "在打开的 5 分钟内关闭",
                // Galaxy Brain
                    "Galaxy Brain": "天工慧心",
                    "2nd accepted answer": "2 个答案被接受",
                    "8th accepted answer": "8 个答案被接受",
                    "16th accepted answer": "16 个答案被接受",
                    "32nd accepted answer": "32 个答案被接受",
                // Public Sponsor
                    "Public Sponsor": "公共赞助者",
                    "1st sponsorship": "1 次赞助",
                // Mars 2020 Contributor
                    "Mars 2020 Contributor": "火星 2020 贡献者",
                    "Mars 2020 Helicopter Mission": "2020 火星无人直升机首飞计划",
                    "this repository was included": "该仓库已收录",

                // ?tab=achievements
                "Earned achievements": "已获得成就",
                    "Hide from profile": "从个人资料中隐藏",
                    "Hidden from your profile.": "已从您的个人资料中隐藏",
                    "Show on profile": "在个人资料中显示",
                    "Copy share link": "复制分享链接",
                    "Preview on Twitter": "在 Twitter 上预览",

                    // 顶部提醒
                        // [/The (.+) achievement will now be hidden from your profile./, "现在，将从您的个人资料中隐藏 “$1” 成就。"],
                        // [/The (.+) achievement will now be shown in your profile./, "现在，将在您的个人资料中显示 “$1” 成就。"],

                "Send feedback": "发送反馈",

            // 拉黑 & 举报用户对话框
                // [/Block or report ([^ ]+)/, "拉黑或举报 $1"],
                "Block user": "拉黑用户",
                "Prevent this user from interacting with your repositories and sending you notifications. Learn more about": "防止该用户与您的仓库互动并向您发送通知。了解更多关于",
                "blocking users": "拉黑用户",

                "Add an optional note:": "添加可选备注：",
                    "Please don't include any personal information such as legal names or email addresses. Maximum 100 characters, markdown supported. This note will be visible to only you.": "请勿包含任何个人信息，如法定姓名或电子邮件地址。最多 100 个字符，支持标记符。此备注只有您本人可见。",

                "Unblock user": "取消拉黑",
                "Allow this user to interact with your repositories and send you notifications. Learn more about": "允许该用户与您的仓库互动并向您发送通知。了解更多关于",

                "Report abuse": "举报滥用",
                    "Contact GitHub support about this user’s behavior. Learn more about": "就该用户的行为联系 GitHub 支持部门。了解更多关于",
                    "reporting abuse": "举报滥用",

        // 仓库
            "Forked from": "复刻自",
            "Updated": "更新于",

            // 许可证
                "GNU General Public License v3.0": "GNU 通用公共许可证 v3.0",
                "GPL-3.0 License": "GPL-3.0 许可证",
                "AGPL-3.0 License": "AGPL-3.0 许可证",
                "LGPL-3.0 License": "LGPL-3.0 许可证",
                "MIT License": "MIT 许可证",
                "Apache License 2.0": "Apache-2.0 许可证",
                "OFL-1.1 License": "OFL-1.1 许可证",
                "0BSD License": "0BSD 许可证",
                "BSD-3-Clause License": "BSD-3-Clause 许可证",
                "BSD 3-Clause \"New\" or \"Revised\" License": "BSD-3-Clause 许可证",
                "CC0-1.0 License": "CC0-1.0 许可证",
                "WTFPL License": "WTFPL 许可证",
                "Other": "其他",
                "Unknown": "未知",

        // 标签栏
            "Sponsoring": "赞助",
    },
    "regexp": [ // 正则翻译
        [/(\d+) discussions? answered/, "$1 个讨论已回答"], // 高光时刻
        [/Block or report ([^ ]+)/, "拉黑或举报 $1"],
        [/contributed code to several repositories in the/, "为多个仓库贡献了代码，在"],
        [/(\d+) GitHub Archive Program/, "$1 GitHub 归档计划"], // 成就浮动款
        [/opened pull requests that have been merged./, "打开的拉取请求已被合并。"], // Pull Shark
        [/created a repository that has many stars./, "创建了一个拥有很多星标的仓库。"], // Starstruck
        [/coauthored commits on merged pull requests./, "与他人共同提交了合并的拉取请求。"], // Pair Extraordinaire
        [/answered discussions./, "回答了讨论。"], // Galaxy Brain
        [/(\@[^ ]+) (?:is sponsoring|has sponsored) (\d+) organizations? or users?./, "$1 赞助了 $2 个组织或用户。"], // Public Sponsor
        [/contributed code to (\d+) repositor(y|ies) used in the/, "贡献于 $1 个仓库收录于"], // Mars 2020 Helicopter Mission.
        [/The (.+) achievement will now be hidden from your profile./, "现在，将从您的个人资料中隐藏 “$1” 成就。"],
        [/The (.+) achievement will now be shown in your profile./, "现在，将在您的个人资料中显示 “$1” 成就。"],
        [/^(\d+) repositor(y|ies)/, "$1 仓库"],
        [/(\d+) members?/, "$1 成员"],
        [/and (\d+) more/, "等 $1 人"],
        [/- (\d+)h (ahead|behind)/, function(all, num, compare){
            var compareKey = {ahead: '早', behind: '晚'};

            return '- ' + compareKey[compare] + num + '小时';
        }],
    ],
    "title": {
        "static": {
            "Your Followers": "我的关注者",
            "Who You’re Following": "我关注的人",
        },
        "regexp": [
            [/Your Achievements/, "您的成就"],
            [/Followers/, "关注者"],
            [/Following/, "关注"],
        ],
    },
}));
defineI18nAlias(I18N["zh-CN"], "page-profile/achievements", "page-profile-public"); // ?tab=achievements
defineI18nAlias(I18N["zh-CN"], "page-profile/followers", "page-profile-public"); // ?tab=followers
defineI18nAlias(I18N["zh-CN"], "page-profile/following", "page-profile-public"); // ?tab=following

defineI18nPage(I18N["zh-CN"], "page-profile", () => ({ // 个人首页
    "static": { // 静态翻译
        ...I18N["zh-CN"]["page-profile-public"]["static"],

        // 概述标签卡 即主页 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Customize your pins": "自定义置顶",
            // 设置置顶项目对话框
            "Edit pinned items": "设置置顶项目",
            "Select up to six public repositories or gists you'd like to show to anyone.": "最多选择 6 个您想向任何人展示的公共仓库或代码片段。",
            "Select up to six public repositories you'd like to show.": "最多选择 6 个要显示的公共仓库。", // 组织页
            "Filter repositories and gists": "筛选仓库和代码片段",
            "Repositories": "仓库",
            "Gists": "代码片段",
            "Filter repositories": "筛选仓库", // 组织页
            "Show:": "显示：",
            "Save pins": "保存置顶",

            "Drag to reorder": "拖动重新排序",

            // 顶部提醒
            "You unlocked new Achievements with private contributions! Show them off by including private contributions in your Profile in": "您通过私人贡献解锁了新成就！通过在您的个人资料中包含私人贡献来展示它们。",
            "You unlocked new Achievements! Show them off by including achievements and private contributions in your Profile in": "您通过私人贡献解锁了新成就！通过在您的个人资料中包含私人贡献来展示它们。",
            "Your pins have been updated. Drag and drop to reorder them.": "您的置顶已更新。拖放来重新排列它们。",
            "Your popular repositories will now be shown instead of your pins.": "现在将显示您的热门仓库，而不是您的置顶。",

            "Only you can see your full profile.": "只有您可以查看完整的个人资料。",
                "You have marked your profile as private, which limits what activity other people can see.": "您已将个人资料设为私密，这会限制其他人查看您的活动。",
                "Update profile settings": "更新个人资料设置",
            "View what others see": "以他人视角查看",
            "View full profile": "查看完整个人资料",

            "Your pins have been updated.": "您的置顶已更新。",
            // 拖拽排序提醒
            "Order updated.": "置顶已更新。",

            "Pinned": "已置顶",
            "Top repositories": "置顶的仓库",
            "Popular repositories": "热门仓库",
            "You don't have any public repositories yet.": "您还没有公共仓库。",

            "Learn how we count contributions": "了解我们如何计算贡献",
            "Contribution settings": "贡献设置",

            // 复刻仓库特有
            "Forked from": "复刻自",
            // 贡献设置下拉菜单
            "Private contributions": "私人贡献",
            "Turning on private contributions will show anonymized private activity on your profile.": "开启私人贡献则将在您的个人资料上显示匿名的私人活动。",
            "Visitors will now see your public and anonymized private contributions.": "访客现在将看到您的公开和匿名的私人贡献。",
            "Turning off private contributions will show only public activity on your profile.": "关闭私人贡献则将仅在您的个人资料中显示公开活动。",
            "Visitors will now see only your public contributions.": "访客现在将只能看到您的公开贡献。",
            "Activity overview": "活动概况",
            "Turning off the activity overview will hide the section on your profile.": "关闭活动概况则将隐藏您的个人资料中的部分内容。",
            "The 'Activity overview' section will no longer appear on your profile.": "“活动概况” 部分将不再出现在您的个人资料中。",
            "Turning on the activity overview will show an overview of your activity across organizations and repositories.": "开启活动概况将显示跨组织和仓库的活动概况。",
            "Others will now see 'Activity overview' when they view your profile.": "其他人在查看您的资料时，现在会看到 “活动概况”。",

            "Contribution activity": "贡献活动",
                "Year:": "年份：", // 小屏模式

            "Search by name": "搜索组织名",
            "Contributed to": "贡献给了",
            "Activity in": "活动在",
            "No activity overview available.": "没有可用的活动概况。",

            "open": "打开",
            "closed": "已关闭",
            "merged": "已合并",
            "pull request": "拉取请求",

            "commits": "次提交",
            "comments": "次评论",
            "Commits": "提交",
            "Code review": "代码审查",
            "Built by": "构建者",

            "Created their first repository": "创建了他们的第一个仓库",
            "Created an issue in": "创建一个议题在",
            "a private repository": "私有仓库",
            "Created a pull request in": "创建一个拉取请求在",
                "lines changed": "行更改",
            "First repository": "第一个仓库",
            "First pull request": "第一次拉取请求",
            "First issue": "第一次议题",
            "Opened their first issue on GitHub in": "打开了他们第一个议题",
            "Opened their first pull request on GitHub in": "打开了他们第一个拉取请求",
            "Opened their first pull request on GitHub in a private repository": "在私有仓库中打开了他们第一个拉取请求",
            "Joined GitHub": "刚加入 GitHub",
            "Joined the": "加入",
            "organization": "组织",
            "Show more activity": "加载更多动态",

            "Seeing something unexpected? Take a look at the": "看到了一些意想不到的东西？请看一下",
            "GitHub profile guide": "GitHub 个人资料指南",

    },
    "regexp": [ // 正则翻译
        [/(\d+) discussions? answered/, "$1 个讨论已回答"], // 高光时刻
        [/Block or report ([^ ]+)/, "拉黑或举报 $1"],
        [/(\d+) GitHub Archive Program/, "$1 GitHub 归档计划"], // 成就浮动款
        [/(\d+) remaining/, "$1 剩余"], // 置顶项目 剩余
        [/([^ ]+) doesn('|’)t have any public repositories yet./, "$1 尚无任何公共仓库。"],
        [/([\d,]+) contributions? in the last year in ([^ ]+)/, "在过去的一年中向 $2 贡献 $1 次"],
        [/([\d,]+) contributions? in the last year/, "在过去的一年中贡献 $1 次"],
        [/([\d,]+) contributions? in (\d+) in ([^ ]+)/, "在 $2 年中向 $3, 贡献 $1 次"],
        [/([\d,]+) contributions? in (\d+)/, "在 $2 年中贡献 $1 次"],
        [/(\d+) contributions? in private repositor(y|ies)/, "私有仓库 $1 个贡献"],
        [/Only people who can see (.+) can see this contribution/, "只有能看到 $1 的人才能看到此贡献"],
        [/(\d+|No) contribution(?:s)? on (.+)(?:st|nd|rd|th)./, (match, number, p1) => {
            const dateRegExp = I18N["zh-CN"]["public"]["time-regexp"];
            const translatedDate = dateRegExp.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), p1);
            //return optKey[opt] + `${translatedDate}`;
            return number === 'No' ? `${translatedDate}，无贡献` : `${translatedDate}，` + number + ` 次贡献`;
        }],// 贡献日历
        //[/A graph representing ([^ ]+)'s contributions from ( .+) to ( .+)./, "$1 从 $2 到 $3 的贡献图。"],
        [/and (\d+) other repositor(y|ies)/, "和 $1 个其他仓库"], // 活动概览
        // 贡献信息
        [/Created ([\d,]+) commits? in (\d+) repositor(y|ies)/, "在 $2 个仓库中创建了 $1 次提交"],
        [/Created (\d+) (other)? repositor(y|ies)/, "创建了 $1 个仓库"],
        [/Opened (\d+) pull requests? in (\d+) repositor(y|ies)/, "在 $2 个仓库中打开了 $1 个拉取请求"],
        [/Opened (\d+) other pull requests? in (\d+) repositor(y|ies)/, "在 $2 个其他仓库中打开了 $1 个拉取请求"],
        [/Opened (\d+) issues? in (\d+) repositor(y|ies)/, "在 $2 个仓库中打开了 $1 个议题"],
        [/Opened (\d+) other issues? in (\d+) repositor(y|ies)/, "在 $2 个其他仓库中打开了 $1 个其他议题"],
        [/Reviewed (\d+) pull requests? in (\d+) repositor(y|ies)/, "在 $2 个仓库中审查了 $1 个拉取请求"],
        [/Answered (\d+) discussions? in (\d+) repositor(y|ies)/, "在 $2 个仓库中答复了 $1 个讨论"],
        [/Started (\d+) discussions? in (\d+) repositor(y|ies)/, "在 $2 个仓库中发起了 $1 个讨论"],
        [/(\d+) commits?/, "$1 次提交"],
        [/(\d+) pull requests?/, "$1 次拉取请求"],
        [/that received (\d+) comments?/  , "收到 $1 条评论"],
        [/(\d+) of (\d+) tasks?/, "$1 / $2 个任务"],
        [/(\d+) comments?/, "$1 条评论"],
        [/(\d+) tasks? done/, "$1 个任务完成"],
        [/([^ ]+) doesn't have any projects yet./, "$1 目前还没有任何项目。"],
        [/([^ ]+) has no activity yet for this period./, "$1 目前还没有活动。"],
        [/([^ ]+) had no activity during this period./, "$1 在此期间没有活动。"],
        [/Contribution activity in ([^ ]+)/, "在 $1 中的贡献活动"],
        [/([^ ]+) had no activity in ([^ ]+) during this period./, "在此期间，$1 在 $2 中没有活动。"],
        [/([^ ]+) has no activity in ([^ ]+) yet for this period./, "在此期间，$1 在 $2 中没有活动。"],
        [/@([^ ]+)'s activity is private/, "$1 的活动不可见"],
        [/Created (\d+\+?) repositor(y|ies)/, "创建了 $1 个仓库"],
        [/(\d+) repositor(y|ies)/, "$1 个仓库"],
        [/(\d+) members?/, "$1 成员"], // 组织 浮动信息卡
        [/(\d+) tasks?/, "$1 任务"], // 带任务议题
        [/and (\d+) more/, "等 $1 人"],
        [/- (\d+)h (ahead|behind)/, function(all, num, compare){
            var compareKey = {ahead: '早', behind: '晚'};

            return '- ' + compareKey[compare] + num + '小时';
        }],
        [/(?:on )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)/, function(all, m, d){
            var mKey = {
                "Jan": "1月",
                "Feb": "2月",
                "Mar": "3月",
                "Apr": "4月",
                "May": "5月",
                "Jun": "6月",
                "Jul": "7月",
                "Aug": "8月",
                "Sep": "9月",
                "Oct": "10月",
                "Nov": "11月",
                "Dec": "12月",
            };

            return mKey[m] + d + "日";
        }],
        //[/A graph representing ([^ ]+)'s contributions from (.+) to (.+). The contributions are (\d+\%) (commits|pull requests|issues|code review), (\d+\%) (commits|pull requests|issues|code review), (\d+\%) (commits|pull requests|issues|code review), (\d+\%) (commits|pull requests|issues|code review)./, function(all, user, date1, date2, cd1, c1, cd2, c2, cd3, c3, cd4, c4){
        //    var c1Key, c2Key ,c3Key, c4Key = {
        //        'commits': '提交',
        //        'pull requests': '拉取请求',
        //        'code review': '代码审查',
        //        'issues': '议题',
        //    };
        //    return user + '从' + date1 + '到' + date2 + '的贡献图。其中' + cd1 + c1Key[c1] + '，' + cd2 + c2Key[c2] + '，' +cd3 + c3Key[c3] + '，' + cd4 + c4Key[c4]+ '。';
        //}],
        // 成就
        [/answered discussions./, "回答了讨论。"], // Galaxy Brain
        [/opened pull requests that have been merged./, "打开的拉取请求已被合并。"], // Pull Shark
        [/created a repository that has many stars./, "创建了一个拥有很多星标的仓库。"], // Starstruck
        [/coauthored commits on merged pull requests./, "与他人共同提交了合并的拉取请求。"], // Pair Extraordinaire
        [/(\@[^ ]+) contributed code to several repositories in the/, "$1 为多个仓库贡献了代码，在"], // 北极代码库贡献者
    ],
}));
defineI18nAlias(I18N["zh-CN"], "page-profile/overview", "page-profile");

defineI18nPage(I18N["zh-CN"], "page-profile/repositories", () => ({ // 个人首页 - 仓库标签卡
    "static": { // 静态翻译
        ...I18N["zh-CN"]["page-profile-public"]["static"],

        // 仓库标签卡 ?tab=repositories >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

            // 顶部提醒
                // [/Your repository \"([^ ]+)\" was successfully deleted./, "您的仓库 “$1” 已成功删除。"],

            // "Search repositories…": "搜索这些查库…",
            // "Search starred repositories…": "搜索星标仓库…",

            // 搜索, 筛选 & 排序工具栏
            "Find a repository…": "搜索仓库…",
            // "Type": "类型", // 与全局冲突 使用 Selector 规则翻译
                // 下拉菜单
                "Select type": "选择类型",
                "All": "全部",
                "Public": "公开",
                "Private": "私有",
                "Sources": "源码",
                "Forks": "复刻",
                "Archived": "归档",
                "Can be sponsored": "可赞助",
                "Mirrors": "镜像",
                "Templates": "模板",
            "Language": "语言",
                // 下拉菜单
                "Select language": "选择语言",
                "All languages": "所有语言",
            "Sort": "排序",
                // 下拉菜单
                "Select order": "选择排序",
                "Last updated": "最近更新",
                // "Name": "仓库名",
                // "Recently starred": "最近星标",
                // "Recently active": "最近活跃",
                // "Most stars": "最多星标",
                // "Unstar": "取消星标",
            "New": "新建",

            // 筛选结果
            "result for": "个结果在",
            "results for": "个结果在",
                "Contributed by me": "我贡献的", // 在 orgs/<org name>/repositories 页
                "Admin access": "管理员权限", // 在 orgs/<org name>/repositories 页
                "public": "公共",
                "private": "私有",
                "source": "源码",
                "forked": "复刻",
                "archived": "归档",
                "sponsorable": "可赞助",
                "mirror": "镜像",
                "template": "模板",
            "repositories matching": "仓库中匹配了",
            "result for repositories matching": "个结果在仓库中匹配了",
            "results for repositories matching": "个结果在仓库中匹配了",
            "repositories sorted by": "仓库，排序按",
            "written in": "，使用语言",
            "results for repositories written in": "个结果在仓库中使用语言",
            "star matching": "个星标匹配", //?tab=stars
            "stars matching": "个星标匹配", //?tab=stars
            "star written in": "个星标使用语言", //?tab=stars
            "stars written in": "个星标使用语言", //?tab=stars
            "sorted by": "，排序按",
                "last updated": "最近更新",
                "name": "仓库名",
                "stars": "星标",

            "Clear filter": "清除筛选",

            // [/([^ ]+) doesn’t have any repositories that match./, "$1 没有任何匹配的仓库"],
            "This organization doesn’t have any repositories that match.": "该组织没有任何匹配的仓库。", // 组织仓库

            "This organization has no public repositories.": "该组织没有公共仓库。", //组织仓库
            "No repositories matched your search.": "没有与您的搜索匹配的仓库。", // 无匹配仓库

            // 项目 状态词
            "Updated": "更新于",
            "Forked from": "复刻自",

            // 曲线图提示
            "Past year of activity": "过去一年的活动",

        // 新版 组织 - 仓库概述 https://github.com/orgs/<orgs-name>/repositories
            "Filter": "筛选",
                "Advanced filters": "高级筛选器",
                    "Build complex filter queries": "构建复杂的筛选查询",
                        "To start building your query add your first filter using the button below.": "要开始创建查询，请使用下面的按钮添加第一个筛选器。",
                    "Add a filter": "新增筛选器",
                    "Apply": "应用",
                    "Qualifier": "限定词",
                        "Created": "已创建",
                        "Total forks": "复刻总数",
                        "Total good-first issues": "好的首发议题总数",
                        "Has": "包含文件",
                        "Total help-wanted issues": "求助议题总数",
                        "License": "许可证",
                        "Mirror": "镜像",
                        "Size (Kb)": "大小 (Kb)",
                        "Sponsorable": "可接受赞助",
                        "Text": "文本",
                        "Total topics": "主题总数",
                        "Total stars": "星标总数",
                        "Template": "模板",
                        "Topic": "话题",
                        "Visibility": "可见性",
                    "Operator": "操作符",
                        "is": "是",
                        "is not": "不是",
                        "before": "之前",
                        "after": "之后",
                        "between": "之间",
                            "From": "起",
                            "To": "至",
                        "is one of": "包括",
                        "is not one of": "不包含",
                        "greater than": "大于",
                        "less than": "小于",
                        "greater than or equal to": "大于或等于",
                        "less than or equal to": "小于或等于",
                        "equal to": "等于",
                    "Value": "值",
                        "Enter a number": "输入数字",
                        "Enter search text": "输入搜索文本",
                        "Make a selection": "进行选择",
                            "Select items": "选择项目",
                            "Select an item": "选择项目",
                                "Filter values": "筛选值",
                                    // 复刻
                                        "Only forks": "仅复刻",
                                        "Exclude forks": "排除复刻",
                                    // 排序
                                        "Recently pushed": "最近推送",
                                        "Topics": "主题",
                                        "Size": "尺寸",
                                        "Recently pushed (descending)": "最近推送（降序）",
                                        "Name (descending)": "名称（降序）",
                                        "Language (descending)": "语言（降序）",
                                        "License (descending)": "许可证（降序）",
                                        "Topics (ascending)": "主题（升序）",
                                        "Size (ascending)": "大小（降序）",
                                        "Total stars (ascending)": "星标总数（降序）",
                                        "Total forks (ascending)": "复刻总数（降序）",
                                        "Help-wanted issues (ascending)": "求助议题总数（升序）",
                                        "Help-wanted issues (descending)": "求助议题总数（降序）",
                                    // 可见性
                                        "Internal": "内部",
                "Discard changes?": "放弃更改？",
                    "You have unsaved changes. Are you sure you want to discard them?": "您有未保存的更改。您确定要放弃它们吗？",
                    "Keep editing": "继续编辑",
                    "Close and discard": "关闭并放弃",
            "Search repositories": "搜索仓库",
                "No repositories matched your search": "没有与您的查询相匹配的仓库",
                    "Try a different search query": "尝试不同的搜索查询",

            "Last pushed": "最近提送",
                "Ascending": "升序",
                "Descending": "降序",
            "repository": "仓库",
            "No language": "无语言",

            "Compact display density": "紧凑显示密度",
            "Comfortable display density": "舒适显示密度",
    },
    "regexp": [ // 正则翻译
        [/(\d+(k|M|B)?) repositor(y|ies)/, "$1 个仓库"],
        [/(\d+) members?/, "$1 成员"], // 组织 浮动信息卡
        [/([^ ]+) doesn’t have any repositories that match./, "$1 没有任何匹配的仓库"], // 仓库标签卡
        [/([^ ]+) doesn’t have any public repositories yet./, "$1 没有任何公共仓库。"],
        [/Your repository \"([^ ]+)\" was successfully deleted./, "您的仓库 “$1” 已成功删除。"],
        [/(\d+) issues? needs? help/, "$1 个议题需要帮助"],
        [/and (\d+) more/, "等 $1 人"],
        ...I18N["zh-CN"]["orgs-public"]["regexp"],
    ],
    "selector": [ // 元素筛选器规则
        ["#type-options > summary > span:nth-child(1)", "类型"], // 个人主页 --> 仓库标签页-->类型筛选器 Type
    ],
    "title": {
        "static": {
            "Your Repositories": "我的仓库",
        },
        "regexp": [
            [/(R|r)epositories/, "仓库"],
        ],
    },
}));

defineI18nPage(I18N["zh-CN"], "page-profile/stars", () => ({ // 个人首页 - 星标标签卡
    "static": { // 静态翻译
        ...I18N["zh-CN"]["page-profile-public"]["static"],

        // 星标标签卡 ?tab=stars >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Show all lists...": "显示所有列表…",

            "Sort by": "排序方式",
            // 排序补充
                "Name ascending (A-Z)": "名称升序 (A-Z)",
                "Name descending (Z-A)": "名称降序 (Z-A)",
                "Newest": "最新",
                "Oldest": "最早",
                "Last updated": "最后更新",

            "Create your first list": "创建您的第一个清单",
            "Lists make it easier to organize and curate repositories that you have starred.": "列表可使您更容易组织和策划您的星标仓库。",
            "Create your first list.": "创建您的第一个清单。",

            // 搜索, 筛选 & 排序工具栏
            "Search stars": "搜索星标",
            "Type: All"    : "类型：全部",
            "Type: Public" : "类型：公共",
            "Type: Private": "类型：私有",
            "Type: Sources": "类型：源码",
            "Type: Forks"  : "类型：复刻",
            "Type: Mirrors": "类型：镜像",
            "Type: Templates": "类型：模板",
                "All"    : "全部",
                "Public" : "公开",
                "Private": "私有",
                "Sources": "源码",
                "Forks"  : "复刻",
                "Can be sponsored": "可赞助",
                "Mirrors": "镜像",
                "Templates": "模板",
            "Language": "语言",
                // 下拉菜单
                "Select language": "选择语言",
                "All languages": "所有语言",
            "Sort": "排序",
                // 下拉菜单
            "Sort by: Recently starred": "排序：最近星标",
            "Sort by: Recently active": "排序：最近活跃",
            "Sort by: Most stars": "排序：最多星标",
                "Recently starred": "最近星标",
                "Recently active": "最近活跃",
                "Most stars": "最多星标",
                "Languages": "语言",

            // 筛选结果
            "result for": "个结果在",
            "results for": "个结果在",
                "public": "公共",
                "private": "私有",
                "source": "源码",
                "forked": "复刻",
                "sponsorable": "可赞助",
                "archived": "归档",
                "mirror": "镜像",
                "template": "模板",
            "star matching": "个星标匹配", //?tab=stars
            "stars matching": "个星标匹配", //?tab=stars
            "star written in": "个星标使用语言", //?tab=stars
            "stars written in": "个星标使用语言", //?tab=stars
            "starred repositories": "星标仓库",
            "starred repositories written in": "星标仓库使用语言",

            "Clear filter": "清除筛选",

            // 项目 状态词
            "Updated": "更新于",
            "Forked from": "复刻自",

            "That’s it. You’ve reached the end of your stars.": "而已。您已经到了星海的尽头。",

            "Topics": "主题",

            "Add to list": "添加到清单",
            "Lists": "清单",
            "You don't have any lists yet.": "您尚无任何清单。",

            // [/(\d+) repositor(y|ies)/, "$1 个仓库"],

            // 他人库 星标页 补充
            "Search starred repositories": "搜索星标仓库",
            "Starred repositories": "星标仓库",
            "Starred topics": "星标主题",
            "See all starred topics": "查看所有星标主题",

            // [/That’s it. You’ve reached the end of ([^ ]+)’s stars./, "而已。您已经到了$1 星海的尽头。"], // 他人星标页 搜索结果

        // https://github.com/stars/<user-name>/lists/<清单>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Edit list": "编辑清单",
                "Delete list": "删除清单",
                    "Are you sure you want to delete this list?": "您确定要删除此清单吗？",
                        // 顶部提醒
                        // [/Deleted \"(.*)\"./, "已删除 “$1”。], // 删除星标清单
                "Save list": "保存清单",
            "Add repositories to this list": "添加仓库到此清单",
            "Star repositories on GitHub to keep track of your favorite projects and inspirational code.": "GitHub 上的星标仓库可以跟踪您最喜欢的项目和鼓舞人心的代码。",
            "Explore repositories.": "探索仓库。",
    },
    "regexp": [ // 正则翻译
        [/Deleted \"(.*)\"./, "已删除 “$1”。"], // 删除星标清单 顶部提醒
        [/doesn’t have any starred repositories yet./, "尚无任何星标仓库。"],
        [/That’s it. You’ve reached the end of ([^ ]+)’s stars./, "而已。您已经到了$1 星海的尽头。"], // 他人星标页 搜索结果
        [/(\d+) repositor(y|ies)/, "$1 个仓库"],
        [/(\d+) members?/, "$1 成员"], // 组织 浮动信息卡
        [/Language: /, "语言："],
    ],
    "title": {
        "static": {
            "Your Stars": "我的星标",
        },
        "regexp": [
            [/Your list/, "我的清单"],
            [/Starred/, "星标"],
            [/'s list/, " 的清单"],
        ],
    },
}));

// 仓库相关==
defineI18nPage(I18N["zh-CN"], "repository-public", () => ({ // 仓库 - 公共部分
    "static": { // 静态翻译
        // 仓库页面 /<user-name>/<repo-name>/
            // 被 GitHub 官方禁用
            "This repository has been disabled.": "此仓库已被禁用。",
            "Access to this repository has been disabled by GitHub Staff due to a violation of GitHub's terms of service. If you are the owner of the repository, you may reach out to GitHub Support for more information.": "由于违反了 GitHub 的服务条款，GitHub 已禁止访问此仓库。如果您是仓库的所有者，您可以联系 GitHub 支持以获取更多信息。",

            // 仓库地址-浮动信息窗口(仅 Android UA)
            "Navigate back to": "返回",

            // 顶部提示
            "Sorry, that branch already exists.": "抱歉，该分支已存在。",
            "has invited you to collaborate on this repository": "邀请您成为该仓库协作者",
                "View invitation": "查看邀请",
            "Updated issue templates for this repository": "已为此仓库更新议题模板",

            // 归档
            "This repository has been archived by the owner. It is now read-only.": "此仓库已由所有者归档。它现在是只读的。",

            "Appearance settings": "外观设置", // 未登录时出现
                "Increase contrast": "提高对比度",
                    "Enable high contrast for light or dark mode (or both) based on your system settings": "根据您的系统设置，为浅色或深色模式（或两者）启用高对比度",
                    "Light mode": "浅色模式",
                    "Dark mode": "深色模式",
                    "On": "开启",
                    "Off": "关闭",

            // 仓库违反 DMCA
            "Repository unavailable due to DMCA takedown.": "由于 DMCA 删除，仓库不可用。",
            "This repository is currently disabled due to a DMCA takedown notice. We have disabled public access to the repository. The notice has been": "由于 DMCA 删除通知，此仓库当前已被禁用。我们已经禁止公众访问该仓库。该通知已",
            "publicly posted": "公开发布",
            "If you are the repository owner, and you believe that your repository was disabled as a result of mistake or misidentification, you have the right to file a counter notice and have the repository reinstated. Our help articles provide more details on our": "如果您是仓库所有者，并且您认为您的仓库由于错误或误认而被禁用，您有权提交反通知并恢复仓库。我们的帮助文章提供了关于我们的更多详细信息",
            "DMCA takedown policy": "DMCA 删除政策",
            "how to file a counter notice": "如何提交反通知",
            ". If you have any questions about the process or the risks in filing a counter notice, we suggest that you consult with a lawyer.": "。如果您对提交反通知的流程或风险有任何疑问，我们建议您咨询律师。",

            // 仓库包含危险内容
            "This repository contains malicious content that may cause technical harms. We have decided to preserve this content for security research purposes. Please exercise CAUTION when clicking links, downloading releases, or otherwise interacting with this repository.": "此仓库包含恶意内容，可能导致技术性损害。出于安全研究目的，我们决定保留此内容。在点击链接、下载发行版或与此仓库进行任何互动时，请务必谨慎。",
            "Discover other projects on GitHub": "在 GitHub 上探索其他仓库",
            "View repository": "查看仓库",
            "Additional resources": "更多资源",
            "GitHub Community Guidelines": "GitHub 社区准则",

             // 用户 浮动信息卡
                "- same time": "- 时间相同",
                "Recently edited these files": "最近编辑过这些文件",
                "Owns this repository": "拥有该仓库",
                "Left a review": "发表了审查意见",
                "Committed to this repository": "已提交过这个仓库",
                "Committed to this repository in the past day": "最近一天里已提交过这个仓库",
                "Committed to this repository in the past week": "最近一周里已提交过这个仓库",
                "Committed to this repository in the past month": "最近一个月里已提交过这个仓库",
                "Member of": "隶属于",
                // [/, and (\d+) more/, "，以及其他 $1 个组织"],
                "Opened this issue": "打开了该议题",
                "Opened this pull request": "打开了该拉取请求",
                "Opened this pull request (their first ever)": "打开了该拉取请求（他们有史以来的第一个请求）",
                "Started this discussion": "开启了该讨论",
                "Switch repository": "切换仓库",

            // 组织  浮动信息卡
                // [/(\d+) repositor(y|ies)/, "$1 个仓库"],
                // [/(\d+) members?/, "$1 个成员"],

            "Some checks haven't completed yet": "部分检查尚未完成",
            "Started": "开始于",
            "— This check has started...": "— 检查已开始...",

            "Jump to bottom": "跳到底部", //小屏模式
            "Forked from": "复刻自", // 同上（发行版未登录页面）

            "people": "人", // 提交
            "committed": "提交于", // 提交浮窗
            "authored": "撰写于",
            "authored and": "撰写和", // 1 编写，由 2 提交

            // 标签栏
            "Code": "代码",
            "Pull requests": "拉取请求",
            "Discussions": "讨论",
            "Actions": "Actions",
            "Projects": "项目",
            "Models": "模型",
            "Security and quality": "安全和质量",
            "Insights": "洞察",
            "Settings": "设置",

            "Additional navigation options": "更多导航选项", // 小屏
            "View all files": "查看所有文件", //Android UA 下出现

            // "Pulse": "统计",
            // "Graphs": "图表",

            // 返回通知页状态条
            "Back to notifications": "回到通知",
            "Done": "已完成",
            "Subscribe": "订阅",
            "Unsubscribe": "取消订阅",
            "Mark as read": "标记为已读",
            "Mark as unread": "标记为未读",
            "Move to inbox": "移动到收件箱",
            "Save": "保存",
            "Unsave": "未保存",

            // 评论框头部栏 (议题 & 拉取请求)
                "Contributor": "贡献者",
                "Owner": "所有者",
                "Author": "作者",
                    "You are the author of this issue": "您是这个议题的作者。",  // 议题
                    "You are the author of this pull request.": "您是这个拉取请求的作者。", // 拉取请求
                    "This user is the author of this issue": "该用户是这个议题的作者。",  // 议题
                    "This user is the author of this issue.": "该用户是这个议题的作者。",// 拉取请求
                    "This user is the author of this pull request.": "该用户是这个拉取请求的作者。",// 拉取请求
                "Member": "成员",
                    //[/This user is a member of the ([^ ]+)./, "该用户是 $1 组织的成员。"],
                "Collaborator": "协作者",
                    //[/This user has been invited to collaborate on the ([^ ]+) repository./, "该用户已被邀请在 $1 仓库上进行协作。"],
                "Pick your reaction": "选择您的表情",
                "Copy link": "复制链接",
                "Copy Markdown": "复制为 Markdown",
                "Quote reply": "引用回复",
                "Reference in new issue": "引用到新议题",
                    // 引用到新议题 对话框
                    "Body": "正文",
                    "Issue title": "议题标题",
                    "Issue body": "议题正文",
                    "Select repository": "选择仓库",
                    "Repository:": "仓库：",
                    "No matching repositories.": "没有匹配的仓库。",
                "Pin": "置顶",
                "Report content": "举报内容",
                "Report": "举报",
                // 评论删除提醒
                    "Are you sure you want to delete this?": "您确定要删除吗？",

                "commented": "评论于",
                "commented on behalf of": "评论，代表",
                "— with": "— 通过",
                "Update comment": "更新评论",
                "Hide": "隐藏",
                    "via email": "通过邮件",

                "created": "创建了",
                "edited": "编辑",
                "(most recent)": "(最近的)",
                "(deleted)": "(已删除)",
                "deleted this content": "删除了该内容",
                // 评论历史查看
                "Options": "选项",
                // 选项下拉菜单
                "More options": "更多选项",
                "The most recent revision cannot be deleted. Need to delete sensitive information? Go to the specific edit where the information was added.": "最近的修订版不能被删除。需要删除敏感信息？请到信息的具体编辑处修改。",
                "Delete revision from history": "从历史记录中删除修订",
                "This edit’s content will no longer be visible.": "此修改的内容将不再可见。",
                    "Delete revision": "删除修订",
                // 评论状态
                "This comment has been hidden.": "此评论被隐藏。",
                "This comment was marked as abuse.": "此评论被标记为滥用。",
                "This comment was marked as spam.": "此评论被标记为垃圾信息。",
                "This comment was marked as off-topic.": "此评论被标记为偏离主题。",
                "This comment was marked as outdated.": "此评论被标记为已过时。",
                "This comment was marked as duplicate.": "此评论被标记为重复。",
                "This comment was marked as resolved.": "此评论被标记为已解决。",
                "Sign in to view": "登录后查看", // 未登录

            // 切换分支/标签 下拉菜单
                "Switch branches/tags": "切换分支/标签",
                "Find or create a branch…": "查找或创建分支…",
                "Find a branch...": "查找分支…",
                "Filter branches/tags": "搜索分支/标签",
                "Branches": "分支",
                "default": "默认",
                "View all branches": "查看全部分支",
                "Find a tag": "查找标签",
                "Tags": "标签",
                "Tag": "标签",
                "Search for a tag": "搜索标签",
                "Nothing to show": "暂无",
                "View all tags": "查看全部标签",

                "Find or create a branch...": "查找或创建分支…",
                "Search or create a new tag": "搜索或创建新标签",
                "View all": "查看全部",
                "branches": "分支",
                "Find a tag...": "查找标签…",
                "Nothing to show": "暂无",
                "tags": "标签",

                "View all rules": "查看全部规则",

            // 键盘快捷键
                "Open in codespace"  : "在代码空间中打开",
                "Open in github.dev editor"  : "在 github.dev 编辑器中打开",
                "Open github.dev editor in a new tab"  : "在新标签页中打开 github.dev 编辑器",
                "Open cs.github.com in a new tab": "在新标签页中打开 cs.github.com",
                "Focus secondary search bar" : "聚焦二级搜索栏",
                "Go to Code"                 : "跳转到代码",
                "Go to Issues"               : "跳转到议题",
                "Go to Pull Requests"        : "跳转到拉取请求",
                "Go to Actions"              : "跳转到 Actions",
                "Go to Projects"             : "跳转到项目",
                "Go to Wiki"                 : "跳转到 Wiki",
                "Go to Discussions"          : "跳转到讨论",

                "Copilot chat": "Copilot 聊天",
                "Open Copilot chat": "打开 Copilot 聊天",
                "Close Copilot chat": "关闭 Copilot 聊天",
                "Expand/collapse Copilot chat": "展开/折叠 Copilot 聊天",

            // 议题
                "Submit comment": "提交评论",
                "Submit comment and close issue": "提交评论并关闭议题",
                "Preview comment": "预览评论",
                "Create issue": "创建议题",
                // "筛选用户": "",
                "Filter by or edit assignees"  : "按受理人筛选或编辑受理人",
                "Filter by or edit labels"     : "按标签筛选或编辑标签",
                "Filter by or edit projects"   : "按项目筛选或编辑项目",
                "Filter by or edit milestones" : "按里程碑筛选或编辑里程碑",
                "Reply (quoting selected text)": "答复（引用所选文本）",
                "Open saved replies": "打开快捷回复（引用所选文本）",
                "Insert saved reply (with open saved replies)": "插入快捷回复（打开快捷回复）",

                "Pull request list": "拉取请求列表",
                    "Open pull request"  : "创建拉取请求",
                "Pull request - Conversation tab": "拉取请求 - 对话",
                    "Submit comment and close or open pull request": "提交评论并关闭或重新打开拉取请求",
                    "Request reviewers": "请求审查者",
                    "Link an issue or pull request from the same repository": "链接同一仓库的议题或拉取请求",
                    "Toggle visibility of all collapsed review comments instead of just the current one": "切换所有折叠审查意见的可见性，而不仅仅是当前的审查意见",
                "Pull request - Files changed tab": "拉取请求 - 文件更改标签卡",
                    "Open commits list": "打开提交列表",
                    "Open files list": "打开文件列表",
                    "Next commit": "下一个提交",
                    "Previous commit": "上一个提交",
                    "Show or hide annotations": "显示或隐藏批注",
                    "Show or hide comments": "显示或隐藏评论",
                    "Submit a review comment": "发表审查意见",
                    "Collapse or expand all files instead of just the current one": "折叠或展开所有文件，而不仅仅是当前文件",
                    "and click": "和点击",

            // 高频词
                "Merged": "已合并",
                "Draft": "草案",
                "Branch": "分支",
                "Branches": "分支",
                "Tags": "标签",

            "Compare & pull request": "比较 & 拉取请求",

        // 仓库 404 页面（非删库状态）
            "404 - page not found": "404 - 找不到页面",
            "The": "该",
            "branch of": "分支",
            "does not contain the path": "仓库，不包含路径",
            "Return to the repository overview": "返回仓库概述",
            "Cannot find a valid ref in": "未找到有效的引用",
            "Go to default branch": "跳转到默认分支",

        // 500 页面
            "Looks like something went wrong!": "好像出了什么问题！",
            "We track these errors automatically, but if the problem persists feel free to contact us. In the meantime, try refreshing.": "我们会自动跟踪这些错误，但如果问题仍然存在，请随时与我们联系。与此同时，尝试刷新。",
            "Contact Support": "联系 GitHub 支持",
            "GitHub Status": "GitHub 状态",

        // 页面加载异常(仓库)
            "Error loading page": "加载页面出错",
            "It looks like your internet connection is down. Please check it.": "您的网络连接似乎出现故障。请检查一下。",

        // 邀请继任者提醒
            "Ensure the future of your work!": "确保您工作的未来！",
            "Consider inviting another GitHub user to be your successor.": "考虑邀请另一位 GitHub 用户作为您的继任者。",
            "Inviting a successor helps ensure the continuity of your work in case you are unable to access your account.": "邀请继任者有助于在您无法访问账户时确保工作的连续性。",
            "Invite a successor": "邀请继任者",

        // 仓库赞助
            "Couldn't load subscription status.": "无法加载赞助状态。",
            "Retry": "请重试",

        // 提交检查对话框
            "Some checks haven’t completed yet": "部分检查尚未完成",
            "Some checks were not successful": "部分检查未成功",
            "All checks have passed": "所有检查均已通过",
            "All checks have failed": "所有检查均失败",
            "Waiting to run this check...": "正在等待运行此检查…",
            "Queued": "排队中",
            "Skipped": "已跳过",
            "Deployed": "已部署",
            "Pending": "待处理",
            "Build Failed": "构建失败",
            "Build Passed": "构建通过",
            "Build Errored": "构建错误",
            "Build Canceled": "构建取消",
            "Waiting for build": "等待构建",

        // 未登录浮窗
            "You must be signed in to change notification settings": "您必须登录后才能更改通知设置",
            "You must be signed in to star a repository": "您必须登录后才能标星仓库",
            "You must be signed in to add this repository to a list": "您必须登录后才能将此仓库添加到列表中",
            "You must be logged in to vote": "您必须登录后才能投票",

        "Open commit details": "打开提交详情",
        "failure": "失败",
    },
    "regexp": [ // 正则翻译
        [/Started (\d+) discussions? in this repository in the past day/, "过去一天内在此仓库中开启了 $1 个讨论"], // 用户 浮动信息卡
        [/Started (\d+) discussions? in this repository in the past week/, "过去一周内在此仓库中开启了 $1 个讨论"], // 用户 浮动信息卡
        [/Started (\d+) discussions? in this repository in the past month/, "过去一个月内在此仓库中开启了 $1 个讨论"], // 用户 浮动信息卡
        [/Started (\d+) discussions? in this repository/, "在此仓库中开启了 $1 个讨论"], // 用户 浮动信息卡
        [/Opened this pull request \(their first in ([^ ]+)\)/, "打开了这个拉取请求（首次在 $1 发表）"], // 用户 浮动信息卡
        [/([^ ]+) requested changes, you commented/, "$1 要求更改，您发表评论"], // 拉取请求 浮动信息卡
        [/(\d+) successful checks?/, "$1 个成功的检查"],
        [/(\d+) successful/, "$1 成功"],
        [/(@\S+) generated this status\./, "$1 创建了这个状态"],
        [/Successful in (\d+)s/, "在 $1 秒内成功"],
        [/Successful in (\d+)m/, "在 $1 分内成功"],
        [/(\d+) failing checks?/, "$1 个失败的检查"],
        // 3 skipped
        [/(\d+) skipped/, "$1 个跳过"],
        [/Failing after (\d+)s/, "在 $1 秒后失败"],
        [/(\d+) in progress check/, "$1 个正在运行的检查"],
        // [/ and /, " 和 "],
        [/, and (\d+) more/, "，以及其他 $1 个组织"], // 用户 浮动信息卡
        [/^(\d+) repositor(y|ies)/, "$1 个仓库"], // 组织  浮动信息卡
        [/(\d+) members?/, "$1 个成员"], // 组织  浮动信息卡
        [/Answered (\d+) discussions? in this repository in the past month/, "过去一个月内在此仓库中回答了 $1 个讨论"], // 用户 浮动信息卡
        [/Answered (\d+) discussions? in this repository in the past week/, "过去一周内在此仓库中回答了 $1 个讨论"], // 用户 浮动信息卡
        [/Answered (\d+) discussions? in this repository/, "在此仓库中回答了 $1 个讨论"], // 用户 浮动信息卡
        [/had recent pushes (\d+) seconds? ago/, "分支有了最新的推送，$1 秒之前"],
        [/had recent pushes (\d+) minutes? ago/, "分支有了最新的推送，$1 分钟之前"],
        [/had recent pushes less than (\d+) minutes? ago/, "分支有了最新的推送，不到 $1 分钟"],
        [/had recent pushes about/, "分支有了最新的推送，大约"],
        [/This user is a member of the ([^ ]+) organization./, "该用户是 $1 组织的成员。"],
        [/This user has been invited to collaborate on the ([^ ]+) repository./, "该用户已被邀请在 $1 仓库上进行协作。"],
        [/You are the owner of the (.*) repository./, "您是 $1 仓库的所有者。"],
        [/This user is the owner of the (.*) repository./, "该用户是 $1 仓库的所有者。"],
        [/You have been invited to collaborate on the (.*) repository./, "您已受邀参与 $1 仓库的协作。"],
        [/You have previously committed to the (.*) repository./, "您之前有提交到 $1 仓库。"],
        [/This user has previously committed to the (.*) repository./, "该用户之前有提交到 $1 仓库。"],
        [/This repository was archived by the owner on (.+). It is now read-only./, (match, p1) => {
            const dateRegExp = I18N["zh-CN"]["public"]["time-regexp"];
            const translatedDate = dateRegExp.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), p1);
            return `此仓库已由所有者于${translatedDate}归档。它现在是只读的。`;
        }],
        // [/, and ([^ ]+)/, ", 和 $1"], // 存在误杀
        [/reacted with (thumbs up|thumbs down|laugh|hooray|confused|heart|rocket|eyes) emoji/, function (all, reacted) {
            var reactedKey = {'thumbs up': "点赞", 'thumbs down': "点踩", laugh: "大笑", hooray: "欢呼", confused: "表示困惑", heart: "比心", rocket: "发送火箭", eyes: "表示关注"};

            return reactedKey[reacted];
        }],
        // 成为协作者提示
        [/You now have push access to the ([^ ]+) repository./, "您现在拥有推送至 $1 仓库的权限"],
        ...I18N["zh-CN"]["orgs-public"]["regexp"],
        // 提交 - 作者窗
        [/(\d+) authors?/, "$1 作者"],
    ],
}));

defineI18nPage(I18N["zh-CN"], "repository", () => ({ // 仓库页面 /<user-name>/<repo-name>/
    "static": { // 静态翻译
        ...I18N["zh-CN"]["repository-public"]["static"],

        // 顶部
            "Help us improve GitHub Codespaces": "帮助我们改进 GitHub 代码空间",
                "Tell us how to make GitHub Codespaces work better for you with three quick questions.": "通过三个简单的问题告诉我们如何让 GitHub 代码空间更适合您。",

            "Sorry, couldn’t delete that branch.": "抱歉，无法删除此分支。",
            "Copilot will begin working on your prompt in a draft pull request, and will request review from you when ready.": "Copilot 将起草一个拉取请求开始处理您的需求，并在就绪后请求您审查。",

        // 代码标签卡 & 仓库首页 /<user-name>/<repo-name>/ 和 /<user-name>/<repo-name>/tree/<branch>
            // [/Branch ([^ ]+) was renamed to ([^ ]+)./, "分支 $1 已更名为 $2。"],

            // 快捷键
                "Commands": "命令",
                "Clone repository: Copy HTTPS": "克隆仓库：复制 HTTPS",
                "Clone repository: Copy SSH": "克隆仓库：复制 SSH",
                "Clone repository: Copy GitHub CLI": "克隆仓库：复制 GitHub CLI",
                "Code access options navigation": "代码获取选项导航",
                "Copy file permalink": "复制文件永久链接",

            // 操作条
                "forked from": "复刻自",
                "Public repository · Forked from": "公共仓库 · 复刻自", // Android UA 下出现
                "Public repository · Generated from": "公共仓库 · 创建自", // 同上
                "Public archive repository": "公共归档仓库",
                "Public archive repository · Forked from": "公共归档仓库 · 复刻自",
                "generated from": "创建自",
                "mirrored from": "镜像自",

                "Pin": "置顶",
                    "Pin this repository to your profile": "置顶此仓库到您的个人资料",
                    "No pin slots remaining in your profile": "您的个人资料中没有剩余的置顶位",
                "Edit Pins": "编辑置顶",
                    "Pin to…": "置顶到…",
                    "Profile": "个人资料页",
                        "Pin this to your personal profile, visible to everyone": "将此置顶到您的个人资料，对所有人可见",
                        "Limit reached": "已达上限",
                    // 组织仓库
                    "Public pins in this organization": "该组织的公共置顶",
                        "Visible to anyone": "对任何人可见",
                    "Private pins in this organization": "该组织的私有置顶",
                        "Visible to members only": "仅对成员可见",
                "Unpin": "取消置顶",

                "Ignoring": "忽略",
                "Stop ignoring": "取消忽略",
                "Watch": "关注",
                "Unwatch": "取消关注",

                "Star": "星标",
                "Unstar": "已加星标",
                "Fork": "复刻",
                "Unfork": "取消复刻",

                "Sponsor": "赞助",
                // 赞助对话框
                // [/Sponsor ([^ ]+)?/, "赞助 $1"], // 赞助按钮 对话框 标题
                "External links": "外部链接",
                "Learn more about funding links in repositories": "了解更多关于仓库中的赞助链接的信息",
                "Report abuse": "举报滥用",

                // 提交栏 GitHub Action
                "All checks have passed": "所有检查均已通过",
                "View status": "查看状态",
                "What's new": "新变化",
                "Switch to the classic experience": "切换到经典体验",

                // 关注 & 订阅通知设置 下拉菜单
                "Notification settings": "通知设置", //小屏模式
                "Subscribe to events for": "订阅事件",
                "Notifications": "通知",
                "Participating and @mentions": "参与和 @您",
                    "Only receive notifications from this repository when participating or @mentioned.": "仅在参与或 @您 时接收来自此仓库的通知。",
                "All Activity": "所有活动",
                    "Notified of all notifications on this repository.": "接收来自此仓库所有通知。",
                "Ignore": "忽略",
                    "Never be notified.": "永不接收通知。",
                "Custom": "自定义",
                    "Select events you want to be notified of in addition to participating and @mentions.": "选择除参与和 @您 之外还要接收通知的事件。",
                "Get push notifications on": "要获取推送通知，使用",
                "Releases": "发行版",
                    //"Issues are not enabled for this repository": "此仓库未启用议题功能",
                "Discussions": "讨论",
                    //"Discussions are not enabled for this repository": "该仓库未启用讨论功能",
                    //"Discussions are not enabled for this repo": "此仓库未启用讨论功能",
                    "are not enabled for this repository": "功能未启用",
                "Security alerts": "安全警报",
                //"Cancel": "取消",
                "Apply": "应用",

                // 复刻下拉
                "Cannot fork because repository is empty.": "无法复刻，因为仓库是空的。",
                "Cannot fork because you own this repository and are not a member of any organizations.": "不能复刻，因为您拥有该仓库，而且不是任何组织的成员。",
                "Existing forks": "现有的复刻",
                "You don't have any forks of this repository.": "您没有此仓库的任何复刻。",
                "Create a new fork": "创建复刻",

                // 复刻浮窗（右侧箭头）
                "See your forks of this repository": "查看您的复刻",

                // 复刻被锁
                "Cannot fork because repository is locked.": "无法复刻，因为仓库被锁定。",

                // 标星
                "Star this repository": "标星仓库", //小屏模式
                "Unstar this repository": "取消仓库星标", //小屏模式

                "Add this repository to one or more lists": "添加此仓库到 1 或多个列表",

                "Star lists": "标星列表",
                    "Tip: type : to add emoji to the name or description.": "提示：输入 : 可在名称或描述中添加表情符号。",
                    "You can enter up to": "最多可输入",
                    "Items will be filtered as you type": "输入时将自动筛选项目",
                    "No lists yet": "尚无清单",

            // 仓库主页 分支保护
                // [/Your ([^ ]+) branch isn't protected/, "您的 $1 分支不受保护"], // 仓库主页 分支保护
                "Your": "您的",
                "branch isn't protected": "分支不受保护", // 新版仓库概述
                "Protect this branch from force pushing or deletion, or require status checks before merging.": "保护此分支免受强制推送或删除，或在合并前要求状态检查。",
                "View documentation.": "查看文档",
                "Protect this branch": "保护该分支",
                "Dismiss": "关闭",

            // 仓库主页 Dependabot 警告框
                "We found potential security vulnerabilities in your dependencies.": "我们在您的依赖项中发现了潜在的安全漏洞。",
                "Only the owner of this repository can see this message.": "仅此仓库的所有者可以看到此消息。",
                "See Dependabot alerts": "查看 Dependabot 警报",

            // 空仓库
                "This repository is empty.": "此仓库是空的。",
                "Care to check out the": "是否愿意查看",
                "GitHub Channel on YouTube": "YouTube 上的 GitHub 频道",
                "while you wait?": "在您等待的时候？",

            // 已上架的 GitHub Action 项目
                "Use this GitHub action with your project": "将此 GitHub Actions 用于您的项目",
                "Add this Action to an existing workflow or create a new one": "将此操作添加到现有工作流或创建新工作流",
                "View on Marketplace": "去市场查看",

            // 未上架的 GitHub Action 项目
                "You can publish this Action to the GitHub Marketplace": "您可以将此 Action 发布到 GitHub 市场",
                "Draft a release": "起草发布",

            // 访问已删除的分支
            "This commit does not belong to any branch on this repository, and may belong to a fork outside of the repository.": "这个提交不属于本仓库的任何分支，可能属于仓库以外的分支。",

            // 最近有了新提交提醒
            // [/had recent pushes less than/, "有了最近的推送，不到"], //最近有了新提交提醒
            // [/had recent pushes/, "有了最近的推送，"], //最近有了新提交提醒

            "Navigate back to": "返回", // 小屏模式

            // 左侧正文

            // 文档栏目(仅 Andoid UA)
            "Menu": "菜单",

            // 自述文件(README.md)
            "Filter headings": "筛选标题",
            "Edit file": "编辑文件",

            // 默认分支被重命名提醒框
                "The default branch has been renamed!": "默认分支已重命名!",
                "is now named": "已重命名为",
                "If you have a local clone, you can update it by running the following commands.": "如果您有一个本地克隆，您可以通过运行以下命令来更新它。",
                "OK, got it": "好的，我知道了！",

                // 上游仓库分支重命名
                    "The default branch on the parent repository has been renamed!": "上游仓库默认分支已被重新命名!",
                    "renamed its default branch": "默认分支重命名为",
                    "You can rename this fork's default branch to match in": "您可以重命名此复刻默认分支以匹配，在",
                    "branch settings": "分支设置",

            "Draft a new release": "起草发行版",
            "branch": "分支",
            "branches": "分支",
            "tag": "标签",
            "tags": "标签",

            "Go to file": "转到文件",
                "No matches found": "未找到匹配项",
                "Go to folder": "转到文件夹",
                "See all results": "查看所有结果",
            "Add file": "添加文件",
                // 添加文件 下拉菜单
                "Create new file": "新建文件",
                "Upload files": "上传文件",
                "Upload file": "上传文件", // Android UA

            // 代码 下拉菜单
                "Local": "本地",
                    "Clone": "克隆",
                        "Clone with HTTPS url": "HTTPS 克隆地址",
                        "Clone with SSH url": "SSH 克隆地址",
                        "Clone with GitHub CLI command": "GitHub CLI 克隆命令",
                        // HTTPS
                        "Clone using the web URL.": "使用 Web URL 克隆。",
                        // SSH
                        "You don't have any public SSH keys in your GitHub account.": "您的 GitHub 账户中没有任何公共 SSH 密钥。",
                        "You can": "您可以",
                        "add a new public key": "添加新的公共密钥",
                        ", or try cloning this repository via HTTPS.": "，或尝试通过 HTTPS 克隆此仓库。",

                        "Use a password-protected SSH key.": "使用受密码保护的 SSH 密钥。",
                        // GitHub CLI
                        "Work fast with our official CLI.": "使用我们的官方 CLI 快速工作。",
                        "Learn more about the CLI": "了解更多关于 CLI 的信息",

                    "Open in GitHub Copilot app": "在 GitHub Copilot 应用中打开",

                    "Open with GitHub Desktop": "在 GitHub Desktop 中打开",
                        "Launching GitHub Desktop": "GitHub Desktop 启动中",
                            "If nothing happens,": "如果没有响应",
                            "download GitHub Desktop": "下载 GitHub Desktop",
                            "and try again.": "并重试",
                    "Open with Visual Studio": "在 Visual Studio 中打开",
                    "Download ZIP": "下载 ZIP 压缩包",

                    "Code 55% faster with AI pair programming.": "与 AI 一起编程，写代码速度提高55%。",
                        "Start my free trial": "开始我的免费试用",
                        "Don't show again": "不再显示",

                    "Which remote URL should I use?": "我应该使用哪个远程 URL ?",
                    "Copy url to clipboard": "复制链接到剪贴板",
                    // "Copy to clipboard": "复制到剪切板",
                    // "Copied!": "✅ 复制成功!",

                // 代码空间
                    // 维护提示
                        "Codespaces is undergoing maintenance. Users may experience connection issues during this time, for more details please visit": "代码空间正在维护。在此期间，用户可能会遇到连接问题。更多详情请访问",
                        "Codespaces will be undergoing maintenance. Users may experience connection issues during this time, for more details please visit": "代码空间将进行维护。在此期间，用户可能会遇到连接问题。更多详情请访问",
                        "this announcement": "此公告",
                    "Your workspaces in the cloud": "您在云端的工作空间",
                    //[/Create a codespace on ([^ ]+)/, "在 $1 上创建代码空间"],
                    "Codespace repository configuration": "代码空间仓库配置",
                        "New with options...": "新建（选项）…",
                        "Configure dev container": "配置开发容器",
                        "Set up prebuilds": "设置预构建",
                        "Manage codespaces": "管理代码空间",
                        "Share a deep link": "分享深度链接",
                            "Share codespace configuration": "共享代码空间配置",
                            "Choose which settings from this configuration to include when sharing": "选择共享时要包含此配置中的哪些设置",
                            "Quick start": "快速开始",
                            "Automatically create or reuse the most recent matching codespace.": "自动创建或使用最新匹配的代码空间。",
                            "Read more about creating a link.": "阅读有关创建链接的更多信息。",
                            "Snippets": "片段",
                            "Use the following snippets to embed an “Open in Codespaces” button for this configuration in your own page or README.": "使用以下代码片段在您自己的页面或 README 中嵌入此配置的 “在 Codespaces 中打开” 按钮。",
                        "What are codespaces?": "什么是代码空间？",
                    "No codespaces": "尚无代码空间",
                    "You don't have any codespaces with this repository checked out": "您没有检出此仓库的任何代码空间",
                    "Opening in codespace": "正在打开代码空间",
                    //[/Create codespace on ([^ ]+)/, "在 $1 上创建代码空间"],
                    "Learn more about codespaces...": "了解更多关于代码空间的信息…",
                    "Codespace usage for this repository is paid for by": "该仓库的代码空间使用费由以下人员支付",

                    "On current branch": "在当前分支",
                        "No codespaces on current branch": "当前分支上没有代码空间",
                        "Auto-deletes": "将自动删除",
                    "On other branches": "在其他分支",
                    "miniature adventure": "迷你探险",
                    "Open miniature adventure in web": "在网络中打开迷你探险",
                    "Active": "活跃",
                        "Open in ...": "打开…",
                            "Open in browser": "在浏览器中打开",
                            "Open in Visual Studio Code": "在 Visual Studio Code 中打开",
                            "Open in JetBrains Gateway": "在 JetBrains Gateway 中打开",
                            "Open in JupyterLab": "在 JupyterLab 中打开",
                        "Rename": "重命名",
                            "Change codespace display name to...": "将代码空间显示名称更改为…",
                        "Export changes to a branch": "将更改导出到分支",
                            "This will create a new branch with any unpushed changes": "这将创建一个包含任何未推送更改的新分支",
                            "Create branch": "创建分支",
                        "Change machine type": "更改机器类型",
                            "Change codespace machine type": "更改代码空间机器类型",
                            "Machine type": "机器类型",
                                "2-core": "双核",
                                "4-core": "四核",
                            "Need even more power?": "需要更多的力量？",
                            "Contact our team": "联系我们团队",
                            "to enable 32-core or GPU machines.": "启用 32 核或 GPU 机器。",
                            "Update codespace": "升级代码空间",
                        "Stop codespace": "停止代码空间",
                    "Show more actions for codespace": "显示代码空间的更多操作",
                        "Open in Browser": "在浏览器中打开",
                        "Open in Visual Studio Code": "在 Visual Studio Code 中打开",
                        "Open in JetBrains Gateway": "在 JetBrains Gateway 中打开",
                        "Open in JupyterLab": "在 JupyterLab 中打开",
                        "Rename": "重命名",
                            "Rename codespace": "重命名代码空间",
                            "Name": "名称",
                        "Auto-delete codespace": "自动删除代码空间",
                        "Export changes to a branch": "将更改导出到分支",
                            "This will create a new branch with any unpushed changes": "这将创建一个包含任何未推送更改的新分支",
                            "Checking branch status": "检查分支情况",
                            "Create branch": "创建分支",
                        "Export changes to a fork": "将更改导出到复刻",
                            "You do not have write access to this codespace's repository. This will create a new fork of the repository at": "您没有对此代码空间的仓库的写访问权限。这将创建一个新的仓库分支在",
                            ", reassign your codespace to that fork, and export your changes to a new branch.": "，将代码空间重新分配给该复刻，并将更改导出到新分支。",
                            "Create fork": "创建复刻",
                        "Change machine type": "修改机器类型",
                            "Change codespace machine type": "修改代码空间机器类型",
                            "Update codespace": "更新代码空间",
                        "Stop codespace": "停止代码空间",
                    "No changes": "未更改",
                    "Uncommitted changes": "未提交更改",

                    "You seem to have a billing issue. Please adjust your billing settings to continue using codespaces.": "您似乎遇到了账单问题。请调整您的账单设置以继续使用代码空间。",

                    // 删除对话框
                        "Are you sure?": "您确定吗？",

                // Copilot
                    "Describe a task...": "描述任务…",
                    "Start task": "开始任务",
                    // Copilot cloud agent 仓库首页
                    "Copilot cloud agent handles routine tasks so you can focus on core work": "Copilot 云端智能体处理例行任务，让您专注于核心工作",
                    "handles routine tasks so you can focus on core work": "处理例行任务，让您专注于核心工作",
                    " handles routine tasks so you can focus on core work": " 处理例行任务，让您专注于核心工作",
                    "Save time by offloading testing, dependency upgrades, migrations and maintenance to agents.": "将测试、依赖项升级、迁移和维护等工作交给智能体处理，节省您的时间。",
                    "Create pull requests from Copilot Chat, CLI, IDEs or assign an Issue to Copilot to get started.": "您可以通过 Copilot Chat、命令行、IDE 创建拉取请求，或直接将议题分配给 Copilot 来开始使用。",
                    "Create pull requests from Copilot Chat, CLI, IDEs or assign an issue to Copilot to get started.": "您可以通过 Copilot Chat、命令行、IDE 创建拉取请求，或直接将议题分配给 Copilot 来开始使用。",
                    "Create pull requests from Copilot Chat, CLI, IDEs, or assign an issue to Copilot to get started.": "您可以通过 Copilot Chat、命令行、IDE 创建拉取请求，或直接将议题分配给 Copilot 来开始使用。",
                    "View Copilot cloud agent capabilities": "查看 Copilot 云端智能体能力",
                    "Copilot cloud agent capabilities": "Copilot 云端智能体能力",
                    "capabilities": "能力",
                    " capabilities": " 能力",
                    "Available on paid plans. Try it with Copilot Pro — free for 30 days": "仅在付费计划中可用。试用 Copilot Pro，可免费 30 天",
                    "Available on paid plans.": "仅在付费计划中可用。",
                    "Try it with Copilot Pro — free for": "试用 Copilot Pro，可免费",
                    "Try it with Copilot Pro - free for": "试用 Copilot Pro，可免费",
                    "free for": "免费",
                    "days before": "天",
                    "Start free trial": "开始免费试用",

                    // [/Codespace \"(.+)\" stopped./, "代码空间 “$1” 已停止。"],
                    // [/Codespace \"(.+)\" deleted./, "代码空间 “$1” 已删除。"],
                    // [/Are you sure you want to delete (.+)\?/, "您确定要删除 $1 吗？"],

            "Use this template": "使用此模板",
                "Create a new repository": "新建仓库",
                "Open in a codespace": "在代码空间中打开",

            // 个人仓库 当前分支状态
            "This branch is": "该分支",
            "ahead of": "领先于", // 新版仓库概述
            "behind": "落后", // 新版仓库概述
            "This branch is up to date with": "该分支保持同步与", // 新版仓库概述

            "Contribute": "贡献",
                // 贡献按钮下拉菜单
                "This branch is not ahead of the upstream": "这个分支不领先于上游",
                "No new commits yet. Enjoy your day!": "尚无新提交。祝您愉快！",
                "Open a pull request to contribute your changes upstream.": "打开拉取请求以向上游贡献您的更改。",
                "This branch is not behind the upstream": "这个分支不落后于上游",
                "Open pull request": "创建拉取请求",

            "Sync fork": "同步复刻",
                // 同步复刻按钮下拉菜单
                "This branch is out-of-date": "此分支已过时",
                "Update branch to merge the latest changes from the upstream repository into this branch.": "更新分支，将上游仓库的最新修改合并到本分支。",
                // [/Update branch to keep this branch up-to-date by syncing (\d+) commits? from the upstream repository./, "通过从上游仓库同步 $1 个提交来更新分支，以使该分支保持最新。"], // 同步复刻
                "Update branch to keep this branch up-to-date by syncing": "更新分支以保持该分支与最新状态同步，需要同步",
                "from the upstream repository.": "来自上游仓库。",
                "Learn more about syncing a fork": "了解更多关于复刻同步的信息",
                // [/This branch is not behind the upstream ([^ ]+)/, "该分支不落后与上游 $1"], // 同步复刻
                "No new commits to fetch. Enjoy your day!": "尚无新提交。祝您愉快！", //相同
                "Compare": "对比",
                "Update branch": "更新分支",

                "This branch has conflicts that must be resolved": "该分支有必须解决的冲突",
                // [/Discard (\d+) commits? to make this branch match the upstream repository. (\d+)commits? will be removed from this branch./, "丢弃 $1 个提交，以使本分支与上游仓库一致。$2 个提交将从本分支中删除。"],
                "Discard": "丢弃", // 新版仓库概述
                "to make this branch match the upstream repository.": "，以使本分支与上游仓库一致。", // 新版仓库概述
                "will be removed from this branch.": "将从本分支中删除。", // 新版仓库概述
                "You can resolve merge conflicts using the command line and a text editor.": "您可以使用命令行和文本编辑器解决合并冲突。",
                // [/Discard (\d+) commits?/, "丢弃 $1 个提交"],
                "Discarding changes...": "放弃更改…",

                // 顶部提醒
                    // [/Successfully fetched and merged from upstream ([^ ]+)/, "成功从上游 $1 获取并合并。"],

            // "Choose a head ref": "选择一个头引用",

            // "There isn’t anything to compare.": "没有什么可比较的。",
            // "and": "和",
            // "are entirely different commit histories.": "是完全不同的提交历史。",
            // "No commit comments for this range": "在此范围内没有提交评论",
            // "No new commits yet. enjoy your day!": "尚无新提交。祝您愉快！",
            // "Find a branch": "查找分支",

            // 正文
            "Latest commit": "最新提交",
            "Folders and files": "文件夹和文件",
            "commit": "次提交",
            "commits": "次提交",
            "failure": "失败",
            "success": "成功",
            "Approved": "已批准",
            // [/([\d,]+) Commits?/, "$1 次提交"], // 新版仓库概述
            "Open commit details": "打开提交详情", // TODO: 修复该词条翻译不生效问题

            "Failed to load latest commit information.": "载入最新提交信息失败。",

            "View code": "查看代码", //小屏模式

            // 仓库缺失 README 提醒
            "Help people interested in this repository understand your project by adding a README.": "通过添加 README，帮助对此仓库感兴趣的人了解您的项目。",
            "Help people interested in this repository understand your project.": "帮助对此仓库感兴趣的人了解您的项目。",
            "Add a README": "添加 README",

            // 右侧栏
            "Watchers": "关注者",
            "Forks": "复刻",
            // 与用户名同名仓库 编辑 README
            "is a special repository.": "是一个特殊的仓库。",
            "Its": "它的",
            "will appear on your public profile.": "将出现在您的公开个人资料中。",
            "Edit README": "编辑 README",
            "Visit profile": "查看资料",

            "is special. If you": "是特殊的。如果您",
            "make this a public repository": "将仓库设置为公开",
            ", its": "，它的",
            "Go to Settings": "前往设置",

            // 组织下.github 仓库 README
                "is a special repository. Create a": "是一个特殊的仓库。创建",
                "and it will appear on the organization's profile!": "并将出现在该组织资料中!",
                "Add profile README": "添加 profile/README",

                "is a special repository.": "是一个特殊的仓库。",
                "will appear on the organization's profile.": "将出现在该组织资料中。",

            // 组织下.github-private 仓库 README
                "Add a README with an overview of your project.": "为您项目添加一个概述 README 文件。",
                "The": " ",
                // [/will appear on ([^ ]+)'s member profile, visible only to organization members./, "将出现在 $1 的成员资料中，仅对组织成员可见。"],

            // "About": "关于"，
            "No description, website, or topics provided.": "未提供描述、网站或主题。",
            "Readme": "自述文件",
            "README": "自述文件",
            "Repository files navigation": "仓库文件导航",
            "Contributing": "贡献指南",
            "View license": "查看许可证",
                "GPL-3.0 license": "GPL-3.0 许可证",
                "AGPL-3.0 license": "AGPL-3.0 许可证",
                "LGPL-3.0 license": "LGPL-3.0 许可证",
                "MIT license": "MIT 许可证",
                "Apache-2.0 license": "Apache-2.0 许可证",
                "CC-BY-SA-4.0 license": "CC-BY-SA-4.0 许可证",
                "OFL-1.1 license": "OFL-1.1 许可证",
                "0BSD license": "0BSD 许可证",
                "BSD-3-Clause license": "BSD-3-Clause 许可证",
                "CC0-1.0 license": "CC0-1.0 许可证",
                "WTFPL license": "WTFPL 许可证",
                "Unknown": "未知",
            "Code of conduct": "行为准则",
            "Security policy": "安全政策",
            "Cite this repository": "引用此仓库",
                "If you use this software in your work, please cite it using the following metadata.": "如果您使用此软件，请使用以下元数据进行引用。",
                "Learn more about CITATION files.": "了解更多关于引用文件的信息。",
                "View citation file": "查看引用文件",
            "Activity": "活动",
            "Custom properties": "自定义属性",
            "star": "星标",
            "stars": "星标",
            "watching": "关注",
            "fork": "复刻",
            "forks": "复刻",
            "Report repository": "举报仓库",
            "Public repository": "公共仓库", //小屏模式
            "Private repository": "私有仓库", //小屏模式

            // 仓库描述编辑 对话框
            "Edit repository details": "编辑仓库简述",
                "characters remaining": "个剩余字符",
            "Description": "描述",
            "Short description of this repository": "简短的描述下您的仓库",
            "Website": "网站",
            "Enter a valid URL": "请输入有效的 URL",
            "Use your GitHub Pages website": "使用您的 GitHub Pages 站点",
            "Topics": "主题",
                "(press backspace or delete to remove)": "（按退格键或删除键移除）",
            "(separate with spaces)": "（空格分隔）",
            "Suggested:": "建议：",
                "Add this topic": "接受该建议",
                "Decline this topic": "拒绝该建议",
                    "This isn’t relevant": "这并不相关",
                    "This is too specific": "这太具体了",
                    "This is too general": "这太笼统了",
                    "I just don’t like it": "我只是不喜欢它",
            "Include in the home page": "包含在主页中",

                // 顶部提醒
                "Your repository details have been saved.": "您的仓库简述已保存。",

            "Releases": "发行版",
                "No releases published": "未发布任何版本",
                "Latest": "最新",
                "Create a new release": "创建发行版",
            // "Packages": "软件包",
                "No packages published": "未发布软件包",
                "Publish your first package": "发布软件包",
            "Sponsor this project": "赞助本项目",
                "Learn more about GitHub Sponsors": "了解更多关于 GitHub 赞助者的信息",
            "Used by": "使用者",
            "Contributors": "贡献者",
                "No contributors": "无贡献者",
            "Environments": "环境",
            "Deployments": "部署",
                "+ more deployments": "+ 更多部署",
            "Languages": "语言",

            // "branch": "分支",
            // "branches": "分支",
            // "release": "次发布",
            // "releases": "次发布",
            // "contributor": "个贡献者",
            // "contributors": "个贡献者",

        // 新版仓库概述
            // /<user-name>/<repo-name>#coc
                "Add a code of conduct": "添加行为准则",
                "Define community standards, signal a welcoming and inclusive project, and outline procedures for handling abuse by adding a code of conduct.": "通过添加行为准则，明确社区标准，体现项目的欢迎和包容性，并概述处理滥用行为的程序。",

            // /<user-name>/<repo-name>#license
                "License": "许可证",
                "Add a license": "添加许可证",
                "Add a license to your repository to make it clear how others can use, change, and contribute to your project.": "向仓库中添加许可证，以明确其他人可以如何使用、更改您的项目并为您的项目做出贡献。",

            // /<user-name>/<repo-name>#security
                "Add a security policy": "添加安全策略",
                "Help your community understand how to securely report security vulnerabilities for your project.": "帮助您的社区了解如何安全地报告项目的安全漏洞。",

        // Action 仓库 右侧栏
            "Suggested workflows": "建议的工作流",
            "Based on your tech stack": "基于您的技术堆栈",
            "Set up": "设立",
            "Configure": "配置",
            "More workflows": "更多工作流",
            "Dismiss suggestions": "隐藏建议",

        // 仓库复刻中...
            // [/Forking ([^ ]+)/, "复刻 $1 中"], // 复刻中...
            "Generating your repository...": "正在创建您的仓库…",
            "It should only take a few seconds.": "应该只需要几秒钟的时间。",
            "Refresh": "刷新",

        // 初始化空仓库 /<user-name>/<repo-name>/
            "Start coding with Codespaces": "使用代码空间开始编程",
                "Add a README file and start coding in a secure, configurable, and dedicated development environment.": "添加 README 文件并在安全、可配置和专用的开发环境中开始编码。",
                "Create a codespace": "创建代码空间",
            // 组织仓库
            "Set up GitHub Copilot": "设置 GitHub Copilot",
                "Use GitHub's AI pair programmer to autocomplete suggestions as you code.": "使用 GitHub 的 AI 配对程序员在您编码时自动完成建议。",
                "Get started with GitHub Copilot": "开始使用 GitHub Copilot",
            "Add collaborators to this repository": "将协作者添加到此仓库",
                "Search for people using their GitHub username or email address.": "使用 GitHub 用户名或电子邮件地址搜索人员。",
                "Invite collaborators": "邀请协作者",
            "Quick setup": "快速安装",
            "— if you’ve done this kind of thing before": "- 如果您以前做过这样的事",
            "Set up in Desktop": "安装到 GitHub Desktop",
            "Get started by": "通过",
            "creating a new file": "创建一个新文件",
            "uploading an existing file": "上传一个现有的文件",
            ". We recommend every repository include a": "来开始。我们推荐每个仓库都包括",
            ", and": "，和",
            "…or create a new repository on the command line": "…或在命令行上创建一个新的仓库",
            "…or push an existing repository from the command line": "…或从命令行中推送现有的仓库",
            "…or import code from another repository": "…或从另一个仓库导入代码",
            "You can initialize this repository with code from a Subversion, Mercurial, or TFS project.": "您可以初始化此仓库从一个 Subversion，Mercurial 或 TFS 项目导入。",
            "Import code": "导入代码",
            "ProTip!": "专业提示！",
                "Use the URL for this page when adding GitHub as a remote.": "将 GitHub 添加为远程时，请使用此页面上的 URL。",

        // 文件管理器 /<user-name>/<repo-name>/tree/<branch>/<文件夹路径>/
          // /<user-name>/<repo-name>/?search=1
          // /<user-name>/<repo-name>/tree/?search=1
            // 文件树侧边栏
                "Expand file tree": "展开文件树",
                "Collapse file tree": "折叠文件树",
                "Search this repository": "搜索此仓库",

                // 搜索框
                    "Go to file": "转到文件",
                        "No matches found": "未找到匹配项",
                        "Go to folder": "转到文件夹",
                        "See all results": "查看所有结果",

            "Add file": "添加文件",
                // 添加文件 下拉菜单
                "Create new file": "新建文件",
                "Upload files": "上传文件",

            // 新三个点
                "Copy path": "复制路径",
                "Copy permalink": "复制永久链接",
                "Delete directory": "删除文件夹",
                "View options": "查看选项",
                    "Center content": "核心内容",

            "Copied path!": "✅ 路径已复制！",

            "History": "历史",

            "Top": "顶部",
            "Jump to file": "跳转到文件",

            "Name": "名称",
            "Last commit message": "最后提交消息",
            "Last commit date": "最后提交时间",

            // 编辑按钮
            "Edit README": "编辑 README", // md 文件

            // 超过 1000 个文件截断提示
            "Sorry, we had to truncate this directory to": "抱歉，我们已将该目录截断至",
                "files.": "文件。",
                "entries were": "条目",
                "omitted from the list. Latest commit info may be omitted.": "被省略。最新提交信息可能会省略。",

        // 文件管理器 - 议题模板 /<user-name>/<repo-name>/tree/<branch>/.github/ISSUE_TEMPLATE
            "Customize the issue creation experience with a": "自定义议题的创建模板使用一个",
            "file.": "文件。",
            "Learn more about configuring a template chooser.": "了解更多关于配置模板选择器的信息。",

    },
    "regexp": [ // 正则翻译
        // 个人仓库 贡献和同步复刻操作后 信息提示条
        [/Successfully fetched and fast-forwarded from upstream ([^ ]+)\./, "成功从上游 $1 中获取并快速转发。"],
        [/Successfully discarded changes and synchronized branch to match upstream ([^ ]+)\./, "成功丢弃更改，并将分支与上游 $1 保持同步。"],
        ...I18N["zh-CN"]["repository-public"]["regexp"],
        [/^(\d+) characters? remaining$/, "还可输入 $1 个字符"],
        [/^Subscribe to events for ([^\s/]+\/[^\s/]+)$/, "订阅 $1 的事件"],
        [/^Showing ([\d,]+) files?\.$/, "显示 $1 个文件。"],
        [/^Selected: (.+)$/, "已选择：$1"],
        [/More than (\d+) unreleased commits since ([^ ]+)/, "$2 以来有超过 $1 个未发布的提交"],
        [/(\d+) unreleased commits since ([^ ]+)/, "$2 以来有 $1 个未发布的提交"],
        [/commits by (.+)/, "由 $1 提交"],
        [/Signed-off-by: (.*)/, "签字人：$1"], // TODO: 修复该词条翻译不生效问题
        [/Branch ([^ ]+) was renamed to ([^ ]+)./, "分支 $1 已更名为 $2。"],
        [/Your ([^ ]+) branch isn't protected/, "您的 $1 分支不受保护"], // 仓库主页 分支保护
        [/([\d,]+) Commits?/, "$1 次提交"], // 新版仓库概述
        [/Create a codespace on (.+)/, "在 $1 上创建代码空间"], // 仓库主页 创建代码空间
        [/Create codespace on (.+)/, "在 $1 上创建代码空间"],
        [/Codespace \"(.+)\" stopped./, "代码空间 “$1” 已停止。"],
        [/Codespace \"(.+)\" deleted./, "代码空间 “$1” 已删除。"],
        [/Are you sure you want to delete (.+)\?/, "您确定要删除 $1 吗？"],
        [/Sponsor ([^ ]+)?/, "赞助 $1"], // 赞助按钮 对话框 标题
        [/\+ ([\d,]+) releases?/, "+ $1 个发行版"], // 仓库首页右侧栏 发行版
        [/\+ ([\d,]+) packages?/, "+ $1 个软件包"], // 仓库首页右侧栏 软件包
        [/\+ ([\d,]+) contributors?/, "+ $1 位贡献者"], // 仓库首页右侧栏 贡献者
        [/\+ ([\d,]+) environments?/, "+ $1 个环境"], // 仓库首页右侧栏 环境
        [/\+ ([\d,]+) deployments?/, "+ $1 个部署"], // 仓库首页右侧栏 部署
        // 同步复刻
        [/Update branch to keep this branch up-to-date by syncing (\d+) commits? from the upstream repository./, "通过从上游仓库同步 $1 个提交来更新分支，以使该分支保持最新。"],
        [/This branch is not behind the upstream ([^ ]+)/, "该分支不落后与上游 $1"],
        [/Discard (\d+) commits? to make this branch match the upstream repository. (\d+) commits? will be removed from this branch./, "丢弃 $1 个提交，以使本分支与上游仓库一致。$2 个提交将从本分支中删除。"],
        [/Discard (\d+) commits?/, "丢弃 $1 个提交"],
        [/Successfully fetched and merged from upstream ([^ ]+)/, "成功从上游 $1 获取并合并。"],
        // 贡献
        [/This branch is not ahead of the upstream ([^ ]+)\./, "该分支并不领先上游 $1。"],
        [/This branch is (\d+) commits? ahead of ([^ ]+)\./, "该分支领先上游 $2 $1个提交。"],
        // 个人仓库当前分支状态
        [/This branch is up to date with ([^ ]+)\./, "该分支与上游 $1 保持同步。"],
        [/(\d+) commits? ahead/, "领先 $1 个提交"],
        [/(\d+) commits? behind/, "落后 $1 个提交"],
        [/(\d+) commits?/, "$1 个提交"], // 新版仓库概述
        [/Save (.+?) to your computer and use it in GitHub Desktop./, "使用 GitHub Desktop，保存 $1 到您的电脑。"],
        [/Available on paid plans\. Try it with Copilot Pro\s*[—-]\s*free for (\d+) days?\.?/, "仅在付费计划中可用。试用 Copilot Pro，可免费 $1 天。"],
        [/Available on paid plans\. Try it with Copilot Pro\s*[—-]\s*free for (\d+) days? before\.?/, "仅在付费计划中可用。试用 Copilot Pro，可免费 $1 天。"],
        [/free for (\d+) days? before\.?/, "免费 $1 天。"],
        [/Save time by offloading testing, dependency upgrades, migrations and maintenance to agents\.\s*Create pull requests from Copilot Chat, CLI, IDEs,? or assign an [Ii]ssue to Copilot to get started\./, "将测试、依赖项升级、迁移和维护等工作交给智能体处理，节省您的时间。您可以通过 Copilot Chat、命令行、IDE 创建拉取请求，或直接将议题分配给 Copilot 来开始使用。"],
        [/Copilot 云端智能体 handles routine tasks so you can focus on core work/, "Copilot 云端智能体处理例行任务，让您专注于核心工作"],
        [/查看 Copilot 云端智能体 capabilities/, "查看 Copilot 云端智能体能力"],
        [/Copilot 云端智能体 capabilities/, "Copilot 云端智能体能力"],
        [/Available on paid plans\. Try it with Copilot Pro\s*[—-]\s*free for (\d+)\s*天之前\.?/, "仅在付费计划中可用。试用 Copilot Pro，可免费 $1 天。"],
        [/Forking ([^ ]+)/, "复刻 $1 中"], // 复刻中...
        [/Fork your own copy of ([^ ]+)/, "复刻成您自己的 $1 副本"], // 复刻按钮提示
        [/will appear on ([^ ]+)'s member profile, visible only to organization members./, "将出现在 $1 的成员资料中，仅对组织成员可见。"],
        [/and ([^ ]+) were installed on this repository/, "和 $1 已安装到此仓库"], // 顶部提示：市场应用（如果有）
        [/([^ ]+) and (\d+) other licenses found/, function(all, lic, num){
            var licKey = {'Unknown': '未知'};
            return licKey[lic] + '和另外' + num + '个许可证';
        }],
        [/First (\d+) files? shown./, "显示前 $1 个文件。"],
        [/Copy \"(.+)\" to clipboard/, "复制“$1”到剪切板"],
        // 代码 -> 代码空间
        [/(\d+) changes?/, "$1 个更改"],
        [/(.+) has unpushed changes, are you sure you want to delete\?/, "$1 有未提交更改，您确定要删除吗？"],
        // 标星
        [/Star ([^ ]+)/, "标星 $1"],
        [/Unstar ([^ ]+)/, "取消标星 $1"],
    ],
    "title": {
        "regexp": [
            [/(.+) at (.+?) · (.+)/, "$1 在分支 $2 · $3"],
            [/(.+) at (.+)/, "$1 在分支 $2"],
        ],
    },
}));
defineI18nAlias(I18N["zh-CN"], "repository/tree", "repository");

defineI18nPage(I18N["zh-CN"], "repository/releases", () => ({ // 仓库 - 发行版页面
    "static": { // 静态翻译
        ...I18N["zh-CN"]["repository-public"]["static"],

        // 发行版 页面 /<user-name>/<repo-name>/releases
            "Releases": "发行版",
            // 无发行版时
            "There aren’t any releases here": "没有任何发行版",
            "You can create a release to package software, along with release notes and links to binary files, for other people to use. Learn more about releases in": "您可以创建一个发行版来打包软件，以及发行说明和二进制文件链接，供其他人使用。了解更多关于发行版的信息，查看",
            "our docs": "文档",
            "Releases are powered by": "发行版是指通过对仓库中",
            "tagging specific points of history": "特定历史点",
            "in a repository. They’re great for marking release points like": "进行标记来发布。用于发布的版本号类似",
            "Create a new release": "创建发行版",

            // 有发行版时
            "Draft a new release": "起草发行版",
            "Find a release": "搜索发行版",

                // 搜索未找到
                "No releases found": "无匹配结果",
            // 左侧栏
            "On this page": "本页目录",
            "Collapse sidebar": "折叠侧边栏",
            "Expand sidebar": "展开侧边栏",
            "Pre-release": "预发行版",
            "Latest": "最新发行版",
            "Draft": "草案",

            "Release list": "发行版列表",

            "Compare": "对比",
                "Choose a tag to compare": "选择标签进行比较",
                "Find a tag": "查找标签",
                "View all tags": "查看全部标签",

            "Read more": "阅读更多内容",
            "Contributors": "贡献者",
            "Assets": "资源",
            // [/Show all (\d+) assets?/, "显示所有 $1 个资产？"],

            "Join discussion": "加入讨论",

            // [/Edit: (.*)/, "编辑：$1"],
            // [/Delete: (.*)/, "删除：$1"],

        // 发行版 标签卡 /<user-name>/<repo-name>/tags
            "Create release": "创建发行版",
            "Edit release": "编辑发行版",

            "Toggle commit message": "显示/隐藏提交消息",

            "Notes": "说明",
            "Downloads": "下载",

            "Delete tag": "删除标签",
                    "Delete this tag?": "删除此标签？",
                // 删除标签 对话框
                    "This will delete the information for the tag": "这将删除标签信息",
                    "and cannot be undone.": "而且无法撤销。",
                    "Delete this tag": "删除此标签",

        // 某个发行版标签 /<user-name>/<repo-name>/releases/tag/<tag>
            // 不存在发行版时
            // "Create release": "创建发行版",
            "from tag": "来自该标签",
            // "Edit": "编辑",
            "release": "发行版",

            // "Read release notes": "阅读发布说明",
            // 状态词
            "released this": "发布于",
            "tagged this": "标记了",
            "drafted this": "起草了",
            "Delete tag?": "删除标签？",

            // 删除标签对话框
            "This will delete the information for this tag and cannot be undone.": "将删除该标签的所有信息，并且无法撤消。",
            "I understand, delete this tag": "我明白了，依然删除该标签",

            // 存在发行版时
            // 15 commits to master since this release

            "Delete release": "删除发行版",
            "Delete this release?": "删除该发行版？",
            // 删除发行版对话框
            // "This will delete the information for this release.": "这将会删除该发行版的信息。",
                "This will delete the information for the release": "这将删除该发行版信息：",
            "Delete this release": "删除发行版",

            // 顶部提醒框
            "Your tag was removed": "您的标签已删除",
            "Your release was removed": "您的发行版已删除",

        // 创建发行版 /releases/new 和 编辑发行版 /releases/edit/<tag>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            // 提醒条
            "This is a draft and won’t be seen by the public unless it’s published.": "这是一个草案，除非发布，否则不会被公众看到。",
            "This is a draft and won’t be seen by the public unless it is published": "这是一个草案，除非发布，否则不会被公众看到。",
            "Discard draft": "丢弃草案",

            "New Release": "新建发行版", // 上方
            "New release": "新建发行版", // 下方

            "Release notes": "发行版说明",
                "Select a previous tag to create generated release notes": "选择一个先前的标签以生成发行说明",

            "Choose a tag": "选择标签",
                "Find or create a new tag": "查找或创建新标签",
                "Search or create a new tag": "搜索或创建新标签",
            "Tag:": "标签：",
                "Select tag": "选择标签",
                "Create new tag": "新建标签",
            "Target:": "目标：",
                "Pick a branch or recent commit": "选择分支或最近的提交",
                "Filter branches…": "筛选分支…",
                "Filter recent commits…": "筛选最近提交…",
                "Recent Commits": "最近提交…",
            "Choose an existing tag, or create a new tag on publish": "选择现有的标签，或在发布时创建新标签",
            "Choose an existing tag, or create a new tag when you publish this release.": "选择现有的标签，或在您发布这个版本时，创建新标签。",

            "Loading tag information…": "载入标签信息…",
            "Create new tag:": "创建新标签：",
            // 在筛选标签框输入 标签时
            "on publish": "发布时",
            // 输入结果
            "Duplicate tag name": "重复的标签名",
                "This tag already has release notes. Would you like to": "这个标签已经有发行说明。您是否愿意",
                "edit them?": "编辑它们？",
                "edit the existing notes": "编辑现有注释",
                "Existing tag": "已存在的标签",
            "Invalid tag name": "无效的标签名",
                "We weren’t able to create the release for you. Make sure you have a valid tag.": "我们无法为您创建发行版。请确保您有一个有效的标签。",
                "There was an error creating your Release: tag name can't be blank, tag name is not well-formed, published releases must have a valid tag.": "创建发行版时出错：标签名称不能为空，标签名称格式不正确，已发布的发行版必须有一个有效的标签。",
                "We can’t create a tag with this name. Take a look at the suggestions in the sidebar for example tag names.": "我们不能用这个名字创建标签。看看侧边栏的建议，看看标签名称的例子。",
            "Excellent! This tag will be created from the target when you publish this release.": "优秀! 当您发布这个版本时，这个标签将从目标创建。",

            "Release title": "发行版标题",
            "Previous tag:": "上一个标签：",

            "Previous tag": "上一个标签",
                "Auto": "自动",
                "auto": "自动",
                "Select previous tag to compare": "选择上一个标签进行比较",
                    "Find previous tag": "筛选上一个标签",
            "Generate release notes": "生成发行版说明",
                "Select a valid tag to automatically add the Markdown for all the merged pull requests from this diff and contributors of this release": "选择一个有效的标签，以自动为该差异中的所有合并拉取请求和该版本的贡献者添加至 Markdown 说明",
                "Automatically add the Markdown for all the merged pull requests from this diff and contributors of this release": "自动为来自此差异和此发行版贡献者的所有已合并拉取请求，添加 Markdown 说明。",
                "Clear existing notes to automatically add the Markdown for all the merged pull requests from this diff and contributors of this release": "清除现有的注释，以自动添加来自此差异和此版本贡献者的所有合并的拉取请求的标记。",

                "There were no pull requests associated with the commits included in this release.": "此版本中没有与提交相关的拉取请求。",

            "Describe this release": "描述此发行版",

            // 编辑器按钮(老版)
                "Add heading text": "添加标题文本",
                "Add bold text, <Ctrl+b>": "添加粗体文本 <Ctrl+b>",
                "Add italic text, <Ctrl+i>": "添加斜体文本 <Ctrl+i>",
                "Add a quote, <Ctrl+Shift+.>": "添加引用 <Ctrl+Shift+.>",
                "Add code, <Ctrl+e>": "添加代码 <Ctrl+e>",
                "Add a link, <Ctrl+k>": "添加链接 <Ctrl+k>",
                "Add a bulleted list, <Ctrl+Shift+8>": "添加无序列表 <Ctrl+Shift+8>",
                "Add a numbered list, <Ctrl+Shift+7>": "添加有序列表 <Ctrl+Shift+7>",
                "Add a task list, <Ctrl+Shift+l>": "添加任务列表 <Ctrl+Shift+l>",
                "Directly mention a user or team": "直接提及用户或团队",
                "Reference an issue, pull request or discussion": "引用议题，拉取请求或讨论",
                "Add saved reply": "添加快捷回复",
                    "Select a reply": "选择回复",
                        "Filter saved replies": "筛选快捷回复",
                        "Create a new saved reply": "创建新快捷回复",
                "Attach files by dragging & dropping, selecting or pasting them.": "通过拖拽、选择或粘贴来附加文件。",

            // 附加文件
            "Attach binaries by dropping them here or selecting them.": "拖拽文件到这来或选择它们来附加文件。",
            "Uploading your release now…": "正在上传到您的发行版…",
            "Uploading your file now…": "正在上传您的文件…",
            "An attachment with that filename already exists.": "同名附件已经存在。",
            "Try a different file.": "请尝试不同的文件。",
            "We don’t support that file type.  try zipping it.": "我们不支持该文件类型，请尝试压缩它。",
            "Try another file.": "请尝试另一个文件。",
            "Yowza, that’s a big file.": "哟，这可是个大文件。",
            "Try again": "请尝试",
            "With a file smaller than 2GB.": "一个小于 2GB 的文件。",
            "This file is empty.": "这是一个空文件。",
            "with a file that’s not empty.": "一个非空的文件。",
            "Something went really wrong, and we can’t process that file.": "确实出了点问题，我们无法处理该文件。",
            "Try again.": "请重试。",

            // "Delete and try uploading this file again.": "删除并重新上传。",
            "Upload failed. Delete and try uploading this file again.": "上传失败。请删除并重新上传。",
            "will be deleted": "将被删除",
            "Remove": "移除",
            "Undo": "撤销",

            "Set as a pre-release": "设置为预发布版本",
                "This release is labeled as non-production ready.": "此版本标记为非供投产。",
                "This release will be labeled as non-production ready": "此版本将被标记为非供投产。",
            "Create a discussion for this release": "为此版本创建讨论",
                "People will be able to leave comments and reactions on this release using Discussions.": "人们将能够使用“讨论”对此版本发表评论和反应。",
                        "Category:": "类别：",
                            "Announcements": "公告",
                            "General": "常规",
                            "Ideas": "想法",
                            "Polls": "投票",
                            "Q&A": "问与答",
                            "Show and tell": "展示与讲述",
            "Set as the latest release": "设置为最新版本", //edit
                "This release is labeled as the latest for this repository.": "此版本将被标记为此仓库的最新版本。",
                "This release will be labeled as the latest for this repository.": "此版本将被标记为此仓库的最新版本。",

            "Publish release": "发布发行版",
                "Publishing…": "发布中…",
            "Update release": "更新发行版",
                "Saving release…": "保存中…",
            "Save draft": "保存草案",
            "Saved!": "已保存",
            "Saving draft failed. Try again?": "保存草案失败。请重试？",

            // 丢弃草案 对话框
            "Are you sure?": "您确定吗？",
            "This will delete the information for this draft.": "这将会删除该草案的信息。",
            "Delete this draft": "删除草案",
            "Release label": "发行版标签",
                "None": "无",
                "Label release as non-production ready": "标记为测试版",
                "Label release as the latest for this repository": "标记为最新版",
            "Additional settings": "附加设置",

            // 右侧栏
            "Tagging suggestions": "标签建议",
            "It’s common practice to prefix your version names with the letter": "通常的做法是在版本名称前加上字母",
            ". Some good tag names might be": "。一些好的标签名称可能是",
            "If the tag isn’t meant for production use, add a pre-release version after the version name. Some good pre-release versions might be": "如果标签不是用于生产的，就在版本名后面加上预发布版本。一些好的预发布版本可能是",

            "Semantic versioning": "语义版本管理",
            "If you’re new to releasing software, we highly recommend to": "如果您是发布新手，我们强烈您",
            "learn more about semantic versioning.": "了解更多关于语义版本管理的信息。",

            "A newly published release will automatically be labeled as the latest release for this repository.": "新发布的版本将自动标记为该仓库的最新版本。",
            "If \'Set as the latest release\' is unchecked, the latest release will be determined by higher semantic version and creation date.": "如果未选中 “设置为最新版本”，则最新版本将由更高语义版本和创建日期确定。",
            "Learn more about release settings.": "了解更多关于发行版设置的信息。",

       // 创建 Action 发行版到市场 /releases/new?marketplace 和 编辑 /releases/edit/... >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Release Action": "发布 Action",
                "Publish this release to the GitHub Marketplace": "将此版本发布到 GitHub 市场",
                "You must": "您必须",
                "accept the GitHub Marketplace Developer Agreement": "接受 GitHub 市场开发者协议",
                "before publishing an Action.": "在发布之前。",

                "Publish this Action to the GitHub Marketplace": "将此 Action 发布到 GitHub  市场",
                "Your Action will be discoverable in the Marketplace and available in GitHub search.": "您的 Action 将在市场中被发现，并可在 GitHub 搜索中找到。",

                "Your action.yml needs changes before it can be published.": "您的 action.yml 需要更改才能发布。",
                "Everything looks good! You have all the required information.": "一切看起来都不错！您拥有所有必需的信息。",

                "Name": "名称",
                    "- Name must be unique. Cannot match an existing action, user or organization name.": "- 名称必须唯一。不能与现有的操作、用户或组织名称相匹配。",
                "Description": "描述",
                "Icon": "图标",
                "Color": "颜色",

                "A README exists.": "已经存在 README 文件。",

                "Primary Category": "主要类别",
                    "Choose an option": "请选择",
                "Another Category": "其他分类",
                    "— optional": "— 可选",

        // 发行版评论
            "No significant changes": "无重大变化", // GitHub Action 生成的发行版

        // 反应相关
            "You reacted": "您表达看法",
            "All reactions": "所有看法", // Android UA

    },
    "regexp": [ // 正则翻译
        [/Show all (\d+) assets?/, "显示所有 $1 个资产"],
        [/(\d+) commits?/, "$1 个提交"],
        [/to ([^ ]+) since this release/, "在此发行版之后进入 $1 分支"],  // $1 分支在此发行版之后有 xxx 个提交
        [/This will delete the information for the release ([^ ]+)./, "这将删除发行版 $1 的信息。"],
        [/Toggle (.*)'s commit message/, "切换 $1 的提交消息"],
        [/Edit: (.*)/, "编辑：$1"],
        [/Delete: (.*)/, "删除：$1"],
        [/Remove attached binary ([^ ]+)/, "删除 $1"],
        [/and (\d+) other contributors/, "和另外 $1 个贡献者"],
        [/You and (\d+) others? reacted/, "您和另外 $1 人表达看法"],
        [/^([^ ]+) and ([^ ]+)/, "$1 和 $2"], // 发行版 - 贡献者（2位
        [/(\d+) (people|person) reacted/, "$1 人表达看法"],
        [/There are no releases containing \"([^ ]+)\"./, "没有发行版包含“$1”。"],
        [/Edit (.+)/, "编辑 $1"],
        [/^([^ ]+) will be created on publish/, "$1 将在发布时创建"],
        [/^([^ ]+) is used by another release/, "$1 已存在"], // 省略部分内容
        ...I18N["zh-CN"]["repository-public"]["regexp"],
    ],
    "title": {
        "regexp": [
            [/Releases?/, "发行版"],
            [/Tags/, "标签"],
            [/New release/, "新建发行版"],
        ],
    },
}));
defineI18nAlias(I18N["zh-CN"], "repository/tags", "repository/releases");

defineI18nPage(I18N["zh-CN"], "stars", () => ({ // 星标 https://github.com/stars/<user-name>
    "static": { // 静态翻译
        "Your Stars": "我的星标",
        "Browse your starred repositories and topics": "浏览我的星标仓库和主题",
        "Your Starred Repositories": "我的星标仓库",
        "Browse your starred repositories": "浏览我的星标仓库",
        "Your Starred Topics": "我的星标主题",
        "Browse your starred topics": "浏览我的星标主题",

        "Browse starred repositories and topics": "浏览星标仓库和主题",
        "Starred Repositories": "星标仓库", // 他人
        "Browse starred repositories": "浏览星标仓库", // 他人
        "Starred Topics": "星标主题", // 他人
        "Browse starred topics": "浏览星标主题", // 他人

        "Search stars…": "搜索星标主题…",
        "Sort:": "排序：",
            // 筛选下拉
            "Sort options": "排序选项",
            "Recently starred": "最近标星",
            "Recently active": "最近活跃",
            "Most stars": "最多星标",

        "Sponsor": "赞助",
        "Unstar": "已加星标于",
        "See all starred repositories": "查看所有星标仓库",
        "See all starred topics": "查看所有星标主题",

        "You don’t have any starred topics, yet.": "您尚无任何的星标主题。",
        "As you": "如果您",
        "explore GitHub": "探索 GitHub",
        "star topics to save them for later and they’ll show up here.": " 时，标星主题，它们会在这里显示出来。",

        // 右侧栏
        "All stars": "所有星标",
        "All repositories": "所有仓库",
        "Your repositories": "我的仓库",
        "Others’ repositories": "其他仓库",
        "Topics": "主题",

        "Filter by languages": "按语言筛选",
        "Jump to a friend": "去好基友那",
    },
    "regexp": [ // 正则翻译
    ],
    "title": {
        "static": {
            "Your starred topics": "我的星标主题",
        },
    },
}));

defineI18nPage(I18N["zh-CN"], "search", () => ({ // 搜索页面
    "static": { // 静态翻译
        "More than": "多余",
        "ms": "毫秒", // 时间，前面"结果"走正则匹配
        "s": "秒", // 同上
        "in": "在",
        "View topic": "查看主题", //搜索结果中的主题
        // 搜索 https://github.com/search >>>>>>>>>>>>>>>>>>>>>>>>
            "Search GitHub": "在 GitHub 上搜索",

            // ProTip
            "ProTip!": "专业提示！",
            "Press the": "再次按",
            "key to activate the search input again and adjust your query.": "键激活搜索输入并调整您的搜索结果。",
            "For an": "要进行",
            "advanced search": "高级搜索",
            ", use our": "，使用我们的",
            "prefixes": "前缀",

            // 搜索技巧 对话框 (忽略 不翻译)
            "Search cheat sheet": "搜索小技巧",
            "GitHub’s search supports a variety of different operations. Here’s a quick cheat sheet for some of the common searches.": "GitHub 的搜索支持各种不同的操作。下面是一些常见搜索的快速小抄。",
            "For more information, visit our": "更多有关信息，请访问我们的",
            "search help section": "搜索帮助章节",
            "Basic search": "基本搜索",
            "This search": "关键规则",
            "Finds repositories with…": "查找仓库…",
            "Repository search": "仓库搜索",
            "Code search": "代码搜索",
            "Issue search": "议题搜索",
            "User search": "用户搜索",

        // 搜索结果页面 https://github.com/search?q=  >>>>>>>>>>>>>>>>>>>>>>>>
            // 左侧菜单
            "Filter by": "筛选",
            "Code": "代码",
            "Repositories": "仓库",
            "Commits": "提交",
            "Discussions": "讨论",
            "Topics": "主题",
            "Users": "用户",

            "States": "状态",

            "Languages": "语言",
            "More languages...": "更多语言…",

            // &type=code
            "Files with identical content are grouped together.": "内容相同的文件已归为一组。",
                "Hide these extra files instead": "隐藏这些重复文件",

            "More repositories...": "更多仓库…",
            "Paths": "路径",
            "More directories...": "更多路径…",

            // &type=registrypackages
            "Types": "类型",

            // &type=issues
            "State": "状态",

            "Advanced": "高级搜索",
                "Owner": "所有者",
                "Size": "尺寸",
                "Number of followers": "关注数",
                "Number of forks": "复刻数",
                "Number of stars": "星标数",
                "Date created": "创建日期",
                "Date pushed": "推送日期",
                "Topic": "话题",
                "License": "许可证",
                "Archived": "归档",

                // &type=code
                "Symbol": "符号",
                "Exclude archived": "排除归档",

                // &type=issues
                "Close reason": "关闭原因",
                "Has linked pull request": "已关联的拉取请求",
                "Author": "作者",
                "Assignee": "受理人",
                "Mentioned user": "提及的用户",
                "Mentioned team": "提及的团队",
                "Commenter": "评论者",
                "Involved user": "相关用户",
                "Label": "标签",
                "Milestone": "里程碑",
                "Number of comments": "评论数",
                "Number of interactions": "互动数",

                // &type=pullrequests
                "CI status": "CI 状态",
                "Review status": "审查状态",
                "Merged": "已合并",
                "Not merged": "未合并",

                // &type=discussions
                "Organization": "组织",
                "Involves user": "相关用户",

                // &type=users
                "Full name": "全称",
                "Location": "位置",
                "Language": "语言",
                "Sponsorable": "可赞助",

                // &type=commits
                "Committer": "提交至",
                "Author email": "作者电子邮箱",
                "Committer email": "提交者电子邮箱",
                "Merge commits": "合并提交",
                "Hash": "哈希值",
                "Parent hash": "父哈希值",
                "Tree hash": "树哈希值",

            "Advanced search": "高级搜索",
                // &type=wikis
                "User": "用户",
                "Repository": "仓库",
                "Last updated date": "最后更新日期",
                // &type=topics
                "Curated topics": "策划主题",
                "Featured topics": "精选主题",
                "Number of repositories": "仓库数",
                "Creation date": "创建日期",

            "Cheat sheet": "搜索技巧",
            "Sort by:": "排序方式：",

            "Sort by": "排序方式", // Android UA
                // 筛选下拉
                // &type=repositories
                "Sort options": "排序选项",
                "Best match": "最佳匹配",
                "Most stars": "最多星标",
                "Fewest stars": "最少星标",
                "Most forks": "最多复刻",
                "Fewest forks": "最少复刻",
                "Recently updated": "最近更新",
                "Least recently updated": "最早更新",
                // 提交
                "Recently committed": "最近提交",
                "Least recently committed": "最早提交",
                "Recently authored": "最近撰写",
                "Least recently authored": "最早撰写",
                // 议题
                "Most commented": "最多评论",
                "Least commented": "最少评论",
                "Newest": "最新",
                "Oldest": "最早",
                // 讨论
                "Highest score": "得分最高",
                "Lowest score": "得分最低",
                // 软件包
                "Most downloads": "最多下载",
                "Fewest downloads": "最少下载",
                // 用户
                "Most followers": "最多关注者",
                "Fewest followers": "最少关注者",
                "Most recently joined": "最近加入",
                "Fewest recently joined": "最早加入",
                "Least recently joined": "最早加入",
                "Most repositories": "最多仓库",
                "Fewest repositories": "最少仓库",

            "More options": "更多选项",
            "your search": "您的搜索", // Android UA
            "View search docs": "查看搜索文档",

            // 部分状态词
            "Updated": "更新于", // &type=repositories
            "committ": "提交",
            "committed": "提交于", // &type=commits
            "Opened": "打开于", // &type=issues
            "Last updated": "最后更新", // &type=wikis
            "posted": "发布于", // &type=discussions

            // 保存对话框
            "Create saved search": "创建保存的搜索",
                "Use saved searches to filter your results more quickly": "使用保存的搜索更快地筛选结果",
                "Name": "名称",
                "Query": "询问",
                "To see all available qualifiers, see our": "要查看所有可用的限定符，请参阅我们的",
                "documentation": "文档",

                "Name has already been taken": "名称被占用",

            // &type=repositories
                "Sponsor": "赞助",
                // [/Sponsor ([^ ]+)?/, "赞助 $1"], // 赞助按钮 对话框 标题
                // 赞助对话框
                "External links": "外部链接",
                "Learn more about funding links in repositories": "了解更多关于仓库中的赞助链接的信息",
                "Report abuse": "举报滥用",

                // 右侧栏
                    "Sponsor open source projects you depend on": "赞助您依赖的开源项目",
                    "Contributors are working behind the scenes to make open source better for everyone—give them the help and recognition they deserve.": "贡献者们正在幕后努力，为每个人创造更好的开源环境——给予他们应有的帮助和认可",
                    "Explore sponsorable projects": "探索可赞助项目",

                    "How can we improve search?": "我们如何改进搜索？",
                    "Give feedback": "提供反馈意见",
                        // 对话框
                        "Provide feedback": "提供反馈",
                            "We read every piece of feedback, and take your input very seriously.": "我们认真阅读每一份反馈意见，并非常重视您的建议。",
                            "Include my email address so I can be contacted": "附上我的电子邮件地址以便于联系",
                            "Submit feedback": "提交",

            // &type=code
                // [/Show ([\d,]+) more matches?/, "显示更多 $1 处匹配"],
                "This file contains": "该文件还包含",
                "more": "处",
                "match": "匹配",
                "matches": "匹配",
                "not shown.": "未显示。",
                "See all": "查看完整文件中的所有",
                "matche in the full file": "处匹配",
                "matches in the full file": "处匹配",
                // 未登录
                "Sign in to search code on GitHub": "登录以在 GitHub 上搜索代码",
                "Before you can access our code search functionality please sign in or create a free account.": "在使用代码搜索功能之前，请先登录或创建一个免费账户。",

            // &type=issues
                "Learn how you can use GitHub Issues to plan and track your work.": "了解如何使用 GitHub 议题计划和跟踪工作。",
                "Save views for sprints, backlogs, teams, or releases. Rank, sort, and filter issues to suit the occasion. The possibilities are endless.": "保存冲刺、待办事项、团队或发布的视图。根据场合对议题进行排名、排序和筛选。可能性是无止境。",
                "Learn more about GitHub Issues": "了解更多关于 GitHub 议题的信息",

            // &type=registrypackages
                "Learn GitHub Packages": "了解 GitHub 软件包",
                "GitHub Packages is a platform for hosting and managing packages, including containers and other dependencies. Get started with publishing or installing packages yourself.": "GitHub 软件包是一个托管和管理包（包括容器和其他依赖项）的平台。开始自行发布或安装软件包吧",
                "Learn more about GitHub Packages": "了解更多关于 GitHub 软件包的信息",

            // &type=topics
                "Related:": "相关的：",

            // &type=registrypackages
                "latest": "最新",

            "Your search did not match any": "您的搜索没有匹配任何",
            "code": "代码",
            "issue": "议题",
            "issues": "议题",
            "pull request": "拉取请求",
            "pull requests": "拉取请求",
            "discussion": "讨论",
            "discussions": "讨论",
            "commit": "提交",
            "commits": "提交",
            "package": "软件包",
            "packages": "软件包",
            "wikis": "Wiki",
            "Try one of the tips below to find more code": "请尝试使用以下提示查找更多代码",
            "Try one of the tips below to find more repositories": "请尝试使用以下提示查找更多仓库",
            "You could try one of the tips below.": "请尝试使用以下提示",

            "However we found": "然而我们发现",
            "code results": "代码结果",
            "code result": "代码结果",
            "and": "和",
            "that matched your search query. Alternatively try one of the tips below.": "与您的搜索查询相匹配。或者尝试以下提示之一。",

            "Search across repositories": "跨仓库搜索",
                "Within a repository:": "在仓库内：",
                "Across several:": "跨越几个：",
                "Alternative way:": "替代方式：",

                "Note that we don't currently support regular expressions in the repo or org qualifiers. For more information on search syntax, see our": "请注意，我们目前不支持 repo 或 org 限定符中的正则表达式。更多关于搜索语法的信息，请参阅我们的",
                "syntax guide": "语法指南",

            "Search across an organization": "跨组织搜索",
                "Within an organization:": "在组织内：",
                "User's code:": "用户代码：",

            "Find a particular file extension": "查找特定的文件扩展名",
                "With .txt extensions:": "带有 .txt 扩展名：",
                "JavaScript and TypeScript files:": "JavaScript 和 TypeScript 文件：",

                "The path qualifier can search the entire file path, not just the extension, and supports regular expressions. For more information, see our": "路径限定符可以搜索整个文件路径，而不仅仅是扩展名，并且支持正则表达式。更多信息，请参阅我们的",

            "Why wasn't my code found?": "为什么找不到我的代码？",
                "When you search within a repository for the first time, please note that the repository undergoes indexing.": "首次在仓库中搜索时，请注意仓库会进行索引。",
                "This process may take a few minutes.": "这一过程可能需要几分钟。",

                "The index currently includes more than 70 million popular public repositories, plus all private repositories that users search for.": "该索引目前包括超过 7000 万个热门公共仓库，以及用户搜索的所有私有仓库。",
                "Beyond that, we also don't include all files in the search index:": "除此之外，我们也不会将所有文件都纳入搜索索引：",
                    "Vendored and generated code is excluded": "排除供应和生成的代码",
                    "Empty files and files over 350 kiB are excluded": "排除空文件和超过 350 kiB 的文件",
                    "Only UTF-8 encoded files are indexed": "仅对 UTF-8 编码的文件进行索引",
                    "Very large repositories may not be indexed": "非常大的仓库可能不会被索引",

                "We intend to continue to increase the amount of code available in the index as much as possible. If we are missing files that are useful to you, feel free to": "我们打算继续尽可能增加索引中可用的代码量。如果我们缺少对您有用的文件，请随意在此处",
                "provide feedback here": "提供反馈",

            "Regular expressions": "正则表达式",
                "Sparse followed by index:": "稀疏跟随索引：",
                "Lines that end with return:": "以回车结束的行：",
                "File paths matching:": "文件路径匹配：",

                "Note that you'll have to escape any slashes in the regex. For more information, see our": "注意，您必须在 正则中转义任何斜线。更多信息，请参阅我们的",

            "Saved searches": "保存搜索",
                "Always searching within the same organization or set of repositories? Try constructing a query and click the save button in the top right corner.": "总是在同一个组织或一组仓库中搜索？请尝试创建一个查询，然后点击右上角的保存按钮。",

            "You could try an": "您可以尝试",

        // 高级搜索 https://github.com/search/advanced >>>>>>>>>>>>>>>>>>>>>>>>
            // 高级搜索
            // "Advanced search": "高级搜索",
            "Search": "搜索",
            "Advanced options": "高级选项",
            "From these owners": "指定作者",
            "In these repositories": "指定仓库",
            "Created on the dates": "创建日期",
            "Written in this language": "使用语言",
            "Any language": "任何语言",
                "Popular": "热门",
                "Everything else": "其他语言",

            "Repositories options": "仓库选项",
            "With this many stars": "指定星标数",
            "With this many forks": "指定复刻数",
            "Of this size": "仓库大小",
            "Pushed to": "推送于",
            "With this license": "用何种许可证",
                "Any license": "任意许可证",
                "Licenses": "许可证",
                "License families": "许可证系列",
            "Return repositories": "搜索结果",
            "not": "不",
            // "and": "要",
            "only": "仅",
            "including forks.": "包含复刻仓库。",

            "Code options": "代码选项",
            "With this extension": "文件后缀",
            "Of this file size": "文件大小",
            "In this path": "文件路径",
            "With this file name": "文件名称",
            "Return code": "搜索结果",
            // "Return code from forked repositories": "搜索结果包括被复刻的仓库。",

            "Issues options": "议题选项",
            "In the state": "议题状态",
                "open/closed": "打开/关闭",
                "open": "打开",
                "closed": "已关闭",
            "With the reason": "原因",
                "any reason": "任何原因",
                "completed": "已完成",
                "not planned": "无计划",
                "reopened": "重新打开",
            "With this many comments": "评论数量",
            "With the labels": "议题标签",
            "Opened by the author": "提议人",
            "Mentioning the users": "提及谁",
            "Assigned to the users": "分配给谁",
            "Updated before the date": "更新于",

            "Users options": "用户选项",
            "With this full name": "用户全称",
            "From this location": "来自哪里",
            "With this many followers": "有多少关注者",
            "With this many public repositories": "有多少公共仓库",
            "Working in this language": "擅长什么语言",
            "Wiki options": "Wiki 选项",

    },
    "regexp": [ // 正则翻译
        [/Filters?/, "过滤"], // Android UA
        [/(\d+(k|M|B)?) results?/, "$1 个结果"], // 顶部，数字后可能带 K、M、B 三种字母其中一个
        [/(\d+(k|M|B)?) files?/, "$1 个文件"], // 同上 https://github.com/search?q=<keyword>&type=code
        [/More than ([\d,]+) results?/, "大于 $1 个结果"],
        [/Show ([\d,]+) more matches?/, "显示更多 $1 处匹配"],
        [/(\d+) issues? needs? help/, "$1 个议题需要帮助"],
        [/Sponsor ([^ ]+)?/, "赞助 $1"], // 赞助按钮 对话框 标题
        [/on (.+)/, "$1"], // 日期去除 on
    ],
    "selector": [ // 元素筛选器规则
        ["#search_form > div.container-lg.p-responsive.advanced-search-form > fieldset:nth-child(2) > label > select > option:nth-child(2)", "要"],
        ["#search_form > div.container-lg.p-responsive.advanced-search-form > fieldset:nth-child(3) > label > select > option:nth-child(2)", "要"],
    ],
    "title": {
        "static": {
            "Repository search results": "仓库搜索结果",
            "Code search results": "代码搜索结果",
            "Issue search results": "议题搜索结果",
            "Pull request search results": "拉取请求搜索结果",
            "Discussion search results": "讨论搜索结果",
            "User search results": "用户搜索结果",
            "Commit search results": "提交搜索结果",
            "Package search results": "软件包搜索结果",
            "Wiki search results": "Wiki 搜索结果",
            "Topic search results": "主题搜索结果",
            "Marketplace search results": "市场搜索结果",
        },
    },
}));
defineI18nAlias(I18N["zh-CN"], "repository/search", "search");
// I18N["zh-CN"]["installations/new"] = I18N["zh-CN"]["login/oauth"];

defineI18nPage(I18N["zh-CN"], "explore", () => ({ // 探索页面
    "static": { // 静态翻译

        // github.com/explore
            "Explore": "探索",
            "Topics": "主题",
            "Trending": "热门",
            "Collections": "集合",
            "Events": "活动",
            "GitHub Sponsors": "GitHub 赞助者",
            "Get email updates": "获取电子邮件更新",
            "Change email updates": "更改电子邮件更新", // 已设置邮件更新通知

            // 右侧信息栏
            "Trending repositories": "热门仓库",
                "today": "今日",
            "See more trending repositories": "查看更多热门仓库",
            "Trending developers": "热门开发者",
            "See more trending developers": "查看更多热门开发者",

            // 中间信息栏
            "Here's what we found based on your interests...": "以下是我们根据您的兴趣发现的内容…",
            "Here's what's popular on GitHub today...": "这是今天 GitHub 热门内容…", // 未登录
                "This recommendation was generated by GitHub computers": "此推荐由 GitHub 计算机生成",
                "Based on repositories you’ve starred": "基于您标星的仓库",
                "Based on topics you've starred": "基于您标星的主题",
                "Based on people you follow": "基于您关注的人",
                "Based on repositories you’ve viewed": "基于您查看过的仓库",
                "Based on your public repository contributions": "基于您对公共仓库的贡献",
                "App recommended by GitHub": "GitHub 推荐的应用",
                "Staff pick": "员工精选",
                "This recommendation was created by GitHub staff": "此推荐由 GitHub 工作人员创建",
                "Upcoming event recommended by GitHub": "GitHub 推荐的即将举行的活动",
                "For the Love of Code submission": "代码之爱投稿", // 机翻

            "Trending repository": "热门仓库", // 未登录
            "Popular topic": "热门主题", // 未登录

            "Star topics that interest you": "标星您感兴趣的主题",
            "and we'll show you the latest from the octoverse.": "我们将向您展示来自八维空间的最新信息。",
            "Explore more topics": "探索更多主题",

            "Collection recommended by GitHub": "GitHub 推荐的合集",

            "That's everything we found for you, for now.": "这就是我们目前为您找到的一切。",
                "Come back soon to see what we find next,": "请尽快回来查看我们接下来会发现什么，",
                "get email updates.": "获取电子邮件更新。",
                "check how often you receive email updates.": "检查您收到电子邮件更新的频率。", // 已设置邮件更新通知

            "Updated": "更新于",
            "See more matching repositories": "查看更多匹配的仓库",

        // github.com/explore/email
            "Explore email newsletter": "探索电子邮件通讯",
                "Get email updates about what GitHub finds for you based on your interests": "根据您的兴趣，通过电子邮件获取 GitHub 为您找到的最新信息",

            "None": "无",
                "Email isn’t for everyone. Or maybe you’ve just made github.com/explore your homepage. We won’t send you any emails.": "电子邮件并不适合所有人。或者，您刚刚把 github.com/explore 作为您的主页。我们不会给您发送任何电子邮件。",
            "Daily": "每天",
                "Start your day with a delicious cup of coffee (or perhaps an artisan matcha latte) and interesting repositories every day.": "每天以一杯美味的咖啡（或可能是手工抹茶拿铁）和有趣的仓库开始您的一天。",
            "Weekly": "每周",
                "The perfect way to keep on top of everything GitHub. Every Tuesday, we’ll send you an email with everything we found for you in the past week based on your interests.": "掌握 GitHub 一切信息的完美方式。每周二，我们会根据您的兴趣向您发送一封电子邮件，内容是我们在过去一周为您找到的所有内容。",
            "Monthly": "每月",
                "The best option for lurkers who want to keep up with major happenings in the open source world.": "对于想了解开源世界重大事件的潜伏者来说，这是最佳选择。",
            "Unsubscribed!": "已取消订阅！",
            "Subscribed!": "已订阅！",

    },
    "regexp": [ // 正则翻译
        [/([\d,]+) more/, "其他 $1 项"],
        [/([\d,]+) starred topics?/, "$1 个星标主题"],
        [/([\d,]+) starred repositories?/, "$1 个星标仓库"],
        [/There are ([\d,]+) public repositories? matching this topic/, "有 $1 个公共仓库与此主题相匹配"],
        [/See the ([\d,]+) items? in this collection/, "查看该系列中的 $1 个项目"],
        [/Topic: ([^ ]+)/, "主题：$1"],
    ],
    "title": {
        "static": {
            "Explore GitHub": "探索 GitHub",
        },
    },
}));

defineI18nPage(I18N["zh-CN"], "topics", () => ({ // 探索-->主题页面
    "static": { // 静态翻译

        // github.com/topics
            "Explore": "探索",
            "Topics": "主题",
            "Trending": "热门",
            "Collections": "集合",
            "Events": "活动",
            "GitHub Sponsors": "GitHub 赞助者",
            "Get email updates": "获取电子邮件更新",
            "Change email updates": "更改电子邮件更新", // 已设置邮件更新通知

            "Browse popular topics on GitHub.": "浏览 GitHub 上的热门主题。",
            "All featured topics": "所有主题",
            "Popular topics": "热门主题",
            "Unstar": "已加星标",

        // github.com/topics/<某主题>
            "Created by": "创建者",
            "Released": "发布于",
            "Latest release": "最新发行",

            "Related Topics": "相关主题",
            "Updated": "更新于",
            "Sponsor": "赞助",

            "Language:": "语言:",
                "Filter by language": "按语言筛选",
                "All": "全部",
            "Sort:": "排序:",
                "Sort options": "排序选项",
                "Most stars": "最多星标",
                "Fewest stars": "最少星标",
                "Most forks": "最多复刻",
                "Fewest forks": "最少复刻",
                "Recently updated": "最近更新",
                "Least recently updated": "最早更新",

            "Improve this page": "改善此页面",
                "Add a description, image, and links to the": "为",
                "topic page so that developers can more easily learn about it.": "主题页面添加描述、图片和链接，以便开发人员可以更轻松地了解它。",
                "Curate this topic": "整理此主题",
            "Add this topic to your repo": "将此主题添加到您的仓库",
                "To associate your repository with the": "将您的仓库与",
                "topic, visit your repo's landing page and select \"manage topics.\"": "主题关联，请访问仓库的登录页面，然后选择 “管理主题”。",

            // 没有任何仓库
                // 原句：The <主题名> topic hasn't been used on any public repositories, yet.
                "The": " ",
                    "topic hasn't been used on any public repositories, yet.": "尚未被任何公共仓库使用。",
                "Explore topics": "探索主题",

    },
    "regexp": [ // 正则翻译
        [/followers?/, "个关注者"],
        [/Here are ([\d,]+) public repositories? matching this topic.../, "有 $1 个公共仓库与此主题相匹配"],
        [/Topic: ([^ ]+)/, "主题：$1"],
    ],
    "title": {
        "static": {
            "Topics on GitHub": "GitHub 上的主题",
        },
        "regexp": [
            [/GitHub Topics/, "GitHub 主题"],
        ],
    },
}));

defineI18nPage(I18N["zh-CN"], "trending", () => ({ // 热门页面
    "static": { // 静态翻译
        "Explore": "探索",
        "Topics": "主题",
        "Trending": "热门",
        "Collections": "集合",
        "Events": "活动",
        "GitHub Sponsors": "GitHub 赞助者",
        "Get email updates": "获取电子邮件更新",
        "Change email updates": "更改电子邮件更新", // 已设置邮件更新通知

        "See what the GitHub community is most excited about today.": "看看 GitHub 社区今天最受关注的项目。",
        "See what the GitHub community is most excited about this week.": "看看 GitHub 社区本周最受关注的项目。",
        "See what the GitHub community is most excited about this month.": "看看 GitHub 社区本月最受关注的项目。",

        "These are the developers building the hot tools today.": "这些是今天创建热门项目的开发人员。",
        "These are the developers building the hot tools this week.": "这些是本周创建热门项目的开发人员。",
        "These are the developers building the hot tools this month.": "这些是本月创建热门项目的开发人员。",

        "Repositories": "仓库",
        "Developers": "开发者",

        "Sponsor": "赞助",
        "Built by": "构建者",

        "Spoken Language:": "母语：",
            "Select a spoken language": "选择母语：",
            "This setting can be saved in your": "此设置可以保存在您的",
            "This setting can be updated in your": "此设置可以更新于您的",
            "profile settings.": "个人资料。",
            "Filter spoken languages": "筛选母语",
            "Clear spoken language": "清除母语",
            "Any": "任何",
            // 弹窗
            "Filter by spoken language": "使用母语筛选",
                "Select your preferred spoken language in order to see matching trending results.": "选择您喜欢的母语以查看匹配的趋势结果。",
                "Got it!": "知道了！",
        "Language:": "语言：",
            "Select a language": "选择语言：",
            "Filter languages": "筛选语言",
            "Unknown languages": "未知语言",
        "Date range:": "日期范围：",
            "Adjust time span": "调整的时间跨度",
                "Today": "今天",
                "This week": "本周",
                "This month": "本月",
        "Sponsorable:": "可赞助：",
            "GitHub Sponsors participation": "参与 GitHub 赞助",
            "Sponsorable developers": "可赞助的开发者",
            "All developers": "所有开发者",
            "All": "全部",

        // 开发者页
        "Popular repo": "热门仓库",

    },
    "regexp": [ // 正则翻译
        [/([\d,]+) stars? today/, "今日 $1 星标"],
        [/([\d,]+) stars? this week/, "本周 $1 星标"],
        [/([\d,]+) stars? this month/, "本月 $1 星标"],
    ],
    "title": {
        "static": {
            "Trending repositories on GitHub today": "今日热门仓库",
            "Trending repositories on GitHub this week": "本周热门仓库",
            "Trending repositories on GitHub this month": "本月热门仓库",
            "Trending developers on GitHub today": "今日热门开发者",
            "Trending developers on GitHub this week": "本周热门开发者",
            "Trending developers on GitHub this month": "本月热门开发者",
        },
    },
}));

defineI18nPage(I18N["zh-CN"], "orgs", () => ({ // 组织页面
    "static": { // 静态翻译
        ...I18N["zh-CN"]["orgs-public"]["static"],
        //>>>>>>>>>>>>>>>>>> 组织主页/概况页 <<<<<<<<<<<<<<<<<<<<<
            // [/doesn't have any pinned public repositories yet./, "还没有任何置顶的公共仓库。"],
        "GitHub Copilot billing for": "GitHub Copilot 计费：",
        "is now usage-based. Set a per-user budget to manage costs.": "现已改为按用量计费。设置每位用户的预算以管理成本。",
            "Set your budget": "设置您的预算",

            "followers": "关注者",
            "Sponsor": "赞助",

            "Send feedback": "发送反馈",

            "Pinned": "已置顶",
            "Popular repositories": "流行的仓库",

            // 仓库
                // 搜索, 筛选 & 排序工具栏
                "Find a repository…": "搜索仓库…",
                // "Type": "类型", // 与全局冲突 使用 Selector 规则翻译
                    // 下拉菜单
                    "Select type": "选择类型",
                    "All": "全部",
                    "Public": "公开",
                    "Private": "私有",
                    "Sources": "源码",
                    "Forks": "复刻",
                    "Archived": "归档",
                    "Can be sponsored": "可赞助",
                    "Mirrors": "镜像",
                    "Templates": "模板",
                "Language": "语言",
                    // 下拉菜单
                    "Select language": "选择语言",
                    "All languages": "所有语言",
                "Sort": "排序",
                    // 下拉菜单
                    "Select order": "选择排序",
                    "Last updated": "最后更新",
                    "Name": "仓库名",
                    // "Recently starred": "最近标星",
                    // "Recently active": "最近活跃",
                    // "Most stars": "最多星标",
                    // "Unstar": "取消星标",
                "New": "新建",

                // 筛选结果
                "result for": "个结果在",
                "results for": "个结果在",
                    "public": "公共",
                    "private": "私有",
                    "source": "源码",
                    "forked": "复刻",
                    "archived": "归档",
                    "sponsorable": "可赞助",
                    "mirror": "镜像",
                    "template": "模板",
                "repositories matching": "仓库中匹配了",
                // "result for repositories matching": "个结果在仓库中匹配了",
                // "results for repositories matching": "个结果在仓库中匹配了",
                // "repositories sorted by": "仓库，排序按",
                "written in": "，使用语言",
                // "results for repositories written in": "个结果在仓库中使用语言",
                // "star matching": "个星标匹配", //?tab=stars
                // "stars matching": "个星标匹配", //?tab=stars
                // "star written in": "个星标使用语言", //?tab=stars
                // "stars written in": "个星标使用语言", //?tab=stars
                "repositories sorted by": "仓库，排序按",
                "sorted by": "，排序按",
                    "last updated": "最近更新",
                    "name": "仓库名",
                    "stars": "星标",
                "all": "所有",
                "repositories written in": "仓库中使用语言",

                "Clear filter": "清除筛选",

                // [/([^ ]+) doesn’t have any repositories that match./, "$1 没有任何匹配的仓库"],
                "No repositories matched your search.": "没有与您的搜索相匹配的仓库。",

                // 项目 状态词
                "Updated": "更新于",
                "Forked from": "复刻自",

            // 右侧栏
                "View as:": "浏览：",
                    "Switch profile context": "切换视角",
                    "Member": "成员",
                        "Member of": "隶属于", // 成员 - 浮动信息卡
                        "- same time": "- 时间相同", // 成员 - 浮动信息卡

                // 公共视角
                    "You are viewing the README and pinned repositories as a public user.": "您正在以公共用户的身份查看自述文件和置顶仓库。",

                // 组织成员视角
                    // [/You are viewing the README and pinned repositories as a member of the ([^ ]+) organization./, "您正在以 $1 组织成员的身份查看自述文件和置顶仓库。"],

                "You can": "您可以",
                "create a README file": "创建一个自述文件",
                "pin repositories": "置顶仓库",
                "visible to anyone.": "让任何人都能看到。",
                "visible only to members of the organization.": "仅对组织成员可见。",

                "Get started with tasks": "开始任务",
                "that most successful organizations complete.": "大多数成功的组织都会完成。",
                "hide the tasks we've suggested": "隐藏我们建议的任务",
                "on this page and bring them back later.": "在此页面上，以后再把它们带回来。",

                "Top discussions this past month": "上个月的热门讨论",
                "Set up discussions to engage with your community!": "设置讨论以与您的社区互动！",
                "Turn on discussions": "开启讨论",
                    "Nothing to see here yet!": "这里还没什么可看的!",
                    "Discussions are for sharing announcements, creating conversation in your community, answering questions, and more.": "讨论是为了分享公告，在您的社区创建对话，回答问题，以及更多。",
                    "Start a new discussion": "开始新的讨论",
                    "View all discussions": "查看全部讨论", // 组织讨论

                // "People": "成员",
                    "This organization has no public members. You must be a member to see who’s a part of this organization.": "该组织没有公共成员。您必须是成员才能查看谁是该组织的成员。",
                    "Invite someone": "邀请他人",
                        // 邀请对话框
                        // [/Invite a member to/, "邀请成员加入"],
                        "Search by username, full name or email address": "搜索用户名、全名或邮箱地址",
                        "Invite": "邀请",
                        "Invite a billing manager": "邀请一位账单管理员",
                        "Authenticate your members with SAML single sign-on": "使用 SAML 单一登录对您的成员进行身份验证",
                        "Try risk-free for 30 days": "无风险试用 30 天",
                        "learn more about SAML": "了解更多关于 SAML 的信息",
                        ", or": "，或",
                        "dismiss this message": "忽略此消息",
                    "View all": "查看全部",

                "Top languages": "热门语言",
                    "Loading…": "载入中…",
                "Most used topics": "最常用的话题",
                "Developer Program Member": "开发者计划成员",
                "Report abuse": "举报滥用",

            "Create new repository": "新建仓库",
            "Import": "导入",

            "This organization has no repositories.": "该组织暂无仓库。",
            "View all repositories": "查看所有仓库",

            // 设置置顶
            "Edit pinned repositories": "设置置顶项目",
            "Select up to six public repositories you'd like to show to anyone.": "最多选择 6 个您想向任何人展示的公共仓库。",
            "Select up to six public, internal, or private repositories you'd like to show only to members of the organization.": "最多选择 6 个您想仅向组织成员展示的公共、内部或私有仓库。",
            "No repositories or gists found.": "没有发现仓库或 Gists。",
            // 顶部提醒
            "You’re not a member of any teams in this organization.": "您不是该组织中任何团队的成员。",
            "invited you to join the": "邀请您加入",
            "organization": "组织",
            "View invitation": "查看邀请",

            // 新组织 入门任务
            "Loading tasks": "正在加载任务",
            "We think you’re gonna like it here.": "我们认为您会喜欢这里的。",
            "We’ve suggested some tasks here in your organization's overview to help you get started.": "我们在这里就您的组织概况提出了一些任务，以帮助您开始工作。",
            "Invite your people": "邀请同伴",
                "Invite your first member": "邀请首位成员",
                    "Find people by their GitHub username or email address.": "通过 GitHub 用户名或电子邮件地址找到他们。",
                "Customize members' permissions": "自定义成员权限",
                    "Set everyone’s base permissions for your code.": "为您的代码设置每个人的基本权限。",
            "Collaborative coding": "协助编码",
                "See more about collaborative coding": "查看更多关于协作式编码的信息",
                "Create a pull request": "创建拉取请求",
                    "Propose and collaborate on changes to a repository.": "就对仓库的更改提出建议并进行协作。",
                "Create a branch protection rule": "创建分支保护规则",
                    "Enforce certain workflows for one or more branches.": "为一个或多个分支强制执行某些工作流。",
            "Automation and CI/CD": "自动化和 CI/CD",
                "See more about automation and CI/CD": "查看更多关于自动化和 CI/CD 的信息",
                "Auto-assign new issues": "自动分配新议题",
                    "Try automatically assigning work with GitHub Actions.": "尝试使用 GitHub Actions 自动分配工作。",
                "Run a continuous integration test": "运行持续集成测试",
                    "Validate your code using a CI workflow.": "使用 CI 工作流验证您的代码。",
            "Discover new GitHub features": "发现 GitHub 的新功能",
                "See all features": "查看所有功能",
                "Client apps": "客户端应用",
                "Project management": "项目管理",
                "Team administration": "团队管理",
                "Community": "社区",

            // 组织关注 指引框
                "You can now follow organizations": "您现在可以关注组织",
                "Organization activity like new discussions, sponsorships, and repositories will appear in": "组织活动，如新的讨论、赞助和仓库将出现在",
                "your dashboard feed": "您的仪表板的信息上",
                "OK, got it!": "好的，知道了！",

            "This organization has no public repositories.": "该组织没有公共仓库。",

    },
    "regexp": [ // 正则翻译
        [/doesn't have any pinned public repositories yet./, "还没有任何置顶的公共仓库。"],
        [/You are viewing the README and pinned repositories as a member of the ([^ ]+) organization./, "您正在以 $1 组织成员的身份查看自述文件和置顶仓库。"],
        [/Invite a member to/, "邀请成员加入"],
        [/\((\d+) issues? needs? help\)/, "($1 个议题需要帮助)"],
        [/([^ ]+)’s past year of commit activity/, "近几年 $1 的提交活动"],
        // 用户 - 浮动信息卡
        [/- (\d+)h (ahead|behind)/, function(all, num, compare){
            var compareKey = {ahead: '早', behind: '晚'};

            return '- ' + compareKey[compare] + num + '小时';
        }],
        [/, and (\d+) more/, " 等 $1 个组织"],
        ...I18N["zh-CN"]["orgs-public"]["regexp"],
    ],
    "selector": [ // 元素筛选器规则
        ["#type-options > summary > span:nth-child(1)", "类型"], // 组织主页 --> 仓库标签页-->类型筛选器 Type
    ],
    "title": {
        "static": {
            "Choose a plan": "选择一个计划",
        },
    },
}));

defineI18nAlias(I18N["zh-CN"], "orgs/repositories", "page-profile/repositories");
