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

    [한국어판 수정 표시]
    이 파일은 위 원본을 고친 것입니다 (GPL-3.0).
    한국어판: hsenowd (https://github.com/hsenowd/github-korean-easy), 수정일 2026-12-11
    - 중국어 번역을 비개발자용 쉬운 한국어로 바꿈
    - 1차 범위(상단 메뉴, 저장소 첫 화면, Releases, Trending, Explore, 검색,
      프로필, Stars) 밖의 칸은 지움 → 그 화면은 영어로 보임
    - 단어장 이름표를 I18N["zh-CN"] 에서 I18N["ko"] 로 바꿈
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
            'article.markdown-body', // [한국어판] README 등 사용자가 쓴 글은 어느 페이지에서든 번역하지 않음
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
            // '.js-notice-dismiss', // 右侧栏 广告 — [한국어판] "시작 화면 고정" 안내의 Got it 버튼도 여기에 걸려서 끔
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
            'article.markdown-body', // [한국어판] README 등 사용자가 쓴 글은 어느 페이지에서든 번역하지 않음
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

I18N["ko"] = {};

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

defineI18nPage(I18N["ko"], "public", () => ({ // 公共区域翻译
    "static": { // 静态翻译
        // 错误页面
            "Find code, projects, and people on GitHub:": "GitHub에서 코드, 프로젝트, 사람 찾기:",
            "Access has been restricted": "접근이 제한됐어요",
                "You have triggered a rate limit.": "너무 많은 요청을 보내서 잠시 막혔어요.",
                "Please wait a few minutes before you try again;": "몇 분 기다렸다가 다시 시도하세요.",
                "in some cases this may take up to an hour.": "경우에 따라 최대 1시간이 걸릴 수 있어요.",
            "No server is currently available to service your request.": "지금은 요청을 처리할 수 있는 서버가 없어요.",
            "This page is taking too long to load.": "페이지를 불러오는 데 너무 오래 걸리고 있어요.",
            "We had issues producing the response to your request.": "요청에 응답하는 중에 문제가 생겼어요.",
            "Sorry about that. Please try refreshing and contact us if the problem persists.": "죄송해요. 새로고침해 보시고, 문제가 계속되면 문의하세요.",
            "Error": "오류",
            "Looks like network is down!": "인터넷 연결이 끊긴 것 같아요!",
            "Failed to fetch data,": "데이터를 불러오지 못했어요,",
            "click here to reload the page.": "여기를 눌러 페이지를 새로고침하세요.",
            "Contact Support": "GitHub 고객 지원에 문의",
            "GitHub Status": "GitHub 서비스 상태",

        // 底部红条
            "You can’t perform that action at this time.": "지금은 그 작업을 할 수 없어요.",

        // 速率限制 - 短时间频繁访问网页，至少包括 https://github.com/issues
            "Whoa there!": "잠깐만요!",
            "You have exceeded a secondary rate limit.": "요청이 너무 잦아서 잠시 제한됐어요.",
            "Please wait a few minutes before you try again;": "몇 분 기다렸다가 다시 시도하세요.",
            "in some cases this may take up to an hour.": "경우에 따라 최대 1시간이 걸릴 수 있어요.",

        // 议题、拉取请求、讨论浮动信息卡（在任一引用这些链接的页面都会出现
            "You opened this issue": "내가 연 글",
            "You opened this pull request": "내가 연 수정 제안",
            "You commented on this issue": "내가 댓글을 단 글",
            "You commented on and opened this issue": "내가 열고 댓글을 단 글",
            "You commented on this pull request": "내가 댓글을 단 수정 제안",
            "You commented on and opened this pull request": "내가 열고 댓글을 단 수정 제안",
            "You were mentioned on and commented on this issue": "나를 언급했고 내가 댓글을 단 글",
            "You were mentioned on and commented on this pull request": "나를 언급했고 내가 댓글을 단 수정 제안",
            "You were mentioned on and opened this pull request": "나를 언급했고 내가 연 수정 제안",
            "You are assigned to this pull request": "내가 담당자로 지정된 수정 제안",
            "You are assigned to and opened this pull request": "내가 열고 담당자로 지정된 수정 제안",
            "You left a review": "내가 검토 의견을 남겼어요",
            "Changes requested": "수정 요청됨", // 拉取请求
            "Review required": "검토 필요", // 拉取请求
            "Approved": "승인됨", // 拉取请求
            "replied": "답글 남김", // 讨论

        // 顶部栏 (未登录)
            "Platform": "플랫폼",
                "AI CODE CREATION": "AI 코드 작성",
                    // Copilot
                        "Write better code with AI": "AI로 더 나은 코드 쓰기",
                    "GitHub Copilot app": "GitHub Copilot 앱",
                        "Direct agents from issue to merge": "문의 글부터 반영까지 AI 에이전트에게 맡기기",
                    // Spark
                        "Build and deploy intelligent apps": "똑똑한 앱 만들고 배포하기",
                    "GitHub Models": "GitHub Models",
                        "Manage and compare prompts": "프롬프트 관리·비교",
                    "MCP Registry": "MCP Registry",
                        "Integrate external tools": "외부 도구 연결하기",
                "DEVELOPER WORKFLOWS": "개발 작업 흐름",
                    // 操作
                        "Automate any workflow": "모든 작업 자동화",
                    // 代码空间
                        "Instant dev environments": "바로 쓰는 개발 환경",
                    // 议题
                        "Plan and track work": "할 일 계획·관리",
                    "Code Review": "코드 검토",
                        "Manage code changes": "코드 변경 관리",
                    "Code Quality": "코드 품질",
                        "Enforce quality at merge": "반영할 때 품질 검사",
                "APPLICATION SECURITY": "앱 보안",
                    "GitHub Advanced Security": "GitHub Advanced Security",
                        "Find and fix vulnerabilities": "보안 약점 찾고 고치기",
                    "Code security": "코드 보안",
                        "Secure your code as you build": "만들면서 코드 지키기",
                    "Secret protection": "비밀 정보 보호",
                        "Stop leaks before they start": "유출을 미리 막기",

                "EXPLORE": "둘러보기",
                    "Why GitHub": "왜 GitHub인가",
                    "Changelog": "업데이트 소식",
                    "GitHub Marketplace": "GitHub Marketplace",

                "View all features": "모든 기능 보기",

            "Solutions": "솔루션",
                "BY COMPANY SIZE": "회사 규모별",
                    "Enterprises": "대기업",
                    "Small and medium teams": "중소 팀",
                    "Startups": "스타트업",
                    "Nonprofits": "비영리 단체",
                "BY USE CASE": "쓰임새별",
                    "App Modernization": "앱 현대화",
                    "DevSecOps": "DevSecOps",
                    "DevOps": "DevOps",
                    "CI/CD": "CI/CD",
                    "View all use cases": "모든 쓰임새 보기",
                "BY INDUSTRY": "업종별",
                    "Healthcare": "의료",
                    "Financial services": "금융",
                    "Manufacturing": "제조",
                    "Government": "공공기관",
                    "View all industries": "모든 업종 보기",
                "View all solutions": "모든 솔루션 보기",

            "Resources": "자료",
                "EXPLORE BY TOPIC": "주제별로 보기",
                    "Software Development": "소프트웨어 개발",
                    "View all topics": "모든 주제 보기",
                "EXPLORE BY TYPE": "종류별로 보기",
                    "Customer Stories": "고객 사례",
                    "Customer stories": "고객 사례",
                    "Events & webinars": "행사·웨비나",
                    "Ebooks & reports": "전자책·보고서",
                    "Business insights": "비즈니스 인사이트",
                    "GitHub Skills": "GitHub Skills",
                "SUPPORT & SERVICES": "지원·서비스",
                    "Partners": "파트너",
                    "Customer support": "고객 지원",
                    "Community forum": "커뮤니티 포럼",
                    "Trust center": "신뢰 센터",
                "View all resources": "모든 자료 보기",

            "Open Source": "오픈 소스",
                "COMMUNITY": "커뮤니티",
                    "GitHub Sponsors": "GitHub Sponsors",
                        "Fund open source developers": "오픈 소스 개발자 후원하기",
                "PROGRAMS": "프로그램",
                    "Security Lab": "Security Lab",
                    "Maintainer Community": "관리자 커뮤니티",
                    "Accelerator": "Accelerator",
                    "Archive Program": "Archive Program",
                "REPOSITORIES": "저장소",
                    "Topics": "주제",
                    "Trending": "인기 급상승",
                    "Collections": "모음집",

            "Enterprise": "기업용",
                "ENTERPRISE SOLUTIONS": "기업용 솔루션",
                    "Enterprise platform": "기업용 플랫폼",
                        "AI-powered developer platform": "AI 기반 개발 플랫폼",
                "AVAILABLE ADD-ONS": "추가 상품",
                    // GitHub 高级安全
                        "Enterprise-grade security features": "기업용 보안 기능",
                    "Copilot for Business": "기업용 Copilot",
                        "Enterprise-grade AI features": "기업용 AI 기능",
                    "Premium Support": "프리미엄 지원",
                        "Enterprise-grade 24/7 support": "기업용 연중무휴 지원",
            "Pricing": "요금",
            "Search": "검색",
            "Sign in": "로그인",
            "Sign up": "가입하기",

        // 搜索栏
            "Search or jump to...": "검색하거나 바로 가기…",
            "Type": "종류", // [한국어판] 검색창의 "Type / to search"는 main.user.js 의 transByContext 가 따로 처리
            "to search": "검색하려면",
            "Command palette": "명령 창",
            "Saved": "저장됨",
                "saved:": "저장됨:",
            "All of GitHub": "GitHub 전체",
            "Autocomplete": "자동 완성",
            "Search all of GitHub": "GitHub 전체에서 검색",
            "Search in this directory": "이 폴더에서 검색",
            "Search in this repository": "이 저장소에서 검색",
            "Search in this owner": "이 주인의 저장소에서 검색",
            "Search in this organization": "이 조직에서 검색",
            "Owners": "주인",
            "Languages": "언어",
            "Search syntax tips": "검색 요령",
            "Jump to": "바로 가기",

            "Ask Copilot": "Copilot에게 묻기",
            "Start a new Copilot thread": "Copilot과 새 대화 시작",

            // 未登录时
                "Enterprise": "기업용",
                "Security": "보안",
                "Pricing": "요금",

        // 左上角下拉栏 (已登录)
            "Open menu": "메뉴 열기",
            "Close menu": "메뉴 닫기",
            "Homepage": "홈페이지",
            "Home": "홈",
            "Feed": "새 소식",
            "Issues": "문의·버그(Issues)",
            "All issues": "모든 문의·버그 글",
            "Pull requests": "수정 제안(PR)",
            "All pull requests": "모든 수정 제안",
            "Projects": "할 일(Projects)",
            "Discussions": "토론방(Discussions)",
            "Codespaces": "Codespaces",
            "Explore": "둘러보기",
            "Marketplace": "Marketplace",
            "MCP registry": "MCP Registry",

            "Top repositories": "주요 저장소",
                "Search for repositories": "저장소 검색",
                "Close search": "검색 닫기",
                // 团队
                "Search for teams": "팀 검색",

            "Teams have moved to": "팀 메뉴가 옮겨졌어요:",

        // 顶部提示横幅
            "Don't get locked out of your account.": "계정에 못 들어가는 일이 없게 하세요.",
            "Download your recovery codes": "복구 코드를 내려받으세요",
            "add a passkey": "패스키를 추가하세요",
            "so you don't lose access when you get a new device.": "새 기기를 써도 계정에 들어갈 수 있게요.",
            "GitHub users are": "GitHub 사용자는",  //下半句正则
            "now required": "이제 필수예요",  //下半句正则
            "Enable 2FA": "2단계 인증 켜기",

            "You only have a single verified email address. We recommend verifying at least one more email address to ensure you can recover your account if you lose access to your primary email.": "인증된 이메일 주소가 하나뿐이에요. 주 이메일을 못 쓰게 될 때를 대비해 이메일 주소를 하나 더 인증해 두세요.",
            "Email settings": "이메일 설정",
            "Your recovery codes have not been saved in the past year. Make sure you still have them stored somewhere safe by viewing and downloading them again.": "지난 1년 동안 복구 코드를 저장하지 않았어요. 다시 보고 내려받아 안전한 곳에 보관하세요.",
                "View recovery codes": "복구 코드 보기",
            "You can also": "또는",
            "view this object as it appeared at the time of the comment": "댓글을 달던 때의 모습으로 보기",

            // 临时信息
            "On April 24 we'll start using GitHub Copilot interaction data for AI model training unless you opt out.": "거부하지 않으면 4월 24일부터 GitHub Copilot 사용 기록이 AI 모델 학습에 쓰여요.",
                "Review this update": "변경 내용 보기",
                "and manage your preferences in your": "그리고 설정을 바꾸려면:",
                "GitHub account settings": "GitHub 계정 설정",

        "Your issues": "내 문의·버그 글",
        "Your pull requests": "내 수정 제안",

        // 右上角通知按钮提示
            "You have no unread notifications": "읽지 않은 알림이 없어요",
            "You have unread notifications": "읽지 않은 알림이 있어요",

        // 右上角新建按钮下拉菜单
            "Create new...": "새로 만들기…",
            "Create new…": "새로 만들기…",
                "New repository": "새 저장소",
                "Import repository": "저장소 가져오기",
                "New spark": "새 Spark",
                "New agent task": "새 에이전트 작업",
                "New codespace": "새 Codespace",
                "New gist": "새 Gist",
                "New organization": "새 조직",
                "New project": "새 할 일 보드",
                "This organization": "이 조직", // 组织
                "New team": "새 팀", // 组织
                // 新建议题 对话框
                    "Create new issue": "새 문의·버그 글 쓰기",
                    "Copy link": "링크 복사",
                    "Templates and forms": "양식",
                    "Blank issue": "빈 글",
                        "Create a new issue from scratch": "처음부터 새 글 쓰기",

        // 右上角 Copilot 下拉菜单
            "Agents":"에이전트",
            "Chat with Copilot": "Copilot과 대화",
            "Learn more about Copilot coding agent": "Copilot 코딩 에이전트 더 알아보기",
            "Start a new task with Copilot": "Copilot으로 새 작업 시작",
            "Describe a coding task to work on": "맡길 코딩 작업을 설명하세요",
            "Open Copilot…": "Copilot 열기…",
                "Start a pull request": "수정 제안 만들기",
                "New conversation in": "새 대화:",
                "New conversation": "새 대화",
                    "Assistive": "작은 창",
                    "Spaces": "Spaces",
                    "Immersive": "전체 화면",
                "Download for": "앱 내려받기:",

            "Select a branch": "작업 갈래 선택",
            "Find a branch...": "작업 갈래 찾기…",

            "Create a custom agent": "나만의 에이전트 만들기",

            "Navigate to Copilot": "Copilot으로 가기",

            "Open agents panel": "에이전트 창 열기",
                "Start a task with Copilot coding agent": "Copilot 코딩 에이전트로 작업 시작",
                    "Describe your task in natural language. Copilot will work in the background and open a pull request for your review.": "할 일을 평소 말로 설명하세요. Copilot이 뒤에서 작업한 다음 검토할 수 있게 수정 제안을 올려요.",

                "Agent tasks": "에이전트 작업",
                    "Switch branches": "작업 갈래 바꾸기",
                        "Filter branches": "작업 갈래 찾기",
                        "default": "기본",

                "Recent tasks": "최근 작업",
            "Ask Copilot…": "Copilot에게 묻기…",

                "About this page": "이 페이지에 대해",
                "In immersive chat": "전체 화면 대화에서",
                "In a space": "Space에서",
                "Download for…": "앱 내려받기…",

        // 右上角个人图标下拉菜单
            "Open user navigation menu": "내 계정 메뉴 열기",
            "Account switcher": "계정 바꾸기",
                "Add account": "계정 추가",
                "Switch account": "계정 바꾸기",
                "Sign out...": "로그아웃…",
            "Set status": "상태 설정",
            "Create new repository": "새 저장소 만들기", // 小屏模式
            "Profile": "프로필",
            "Gists": "Gist",

            "Settings": "설정",
            "Copilot settings": "Copilot 설정",
            "Feature preview": "미리보기 기능",
            "Feature Preview": "미리보기 기능",
                "Get early access to new features and give feedback": "새 기능을 먼저 써 보고 의견을 보내세요",
                "Help us improve this and make your experience even better.": "더 좋게 만들 수 있게 도와주세요.",
                "On": "켬",
                "Off": "끔",
                // 对话框
                "Feature preview dialog": "미리보기 기능 창",
                "Enable": "켜기",
                "Enabled": "켜짐",
                "Disable": "끄기",
                "Disabled": "꺼짐",
                "Documentation": "도움말 문서",

                "Colorblind themes": "색각 이상용 테마",
                    "Varying by gender and geography, color blindness can affect on average 8% of men and up to 0.5% of women. Our previous colorblind theme has been split into two new themes:": "색각 이상은 성별과 지역에 따라 다르지만 평균적으로 남성의 8%, 여성의 최대 0.5%에게 나타나요. 기존 색각 이상용 테마를 두 가지로 나눴어요:",
                    "Light/dark Protanopia & Deuteranopia for red/green color blindness.": "밝은/어두운 적록 색각 이상용 테마",
                    "Light/dark Tritanopia for blue/yellow color blindness.": "밝은/어두운 청황 색각 이상용 테마",
                "Command Palette": "명령 창",
                    "Quickly navigate and jump between your organizations or repositories and search recent issues, pull requests, projects and more with the new command palette. You can also execute time saving commands all without lifting your fingers off the keyboard!": "새 명령 창으로 조직이나 저장소 사이를 빠르게 오가고, 최근 글과 수정 제안 등을 검색할 수 있어요. 키보드에서 손을 떼지 않고 여러 명령도 실행할 수 있어요!",
                    "To open the command palette:": "명령 창 여는 법:",
                        "other:": "기타:",
                "Organization Custom Instructions": "조직 맞춤 지침",
                    "Organization administrators can apply custom instructions across all Copilot chats in github.com.": "조직 관리자는 github.com의 모든 Copilot 대화에 맞춤 지침을 적용할 수 있어요.",
                "New Pull Requests Dashboard": "새 수정 제안 대시보드",
                    "The updated pull requests overview (github.com/pulls) introduces saved views, smart default filters, and enhanced search, making it easier to organize and find pull requests across your repos, teams, and orgs. Once enabled, please refresh to see the changes.": "새 수정 제안 모음 화면(github.com/pulls)에서 보기 저장, 똑똑한 기본 필터, 더 나은 검색을 쓸 수 있어요. 켠 뒤 새로고침하세요.",
                "New Repository Pull Requests Dashboard": "새 저장소 수정 제안 대시보드",
                    "The updated repository pull requests page unifies the experience with the new sidebar view and enhanced search, making it easier to organize and find pull requests.": "새 저장소 수정 제안 화면은 새 옆 창과 더 나은 검색으로 정리와 찾기가 쉬워졌어요.",
                "New Dashboard Experience": "새 대시보드",
                    "The updated home dashboard introduces enhanced agent workflows, making it easier to create and manage agent sessions, issues, and pull requests directly from your personalized dashboard. Once enabled, please refresh to see the changes.": "새 홈 대시보드에서 에이전트 작업, 글, 수정 제안을 바로 만들고 관리할 수 있어요. 켠 뒤 새로고침하세요.",
                "Rich Jupyter Notebook Diffs": "Jupyter Notebook 변경 내용 자세히 보기",
                    "Enables rich diffs of Jupyter Notebooks in pull requests": "수정 제안에서 Jupyter Notebook 변경 내용을 자세히 보여 줘요",
                    "Note: commenting on rich diff views of notebooks is not yet supported": "참고: 자세히 보기 화면에는 아직 댓글을 달 수 없어요",
                "New Pull Requests Overview": "새 수정 제안 개요",
                    "Try the new pull request landing page, which replaces Conversation, and is designed to help you gain context faster and understand what actions you need to take next.": "새 수정 제안 첫 화면을 써 보세요. 내용을 더 빨리 파악하고 다음에 할 일을 알 수 있어요.",
                "Semantic issue search": "뜻으로 글 검색",
                    "Find issues using the new semantic search. Enter natural language queries on a repo’s Issues page to discover relevant, semantically-indexed results. You can also combine filters and keywords for traditional searches.": "뜻으로 검색하는 새 기능으로 글을 찾아보세요. 문의·버그 게시판에서 평소 말로 검색하면 관련 글이 나와요. 필터와 키워드를 함께 쓸 수도 있어요.",
                "New Files Changed Experience": "새 변경 파일 화면",
                    "Feature enabling the new Files Changed Page": "새 변경 파일 화면 켜기",
                "New Files Changed Perf Experiment": "새 변경 파일 화면 속도 개선 실험",
                    "Performance improvement for reviewing large pull requests in the New Files Changed experience. When enabled, the new experience uses virtualization to reduces the number of DOM elements and event listeners the browser has to manage. This can significantly improve memory utilization and the responsiveness of the page.": "큰 수정 제안을 검토할 때 새 변경 파일 화면이 더 빠르게 움직이도록 개선했어요. 브라우저가 다루는 요소 수를 줄여 메모리를 덜 쓰고 반응이 빨라져요.",
                    "Note: this features only works when the New Files Changed Experience feature preview is enabled.": "참고: '새 변경 파일 화면' 미리보기 기능을 켰을 때만 작동해요.",
                "Slash Commands": "슬래시 명령",
                    "Slash commands make it easier to type more complex Markdown, such as tables, tasklists, and code blocks.": "슬래시 명령으로 표, 체크리스트, 코드 블록 같은 복잡한 Markdown을 쉽게 쓸 수 있어요.",
                    "Simply type": "글, 수정 제안, 토론에서",
                    "on Issues, PRs and Discussions to check out a list of available commands!": "을 입력하면 쓸 수 있는 명령 목록이 나와요!",
                "Feature disabled.": "기능이 꺼졌어요.",
                    "Please": "꼭",
                    "give feedback": "의견을 보내 주세요",
                    "so we can improve it!": "더 좋게 만들게요!",
                "Semantic issue search": "뜻으로 글 검색",
                    "Find issues using the new semantic search. Enter natural language queries on a repo’s Issues page to discover relevant, semantically-indexed results. You can also combine filters and keywords for traditional searches.": "뜻으로 검색하는 새 기능으로 글을 찾아보세요. 문의·버그 게시판에서 평소 말로 검색하면 관련 글이 나와요. 필터와 키워드를 함께 쓸 수도 있어요.",
                // 出错提示
                    "Sorry, something went wrong and we were not able to fetch the feature previews": "죄송해요. 문제가 생겨서 미리보기 기능을 불러오지 못했어요",
                "Changes saved! Please": "저장했어요! 바뀐 내용을 보려면",
                    "reload": "새로고침",
                    "the page to view the changes.": "하세요.",
            "Appearance": "화면 모양",
            "Accessibility": "접근성",
            "Upgrade": "업그레이드",
            "Try Enterprise": "Enterprise 체험하기",
                "Free": "무료",
            "Sign out": "로그아웃",

        // 状态设置对话框
        // 出现位置: 个人资料页, Gist 个人主页, 仓库页右上角个人图标下拉菜单
            "Edit status": "상태 수정",
            "What's happening": "무슨 일을 하고 있나요",
            "What's happening?": "무슨 일을 하고 있나요?",
            "You can enter up to": "최대 입력 가능:",
            "Select an emoji": "이모지 선택",
            "Select an Emoji": "이모지 선택",
            "Clear emoji": "이모지 지우기",

            "Suggestions": "추천",
                "On vacation": "휴가 중",
                "Out sick": "아파서 쉬는 중",
                "Working from home": "재택근무 중",
                "Focusing": "집중하는 중",

            "Busy": "바쁨",
                "When others mention you, assign you, or request your review, GitHub will let them know that you have limited availability.": "다른 사람이 나를 언급하거나 지정하거나 검토를 요청하면, 지금 바쁘다고 알려 줘요.",
                "I may be slow to respond.": "답이 늦을 수 있어요.",

            "Clear status": "상태 지우기",
                "Expiration": "유지 기간",
                "Never": "계속",
                "in 30 minutes": "30분 뒤",
                "in 1 hour": "1시간 뒤",
                "in 4 hours": "4시간 뒤",
                "after today": "오늘까지",
                "after this week": "이번 주까지",
                "after a month": "한 달 뒤",
                "In 30 minutes": "30분 뒤",
                "In 1 hour": "1시간 뒤",
                "In 4 hours": "4시간 뒤",
                "After today": "오늘까지",
                "After this week": "이번 주까지",
                "After a month": "한 달 뒤",
                "How long until this status will automatically clear.": "상태가 자동으로 지워질 때까지의 시간이에요.",
                "Your status will be cleared after the selected time.": "고른 시간이 지나면 상태가 지워져요.",
            "Visible to": "보이는 대상",
                "Everyone": "모두",
                    "Limit status visibility to a single organization.": "상태를 한 조직에만 보이게 해요.",
                    "Scope status visibility to a single organization.": "상태를 한 조직에만 보이게 해요.",
            "Filter emoji": "이모지 찾기",
                "Search results": "검색 결과",

        // 保存视图图标选择器
        "Change icon": "아이콘 바꾸기",
            "Gray color": "회색",
            "Blue color": "파란색",
            "Green color": "초록색",
            "Orange color": "주황색",
            "Red color": "빨간색",
            "Pink color": "분홍색",
            "Purple color": "보라색",
            "People icon": "사람들 아이콘",
            "Smiley icon": "웃는 얼굴 아이콘",
            "Mention icon": "언급 아이콘",
            "Clock icon": "시계 아이콘",
            "Git pull request icon": "수정 제안 아이콘",
            "Zap icon": "번개 아이콘",
            "Issue opened icon": "열린 글 아이콘",
            "Person icon": "사람 아이콘",
            "Comment discussion icon": "토론 아이콘",
            "Organization icon": "조직 아이콘",
            "Briefcase icon": "서류 가방 아이콘",
            "File diff icon": "파일 비교 아이콘",
            "Code review icon": "코드 검토 아이콘",
            "Codescan icon": "코드 검사 아이콘",
            "Terminal icon": "터미널 아이콘",
            "Tools icon": "도구 아이콘",
            "Beaker icon": "비커 아이콘",
            "Alert icon": "경고 아이콘",
            "Eye icon": "눈 아이콘",
            "Telescope icon": "망원경 아이콘",
            "Bookmark icon": "책갈피 아이콘",
            "Calendar icon": "달력 아이콘",
            "Meter icon": "계기판 아이콘",
            "Moon icon": "달 아이콘",
            "Sun icon": "해 아이콘",
            "Flame icon": "불꽃 아이콘",
            "Bug icon": "벌레 아이콘",
            "North star icon": "북극성 아이콘",
            "Rocket icon": "로켓 아이콘",
            "Squirrel icon": "다람쥐 아이콘",
            "Hubot icon": "Hubot 아이콘",
            "Dependabot icon": "Dependabot 아이콘",
            "Repo icon": "저장소 아이콘",
            "Repo locked icon": "잠긴 저장소 아이콘",
            "Link icon": "링크 아이콘",
            "Repo forked icon": "복사한 저장소 아이콘",
            "Repo template icon": "템플릿 저장소 아이콘",
            "Archive icon": "보관 아이콘",
            "Home icon": "홈 아이콘",
            "Inbox icon": "받은 편지함 아이콘",
            "Gear icon": "톱니바퀴 아이콘",
            "Copilot icon": "Copilot 아이콘",
            "Globe icon": "지구본 아이콘",
            "Comment icon": "댓글 아이콘",
            "Apply": "적용",

        // 底部条
            "Terms": "이용 약관",
            "Privacy": "개인정보",
            "Security": "보안",
            "Status": "서비스 상태",
            "Community": "커뮤니티",
            "Docs": "도움말 문서",
            "Contact": "문의하기",
            "Manage cookies": "쿠키 관리",
            "Do not share my personal information": "내 개인정보 공유하지 않기",

        // 左侧栏底部条
            "About": "소개",
            "Blog": "블로그",
            "Manage Cookies": "쿠키 관리",

        // 无障碍与页脚
            "Skip to content": "본문으로 건너뛰기",
            "Footer": "바닥글",
            "Footer navigation": "바닥글 메뉴",
            "Global navigation menu": "전체 메뉴",
            "GitHub Homepage": "GitHub 홈페이지",
            "More editors": "다른 편집기",
            "Dismiss this message": "이 메시지 닫기",

        // 其他
            "Contact GitHub": "GitHub에 문의",
            "Training": "교육",

        // 描述、评论编辑器翻译
            "Add a comment": "댓글 달기",
            "Add a body": "내용 쓰기",
            "Write": "쓰기",
                "Use Markdown to format your comment": "Markdown으로 댓글을 꾸밀 수 있어요",
                "Add your comment here...": "여기에 댓글을 쓰세요…",
                "Add your answer here...": "여기에 답변을 쓰세요…", // 具体讨论页
                "Text field is empty": "입력 칸이 비어 있어요",
            "Preview": "미리보기",
                "Nothing to preview": "미리 볼 내용이 없어요",
                "This file is empty.": "빈 파일이에요.",
                "Try again with a file that’s not empty.": "내용이 있는 파일로 다시 시도하세요.",
            "Leave a comment": "댓글 남기기",
            "Write a reply": "답글 쓰기", // 具体讨论页
            "Write a comment": "댓글 쓰기", // 具体讨论页
            "Suggest an answer": "답변 제안하기", // 具体讨论页
            "Ask a question, start a conversation, or make an announcement": "질문하거나, 대화를 시작하거나, 공지를 올리세요", // 新建讨论
            "Nothing to preview": "미리 볼 내용이 없어요",
            "This repository has been archived.": "이 저장소는 보관됐어요(수정 중단).", // 已归档仓库 某个提交的评论框
            "Add review comment": "검토 의견 달기", // 具体拉取请求 文件审查意见
            "Failed to save comment: Body can't be blank": "댓글을 저장하지 못했어요: 내용이 비어 있어요", // 具体拉取请求 文件审查意见
            "Start a review": "검토 시작", // 具体拉取请求 文件审查意见
            // 取消按钮 提醒信息
            "Are you sure you want to discard your unsaved changes?": "저장하지 않은 내용을 버릴까요?",

            "Apply Suggestion": "제안 적용",
            "Add a title": "제목 쓰기",
                "Title": "제목",
            "Add a description": "설명 쓰기",
                "Add your description here...": "여기에 설명을 쓰세요…",
                "Add an optional description...": "설명 쓰기(선택)…",
            "There was an error trying to commit changes: Failed to submit suggested changes": "변경 내용을 저장하다 오류가 났어요: 제안한 수정 내용을 보내지 못했어요",

            // 网络错误
                "There was a problem saving your comment. Please try again.": "댓글을 저장하다 문제가 생겼어요. 다시 시도하세요.",

            // 拉取请求 代码审查 回复对话框
                "Add a suggestion, <Ctrl+g>": "수정 제안 넣기, <Ctrl+g>",
                "Heading": "제목",
                "Bold": "굵게",
                "Italic": "기울임",
                "Quote": "인용",
                "Link": "링크",
                "Menu": "메뉴", // Android UA 下出现
                "Numbered list": "번호 목록",
                "Unordered list": "글머리 목록",
                "Task list": "체크리스트",
                "Attach files": "파일 첨부",
                "Mention": "언급",
                "Reference": "참조",
                "Saved replies": "저장한 답글",
                    "Select a reply": "답글 고르기",
                    "Create a new saved reply": "자주 쓰는 답글 새로 만들기",
                "Slash commands": "슬래시 명령",
                    "Alerts": "강조 상자",
                        "Add a markdown alert to emphasize important information": "중요한 내용을 강조하는 상자 넣기",
                    "Code block": "코드 블록",
                        "Insert a code block formatted for a chosen syntax": "고른 언어에 맞춘 코드 블록 넣기",
                    "Details": "접기 상자",
                        "Add a details tag to hide content behind a visible heading": "제목만 보이고 내용은 접어 두는 상자 넣기",
                    // "快速回复": "",
                        "Insert one of your saved replies": "저장한 답글 넣기",
                    "Table": "표",
                        "Add markdown table": "Markdown 표 넣기",
                    "Templates": "양식",
                        "Insert one of your issue templates": "글 양식 넣기",

                    "Slash": "슬래시",
                    // 代码块
                        "No Syntax": "언어 없음",
                    // 快速回复
                        "No saved replies": "저장한 답글이 없어요",
                        "You can create one in your": "여기서 만들 수 있어요:",
                        "settings": "설정",
                    // 表格
                        "Columns": "열",
                        "1 column": "1열",
                        "2 columns": "2열",
                        "3 columns": "3열",
                        "4 columns": "4열",
                        "5 columns": "5열",

                        "Rows": "행",
                        "1 row": "1행",
                        "2 rows": "2행",
                        "3 rows": "3행",
                        "4 rows": "4행",
                        "5 rows": "5행",

                    // 模板
                        "No issue templates": "글 양식이 없어요",
                        "Learn more about": "더 알아보기:",
                        "issue templates": "글 양식",

                // 小屏 插入链接 对话框
                    "Insert Link": "링크 넣기",
                    "Link Text": "링크 글자",
                    "Add": "추가",

            "Attach files by": "파일 첨부:",
            "dragging & dropping,": "끌어다 놓기,",
            "selecting or pasting them.": "선택 또는 붙여넣기로 첨부하세요.",
            "Markdown is supported": "Markdown을 쓸 수 있어요",
                "is supported": "사용 가능",
            "Styling with Markdown is supported.": "Markdown으로 꾸밀 수 있어요.",
            "Paste, drop, or click to add files": "붙여넣기, 끌어다 놓기, 또는 눌러서 파일 추가",
            "Write with Copilot": "Copilot으로 쓰기",
            "Type your description here…": "여기에 설명을 쓰세요…",
            "Assignee": "담당자",
            "Label": "분류 표시",
            "Create more": "더 만들기",
            "Start typing to create an item, or type # to select a repository": "입력해서 항목을 만들거나, #을 입력해 저장소를 고르세요",
            "Uploading your files…": "파일 올리는 중…",
            // 文件过大
                "This video is too big.": "동영상이 너무 커요.",
                "Try again": "다시 시도하세요:",
                "with a file size less than 10MB.": "10MB보다 작은 파일로.",

            "Close issue": "글 닫기", // issue页 评论框
                "Close as completed": "완료로 닫기",
                    "Done, closed, fixed, resolved": "완료, 닫힘, 고쳐짐, 해결됨",
                "Close as not planned": "진행하지 않기로 하고 닫기",
                    "Won't fix, can't repro, duplicate, stale": "안 고침, 재현 안 됨, 중복, 오래됨",
                    "Won't fix, can't repro, stale": "안 고침, 재현 안 됨, 오래됨", // 新版议题页
                // 因重复而关闭（新版议题页）
                    "Duplicate of another issue": "다른 글과 중복",
            "Close with comment": "댓글 달고 닫기", // 议题/拉取请求 评论框
            "Close pull request": "수정 제안 닫기", // 拉取请求页 评论框
            "Reopen discussion": "토론 다시 열기", // discussion页 评论框
            "Close discussion": "토론 닫기", // discussion页 评论框
                "Close as resolved": "해결됨으로 닫기",
                    "The discussion has been resolved": "토론이 해결됐어요",
                "Close as outdated": "지난 이야기로 닫기",
                    "The discussion is no longer relevant": "더 이상 관련 없는 토론이에요",
                "Close as duplicate": "중복으로 닫기",
                    "The discussion is a duplicate of another": "다른 토론과 중복이에요",
            "Comment": "댓글",
            "comment": "댓글",
            "Submit new issue": "새 글 올리기",
            "Comment on this commit": "이 저장 기록에 댓글 달기",
            "Close and comment": "닫고 댓글 달기",
            "Reopen and comment": "다시 열고 댓글 달기",
            "Reopen issue": "글 다시 열기", // 具体议题
            "Reopen with comment": "댓글 달고 다시 열기", // 具体议题
            "Reopen pull request": "수정 제안 다시 열기", //具体拉取请求
            "Add single comment": "댓글 하나 달기", // 具体提交页 进行某条代码评论
            "Reply": "답글", // 具体讨论页
            "Answer": "답변", // 具体讨论页
            "Start discussion": "토론 시작", // 新建讨论
            "discussion": "토론", // 新建讨论
            "discussions": "토론", // 新建讨论

            "Spammy": "스팸 의심",
                "This user is marked as spammy. Their comments will onlyshow in staff mode.": "스팸으로 표시된 사용자예요. 이 사람의 댓글은 관리자에게만 보여요.",

        // 添加到清单
            "Add to list": "별 모음에 담기",
                "You don't have any lists yet.": "아직 별 모음이 없어요.",
                "Lists": "별 모음",
                    "Search lists": "별 모음 검색",
                    "🔮 Future ideas": "🔮 나중에 해 볼 것",
                    "🚀 My stack": "🚀 내가 쓰는 도구",
                    "✨ Inspiration": "✨ 영감",
                    "No results found.": "결과가 없어요.",
                "Create list": "별 모음 만들기",
                    "Create a list to organize your starred repositories.": "별 준 저장소를 정리할 별 모음을 만드세요.",
                    "⭐️ Name this list": "⭐️ 별 모음 이름",
                    "Write a description": "설명 쓰기",
                    // 小贴士
                        "type": "입력",
                        "to add emoji to the name or description.": "하면 이름이나 설명에 이모지를 넣을 수 있어요.",
                    "Lists are currently in beta.": "별 모음은 아직 시험 중인 기능이에요.",
                    "Share feedback and report bugs.": "의견을 보내고 오류를 알려 주세요.",
                    "Creating...": "만드는 중…",
                    // 私有
                        "Enabling this makes the list visible only to you.": "켜면 이 별 모음은 나에게만 보여요.",

        // 全局快捷键对话框 - 快捷键 ? 打开
            "Keyboard shortcuts": "단축키",
            "Site-wide shortcuts": "어디서나 쓰는 단축키",
                "Open command palette": "명령 창 열기",
                "Open command palette in command mode": "명령 모드로 명령 창 열기",
                "Focus search bar": "검색창으로 이동", // gist
                "Open search bar": "검색창 열기",
                "Go to notifications": "알림으로 가기",
                "Go to dashboard": "대시보드로 가기",
                "Go to your issues": "내 문의·버그 글로 가기",
                "Go to your pull requests": "내 수정 제안으로 가기",
                "Bring up this help dialog": "이 도움말 창 열기",
                "Move selection down": "아래 항목 선택",
                "Move selection up": "위 항목 선택",
                "Toggle selection": "선택 바꾸기",
                "Open selection": "선택한 항목 열기",
                "Expand and move focus into focused link's hovercard": "선택한 링크의 미리보기 카드 열기",
                "Show keyboard shortcuts dialog": "단축키 창 보기",
            "Copilot Chat": "Copilot 대화",
                "Open Copilot Chat (assistive mode)": "Copilot 대화 열기(작은 창)",
                "Open Copilot Chat (immersive mode)": "Copilot 대화 열기(전체 화면)",
            "View all keyboard shortcuts": "모든 단축키 보기",

        // 命令面板 - ctrl k 或 ctrl alt k 打开
            "Clear Command Palette": "명령 창 비우기",
            "Tip:": "팁:",
                "Go to your accessibility settings to change your keyboard shortcuts": "단축키를 바꾸려면 접근성 설정으로 가세요",
                "to search discussions": "토론 검색", // 键入 #
                "to search issues": "문의·버그 글 검색", // 键入 #
                "to search pull requests": "수정 제안 검색", // 键入 #
                "to search projects": "할 일 보드 검색", // 键入 !
                "to search people and organizations": "사람과 조직 검색", // 键入 @
                "to search teams": "팀 검색", // 键入 @
                "to activate command mode": "명령 모드 켜기", // 键入 >
                "Type is:issue to filter to issues": "is:issue 를 입력하면 문의·버그 글만 봐요",
                "Type is:pr to filter to pull requests": "is:pr 을 입력하면 수정 제안만 봐요",
                "Type is:open to filter to open content": "is:open 을 입력하면 열린 것만 봐요",
                "Type author:@me to search your content": "author:@me 를 입력하면 내가 쓴 것만 봐요",
                "for help and tips": "도움말과 팁 보기", // 键入 ?

            "Pages": "GitHub Pages",
            "Dashboard": "대시보드",
            "Notifications": "알림",
            // "Discussions": "讨论",
            "Actions": "자동 작업(Actions)",
            "Insights": "통계(Insights)",
            "Organizations": "조직",
            "Repositories": "저장소",
            "Packages": "패키지",
            "Users": "사용자",
            "to jump to": "바로 가기",

            "Top result": "가장 잘 맞는 결과",
            "No results matched your search": "검색 결과가 없어요",
            "Try a different search query.": "다른 검색어로 해 보세요.",
            "Learn more about searching and filtering issues and pull requests.": "글과 수정 제안을 검색하고 거르는 방법 더 알아보기.",
            // [/in ([\w]+/[\w]+)/, "在 $1"],

            // # 模式
                "Search issues and pull requests": "문의·버그 글과 수정 제안 검색",
                "Search issues, pull requests, discussions, and projects": "문의·버그 글, 수정 제안, 토론, 할 일 보드 검색",
                "Issues, pull requests, and discussions": "문의·버그 글, 수정 제안, 토론",

            // ! 模式
                "Search projects": "할 일 보드 검색",

            // @ 模式
                "Search or jump to a repository": "저장소를 검색하거나 바로 가기",
                "Search or jump to a user, organization, or repository": "사용자, 조직, 저장소를 검색하거나 바로 가기",

            // / 文件模式
                "Search files": "파일 검색",
                "Files": "파일",

            // > 命令模式
                "Run a command": "명령 실행",
                "Run command": "명령 실행",
                "Commands": "명령",
                "Global Commands": "어디서나 쓰는 명령",
                "Type > to filter": "> 를 입력해 거르기",
                "– New repository": "– 새 저장소",
                "– Import repository": "– 저장소 가져오기",
                "– New project": "– 새 할 일 보드",
                "– New discussion": "– 새 토론",
                "– New organization": "– 새 조직",
                "– New gist": "– 새 Gist",
                "– New issue": "– 새 문의·버그 글",
                "– New file": "– 새 파일",
                "– Change tab size rendering": "– 탭 간격 바꾸기",
                "– Switch theme": "– 테마 바꾸기",

                "New issue": "새 문의·버그 글",
                "New discussion": "새 토론",
                "New file": "새 파일",
                "Change tab size rendering": "탭 간격 바꾸기",
                "Change tab size r...": "탭 간격 바…",
                    "2 spaces": "2칸",
                    "3 spaces": "3칸",
                    "4 spaces": "4칸",
                    "5 spaces": "5칸",
                    "6 spaces": "6칸",
                    "7 spaces": "7칸",
                    "8 spaces": "8칸",
                    "9 spaces": "9칸",
                    "10 spaces": "10칸",
                    "12 spaces": "12칸",
                "Switch theme": "테마 바꾸기",
                    "Default dark": "기본 어두운 테마",
                    "Default light": "기본 밝은 테마",
                    "Dark dimmed": "흐린 어두운 테마",
                    "Switch theme to dark high contrast": "고대비 어두운 테마로 바꾸기",
                    "Sync with system settings": "시스템 설정 따르기",

            // ? 模式
                "Modes": "모드",
                "Search for": "검색:",
                "across all of GitHub": "GitHub 전체에서",
                "issues, pull requests, discussions,": "문의·버그 글, 수정 제안, 토론,",
                "organizations, repositories,": "조직, 저장소,",
                "projects": "할 일 보드",
                "files": "파일",
                "issues": "문의·버그 글",
                "pull requests": "수정 제안",
                "organizations": "조직",
                "repositories": "저장소",
                "users": "사용자",
                "Activate": "켜기",
                "command mode": "명령 모드",

                "Use filters in issues, pull requests, discussions, and projects": "문의·버그 글, 수정 제안, 토론, 할 일 보드에서 필터 쓰기",
                "Search your issues, pull requests, and discussions": "내 문의·버그 글, 수정 제안, 토론 검색",
                "Filter to pull requests": "수정 제안만 보기",
                "Filter to issues": "문의·버그 글만 보기",
                "Filter to discussions": "토론만 보기",
                "Filter to projects": "할 일 보드만 보기",
                "Filter to open issues, pull requests, and discussions": "열린 문의·버그 글, 수정 제안, 토론만 보기",

            // 议题页面
                "Edit issue title": "글 제목 수정",
                "Edit issue body": "글 내용 수정",
                "Transfer issue…": "글 옮기기…",
                "Delete issue…": "글 삭제…",

        // 公共词 高频词
            "Follow": "팔로우",
            "Unfollow": "팔로우 취소",
            "Star": "별 주기",
            "Stars": "별",
            "Unstar": "별 줌",
            "Starred": "별 줌",
            "Fork": "내 계정으로 복사",
            "Save": "저장",
            "Saving…": "저장하는 중…",
            "Saving...": "저장하는 중…",
            "Save changes": "변경 내용 저장",
            "Update": "업데이트",
            "Updating": "업데이트하는 중",
            "Updating…": "업데이트하는 중…",
            "Updating...": "업데이트하는 중…",
            "Delete": "삭제",
            "Cancel": "취소",
            "Edit": "수정",
            "Added on": "추가한 날:",
            "Loading": "불러오는 중",
            "Loading…": "불러오는 중…",
            "Loading...": "불러오는 중…",
            "Copy": "복사",
            "Copied!": "✅ 복사했어요!",
            "Copy to clipboard": "클립보드에 복사",
            "Interaction limits": "참여 제한",
            "More options": "옵션 더 보기",
            "Got it!": "알겠어요!",
            "Skip this step": "이 단계 건너뛰기",
            "Pending": "대기 중",
            "Unsubscribe": "구독 취소",
            "General": "일반",
            "(optional)": "(선택)",
            "Filters": "필터",
            "Clear filter": "필터 지우기",
            "Explore GitHub Sponsors": "GitHub Sponsors 둘러보기",
            "Update profile": "프로필 업데이트",
            "Connect with Patreon": "Patreon 연결",
            "Automatically feature my top funders of all time": "지금까지 가장 많이 후원한 사람을 자동으로 보여 주기",
            "I want to manually add my featured sponsors": "보여 줄 후원자를 직접 고를게요",
            "Add or remove": "추가 또는 제거",
            "Give feedback": "의견 보내기",
            "Give us your feedback": "의견을 보내 주세요",
            "Download": "내려받기",
            "View": "보기",
            "Create": "만들기",

            "Close": "닫기",
            "Closed": "닫힘",
            "Open": "열림",
            "Reopen": "다시 열기",

            "and": "및",
            ", and": ", 및",
            "or": "또는",
            ", or": ", 또는",
            "Use": "사용",
            "New": "새로 만들기",

            "Learn more": "더 알아보기",
            "Learn More": "더 알아보기",
            "Learn more.": "더 알아보기.",

            "Prev": "이전",
            "Previous": "이전",
            "Next": "다음",

            "Less": "접기",
            "More": "더 보기",

            "Show more": "더 보기",
            "Show less": "접기",

            "Load more…": "더 불러오기…",
            "Loading more…": "더 불러오는 중…",
            "Loading more...": "더 불러오는 중…",

            // 名词
                "Public": "공개",
                "Private": "비공개",
                "Public archive": "공개 · 보관됨(수정 중단)",
                "Private archive": "비공개 · 보관됨(수정 중단)",
                "Public template": "공개 템플릿",
                "Public mirror": "공개 미러(복제본)",
                "Code": "코드",
                "Overview": "개요",
                "Followers": "팔로워",
                "Collaborators": "공동 작업자",
                "collaborators": "공동 작업자",
                "Sponsors": "후원자",
                "Sponsoring": "후원 중",
                "commit": "저장 기록",
                "commits": "저장 기록",
                "Organization": "조직",
                "People": "사람들",
                "Teams": "팀",

            // 相对时间
                "just now": "방금",
                "now": "지금",
                "yesterday": "어제",
                "last month": "지난달",

        // 验证标记浮动信息
            "This commit was created on GitHub.com and signed with GitHub’s": "이 저장 기록은 GitHub.com에서 만들어졌고 GitHub의 서명이 붙어 있어요:",
            "This commit was created on GitHub.com and signed with GitHub's": "이 저장 기록은 GitHub.com에서 만들어졌고 GitHub의 서명이 붙어 있어요:",
            "This commit was created on GitHub.com and signed with GitHub’s verified signature": "이 저장 기록은 GitHub.com에서 만들어졌고 GitHub의 확인된 서명이 붙어 있어요",
            "This commit was signed with the committer's": "이 저장 기록에는 작성자의 서명이 붙어 있어요:",
            "This tag was signed with the committer's": "이 버전 표시에는 작성자의 서명이 붙어 있어요:", // /<user-name>/<repo-name>/releases
            "This commit was signed with the committer’s": "이 저장 기록에는 작성자의 서명이 붙어 있어요:",
            "This tag was signed with the committer’s": "이 버전 표시에는 작성자의 서명이 붙어 있어요:", //
            "This commit is signed with the committer’s": "이 저장 기록에는 작성자의 서명이 붙어 있어요:",
            "’s contribution has been verified via GPG key.": "님의 기여가 GPG 키로 확인됐어요.",
            "verified signature": "확인된 서명",
            "The key has expired": "키 유효 기간이 지났어요",
            "This commit is not signed, but one or more authors requires that any commit attributed to them is signed.": "이 저장 기록에는 서명이 없지만, 작성자 중 누군가는 서명을 꼭 붙이도록 정해 두었어요.",
            "We had a problem verifying this signature. Please try again later.": "서명을 확인하다 문제가 생겼어요. 잠시 뒤 다시 시도하세요.",
            "We were unable to verify this signature.": "이 서명을 확인할 수 없어요.",
            "This user has not yet uploaded their public signing key.": "이 사용자는 아직 공개 서명 키를 올리지 않았어요.",

            "GPG key ID:": "GPG 키 ID:",
            "GPG Key ID:": "GPG 키 ID:",
            "SSH key Fingerprint:": "SSH 키 지문:",
            "SSH Key Fingerprint:": "SSH 키 지문:",
            "Learn about vigilant mode": "엄격 모드 알아보기",
            "The email in this signature doesn’t match the committer email.": "서명의 이메일이 작성자 이메일과 달라요.",
            "No user is associated with the committer email.": "작성자 이메일과 연결된 사용자가 없어요.",

            "Verified": "확인됨",
            "Expired": "만료됨",
            "Partially verified": "일부 확인됨",
                "We cannot verify signatures from co-authors, and some of the co-authors attributed to this commit require their commits to be signed.": "공동 작성자의 서명은 확인할 수 없는데, 일부 공동 작성자는 서명을 꼭 붙이도록 정해 두었어요.",
            "Unverified": "확인 안 됨",
                "Upload your public signing GPG key": "공개 GPG 서명 키 올리기",
                "to verify your signature.": "서명을 확인받으려면.",

        // 邮箱验证提示
            "Please verify your email address to access all of GitHub's features.": "GitHub의 모든 기능을 쓰려면 이메일 주소를 인증하세요.",
            "Configure email settings": "이메일 설정 바꾸기",
            "Your email was verified.": "이메일이 인증됐어요.",

        // 标签提示
            "New feature or request": "새 기능 또는 요청",

        // 更换新手机, 要求重新下载恢复码的全局提醒
            "Don't get locked out - if you get a new phone this season, be sure to transfer your authenticator app data to the new phone. Enable cloud back up if your authenticator app supports it and consider": "계정에 못 들어가는 일이 없게 하세요. 새 휴대폰으로 바꾼다면 인증 앱 데이터를 꼭 새 휴대폰으로 옮기세요. 인증 앱이 클라우드 백업을 지원하면 켜 두고,",
            "redownloading your recovery codes": "복구 코드도 다시 내려받아 두세요",
            ", just to be safe.": ". 만일을 위해서요.",

        // 刷新会话提示条
            "You signed in with another tab or window.": "다른 탭이나 창에서 로그인했어요.",
            "Reload": "새로고침",
            "to refresh your session.": "해서 로그인 상태를 새로 고치세요.",

        // Cookie 设置
            "Manage cookie preferences": "쿠키 설정 관리",
            "Most GitHub websites use cookies. Cookies are small text files placed on your device to store data so web servers can use it later. GitHub and our third-party partners use cookies to remember your preferences and settings, help you sign in, show you personalized ads, and analyze how well our websites are working. For more info, see the Cookies and similar technologies section of the": "대부분의 GitHub 웹사이트는 쿠키를 써요. 쿠키는 웹 서버가 나중에 쓸 수 있게 내 기기에 저장하는 작은 텍스트 파일이에요. GitHub와 제3자 파트너는 쿠키로 내 설정을 기억하고, 로그인을 돕고, 맞춤 광고를 보여 주고, 웹사이트가 잘 작동하는지 분석해요. 자세한 내용은 다음 문서의 '쿠키 및 유사 기술' 부분을 보세요:",
            "Privacy Statement": "개인정보 처리방침",
            "Accept": "동의",
            "Reject": "거부",
            "Reset all": "모두 초기화",
            "Required": "필수",
            "GitHub uses required cookies to perform essential website functions and to provide the services. For example, cookies are used to log you in, save your language preferences, provide a shopping cart experience, improve performance, route traffic between web servers, detect the size of your screen, determine page load times, improve user experience, and for audience measurement. These cookies are necessary for our websites to work.": "GitHub는 웹사이트의 기본 기능과 서비스를 위해 필수 쿠키를 써요. 예를 들어 로그인, 언어 설정 저장, 장바구니, 성능 개선, 서버 간 연결, 화면 크기 확인, 페이지 로딩 시간 측정, 사용성 개선, 방문자 측정에 쓰여요. 이 쿠키가 있어야 웹사이트가 작동해요.",
            "Analytics": "분석",
            "We allow third parties to use analytics cookies to understand how you use our websites so we can make them better. For example, cookies are used to gather information about the pages you visit and how many clicks you need to accomplish a task. We also use some analytics cookies to provide personalized advertising.": "웹사이트를 더 좋게 만들려고 제3자가 분석 쿠키로 내가 웹사이트를 어떻게 쓰는지 알아볼 수 있게 해요. 예를 들어 어떤 페이지를 방문했는지, 일을 마치기까지 몇 번 눌렀는지 같은 정보를 모아요. 일부 분석 쿠키는 맞춤 광고에도 쓰여요.",
            "Social Media": "소셜 미디어",
            "GitHub and third parties use social media cookies to show you ads and content based on your social media profiles and activity on GitHub's websites. This ensures that the ads and content you see on our websites and on social media will better reflect your interests. This also enables third parties to develop and improve their products, which they may use on websites that are not owned or operated by GitHub.": "GitHub와 제3자는 소셜 미디어 쿠키로 내 소셜 미디어 프로필과 GitHub 웹사이트 활동에 맞춘 광고와 콘텐츠를 보여 줘요. 그래서 웹사이트와 소셜 미디어에서 내 관심사에 더 맞는 광고와 콘텐츠를 보게 돼요. 제3자는 이를 자기 제품 개발과 개선에도 쓰고, GitHub가 운영하지 않는 웹사이트에서 쓸 수도 있어요.",
            "Advertising": "광고",
            "In addition, GitHub and third parties use advertising cookies to show you new ads based on ads you've already seen. Cookies also track which ads you click or purchases you make after clicking an ad. This is done to show you ads that are more relevant to you and for business purposes with our advertising partners. For example, cookies are used to detect when you click an ad and to show you ads based on your social media interests and website browsing history.": "또 GitHub와 제3자는 광고 쿠키로 이미 본 광고를 바탕으로 새 광고를 보여 줘요. 쿠키는 내가 어떤 광고를 눌렀는지, 광고를 누른 뒤 무엇을 샀는지도 추적해요. 나에게 더 맞는 광고를 보여 주고 광고 파트너와 사업을 하기 위해서예요. 예를 들어 광고를 누른 때를 알아내고, 소셜 미디어 관심사와 방문 기록에 맞춘 광고를 보여 줘요.",

        // 日历
            "Jan": "1월",
            "Feb": "2월",
            "Mar": "3월",
            "Apr": "4월",
            "May": "5월",
            "Jun": "6월",
            "Jul": "7월",
            "Aug": "8월",
            "Sep": "9월",
            "Oct": "10월",
            "Nov": "11월",
            "Dec": "12월",

            "January"   : "1월",
            "February"  : "2월",
            "March"     : "3월",
            "April"     : "4월",
            "June"      : "6월",
            "July"      : "7월",
            "August"    : "8월",
            "September" : "9월",
            "October"   : "10월",
            "November"  : "11월",
            "December"  : "12월",

            "Sun"  : "일",
            "Mon"  : "월",
            "Tue"  : "화",
            "Wed"  : "수",
            "Thu"  : "목",
            "Fri"  : "금",
            "Sat"  : "토",

        // 语言名称（仅适配热门语言
            "Arabic": "아랍어",
            "Chinese": "중국어",
            "English": "영어",
            "French": "프랑스어",
            "German": "독일어",
            "Greek, Modern": "그리스어",
            "Italian": "이탈리아어",
            "Japanese": "일본어",
            "Korean": "한국어",
            "Latin": "라틴어",
            "Portuguese": "포르투갈어",
            "Russian": "러시아어",
            "Sichuan Yi, Nuosu": "이족어(노수)", // 存疑
            "Spanish, Castilian": "스페인어",
            "Thai": "태국어",
            "Tibetan": "티베트어",
            "Vietnamese": "베트남어",
            "Zhuang, Chuang": "좡어", // 存疑

        // Copilot 窗口
            // 顶部
            "All repositories": "모든 저장소",
            "Back": "뒤로",
            "Conversation options": "대화 옵션",
                "Enable custom instructions": "맞춤 지침 켜기",
                "Disable custom instructions": "맞춤 지침 끄기",
                "Personal instructions": "내 맞춤 지침",
                    "Set up Copilot to align with your workflows and preferences. These instructions will only impact your personal conversation.": "Copilot이 내 작업 방식과 취향에 맞게 답하도록 설정하세요. 이 지침은 내 대화에만 적용돼요.",
                    "Your instructions": "내 지침",
                        "Role": "역할",
                        "Communication": "말투",
                        "Code preferences": "코드 취향",
                    "characters": "글자",
                "Delete conversation": "대화 삭제",
                "View all conversations": "모든 대화 보기",
                    "There are no conversations at the moment.":"아직 대화가 없어요.",
                    "Start a new conversation":"새 대화 시작",
                    "Active conversations": "최근 대화",
                    "All conversations": "모든 대화",
                    // 删除
                        "Are you sure? This can’t be undone.": "정말 할까요? 되돌릴 수 없어요.",
            "Continue in immersive": "전체 화면으로 계속",
            "Close chat": "대화 닫기",

            "public": "공개",
            "repository": "저장소",

            "Ask Copilot": "Copilot에게 묻기",
                "Select a repository to get started. Ask questions about your codebase to get answers fast and learn your way around.": "시작하려면 저장소를 고르세요. 코드에 대해 물어보면 빠르게 답을 얻고 구조를 익힐 수 있어요.",
                "uses AI. Check for mistakes.": "AI가 답해요. 틀린 내용이 있는지 확인하세요.",
            "Search repositories to chat about": "대화할 저장소 검색",
            "Recent repositories": "최근 저장소",
            "General purpose chat": "일반 대화",

            "Loading Conversation": "대화 불러오는 중",
            "Chatting about code and programming": "코드와 프로그래밍 이야기 중",
            // 对话框
            "Ask about the repository:": "이 저장소에 대해 묻기:",
            "Ask about the tree comparison:": "비교 내용에 대해 묻기:",
            "How can I help you?": "무엇을 도와드릴까요?",
            "Attach": "첨부",
            "Attach files or symbols": "파일이나 코드 요소 첨부",
                "Fetching files, folders, and symbols…": "파일, 폴더, 코드 요소를 가져오는 중…",
            "Add an extension": "확장 기능 추가",
                //"Files and symbols…": "文件和符号…",
                "Files, folders, and symbols": "파일, 폴더, 코드 요소",
                    "First attach a repository": "먼저 저장소를 첨부하세요",
                    "Select files, folders, and symbols": "파일, 폴더, 코드 요소 고르기",
                    "Choose a repository to browse for files, folders, and symbols.": "파일, 폴더, 코드 요소를 살펴볼 저장소를 고르세요.",
                    //"Attach files and symbols": "附加文件和符号",
                        //"Choose which files and symbols you want to chat about. Use fewer references for more accurate responses.": "选择您想要讨论的文件和符号。使用较少的参考资料即可获得更准确的回复。",
                        "Choose what you want to chat about. Use fewer references for more accurate responses.": "무엇에 대해 대화할지 고르세요. 참고 자료가 적을수록 답이 정확해요.",
                        "Search files and symbols": "파일과 코드 요소 검색",
                        "Current attachments": "지금 첨부한 것",
                        "Symbols": "코드 요소",
                "Repository…": "저장소…",
                    "Attach a repository": "저장소 첨부",
                        "Search repositories": "저장소 검색",
                        "Fetching repositories…": "저장소를 가져오는 중…",
                "Repository": "저장소",
                "Repositories…": "저장소…",
                    "Select a repository": "저장소 고르기",
                    "Select repositories": "저장소 고르기",
                    "Items will be filtered as you type": "입력하는 대로 걸러져요",
                    "Select folders and files in": "폴더와 파일 고르기:",
                        "Choose repositories to chat about.": "대화할 저장소를 고르세요.",
                        "Choose a repository to chat about.": "대화할 저장소를 고르세요.",
                "Remove topic": "주제 빼기",
                "Add repositories, files, and spaces": "저장소, 파일, Space 추가",
                "Add files, and spaces": "파일, Space 추가",
                "Upload from computer": "내 컴퓨터에서 올리기",
                "Files and folders": "파일과 폴더",
                "Spaces…": "Spaces…",
                    "Select a space": "Space 고르기",
                    "Recent spaces": "최근 Space",
                    "Filter items": "항목 거르기",
                    "No spaces found": "Space가 없어요",
                    "You can create a new space to get started.": "새 Space를 만들어 시작하세요.",
                    "Create a new space": "새 Space 만들기",
                "Create your first space": "첫 Space 만들기",
                "Extensions…": "확장 기능…",
                "Extensions": "확장 기능",
                    "Chat with your favorite tools and services": "즐겨 쓰는 도구·서비스와 대화하기",
                    "Browse the marketplace to find extensions for the tools and services you rely on": "Marketplace에서 자주 쓰는 도구·서비스용 확장 기능을 찾아보세요",
                    "Browse marketplace": "Marketplace 둘러보기",
            "Add attachment": "첨부 추가",
            "Remove topic": "주제 빼기",
            "Convert to file": "파일로 바꾸기",
            "Remove": "빼기",
            "Attachments options": "첨부 옵션",
                "Remove attachments": "첨부 빼기",
            "Send now": "지금 보내기",
            "Stop response": "답변 멈추기",
            // 反馈
            "Rate your experience": "사용 경험 평가",
            "Give feedback on Issues": "문의·버그 게시판에 대한 의견 보내기",
                "Hate": "아주 싫어요",
                "Dislike": "싫어요",
                "Neutral": "보통",
                "Like": "좋아요",
                "Love": "아주 좋아요",
            "Message": "메시지",
                "Tell us what you liked or what could be better": "좋았던 점이나 아쉬운 점을 알려 주세요",
            "Please don't include sensitive, confidential, or personal data. Your feedback helps us improve our services in line with our": "민감한 정보, 비밀 정보, 개인정보는 넣지 마세요. 보내 주신 의견은 다음 정책에 따라 서비스 개선에 쓰여요:",
            "Privacy Policy": "개인정보 처리방침",
            "Cancel": "취소",
            "Send": "보내기",

            "View token usage": "토큰 사용량 보기",
                "Included credits": "기본 제공 크레딧",
                    "Learn more about Included credits": "기본 제공 크레딧 더 알아보기",
                    "AI credits included with your plan, reset monthly. Enable additional usage to continue with pay-as-you-go credits once you run out of your included usage.": "요금제에 들어 있는 AI 크레딧이에요. 매달 초기화돼요. 다 쓰면 추가 사용을 켜서 쓴 만큼 낼 수 있어요.",
                    "Included credits. AI credits included with your plan, reset monthly. Enable additional usage to continue with pay-as-you-go credits once you run out of your included usage.": "기본 제공 크레딧. 요금제에 들어 있는 AI 크레딧이에요. 매달 초기화돼요. 다 쓰면 추가 사용을 켜서 쓴 만큼 낼 수 있어요.",
                "Resets": "초기화:",
                "Refresh for latest usage": "새로고침해서 최신 사용량 보기",
            // 响应状态
                "Copilot is responding…": "Copilot이 답하는 중…",
                "creating plan": "계획 세우는 중",
                "getting data": "데이터 가져오는 중",
                "Using the GitHub API to search pull requests": "GitHub API로 수정 제안 검색 중",
                "Using the GitHub API to get latest release": "GitHub API로 최신 배포판 가져오는 중",
                    "Copilot used the": "Copilot이 사용한 것:",
                    "Issue API": "Issue API",
                    "tool": "도구",

            // 聊天内容 - 创建拉取请求
                "Are you sure?": "정말 할까요?",
                    "Are you sure you wish to execute the \"Create pull request with Copilot coding agent\" tool?": "\"Copilot 코딩 에이전트로 수정 제안 만들기\" 도구를 실행할까요?",
                    "Allow": "허용",
                    "Dismiss": "닫기",

                "accepted": "허용함",
                    "the action": "이 작업",

            // 引用
                "More reference options": "참조 옵션 더 보기",
                    "Attach to chat": "대화에 첨부",
                    "Raw": "원본",
                    "Show content": "내용 보기",
                        "above": "위",
                        "below": "아래",
                    "Reference details": "참조 정보",
                        "contributor": "참여자",
                        "contributors": "참여자",
                        "updated": "업데이트:",

            // 报错
                "Copilot was interrupted before it could finish this message.": "Copilot이 답을 끝내기 전에 멈췄어요.",

            "Please don’t include sensitive, confidential, or personal data. Your anonymous feedback helps us improve our services in line with our": "민감한 정보, 비밀 정보, 개인정보는 넣지 마세요. 익명으로 보내 주신 의견은 다음 정책에 따라 서비스 개선에 쓰여요:",
            "Privacy Policy": "개인정보 처리방침",
            "Send": "보내기",
            "Task": "작업",
            "Create task": "작업 만들기",
            "uses AI. Check for mistakes.": "AI가 답해요. 틀린 내용이 있는지 확인하세요.",

            "Copy code": "코드 복사",
            "Copied!": "복사했어요!",

            "Good response": "좋은 답변",
                "positive feedback submitted": "좋은 평가를 보냈어요",
            "Bad response": "아쉬운 답변",
            "Retry": "다시 시도",

            "Give additional feedback": "의견 더 보내기",
                "Would you like to participate in our research?": "연구에 참여해 주실래요?",
                "You will be compensated for your time": "참여한 시간에 대해 보상해 드려요",
                "Book a session": "일정 잡기",
                "No, thanks": "괜찮아요",

            "Chats": "대화",
            "No chats yet": "아직 대화가 없어요",
            "Ask Copilot anything on the right to start your first chat.": "오른쪽에서 Copilot에게 아무거나 물어보고 첫 대화를 시작하세요.",

            "Agent sessions": "에이전트 작업",
                "New agent session": "새 에이전트 작업",
                "No agents running": "실행 중인 에이전트가 없어요",
                "You can now ask Copilot to work on a task for you in the background, creating a pull request which you can review.": "이제 Copilot에게 일을 맡기면 뒤에서 작업하고, 검토할 수 있게 수정 제안을 올려요.",
                "Agent mode": "에이전트 모드",
                "Agents now support a broader set of functionality, like helping you create an implementation plan or conducting deep research on a codebase.": "이제 에이전트가 더 많은 일을 해요. 예를 들어 실행 계획을 세우거나 코드를 깊이 조사할 수 있어요.",
                "Learn more about Copilot cloud agent": "Copilot 클라우드 에이전트 더 알아보기",
                "Copilot cloud agent": "Copilot 클라우드 에이전트",
                "Got it": "알겠어요",

            "Explore the latest Copilot launches from Universe ’25": "Universe ’25에서 발표한 Copilot 새 기능 보기",
            "See what’s new": "새 소식 보기",
            "Explore GitHub’s latest tools shaping agentic software and developer choice.": "AI 에이전트 시대를 위한 GitHub의 최신 도구를 둘러보세요.",

            "Select a custom agent": "나만의 에이전트 고르기",
                "Create an agent": "에이전트 만들기",

            "Start task": "작업 시작",

            "Recent agent sessions": "최근 에이전트 작업",
            "Recent sessions": "최근 작업",
                "No sessions found. Create one by sending a prompt above.": "작업이 없어요. 위에 요청을 보내면 만들어져요.",

            // 空间
            "Duplicate": "복제",
            "Duplicate Space": "Space 복제",
            "Spaces are now available through the GitHub MCP in VSCode.": "이제 VSCode에서 GitHub MCP로 Spaces를 쓸 수 있어요.",
            "Spaces are available in VSCode! Get started using Spaces with the GitHub MCP server.": "VSCode에서 Spaces를 쓸 수 있어요! GitHub MCP 서버로 시작해 보세요.",
            "Install": "설치",
            "Spaces organize your files, pull requests, issues, and standards so Copilot can give more relevant help for your work.": "Spaces는 파일, 수정 제안, 문의·버그 글, 규칙을 모아 두어 Copilot이 더 알맞게 도와줄 수 있게 해요.",
            "Create space": "Space 만들기",
            "Search...": "검색…",
            "Shared with me":"나와 공유된 Space",
            "Start your first space": "첫 Space 시작하기",
            "Need help? Read the docs": "도움이 필요하세요? 문서를 읽어 보세요",
            "Generate code": "코드 만들기",
            "Produce code that follows your team's patterns.": "팀의 방식에 맞는 코드를 만들어요.",
            "Share knowledge": "지식 나누기",
            "Centralize docs so your team can quickly find answers.": "문서를 한곳에 모아 팀이 빨리 답을 찾게 해요.",
            "Plan projects": "프로젝트 계획",
            "Create requirements and issues your team can ship.": "팀이 실행할 요구 사항과 할 일을 만들어요.",
            "New Space": "새 Space",
            "Space name": "Space 이름",
            "Choose a name that describes your project or use case": "프로젝트나 쓰임새를 알 수 있는 이름을 고르세요",
            "Only you will be able to see this space.": "이 Space는 나만 볼 수 있어요.",
            "Create Space": "Space 만들기",
            "Install MCP": "MCP 설치",
            "Add a short description to explain this space's purpose (e.g., 'Frontend design system' or 'API docs hub').": "이 Space의 목적을 짧게 적어 주세요 (예: '화면 디자인 규칙', 'API 문서 모음').",
            "Add files": "파일 추가",
            "Define Copilot’s role, focus, and what to avoid in this space. Ex. “You are a [role]. Follow our [framework/patterns] to [type of task]. Avoid [practices or tools] unless specified”.": "이 Space에서 Copilot의 역할, 중점, 피할 것을 정하세요. 예: “너는 [역할]이야. 우리 [방식]을 따라 [작업]을 해. 따로 말하지 않으면 [피할 것]은 쓰지 마.”",
            "Sources": "자료",
            "Conversations": "대화",
            "Add sources": "자료 추가",
                "Add repository": "저장소 추가",
                "Add files from repository": "저장소에서 파일 추가",
                "Link files, pull requests, and issues": "파일, 수정 제안, 문의·버그 글 연결",
                "Local": "내 컴퓨터",
                "Upload a file": "파일 올리기",
                "Add text content": "글 추가",
            "Add sources to get started": "자료를 추가해서 시작하세요",
            "Provide files, docs, issues, or repositories so Copilot can give more relevant answers.": "파일, 문서, 문의·버그 글, 저장소를 넣으면 Copilot이 더 알맞게 답해요.",
            "Start a new conversation in this space by typing in the input box at the top.": "위쪽 입력창에 입력해서 이 Space에서 새 대화를 시작하세요.",
            "Space not found": "Space를 찾을 수 없어요",
            "This URL may be incorrect, you're signed out of your organization, or the Space may have been deleted.": "주소가 틀렸거나, 조직에서 로그아웃됐거나, Space가 삭제됐을 수 있어요.",
            "Manage session": "작업 관리",
            "View pull request": "수정 제안 보기",
            "View verbose logs": "자세한 기록 보기",
            "More actions": "작업 더 보기",
            "Copilot started work": "Copilot이 작업을 시작했어요",
            "Summary": "요약",
            "Copy head branch name to clipboard": "작업 갈래 이름을 클립보드에 복사",
            "Edit title": "제목 수정",
            "Dismiss banner": "알림 닫기",

        // React 版全局导航（原 reactGlobalNavLabels 并入公共词库，随普通文本节点翻译）
            "Repository navigation": "저장소 메뉴",
            "Wiki": "위키",
            "Security and quality": "보안·품질",
            "Releases": "배포판",
            "Models": "AI 모델",
            "Open quick search dialog, type / to search": "빠른 검색 창 열기, / 를 눌러 검색",
            "Quick search": "빠른 검색",
            "Search or jump to…": "검색하거나 바로 가기…",
            "Search or jump to": "검색하거나 바로 가기",
            "Search suggestions": "검색어 추천",
            "Clear search": "검색어 지우기",
            "Recent": "최근",
            "Breadcrumbs": "현재 위치",
            "Search code, repositories, users, issues, pull requests...": "코드, 저장소, 사용자, 문의·버그 글, 수정 제안 검색...",
            "Clear": "지우기",
            "Saved searches": "저장한 검색",
            "Use saved searches to filter your results more quickly": "검색을 저장해 두면 결과를 더 빨리 거를 수 있어요",
            "Create saved search": "검색 저장하기",
            "Provide feedback": "의견 보내기",
            "Submit feedback": "의견 보내기",
            "Name": "이름",
            "Query": "검색식",
            "0 suggestions.": "추천 0개.",
            "To see all available qualifiers, see our documentation.": "쓸 수 있는 검색 조건 전체는 도움말 문서를 보세요.",
            "Following": "팔로잉",
            "Activity": "활동",
            "Branches": "작업 갈래(브랜치)",
            "Tags": "버전 표시(태그)",
            "Open Copilot chat": "Copilot 대화 열기",
            "Chat with Copilot, Start a new Copilot thread": "Copilot과 대화, Copilot과 새 대화 시작",
            "Billing": "결제",
            "Copilot": "Copilot",
            "User navigation": "내 계정 메뉴",
            "Products selector": "제품 고르기",
            "Products selector navigation": "제품 고르기 메뉴",
            "Git LFS": "Git LFS",
            "Sandbox": "샌드박스",
            "Spark": "Spark",
            "Breadcrumb": "현재 위치",
            "Sponsors dashboard navigation": "후원 대시보드 메뉴",
            "Sponsors Navigation": "후원 메뉴",

    },
    "regexp": [ // 正则翻译
        // React 新版搜索弹层
        [/Jump to (.+), repository/, "$1 저장소로 바로 가기"],

        [/^Settings: ([^\s/]+\/[^\s/]+)$/, "설정: $1"],
        [/^([\d,]+) repositor(?:y|ies) found$/, "저장소 $1개를 찾았어요"],
        [/^(\d+) characters? remaining$/, "$1자 더 쓸 수 있어요"],
        // Copilot 窗口
        [/Chatting about ([^ ]+)/, "$1에 대한 대화"],
        [/Chatting with (\d+) attachments?/, "첨부 $1개와 대화 중"],
        //[/Public code references from 4 repositories/, ""],
        [/Public code references from (\d+) repositor(y|ies)/, "공개 코드, $1개 저장소에서 참조"],
        [/(\d+) references?/, "참조 $1개"],
        [/(\d+) lines? \((\d+) loc\) ·/, "$1줄 (빈 줄 뺀 코드 $2줄) ·"],  // loc = 代码行（line of code）= 行数 - 空行数（lines - blank lines）
        [/Using the GitHub API to search for issues assigned to user ([^ ]+)/, "GitHub API로 $1 님이 담당한 글 검색 중"],
        [/Chatting with (\d+) attachments?/, "첨부 $1개"],
        [/Choose items from ([^ ]+) to chat about. Use fewer references for more accurate responses./, "$1에서 대화할 항목을 고르세요. 참고 자료가 적을수록 답이 정확해요."],
        [/Choose files, folders, and symbols from ([^ ]+) to chat about. Use fewer references for more accurate responses./, "$1에서 대화할 파일, 폴더, 코드 요소를 고르세요. 참고 자료가 적을수록 답이 정확해요."],
        [/Delete conversation: \"(.+)\"/, "대화 삭제: “$1”"],
        // 智能体
        [/Branch: (.+)/, "작업 갈래: $1"],
        [/Agent: (.+)/, "에이전트: $1"],
        [/Resets on /, "초기화:"],
        [/^AI credits$/, "AI 크레딧"],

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
                "Updated "   : "업데이트: ",
                "Commits on ": "저장 날짜: ",
                "Joined on " : "가입: ",
                //"Submitted ": "提交于 ", // 教育
            };
            var weekKey = {
                "Sun"  : "일",
                "Mon"  : "월",
                "Tue"  : "화",
                "Wed"  : "수",
                "Thu"  : "목",
                "Fri"  : "금",
                "Sat"  : "토"
            };
            var monthKey = {
                "Jan": "1월",
                "Feb": "2월",
                "Mar": "3월",
                "Apr": "4월",
                "May": "5월",
                "Jun": "6월",
                "Jul": "7월",
                "Aug": "8월",
                "Sep": "9월",
                "Oct": "10월",
                "Nov": "11월",
                "Dec": "12월"
            };

            // 处理日期
            var date = date1 ? date1 : date2;
            var formattedDate = (year ? year + '년 ' : '') + monthKey[month.substring(0, 3)] + (date ? ' ' + date + '일' : '');

            // 处理星期
            var formattedWeek = week ? ' (' + weekKey[week.substring(0, 3)] + ')' : '';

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
                return '지금';
            }
            if (all === 'just now') {
                return '방금';
            }
            if (all === 'last month') {
                return '지난달';
            }
            if (all === 'yesterday') {
                return '어제';
            }
            // 无 ago 或 in 的时长只匹配整个文本，避免误译 a second monitor 等短语。
            if (!suffix && prefix !== 'in' && all !== text) {
                return all;
            }
            if (count[0] === 'a') {
                count = '1';
            } // a, an 修改为 1

            var unitKey = {second: '초', minute: '분', hour: '시간', day: '일', month: '개월', year: '년'};

            if (suffix) {
                return (prefix === 'about' || prefix === 'almost' ? '약 ' : '') + count + unitKey[unit] + (prefix === 'over' ? ' 넘게 전' : ' 전');
            } else {
                return count + unitKey[unit] + (prefix === 'in' ? ' 후' : ' 전');
            }
        }],
        /**
         * 匹配时间格式 2
         *
         * in 5m 20s
         */
        [/^(?:(in) |)(?:(\d+)m |)(\d+)s/,function (all, prefix, minute, second) {
            all = minute ? minute + '분 ' + second + '초' : second + '초';
            return (prefix ? all + ' 후' : all);
        }],

        // 其他翻译
        [/to enable two-factor authentication as an additional security measure. Your activity on GitHub includes you in this requirement. You will need to enable two-factor authentication on your account before ?(.+?), or be restricted from account actions./, "추가 보안을 위해 2단계 인증을 켜야 해요. GitHub에서의 활동 때문에 이 요구 대상이 됐어요. $1 전까지 계정에 2단계 인증을 켜지 않으면 계정 사용이 제한돼요."],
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
                "Sun"  : "일",
                "Mon"  : "월",
                "Tue"  : "화",
                "Wed"  : "수",
                "Thu"  : "목",
                "Fri"  : "금",
                "Sat"  : "토",
            };
            var monthKey = {
                "Jan": "1월",
                "Feb": "2월",
                "Mar": "3월",
                "Apr": "4월",
                "May": "5월",
                "Jun": "6월",
                "Jul": "7월",
                "Aug": "8월",
                "Sep": "9월",
                "Oct": "10월",
                "Nov": "11월",
                "Dec": "12월"
            };
            var date = date1 ? date1 : date2;
            var year = year1 ? year1 : year2;
            return (year ? year + '년 ' : '') + monthKey[month.substring(0, 3)] + (date ? ' ' + date + '일' : '') + (week ? ' (' + weekKey[week.substring(0, 3)] + ')' : '');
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
                return '지금';
            }
            if (all === 'just now') {
                return '방금';
            }
            if (all === 'last year') {
                return '지난 1년';
            }
            if (all === 'last month') {
                return '지난달';
            }
            if (all === 'last week') {
                return '지난주';
            }
            if (all === 'yesterday') {
                return '어제';
            }
            if (count[0] === 'a') {
                count = '1';
            } // a, an 修改为 1

            unit = unit.replace(/s$/, '');
            var unitKey = {second: '초', minute: '분', hour: '시간', day: '일', month: '개월', year: '년', week: '주'};

            if (suffix) {
                return (prefix === 'about' || prefix === 'almost' ? '약 ' : '') + count + unitKey[unit] + (prefix === 'over' ? ' 넘게 전' : ' 전');
            } else {
                return count + unitKey[unit] + (prefix === 'in' ? ' 후' : ' 전');
            }
        }],
        [/(\d+)(y|h|d|w|m)/, function (all, count, suffix) {
            var suffixKey = {y: '년', h: '시간', d: '일', w: '주', m: '개월'};

            return count + suffixKey[suffix] + ' 전';
        }],
    ],
    "title": {
        "static": {
            "GitHub · Where software is built": "GitHub · 소프트웨어가 만들어지는 곳",
            "Page not found · GitHub": "페이지를 찾을 수 없어요 · GitHub",
        },
        "regexp": [],
    },
}));

defineI18nPage(I18N["ko"], "dashboard", () => ({ // [한국어판] 대시보드 (로그인 후 github.com 첫 화면)
    "static": { // 静态翻译
        // 시작 화면 고정 안내
            "Pin your homepage": "시작 화면 고르기",
            "Choose whether github.com opens to Home or Feed. Select the pin next to either one.": "github.com을 열면 '홈'과 '새 소식' 중 어느 화면이 먼저 나올지 고르세요. 원하는 쪽 옆의 압정을 누르면 돼요.",
            "Make Home your homepage": "홈을 시작 화면으로",
            "Make Feed your homepage": "새 소식을 시작 화면으로",
            "Dismiss alert": "알림 닫기",
            "Dashboard menu": "대시보드 메뉴",
            "Dashboard preview options": "대시보드 미리보기 설정",

        // Copilot 입력 칸
            "Ask anything. Type @ to attach references": "무엇이든 물어보세요. @를 입력하면 참고 자료를 붙일 수 있어요",
            "Interactive": "대화형",
            "Mode": "방식",
            "Model": "AI 모델",
            "Send message": "보내기",
            "Send a message": "보내기",
            "Chat (Personal)": "대화 (개인)",
            "Cloud": "클라우드",

        // 수정 제안·문의·버그 목록
            "View all": "모두 보기",
            "Pull request options": "수정 제안 목록 설정",
            "Issue options": "문의·버그 목록 설정",
            "No pull requests found, try a different filter.": "수정 제안이 없어요. 다른 조건으로 걸러 보세요.",
            "No issues found, try a different filter.": "문의·버그 글이 없어요. 다른 조건으로 걸러 보세요.",

        // 오른쪽 GitHub 새 소식 (글 제목은 영어 그대로 둠)
            "Latest from our changelog": "GitHub 최근 바뀐 점",
            "View changelog": "바뀐 점 모두 보기",

        // 그 밖에
            "More actions, you have unread notifications": "더 보기, 읽지 않은 알림이 있어요",
            "You signed out in another tab or window.": "다른 탭이나 창에서 로그아웃했어요.",
            "You switched accounts on another tab or window.": "다른 탭이나 창에서 계정을 바꿨어요.",
            "Dismiss error": "오류 닫기",
    },
    "regexp": [ // 正则翻译
        [/^Good morning, (.+)!$/, "좋은 아침이에요, $1 님!"],
        [/^Good afternoon, (.+)!$/, "좋은 오후예요, $1 님!"],
        [/^Good evening, (.+)!$/, "좋은 저녁이에요, $1 님!"],
        [/^Personal \((.+)\)$/, "개인 ($1)"],
        [/^Environment: Cloud$/, "실행 환경: 클라우드"],
        [/^Model: (.+)$/, "AI 모델: $1"],
        [/^Mode: Chat \(Personal\)$/, "방식: 대화 (개인)"],
        [/^Select CLI agent mode, current: Interactive$/, "CLI 에이전트 방식 고르기, 지금: 대화형"],
    ],
}));

defineI18nPage(I18N["ko"], "orgs-public", () => ({ // 组织公共部分
    "static": { // 静态翻译
        "Because of that, your organization is hidden from the public. If you believe this is a mistake,": "그래서 내 조직이 다른 사람에게 숨겨졌어요. 잘못된 것 같다면,",
        "contact support": "고객 지원에 문의해서",
        "to have your organization’s status reviewed.": "조직 상태를 다시 검토받으세요.",
    },
    "regexp": [ // 正则翻译
        [/Invite someone to/, "조직에 사람 초대:"],
        [/New team in/, "조직에 새 팀:"],
        [/New repository in/, "조직에 새 저장소:"],
        [/The (.+) organization has been flagged\./, "$1 조직이 신고 표시됐어요."],
        [/This organization was marked as archived by an administrator on (.+). It is no longer maintained./, (match, p1) => {
            const dateRegExp = I18N["ko"]["public"]["time-regexp"];
            const translatedDate = dateRegExp.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), p1);
            return `관리자가 ${translatedDate}에 이 조직을 보관 처리했어요. 더 이상 관리하지 않아요.`;
        }],
        [/You are now a member of ([^ ]+)!/, "이제 $1의 회원이에요!"],
    ],
}));

defineI18nPage(I18N["ko"], "page-profile-public", () => ({ // 个人首页（含组织）
    "static": { // 静态翻译
        // 左侧用户信息栏
            "Change your avatar": "프로필 사진 바꾸기",
            "they/them": "they/them",
            "she/her": "she/her",
            "he/him": "he/him",
            "You have blocked this user": "이 사용자를 차단했어요",
            "Follow": "팔로우",
            "Sponsor": "후원하기",
            "follower": "팔로워",
            "followers": "팔로워",
            "following": "팔로잉",
            "Followed by": "함께 아는 팔로워:",
            "Joined": "가입:",
            "Achievements": "업적",
            "Highlights": "주요 이력",
                "Label: Pro": "표시: Pro",
            "Developer Program Member": "개발자 프로그램 회원",
            "security advisory credits": "개 보안 제보 기여",
            "security advisory credit": "개 보안 제보 기여",
            "Organizations": "조직",
            "Block or Report user": "차단 또는 신고",
            "Unblock or report user": "차단 해제 또는 신고",
            "- same time": "- 같은 시간대",

            // 编辑个人资料
                "Edit profile": "프로필 수정",
                "Name": "이름",
                "Display": "표시",
                    "badge.": "배지.",
                "Bio": "자기소개",
                "Add a bio": "자기소개 쓰기",
                    "You can": "여기서",
                    "@mention": "@이름",
                    "other users and organizations to link to them.": "으로 다른 사용자나 조직을 연결할 수 있어요.",
                "Pronouns": "호칭",
                    "Don't specify": "밝히지 않음",
                    "they/them": "they/them",
                    "she/her": "she/her",
                    "he/him": "he/him",
                    "Custom": "직접 입력",
                "Company": "회사",
                "Location": "지역",
                "Display current local time": "지금 내 지역 시간 보여 주기",
                "same time": "같은 시간대",
                "Website": "웹사이트",
                "Social accounts": "소셜 계정",
                "Link to social profile": "소셜 프로필 링크",
                "Link to social profile 1": "소셜 프로필 링크 1",
                "Link to social profile 2": "소셜 프로필 링크 2",
                "Link to social profile 3": "소셜 프로필 링크 3",
                "Link to social profile 4": "소셜 프로필 링크 4",

            // 成就浮动界面
                // 北极代码库贡献者
                    "Arctic Code Vault Contributor": "북극 코드 보관소 기여자",
                        "History": "이력",
                        "100% unlocked": "100% 달성",
                        "· Unlocked": "· 달성:",
                        "these repositories, and more, were archived": "이 저장소들 외 여러 저장소가 보관됐어요",
                // YOLO
                    "You want it? You merge it.": "원하면 직접 합치세요.",
                    "inaccessible": "접근 불가",
                    "Merged without a review": "검토 없이 반영됨",
                // Pull Shark
                    "Bronze unlocked": "동메달 달성",
                    "Bronze and Silver unlocked": "동메달·은메달 달성",
                    "· First unlocked": "· 처음 달성:",
                    "2nd pull request merged": "수정 제안 2개 반영됨",
                    "16th pull request merged": "수정 제안 16개 반영됨",
                    "128th pull request merged": "수정 제안 128개 반영됨",
                    "1024th pull request merged": "수정 제안 1024개 반영됨",
                // Starstruck
                    "⭐️ 16 stars": "⭐️ 별 16개",
                    "⭐️ 128 stars": "⭐️ 별 128개",
                    "⭐️ 512 stars": "⭐️ 별 512개",
                    "⭐️ 4096 stars": "⭐️ 별 4096개",
                // Pair Extraordinaire
                    "Unlocked": "달성:",
                    "Coauthored with": "함께 작성한 사람:",
                    "Coauthored with an unknown user": "모르는 사용자와 함께 작성",
                // Quickdraw
                    "Gitty up!": "서둘러요!",
                    "Closed within 5 minutes of opening": "연 지 5분 안에 닫음",
                // Galaxy Brain
                    "2nd accepted answer": "답변 2개 채택됨",
                    "8th accepted answer": "답변 8개 채택됨",
                    "16th accepted answer": "답변 16개 채택됨",
                    "32nd accepted answer": "답변 32개 채택됨",
                // Public Sponsor
                    "1st sponsorship": "첫 후원",
                // Mars 2020 Contributor
                    "Mars 2020 Helicopter Mission": "2020 화성 헬리콥터 임무",
                    "this repository was included": "이 저장소가 포함됐어요",

                // ?tab=achievements
                "Earned achievements": "받은 업적",
                    "Hide from profile": "프로필에서 숨기기",
                    "Hidden from your profile.": "프로필에서 숨겼어요.",
                    "Show on profile": "프로필에 보이기",
                    "Copy share link": "공유 링크 복사",
                    "Preview on Twitter": "Twitter에서 미리보기",

                    // 顶部提醒
                        // [/The (.+) achievement will now be hidden from your profile./, "现在，将从您的个人资料中隐藏 “$1” 成就。"],
                        // [/The (.+) achievement will now be shown in your profile./, "现在，将在您的个人资料中显示 “$1” 成就。"],

                "Send feedback": "의견 보내기",

            // 拉黑 & 举报用户对话框
                // [/Block or report ([^ ]+)/, "拉黑或举报 $1"],
                "Block user": "사용자 차단",
                "Prevent this user from interacting with your repositories and sending you notifications. Learn more about": "이 사용자가 내 저장소에 참여하거나 나에게 알림을 보내지 못하게 해요. 더 알아보기:",
                "blocking users": "사용자 차단",

                "Add an optional note:": "메모(선택):",
                    "Please don't include any personal information such as legal names or email addresses. Maximum 100 characters, markdown supported. This note will be visible to only you.": "실명이나 이메일 같은 개인정보는 넣지 마세요. 최대 100자, Markdown을 쓸 수 있어요. 이 메모는 나만 볼 수 있어요.",

                "Unblock user": "차단 해제",
                "Allow this user to interact with your repositories and send you notifications. Learn more about": "이 사용자가 다시 내 저장소에 참여하고 나에게 알림을 보낼 수 있게 해요. 더 알아보기:",

                "Report abuse": "신고하기",
                    "Contact GitHub support about this user’s behavior. Learn more about": "이 사용자의 행동을 GitHub 고객 지원에 알려요. 더 알아보기:",
                    "reporting abuse": "신고하기",

        // 仓库
            "Forked from": "원본:",
            "Updated": "업데이트:",

            // 许可证
                "GNU General Public License v3.0": "GNU General Public License v3.0",
                "GPL-3.0 License": "GPL-3.0 라이선스",
                "AGPL-3.0 License": "AGPL-3.0 라이선스",
                "LGPL-3.0 License": "LGPL-3.0 라이선스",
                "MIT License": "MIT 라이선스",
                "Apache License 2.0": "Apache 2.0 라이선스",
                "OFL-1.1 License": "OFL-1.1 라이선스",
                "0BSD License": "0BSD 라이선스",
                "BSD-3-Clause License": "BSD-3-Clause 라이선스",
                "BSD 3-Clause \"New\" or \"Revised\" License": "BSD-3-Clause 라이선스",
                "CC0-1.0 License": "CC0-1.0 라이선스",
                "WTFPL License": "WTFPL 라이선스",
                "Other": "기타",
                "Unknown": "알 수 없음",

        // 标签栏
            "Sponsoring": "후원 중",
    },
    "regexp": [ // 正则翻译
        [/(\d+) discussions? answered/, "토론 $1개에 답변함"], // 高光时刻
        [/Block or report ([^ ]+)/, "$1 차단 또는 신고"],
        [/contributed code to several repositories in the/, "여러 저장소에 코드를 보탰어요:"],
        [/(\d+) GitHub Archive Program/, "$1 GitHub Archive Program"], // 成就浮动款
        [/opened pull requests that have been merged./, "올린 수정 제안이 반영됐어요."], // Pull Shark
        [/created a repository that has many stars./, "별을 많이 받은 저장소를 만들었어요."], // Starstruck
        [/coauthored commits on merged pull requests./, "반영된 수정 제안에 공동 작성자로 참여했어요."], // Pair Extraordinaire
        [/answered discussions./, "토론에 답변했어요."], // Galaxy Brain
        [/(\@[^ ]+) (?:is sponsoring|has sponsored) (\d+) organizations? or users?./, "$1 님이 조직 또는 사용자 $2곳을 후원했어요."], // Public Sponsor
        [/contributed code to (\d+) repositor(y|ies) used in the/, "$1개 저장소에 코드를 보탰고, 다음에 쓰였어요:"], // Mars 2020 Helicopter Mission.
        [/The (.+) achievement will now be hidden from your profile./, "이제 프로필에서 “$1” 업적이 숨겨져요."],
        [/The (.+) achievement will now be shown in your profile./, "이제 프로필에 “$1” 업적이 보여요."],
        [/^(\d+) repositor(y|ies)/, "저장소 $1개"],
        [/(\d+) members?/, "회원 $1명"],
        [/and (\d+) more/, "외 $1명"],
        [/- (\d+)h (ahead|behind)/, function(all, num, compare){
            var compareKey = {ahead: '빠름', behind: '느림'};

            return '- ' + num + '시간 ' + compareKey[compare];
        }],
    ],
    "title": {
        "static": {
            "Your Followers": "내 팔로워",
            "Who You’re Following": "내가 팔로우하는 사람",
        },
        "regexp": [
            [/Your Achievements/, "내 업적"],
            [/Followers/, "팔로워"],
            [/Following/, "팔로잉"],
        ],
    },
}));
defineI18nAlias(I18N["ko"], "page-profile/achievements", "page-profile-public"); // ?tab=achievements
defineI18nAlias(I18N["ko"], "page-profile/followers", "page-profile-public"); // ?tab=followers
defineI18nAlias(I18N["ko"], "page-profile/following", "page-profile-public"); // ?tab=following

defineI18nPage(I18N["ko"], "page-profile", () => ({ // 个人首页
    "static": { // 静态翻译
        ...I18N["ko"]["page-profile-public"]["static"],

        // 概述标签卡 即主页 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Customize your pins": "고정 항목 바꾸기",
            // 设置置顶项目对话框
            "Edit pinned items": "고정 항목 수정",
            "Select up to six public repositories or gists you'd like to show to anyone.": "모두에게 보여 줄 공개 저장소나 Gist를 6개까지 고르세요.",
            "Select up to six public repositories you'd like to show.": "보여 줄 공개 저장소를 6개까지 고르세요.", // 组织页
            "Filter repositories and gists": "저장소와 Gist 거르기",
            "Repositories": "저장소",
            "Gists": "Gist",
            "Filter repositories": "저장소 거르기", // 组织页
            "Show:": "보기:",
            "Save pins": "고정 항목 저장",

            "Drag to reorder": "끌어서 순서 바꾸기",

            // 顶部提醒
            "You unlocked new Achievements with private contributions! Show them off by including private contributions in your Profile in": "비공개 활동으로 새 업적을 얻었어요! 자랑하려면 프로필에 비공개 활동도 보이게 하세요:",
            "You unlocked new Achievements! Show them off by including achievements and private contributions in your Profile in": "새 업적을 얻었어요! 자랑하려면 프로필에 업적과 비공개 활동이 보이게 하세요:",
            "Your pins have been updated. Drag and drop to reorder them.": "고정 항목을 바꿨어요. 끌어서 순서를 바꿀 수 있어요.",
            "Your popular repositories will now be shown instead of your pins.": "이제 고정 항목 대신 인기 저장소가 보여요.",

            "Only you can see your full profile.": "전체 프로필은 나만 볼 수 있어요.",
                "You have marked your profile as private, which limits what activity other people can see.": "프로필을 비공개로 해 두어서 다른 사람에게 보이는 활동이 제한돼요.",
                "Update profile settings": "프로필 설정 바꾸기",
            "View what others see": "남에게 보이는 모습 보기",
            "View full profile": "전체 프로필 보기",

            "Your pins have been updated.": "고정 항목을 바꿨어요.",
            // 拖拽排序提醒
            "Order updated.": "순서를 바꿨어요.",

            "Pinned": "고정됨",
            "Top repositories": "주요 저장소",
            "Popular repositories": "인기 저장소",
            "You don't have any public repositories yet.": "아직 공개 저장소가 없어요.",

            "Learn how we count contributions": "활동을 세는 방법 알아보기",
            "Contribution settings": "활동 기록 설정",

            // 复刻仓库特有
            "Forked from": "원본:",
            // 贡献设置下拉菜单
            "Private contributions": "비공개 활동",
            "Turning on private contributions will show anonymized private activity on your profile.": "비공개 활동을 켜면 프로필에 이름을 가린 비공개 활동이 보여요.",
            "Visitors will now see your public and anonymized private contributions.": "이제 방문자에게 공개 활동과 이름을 가린 비공개 활동이 보여요.",
            "Turning off private contributions will show only public activity on your profile.": "비공개 활동을 끄면 프로필에 공개 활동만 보여요.",
            "Visitors will now see only your public contributions.": "이제 방문자에게 공개 활동만 보여요.",
            "Activity overview": "활동 요약",
            "Turning off the activity overview will hide the section on your profile.": "활동 요약을 끄면 프로필에서 이 부분이 숨겨져요.",
            "The 'Activity overview' section will no longer appear on your profile.": "이제 프로필에 '활동 요약'이 보이지 않아요.",
            "Turning on the activity overview will show an overview of your activity across organizations and repositories.": "활동 요약을 켜면 여러 조직과 저장소에서 한 활동을 한눈에 보여 줘요.",
            "Others will now see 'Activity overview' when they view your profile.": "이제 다른 사람이 내 프로필에서 '활동 요약'을 볼 수 있어요.",

            "Contribution activity": "활동 기록",
                "Year:": "연도:", // 小屏模式

            "Search by name": "이름으로 검색",
            "Contributed to": "기여한 곳:",
            "Activity in": "활동한 곳:",
            "No activity overview available.": "활동 요약이 없어요.",

            "open": "열림",
            "closed": "닫힘",
            "merged": "반영됨",
            "pull request": "수정 제안",

            "commits": "번 저장",
            "comments": "개 댓글",
            "Commits": "저장 기록",
            "Code review": "코드 검토",
            "Built by": "만든 사람:",

            "Created their first repository": "첫 저장소를 만들었어요",
            "Created an issue in": "글을 썼어요:",
            "a private repository": "비공개 저장소",
            "Created a pull request in": "수정 제안을 올렸어요:",
                "lines changed": "줄 바뀜",
            "First repository": "첫 저장소",
            "First pull request": "첫 수정 제안",
            "First issue": "첫 문의·버그 글",
            "Opened their first issue on GitHub in": "GitHub에 처음 문의·버그 글을 올린 곳:",
            "Opened their first pull request on GitHub in": "GitHub에 처음 수정 제안을 올린 곳:",
            "Opened their first pull request on GitHub in a private repository": "비공개 저장소에 처음 수정 제안을 올렸어요",
            "Joined GitHub": "GitHub 가입",
            "Joined the": "가입:",
            "organization": "조직",
            "Show more activity": "활동 더 보기",

            "Seeing something unexpected? Take a look at the": "예상과 다른 게 보이나요? 다음 문서를 보세요:",
            "GitHub profile guide": "GitHub 프로필 안내",

    },
    "regexp": [ // 正则翻译
        [/(\d+) discussions? answered/, "토론 $1개에 답변함"], // 高光时刻
        [/Block or report ([^ ]+)/, "$1 차단 또는 신고"],
        [/(\d+) GitHub Archive Program/, "$1 GitHub Archive Program"], // 成就浮动款
        [/(\d+) remaining/, "$1개 남음"], // 置顶项目 剩余
        [/([^ ]+) doesn('|’)t have any public repositories yet./, "$1 님은 아직 공개 저장소가 없어요."],
        [/([\d,]+) contributions? in the last year in ([^ ]+)/, "지난 1년 동안 $2에서 활동 $1회"],
        [/([\d,]+) contributions? in the last year/, "지난 1년 동안 활동 $1회"],
        [/([\d,]+) contributions? in (\d+) in ([^ ]+)/, "$2년 $3에서 활동 $1회"],
        [/([\d,]+) contributions? in (\d+)/, "$2년 활동 $1회"],
        [/(\d+) contributions? in private repositor(y|ies)/, "비공개 저장소 활동 $1회"],
        [/Only people who can see (.+) can see this contribution/, "$1을(를) 볼 수 있는 사람만 이 활동을 볼 수 있어요"],
        [/(\d+|No) contribution(?:s)? on (.+)(?:st|nd|rd|th)./, (match, number, p1) => {
            const dateRegExp = I18N["ko"]["public"]["time-regexp"];
            const translatedDate = dateRegExp.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), p1);
            //return optKey[opt] + `${translatedDate}`;
            return number === 'No' ? `${translatedDate}, 활동 없음` : `${translatedDate}, 활동 ` + number + `회`;
        }],// 贡献日历
        //[/A graph representing ([^ ]+)'s contributions from ( .+) to ( .+)./, "$1 从 $2 到 $3 的贡献图。"],
        [/and (\d+) other repositor(y|ies)/, "외 저장소 $1개"], // 活动概览
        // 贡献信息
        [/Created ([\d,]+) commits? in (\d+) repositor(y|ies)/, "저장소 $2개에 $1번 저장했어요"],
        [/Created (\d+) (other)? repositor(y|ies)/, "저장소 $1개를 만들었어요"],
        [/Opened (\d+) pull requests? in (\d+) repositor(y|ies)/, "저장소 $2개에 수정 제안 $1개를 올렸어요"],
        [/Opened (\d+) other pull requests? in (\d+) repositor(y|ies)/, "다른 저장소 $2개에 수정 제안 $1개를 올렸어요"],
        [/Opened (\d+) issues? in (\d+) repositor(y|ies)/, "저장소 $2개에 글 $1개를 썼어요"],
        [/Opened (\d+) other issues? in (\d+) repositor(y|ies)/, "다른 저장소 $2개에 글 $1개를 썼어요"],
        [/Reviewed (\d+) pull requests? in (\d+) repositor(y|ies)/, "저장소 $2개에서 수정 제안 $1개를 검토했어요"],
        [/Answered (\d+) discussions? in (\d+) repositor(y|ies)/, "저장소 $2개에서 토론 $1개에 답변했어요"],
        [/Started (\d+) discussions? in (\d+) repositor(y|ies)/, "저장소 $2개에서 토론 $1개를 시작했어요"],
        [/(\d+) commits?/, "저장 $1번"],
        [/(\d+) pull requests?/, "수정 제안 $1개"],
        [/that received (\d+) comments?/  , "댓글 $1개를 받음"],
        [/(\d+) of (\d+) tasks?/, "할 일 $2개 중 $1개"],
        [/(\d+) comments?/, "댓글 $1개"],
        [/(\d+) tasks? done/, "할 일 $1개 완료"],
        [/([^ ]+) doesn't have any projects yet./, "$1 님은 아직 할 일 보드가 없어요."],
        [/([^ ]+) has no activity yet for this period./, "$1 님은 이 기간에 아직 활동이 없어요."],
        [/([^ ]+) had no activity during this period./, "$1 님은 이 기간에 활동이 없었어요."],
        [/Contribution activity in ([^ ]+)/, "$1에서 한 활동"],
        [/([^ ]+) had no activity in ([^ ]+) during this period./, "$1 님은 이 기간에 $2에서 활동이 없었어요."],
        [/([^ ]+) has no activity in ([^ ]+) yet for this period./, "$1 님은 이 기간에 아직 $2에서 활동이 없어요."],
        [/@([^ ]+)'s activity is private/, "$1 님의 활동은 비공개예요"],
        [/Created (\d+\+?) repositor(y|ies)/, "저장소 $1개를 만들었어요"],
        [/(\d+) repositor(y|ies)/, "저장소 $1개"],
        [/(\d+) members?/, "회원 $1명"], // 组织 浮动信息卡
        [/(\d+) tasks?/, "할 일 $1개"], // 带任务议题
        [/and (\d+) more/, "외 $1명"],
        [/- (\d+)h (ahead|behind)/, function(all, num, compare){
            var compareKey = {ahead: '빠름', behind: '느림'};

            return '- ' + num + '시간 ' + compareKey[compare];
        }],
        [/(?:on )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)/, function(all, m, d){
            var mKey = {
                "Jan": "1월",
                "Feb": "2월",
                "Mar": "3월",
                "Apr": "4월",
                "May": "5월",
                "Jun": "6월",
                "Jul": "7월",
                "Aug": "8월",
                "Sep": "9월",
                "Oct": "10월",
                "Nov": "11월",
                "Dec": "12월",
            };

            return mKey[m] + ' ' + d + '일';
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
        [/answered discussions./, "토론에 답변했어요."], // Galaxy Brain
        [/opened pull requests that have been merged./, "올린 수정 제안이 반영됐어요."], // Pull Shark
        [/created a repository that has many stars./, "별을 많이 받은 저장소를 만들었어요."], // Starstruck
        [/coauthored commits on merged pull requests./, "반영된 수정 제안에 공동 작성자로 참여했어요."], // Pair Extraordinaire
        [/(\@[^ ]+) contributed code to several repositories in the/, "$1 님이 여러 저장소에 코드를 보탰어요:"], // 北极代码库贡献者
    ],
}));
defineI18nAlias(I18N["ko"], "page-profile/overview", "page-profile");

defineI18nPage(I18N["ko"], "page-profile/repositories", () => ({ // 个人首页 - 仓库标签卡
    "static": { // 静态翻译
        ...I18N["ko"]["page-profile-public"]["static"],

        // 仓库标签卡 ?tab=repositories >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

            // 顶部提醒
                // [/Your repository \"([^ ]+)\" was successfully deleted./, "您的仓库 “$1” 已成功删除。"],

            // "Search repositories…": "搜索这些查库…",
            // "Search starred repositories…": "搜索星标仓库…",

            // 搜索, 筛选 & 排序工具栏
            "Find a repository…": "저장소 찾기…",
            // "Type": "类型", // 与全局冲突 使用 Selector 规则翻译
                // 下拉菜单
                "Select type": "종류 고르기",
                "All": "전체",
                "Public": "공개",
                "Private": "비공개",
                "Sources": "원본",
                "Forks": "복사본(Fork)",
                "Archived": "보관됨(수정 중단)",
                "Can be sponsored": "후원 가능",
                "Mirrors": "미러(복제본)",
                "Templates": "템플릿(틀)",
            "Language": "프로그래밍 언어",
                // 下拉菜单
                "Select language": "언어 고르기",
                "All languages": "모든 언어",
            "Sort": "정렬",
                // 下拉菜单
                "Select order": "정렬 고르기",
                "Last updated": "최근 업데이트",
                // "Name": "仓库名",
                // "Recently starred": "最近星标",
                // "Recently active": "最近活跃",
                // "Most stars": "最多星标",
                // "Unstar": "取消星标",
            "New": "새로 만들기",

            // 筛选结果
            "result for": "개 결과:",
            "results for": "개 결과:",
                "Contributed by me": "내가 기여한 것", // 在 orgs/<org name>/repositories 页
                "Admin access": "관리자 권한", // 在 orgs/<org name>/repositories 页
                "public": "공개",
                "private": "비공개",
                "source": "원본",
                "forked": "복사본",
                "archived": "보관됨(수정 중단)",
                "sponsorable": "후원 가능",
                "mirror": "미러",
                "template": "템플릿(틀)",
            "repositories matching": "저장소 검색어:",
            "result for repositories matching": "개 결과, 저장소 검색어:",
            "results for repositories matching": "개 결과, 저장소 검색어:",
            "repositories sorted by": "저장소, 정렬:",
            "written in": ", 언어:",
            "results for repositories written in": "개 결과, 저장소 언어:",
            "star matching": "개 별 준 저장소, 검색어:", //?tab=stars
            "stars matching": "개 별 준 저장소, 검색어:", //?tab=stars
            "star written in": "개 별 준 저장소, 언어:", //?tab=stars
            "stars written in": "개 별 준 저장소, 언어:", //?tab=stars
            "sorted by": ", 정렬:",
                "last updated": "최근 업데이트",
                "name": "이름",
                "stars": "별",

            "Clear filter": "필터 지우기",

            // [/([^ ]+) doesn’t have any repositories that match./, "$1 没有任何匹配的仓库"],
            "This organization doesn’t have any repositories that match.": "이 조직에는 맞는 저장소가 없어요.", // 组织仓库

            "This organization has no public repositories.": "이 조직에는 공개 저장소가 없어요.", //组织仓库
            "No repositories matched your search.": "검색에 맞는 저장소가 없어요.", // 无匹配仓库

            // 项目 状态词
            "Updated": "업데이트:",
            "Forked from": "원본:",

            // 曲线图提示
            "Past year of activity": "지난 1년 활동",

        // 新版 组织 - 仓库概述 https://github.com/orgs/<orgs-name>/repositories
            "Filter": "필터",
                "Advanced filters": "자세한 필터",
                    "Build complex filter queries": "복잡한 검색 조건 만들기",
                        "To start building your query add your first filter using the button below.": "아래 버튼으로 첫 필터를 추가해 검색 조건을 만드세요.",
                    "Add a filter": "필터 추가",
                    "Apply": "적용",
                    "Qualifier": "조건",
                        "Created": "만든 날",
                        "Total forks": "복사본 수",
                        "Total good-first issues": "입문자용 글 수",
                        "Has": "포함",
                        "Total help-wanted issues": "도움 요청 글 수",
                        "License": "라이선스",
                        "Mirror": "미러",
                        "Size (Kb)": "크기 (Kb)",
                        "Sponsorable": "후원 가능",
                        "Text": "글자",
                        "Total topics": "주제 수",
                        "Total stars": "별 수",
                        "Template": "템플릿(틀)",
                        "Topic": "주제",
                        "Visibility": "공개 범위",
                    "Operator": "조건식",
                        "is": "같음",
                        "is not": "같지 않음",
                        "before": "이전",
                        "after": "이후",
                        "between": "사이",
                            "From": "부터",
                            "To": "까지",
                        "is one of": "다음 중 하나",
                        "is not one of": "다음 중 아님",
                        "greater than": "초과",
                        "less than": "미만",
                        "greater than or equal to": "이상",
                        "less than or equal to": "이하",
                        "equal to": "같음",
                    "Value": "값",
                        "Enter a number": "숫자 입력",
                        "Enter search text": "검색어 입력",
                        "Make a selection": "고르기",
                            "Select items": "항목 고르기",
                            "Select an item": "항목 고르기",
                                "Filter values": "값 거르기",
                                    // 复刻
                                        "Only forks": "복사본만",
                                        "Exclude forks": "복사본 빼기",
                                    // 排序
                                        "Recently pushed": "최근 올림",
                                        "Topics": "주제",
                                        "Size": "크기",
                                        "Recently pushed (descending)": "최근 올림 (최신순)",
                                        "Name (descending)": "이름 (역순)",
                                        "Language (descending)": "언어 (역순)",
                                        "License (descending)": "라이선스 (역순)",
                                        "Topics (ascending)": "주제 (오름차순)",
                                        "Size (ascending)": "크기 (오름차순)",
                                        "Total stars (ascending)": "별 수 (오름차순)",
                                        "Total forks (ascending)": "복사본 수 (오름차순)",
                                        "Help-wanted issues (ascending)": "도움 요청 글 수 (오름차순)",
                                        "Help-wanted issues (descending)": "도움 요청 글 수 (내림차순)",
                                    // 可见性
                                        "Internal": "내부용",
                "Discard changes?": "변경 내용을 버릴까요?",
                    "You have unsaved changes. Are you sure you want to discard them?": "저장하지 않은 내용이 있어요. 정말 버릴까요?",
                    "Keep editing": "계속 수정하기",
                    "Close and discard": "닫고 버리기",
            "Search repositories": "저장소 검색",
                "No repositories matched your search": "검색에 맞는 저장소가 없어요",
                    "Try a different search query": "다른 검색어로 해 보세요",

            "Last pushed": "마지막으로 올린 날",
                "Ascending": "오름차순",
                "Descending": "내림차순",
            "repository": "저장소",
            "No language": "언어 없음",

            "Compact display density": "촘촘하게 보기",
            "Comfortable display density": "넉넉하게 보기",
    },
    "regexp": [ // 正则翻译
        [/(\d+(k|M|B)?) repositor(y|ies)/, "저장소 $1개"],
        [/(\d+) members?/, "회원 $1명"], // 组织 浮动信息卡
        [/([^ ]+) doesn’t have any repositories that match./, "$1에는 맞는 저장소가 없어요"], // 仓库标签卡
        [/([^ ]+) doesn’t have any public repositories yet./, "$1 님은 아직 공개 저장소가 없어요."],
        [/Your repository \"([^ ]+)\" was successfully deleted./, "“$1” 저장소를 삭제했어요."],
        [/(\d+) issues? needs? help/, "도움이 필요한 글 $1개"],
        [/and (\d+) more/, "외 $1명"],
        ...I18N["ko"]["orgs-public"]["regexp"],
    ],
    "selector": [ // 元素筛选器规则
        ["#type-options > summary > span:nth-child(1)", "종류"], // 个人主页 --> 仓库标签页-->类型筛选器 Type
    ],
    "title": {
        "static": {
            "Your Repositories": "내 저장소",
        },
        "regexp": [
            [/(R|r)epositories/, "저장소"],
        ],
    },
}));

defineI18nPage(I18N["ko"], "page-profile/stars", () => ({ // 个人首页 - 星标标签卡
    "static": { // 静态翻译
        ...I18N["ko"]["page-profile-public"]["static"],

        // 星标标签卡 ?tab=stars >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Show all lists...": "모든 별 모음 보기…",

            "Sort by": "정렬",
            // 排序补充
                "Name ascending (A-Z)": "이름순 (A-Z)",
                "Name descending (Z-A)": "이름 역순 (Z-A)",
                "Newest": "최신순",
                "Oldest": "오래된 순",
                "Last updated": "최근 업데이트",

            "Create your first list": "첫 별 모음 만들기",
            "Lists make it easier to organize and curate repositories that you have starred.": "별 모음을 쓰면 별 준 저장소를 쉽게 정리할 수 있어요.",
            "Create your first list.": "첫 별 모음을 만드세요.",

            // 搜索, 筛选 & 排序工具栏
            "Search stars": "별 준 저장소 검색",
            "Type: All"    : "종류: 전체",
            "Type: Public" : "종류: 공개",
            "Type: Private": "종류: 비공개",
            "Type: Sources": "종류: 원본",
            "Type: Forks"  : "종류: 복사본",
            "Type: Mirrors": "종류: 미러",
            "Type: Templates": "종류: 템플릿",
                "All"    : "전체",
                "Public" : "공개",
                "Private": "비공개",
                "Sources": "원본",
                "Forks"  : "복사본(Fork)",
                "Can be sponsored": "후원 가능",
                "Mirrors": "미러(복제본)",
                "Templates": "템플릿(틀)",
            "Language": "프로그래밍 언어",
                // 下拉菜单
                "Select language": "언어 고르기",
                "All languages": "모든 언어",
            "Sort": "정렬",
                // 下拉菜单
            "Sort by: Recently starred": "정렬: 최근 별 준 순",
            "Sort by: Recently active": "정렬: 최근 활동 순",
            "Sort by: Most stars": "정렬: 별 많은 순",
                "Recently starred": "최근 별 준 순",
                "Recently active": "최근 활동 순",
                "Most stars": "별 많은 순",
                "Languages": "언어",

            // 筛选结果
            "result for": "개 결과:",
            "results for": "개 결과:",
                "public": "공개",
                "private": "비공개",
                "source": "원본",
                "forked": "복사본",
                "sponsorable": "후원 가능",
                "archived": "보관됨(수정 중단)",
                "mirror": "미러",
                "template": "템플릿(틀)",
            "star matching": "개 별 준 저장소, 검색어:", //?tab=stars
            "stars matching": "개 별 준 저장소, 검색어:", //?tab=stars
            "star written in": "개 별 준 저장소, 언어:", //?tab=stars
            "stars written in": "개 별 준 저장소, 언어:", //?tab=stars
            "starred repositories": "별 준 저장소",
            "starred repositories written in": "별 준 저장소, 언어:",

            "Clear filter": "필터 지우기",

            // 项目 状态词
            "Updated": "업데이트:",
            "Forked from": "원본:",

            "That’s it. You’ve reached the end of your stars.": "여기까지예요. 별 준 저장소를 다 봤어요.",

            "Topics": "주제",

            "Add to list": "별 모음에 담기",
            "Lists": "별 모음",
            "You don't have any lists yet.": "아직 별 모음이 없어요.",

            // [/(\d+) repositor(y|ies)/, "$1 个仓库"],

            // 他人库 星标页 补充
            "Search starred repositories": "별 준 저장소 검색",
            "Starred repositories": "별 준 저장소",
            "Starred topics": "별 준 주제",
            "See all starred topics": "별 준 주제 모두 보기",

            // [/That’s it. You’ve reached the end of ([^ ]+)’s stars./, "而已。您已经到了$1 星海的尽头。"], // 他人星标页 搜索结果

        // https://github.com/stars/<user-name>/lists/<清单>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Edit list": "별 모음 수정",
                "Delete list": "별 모음 삭제",
                    "Are you sure you want to delete this list?": "이 별 모음을 삭제할까요?",
                        // 顶部提醒
                        // [/Deleted \"(.*)\"./, "已删除 “$1”。], // 删除星标清单
                "Save list": "별 모음 저장",
            "Add repositories to this list": "이 별 모음에 저장소 담기",
            "Star repositories on GitHub to keep track of your favorite projects and inspirational code.": "GitHub에서 저장소에 별을 주면 좋아하는 프로젝트와 멋진 코드를 모아 볼 수 있어요.",
            "Explore repositories.": "저장소 둘러보기.",
    },
    "regexp": [ // 正则翻译
        [/Deleted \"(.*)\"./, "“$1”을(를) 삭제했어요."], // 删除星标清单 顶部提醒
        [/doesn’t have any starred repositories yet./, "아직 별 준 저장소가 없어요."],
        [/That’s it. You’ve reached the end of ([^ ]+)’s stars./, "여기까지예요. $1 님이 별 준 저장소를 다 봤어요."], // 他人星标页 搜索结果
        [/(\d+) repositor(y|ies)/, "저장소 $1개"],
        [/(\d+) members?/, "회원 $1명"], // 组织 浮动信息卡
        [/Language: /, "언어:"],
    ],
    "title": {
        "static": {
            "Your Stars": "내가 별 준 저장소",
        },
        "regexp": [
            [/Your list/, "내 별 모음"],
            [/Starred/, "별 준 저장소"],
            [/'s list/, " 님의 별 모음"],
        ],
    },
}));

// 仓库相关==
defineI18nPage(I18N["ko"], "repository-public", () => ({ // 仓库 - 公共部分
    "static": { // 静态翻译
        // 仓库页面 /<user-name>/<repo-name>/
            // 被 GitHub 官方禁用
            "This repository has been disabled.": "이 저장소는 사용이 중지됐어요.",
            "Access to this repository has been disabled by GitHub Staff due to a violation of GitHub's terms of service. If you are the owner of the repository, you may reach out to GitHub Support for more information.": "GitHub 이용 약관을 어겨서 GitHub 직원이 이 저장소를 막았어요. 저장소 주인이라면 GitHub 고객 지원에 문의해 자세히 알아보세요.",

            // 仓库地址-浮动信息窗口(仅 Android UA)
            "Navigate back to": "돌아가기:",

            // 顶部提示
            "Sorry, that branch already exists.": "죄송해요, 그 작업 갈래는 이미 있어요.",
            "has invited you to collaborate on this repository": "님이 이 저장소에 함께 작업하자고 초대했어요",
                "View invitation": "초대 보기",
            "Updated issue templates for this repository": "이 저장소의 글 양식을 업데이트했어요",

            // 归档
            "This repository has been archived by the owner. It is now read-only.": "주인이 이 저장소를 보관했어요(수정 중단). 이제 읽기만 할 수 있어요.",

            "Appearance settings": "화면 모양 설정", // 未登录时出现
                "Increase contrast": "대비 높이기",
                    "Enable high contrast for light or dark mode (or both) based on your system settings": "시스템 설정에 맞춰 밝은 모드나 어두운 모드(또는 둘 다)를 고대비로 보여 줘요",
                    "Light mode": "밝은 모드",
                    "Dark mode": "어두운 모드",
                    "On": "켬",
                    "Off": "끔",

            // 仓库违反 DMCA
            "Repository unavailable due to DMCA takedown.": "저작권(DMCA) 삭제 요청으로 볼 수 없는 저장소예요.",
            "This repository is currently disabled due to a DMCA takedown notice. We have disabled public access to the repository. The notice has been": "저작권(DMCA) 삭제 요청 때문에 이 저장소를 막았어요. 공개 접근을 막았고, 요청서는",
            "publicly posted": "공개돼 있어요",
            "If you are the repository owner, and you believe that your repository was disabled as a result of mistake or misidentification, you have the right to file a counter notice and have the repository reinstated. Our help articles provide more details on our": "저장소 주인인데 실수나 오해로 막혔다고 생각하면, 이의 신청을 해서 되살릴 권리가 있어요. 자세한 내용은 도움말을 보세요:",
            "DMCA takedown policy": "DMCA 삭제 정책",
            "how to file a counter notice": "이의 신청 방법",
            ". If you have any questions about the process or the risks in filing a counter notice, we suggest that you consult with a lawyer.": ". 절차나 위험에 대해 궁금하면 변호사와 상담하세요.",

            // 仓库包含危险内容
            "This repository contains malicious content that may cause technical harms. We have decided to preserve this content for security research purposes. Please exercise CAUTION when clicking links, downloading releases, or otherwise interacting with this repository.": "이 저장소에는 컴퓨터에 해를 끼칠 수 있는 악성 내용이 있어요. 보안 연구를 위해 남겨 두었어요. 링크를 누르거나 배포판을 내려받는 등 이 저장소를 쓸 때 꼭 조심하세요.",
            "Discover other projects on GitHub": "GitHub의 다른 프로젝트 둘러보기",
            "View repository": "저장소 보기",
            "Additional resources": "더 보면 좋은 자료",
            "GitHub Community Guidelines": "GitHub 커뮤니티 규칙",

             // 用户 浮动信息卡
                "- same time": "- 같은 시간대",
                "Recently edited these files": "최근 이 파일들을 고쳤어요",
                "Owns this repository": "이 저장소 주인이에요",
                "Left a review": "검토 의견을 남겼어요",
                "Committed to this repository": "이 저장소에 저장한 적이 있어요",
                "Committed to this repository in the past day": "지난 하루 동안 이 저장소에 저장했어요",
                "Committed to this repository in the past week": "지난 1주일 동안 이 저장소에 저장했어요",
                "Committed to this repository in the past month": "지난 한 달 동안 이 저장소에 저장했어요",
                "Member of": "소속:",
                // [/, and (\d+) more/, "，以及其他 $1 个组织"],
                "Opened this issue": "이 글을 썼어요",
                "Opened this pull request": "이 수정 제안을 올렸어요",
                "Opened this pull request (their first ever)": "이 수정 제안을 올렸어요 (첫 수정 제안)",
                "Started this discussion": "이 토론을 시작했어요",
                "Switch repository": "저장소 바꾸기",

            // 组织  浮动信息卡
                // [/(\d+) repositor(y|ies)/, "$1 个仓库"],
                // [/(\d+) members?/, "$1 个成员"],

            "Some checks haven't completed yet": "일부 검사가 아직 안 끝났어요",
            "Started": "시작:",
            "— This check has started...": "— 검사를 시작했어요...",

            "Jump to bottom": "맨 아래로", //小屏模式
            "Forked from": "원본:", // 同上（发行版未登录页面）

            "people": "명", // 提交
            "committed": "저장함", // 提交浮窗
            "authored": "작성함",
            "authored and": "작성했고", // 1 编写，由 2 提交

            // 标签栏
            "Code": "코드",
            "Pull requests": "수정 제안(PR)",
            "Discussions": "토론방(Discussions)",
            "Actions": "자동 작업(Actions)",
            "Projects": "할 일(Projects)",
            "Models": "AI 모델",
            "Security and quality": "보안·품질",
            "Insights": "통계(Insights)",
            "Settings": "설정",

            "Additional navigation options": "메뉴 더 보기", // 小屏
            "View all files": "모든 파일 보기", //Android UA 下出现

            // "Pulse": "统计",
            // "Graphs": "图表",

            // 返回通知页状态条
            "Back to notifications": "알림으로 돌아가기",
            "Done": "완료",
            "Subscribe": "구독",
            "Unsubscribe": "구독 취소",
            "Mark as read": "읽음으로 표시",
            "Mark as unread": "안 읽음으로 표시",
            "Move to inbox": "받은 편지함으로 옮기기",
            "Save": "저장",
            "Unsave": "저장 취소",

            // 评论框头部栏 (议题 & 拉取请求)
                "Contributor": "참여자",
                "Owner": "주인",
                "Author": "작성자",
                    "You are the author of this issue": "내가 쓴 글이에요",  // 议题
                    "You are the author of this pull request.": "내가 올린 수정 제안이에요.", // 拉取请求
                    "This user is the author of this issue": "이 사용자가 쓴 글이에요",  // 议题
                    "This user is the author of this issue.": "이 사용자가 쓴 글이에요.",// 拉取请求
                    "This user is the author of this pull request.": "이 사용자가 올린 수정 제안이에요.",// 拉取请求
                "Member": "회원",
                    //[/This user is a member of the ([^ ]+)./, "该用户是 $1 组织的成员。"],
                "Collaborator": "공동 작업자",
                    //[/This user has been invited to collaborate on the ([^ ]+) repository./, "该用户已被邀请在 $1 仓库上进行协作。"],
                "Pick your reaction": "반응 고르기",
                "Copy link": "링크 복사",
                "Copy Markdown": "Markdown으로 복사",
                "Quote reply": "인용해서 답글",
                "Reference in new issue": "새 글에서 인용",
                    // 引用到新议题 对话框
                    "Body": "본문",
                    "Issue title": "글 제목",
                    "Issue body": "글 본문",
                    "Select repository": "저장소 고르기",
                    "Repository:": "저장소:",
                    "No matching repositories.": "맞는 저장소가 없어요.",
                "Pin": "고정",
                "Report content": "내용 신고",
                "Report": "신고",
                // 评论删除提醒
                    "Are you sure you want to delete this?": "정말 삭제할까요?",

                "commented": "댓글 남김",
                "commented on behalf of": "다음을 대신해 댓글 남김:",
                "— with": "— 사용:",
                "Update comment": "댓글 업데이트",
                "Hide": "숨기기",
                    "via email": "이메일로",

                "created": "만듦",
                "edited": "수정됨",
                "(most recent)": "(가장 최근)",
                "(deleted)": "(삭제됨)",
                "deleted this content": "이 내용을 삭제했어요",
                // 评论历史查看
                "Options": "옵션",
                // 选项下拉菜单
                "More options": "옵션 더 보기",
                "The most recent revision cannot be deleted. Need to delete sensitive information? Go to the specific edit where the information was added.": "가장 최근 수정본은 지울 수 없어요. 민감한 정보를 지워야 하나요? 그 정보를 넣었던 수정본으로 가세요.",
                "Delete revision from history": "수정 기록에서 이 수정본 지우기",
                "This edit’s content will no longer be visible.": "이 수정본 내용이 더 이상 보이지 않아요.",
                    "Delete revision": "수정본 지우기",
                // 评论状态
                "This comment has been hidden.": "숨겨진 댓글이에요.",
                "This comment was marked as abuse.": "악성 댓글로 표시됐어요.",
                "This comment was marked as spam.": "스팸으로 표시됐어요.",
                "This comment was marked as off-topic.": "주제와 관계없는 댓글로 표시됐어요.",
                "This comment was marked as outdated.": "지난 내용으로 표시됐어요.",
                "This comment was marked as duplicate.": "중복으로 표시됐어요.",
                "This comment was marked as resolved.": "해결됨으로 표시됐어요.",
                "Sign in to view": "로그인하고 보기", // 未登录

            // 切换分支/标签 下拉菜单
                "Switch branches/tags": "작업 갈래/버전 표시 바꾸기",
                "Find or create a branch…": "작업 갈래 찾기 또는 만들기…",
                "Find a branch...": "작업 갈래 찾기…",
                "Filter branches/tags": "작업 갈래/버전 표시 찾기",
                "Branches": "작업 갈래(브랜치)",
                "default": "기본",
                "View all branches": "모든 작업 갈래 보기",
                "Find a tag": "버전 표시 찾기",
                "Tags": "버전 표시(태그)",
                "Tag": "버전 표시(태그)",
                "Search for a tag": "버전 표시 검색",
                "Nothing to show": "보여 줄 내용이 없어요",
                "View all tags": "모든 버전 표시 보기",

                "Find or create a branch...": "작업 갈래 찾기 또는 만들기…",
                "Search or create a new tag": "버전 표시 찾기 또는 새로 만들기",
                "View all": "모두 보기",
                "branches": "작업 갈래",
                "Find a tag...": "버전 표시 찾기…",
                "Nothing to show": "보여 줄 내용이 없어요",
                "tags": "버전 표시",

                "View all rules": "모든 규칙 보기",

            // 键盘快捷键
                "Open in codespace"  : "Codespace에서 열기",
                "Open in github.dev editor"  : "github.dev 편집기에서 열기",
                "Open github.dev editor in a new tab"  : "새 탭에서 github.dev 편집기 열기",
                "Open cs.github.com in a new tab": "새 탭에서 cs.github.com 열기",
                "Focus secondary search bar" : "보조 검색창으로 이동",
                "Go to Code"                 : "코드로 가기",
                "Go to Issues"               : "문의·버그 게시판으로 가기",
                "Go to Pull Requests"        : "수정 제안으로 가기",
                "Go to Actions"              : "자동 작업(Actions)으로 가기",
                "Go to Projects"             : "할 일 보드로 가기",
                "Go to Wiki"                 : "위키로 가기",
                "Go to Discussions"          : "토론방으로 가기",

                "Copilot chat": "Copilot 대화",
                "Open Copilot chat": "Copilot 대화 열기",
                "Close Copilot chat": "Copilot 대화 닫기",
                "Expand/collapse Copilot chat": "Copilot 대화 펼치기/접기",

            // 议题
                "Submit comment": "댓글 올리기",
                "Submit comment and close issue": "댓글 올리고 글 닫기",
                "Preview comment": "댓글 미리보기",
                "Create issue": "글 쓰기",
                // "筛选用户": "",
                "Filter by or edit assignees"  : "담당자로 거르거나 바꾸기",
                "Filter by or edit labels"     : "분류 표시로 거르거나 바꾸기",
                "Filter by or edit projects"   : "할 일 보드로 거르거나 바꾸기",
                "Filter by or edit milestones" : "목표 일정으로 거르거나 바꾸기",
                "Reply (quoting selected text)": "답글 (선택한 글 인용)",
                "Open saved replies": "저장한 답글 열기",
                "Insert saved reply (with open saved replies)": "저장한 답글 넣기 (저장한 답글 열린 상태에서)",

                "Pull request list": "수정 제안 목록",
                    "Open pull request"  : "수정 제안 올리기",
                "Pull request - Conversation tab": "수정 제안 - 대화 탭",
                    "Submit comment and close or open pull request": "댓글 올리고 수정 제안 닫기 또는 다시 열기",
                    "Request reviewers": "검토자 요청",
                    "Link an issue or pull request from the same repository": "같은 저장소의 글이나 수정 제안 연결",
                    "Toggle visibility of all collapsed review comments instead of just the current one": "지금 것만 말고 접힌 검토 의견 모두 보이기/숨기기",
                "Pull request - Files changed tab": "수정 제안 - 바뀐 파일 탭",
                    "Open commits list": "저장 기록 목록 열기",
                    "Open files list": "파일 목록 열기",
                    "Next commit": "다음 저장 기록",
                    "Previous commit": "이전 저장 기록",
                    "Show or hide annotations": "주석 보이기/숨기기",
                    "Show or hide comments": "댓글 보이기/숨기기",
                    "Submit a review comment": "검토 의견 올리기",
                    "Collapse or expand all files instead of just the current one": "지금 것만 말고 모든 파일 접기/펼치기",
                    "and click": "그리고 클릭",

            // 高频词
                "Merged": "반영됨",
                "Draft": "초안",
                "Branch": "작업 갈래(브랜치)",
                "Branches": "작업 갈래(브랜치)",
                "Tags": "버전 표시(태그)",

            "Compare & pull request": "비교하고 수정 제안",

        // 仓库 404 页面（非删库状态）
            "404 - page not found": "404 - 페이지를 찾을 수 없어요",
            "Return to the repository overview": "저장소 첫 화면으로 돌아가기",
            "Cannot find a valid ref in": "올바른 위치를 찾을 수 없어요:",
            "Go to default branch": "기본 작업 갈래로 가기",

        // 500 页面
            "Looks like something went wrong!": "뭔가 잘못된 것 같아요!",
            "We track these errors automatically, but if the problem persists feel free to contact us. In the meantime, try refreshing.": "이런 오류는 자동으로 기록하고 있지만, 문제가 계속되면 언제든 문의하세요. 그동안 새로고침해 보세요.",
            "Contact Support": "GitHub 고객 지원에 문의",
            "GitHub Status": "GitHub 서비스 상태",

        // 页面加载异常(仓库)
            "Error loading page": "페이지를 불러오지 못했어요",
            "It looks like your internet connection is down. Please check it.": "인터넷 연결이 끊긴 것 같아요. 연결을 확인하세요.",

        // 邀请继任者提醒
            "Ensure the future of your work!": "내 작업의 미래를 지키세요!",
            "Consider inviting another GitHub user to be your successor.": "다른 GitHub 사용자를 내 계정 후계자로 초대해 보세요.",
            "Inviting a successor helps ensure the continuity of your work in case you are unable to access your account.": "후계자를 정해 두면 내가 계정에 들어갈 수 없게 돼도 작업이 이어질 수 있어요.",
            "Invite a successor": "후계자 초대",

        // 仓库赞助
            "Couldn't load subscription status.": "구독 상태를 불러오지 못했어요.",
            "Retry": "다시 시도",

        // 提交检查对话框
            "Some checks haven’t completed yet": "일부 검사가 아직 안 끝났어요",
            "Some checks were not successful": "일부 검사가 실패했어요",
            "All checks have passed": "모든 검사를 통과했어요",
            "All checks have failed": "모든 검사가 실패했어요",
            "Waiting to run this check...": "이 검사를 기다리는 중...",
            "Queued": "대기 중",
            "Skipped": "건너뜀",
            "Deployed": "게시됨",
            "Pending": "대기 중",
            "Build Failed": "빌드 실패",
            "Build Passed": "빌드 성공",
            "Build Errored": "빌드 오류",
            "Build Canceled": "빌드 취소",
            "Waiting for build": "빌드 기다리는 중",

        // 未登录浮窗
            "You must be signed in to change notification settings": "알림 설정을 바꾸려면 로그인하세요",
            "You must be signed in to star a repository": "별을 주려면 로그인하세요",
            "You must be signed in to add this repository to a list": "별 모음에 담으려면 로그인하세요",
            "You must be logged in to vote": "투표하려면 로그인하세요",

        "Open commit details": "저장 기록 자세히 보기",
        "failure": "실패",
    },
    "regexp": [ // 正则翻译
        [/Started (\d+) discussions? in this repository in the past day/, "지난 하루 동안 이 저장소에서 토론 $1개를 시작했어요"], // 用户 浮动信息卡
        [/Started (\d+) discussions? in this repository in the past week/, "지난 1주일 동안 이 저장소에서 토론 $1개를 시작했어요"], // 用户 浮动信息卡
        [/Started (\d+) discussions? in this repository in the past month/, "지난 한 달 동안 이 저장소에서 토론 $1개를 시작했어요"], // 用户 浮动信息卡
        [/Started (\d+) discussions? in this repository/, "이 저장소에서 토론 $1개를 시작했어요"], // 用户 浮动信息卡
        [/Opened this pull request \(their first in ([^ ]+)\)/, "이 수정 제안을 올렸어요 ($1에서 처음)"], // 用户 浮动信息卡
        [/([^ ]+) requested changes, you commented/, "$1 님이 수정을 요청했고, 내가 댓글을 달았어요"], // 拉取请求 浮动信息卡
        [/(\d+) successful checks?/, "검사 $1개 통과"],
        [/(\d+) successful/, "$1개 통과"],
        [/(@\S+) generated this status\./, "$1 님이 만든 상태예요."],
        [/Successful in (\d+)s/, "$1초 만에 통과"],
        [/Successful in (\d+)m/, "$1분 만에 통과"],
        [/(\d+) failing checks?/, "검사 $1개 실패"],
        // 3 skipped
        [/(\d+) skipped/, "$1개 건너뜀"],
        [/Failing after (\d+)s/, "$1초 뒤 실패"],
        [/(\d+) in progress check/, "진행 중인 검사 $1개"],
        // [/ and /, " 和 "],
        [/, and (\d+) more/, ", 외 조직 $1곳"], // 用户 浮动信息卡
        [/^(\d+) repositor(y|ies)/, "저장소 $1개"], // 组织  浮动信息卡
        [/(\d+) members?/, "회원 $1명"], // 组织  浮动信息卡
        [/Answered (\d+) discussions? in this repository in the past month/, "지난 한 달 동안 이 저장소에서 토론 $1개에 답변했어요"], // 用户 浮动信息卡
        [/Answered (\d+) discussions? in this repository in the past week/, "지난 1주일 동안 이 저장소에서 토론 $1개에 답변했어요"], // 用户 浮动信息卡
        [/Answered (\d+) discussions? in this repository/, "이 저장소에서 토론 $1개에 답변했어요"], // 用户 浮动信息卡
        [/had recent pushes (\d+) seconds? ago/, "에 $1초 전 새로 올린 내용이 있어요"],
        [/had recent pushes (\d+) minutes? ago/, "에 $1분 전 새로 올린 내용이 있어요"],
        [/had recent pushes less than (\d+) minutes? ago/, "에 $1분 안 됐을 때 새로 올린 내용이 있어요"],
        [/had recent pushes about/, "에 새로 올린 내용이 있어요, 약"],
        [/This user is a member of the ([^ ]+) organization./, "이 사용자는 $1 조직의 회원이에요."],
        [/This user has been invited to collaborate on the ([^ ]+) repository./, "이 사용자는 $1 저장소에 함께 작업하자는 초대를 받았어요."],
        [/You are the owner of the (.*) repository./, "내가 $1 저장소의 주인이에요."],
        [/This user is the owner of the (.*) repository./, "이 사용자가 $1 저장소의 주인이에요."],
        [/You have been invited to collaborate on the (.*) repository./, "$1 저장소에 함께 작업하자는 초대를 받았어요."],
        [/You have previously committed to the (.*) repository./, "$1 저장소에 저장한 적이 있어요."],
        [/This user has previously committed to the (.*) repository./, "이 사용자는 $1 저장소에 저장한 적이 있어요."],
        [/This repository was archived by the owner on (.+). It is now read-only./, (match, p1) => {
            const dateRegExp = I18N["ko"]["public"]["time-regexp"];
            const translatedDate = dateRegExp.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), p1);
            return `저장소 주인이 ${translatedDate}에 이 저장소를 보관했어요(수정 중단). 이제 읽기만 할 수 있어요.`;
        }],
        // [/, and ([^ ]+)/, ", 和 $1"], // 存在误杀
        [/reacted with (thumbs up|thumbs down|laugh|hooray|confused|heart|rocket|eyes) emoji/, function (all, reacted) {
            var reactedKey = {'thumbs up': "👍 좋아요 반응", 'thumbs down': "👎 싫어요 반응", laugh: "😄 웃음 반응", hooray: "🎉 축하 반응", confused: "😕 혼란 반응", heart: "❤️ 하트 반응", rocket: "🚀 로켓 반응", eyes: "👀 주목 반응"};

            return reactedKey[reacted];
        }],
        // 成为协作者提示
        [/You now have push access to the ([^ ]+) repository./, "이제 $1 저장소에 올릴 수 있는 권한이 있어요"],
        ...I18N["ko"]["orgs-public"]["regexp"],
        // 提交 - 作者窗
        [/(\d+) authors?/, "작성자 $1명"],
    ],
}));

defineI18nPage(I18N["ko"], "repository", () => ({ // 仓库页面 /<user-name>/<repo-name>/
    "static": { // 静态翻译
        ...I18N["ko"]["repository-public"]["static"],

        // 顶部
            "Help us improve GitHub Codespaces": "GitHub Codespaces를 더 좋게 만들도록 도와주세요",
                "Tell us how to make GitHub Codespaces work better for you with three quick questions.": "짧은 질문 3개로 GitHub Codespaces를 어떻게 개선하면 좋을지 알려 주세요.",

            "Sorry, couldn’t delete that branch.": "죄송해요, 그 작업 갈래를 지울 수 없었어요.",
            "Copilot will begin working on your prompt in a draft pull request, and will request review from you when ready.": "Copilot이 초안 수정 제안에서 요청한 작업을 시작하고, 끝나면 검토를 요청해요.",

        // 代码标签卡 & 仓库首页 /<user-name>/<repo-name>/ 和 /<user-name>/<repo-name>/tree/<branch>
            // [/Branch ([^ ]+) was renamed to ([^ ]+)./, "分支 $1 已更名为 $2。"],

            // 快捷键
                "Commands": "명령",
                "Clone repository: Copy HTTPS": "내 컴퓨터로 받기(클론): HTTPS 주소 복사",
                "Clone repository: Copy SSH": "내 컴퓨터로 받기(클론): SSH 주소 복사",
                "Clone repository: Copy GitHub CLI": "내 컴퓨터로 받기(클론): GitHub CLI 명령 복사",
                "Code access options navigation": "코드 받기 메뉴",
                "Copy file permalink": "파일 고정 링크 복사",

            // 操作条
                "forked from": "원본:",
                "Public repository · Forked from": "공개 저장소 · 원본:", // Android UA 下出现
                "Public repository · Generated from": "공개 저장소 · 만든 틀:", // 同上
                "Public archive repository": "공개 · 보관된 저장소(수정 중단)",
                "Public archive repository · Forked from": "공개 · 보관된 저장소(수정 중단) · 원본:",
                "generated from": "만든 틀:",
                "mirrored from": "미러 원본:",

                "Pin": "고정",
                    "Pin this repository to your profile": "이 저장소를 내 프로필에 고정",
                    "No pin slots remaining in your profile": "프로필에 더 고정할 자리가 없어요",
                "Edit Pins": "고정 항목 수정",
                    "Pin to…": "고정할 곳…",
                    "Profile": "프로필",
                        "Pin this to your personal profile, visible to everyone": "내 프로필에 고정해서 모두에게 보여 줘요",
                        "Limit reached": "최대 개수에 닿았어요",
                    // 组织仓库
                    "Public pins in this organization": "이 조직의 공개 고정 항목",
                        "Visible to anyone": "누구나 볼 수 있어요",
                    "Private pins in this organization": "이 조직의 비공개 고정 항목",
                        "Visible to members only": "회원만 볼 수 있어요",
                "Unpin": "고정 해제",

                "Ignoring": "소식 안 받는 중",
                "Stop ignoring": "다시 소식 받기",
                "Watch": "소식 받기",
                "Unwatch": "소식 끄기",

                "Star": "별 주기",
                "Unstar": "별 줌",
                "Fork": "내 계정으로 복사",
                "Unfork": "복사 취소",

                "Sponsor": "후원하기",
                // 赞助对话框
                // [/Sponsor ([^ ]+)?/, "赞助 $1"], // 赞助按钮 对话框 标题
                "External links": "외부 링크",
                "Learn more about funding links in repositories": "저장소 후원 링크 더 알아보기",
                "Report abuse": "신고하기",

                // 提交栏 GitHub Action
                "All checks have passed": "모든 검사를 통과했어요",
                "View status": "상태 보기",
                "What's new": "새 소식",
                "Switch to the classic experience": "예전 화면으로 바꾸기",

                // 关注 & 订阅通知设置 下拉菜单
                "Notification settings": "알림 설정", //小屏模式
                "Subscribe to events for": "알림 받을 일:",
                "Notifications": "알림",
                "Participating and @mentions": "참여한 것과 나를 언급한 것만",
                    "Only receive notifications from this repository when participating or @mentioned.": "내가 참여했거나 나를 언급했을 때만 이 저장소 알림을 받아요.",
                "All Activity": "모든 활동",
                    "Notified of all notifications on this repository.": "이 저장소의 모든 알림을 받아요.",
                "Ignore": "받지 않기",
                    "Never be notified.": "알림을 전혀 받지 않아요.",
                "Custom": "직접 입력",
                    "Select events you want to be notified of in addition to participating and @mentions.": "참여·언급 말고도 알림을 받고 싶은 일을 고르세요.",
                "Get push notifications on": "휴대폰 알림 받기:",
                "Releases": "배포판",
                    //"Issues are not enabled for this repository": "此仓库未启用议题功能",
                "Discussions": "토론방(Discussions)",
                    //"Discussions are not enabled for this repository": "该仓库未启用讨论功能",
                    //"Discussions are not enabled for this repo": "此仓库未启用讨论功能",
                    "are not enabled for this repository": "이 저장소에서 꺼져 있어요",
                "Security alerts": "보안 경고",
                //"Cancel": "取消",
                "Apply": "적용",

                // 复刻下拉
                "Cannot fork because repository is empty.": "빈 저장소라서 복사할 수 없어요.",
                "Cannot fork because you own this repository and are not a member of any organizations.": "내 저장소이고 속한 조직도 없어서 복사할 수 없어요.",
                "Existing forks": "이미 있는 복사본",
                "You don't have any forks of this repository.": "이 저장소를 복사한 적이 없어요.",
                "Create a new fork": "내 계정으로 새로 복사",

                // 复刻浮窗（右侧箭头）
                "See your forks of this repository": "내가 복사한 것 보기",

                // 复刻被锁
                "Cannot fork because repository is locked.": "잠긴 저장소라서 복사할 수 없어요.",

                // 标星
                "Star this repository": "이 저장소에 별 주기", //小屏模式
                "Unstar this repository": "이 저장소 별 취소", //小屏模式

                "Add this repository to one or more lists": "이 저장소를 별 모음에 담기",

                "Star lists": "별 모음",
                    "Tip: type : to add emoji to the name or description.": "팁: : 을 입력하면 이름이나 설명에 이모지를 넣을 수 있어요.",
                    "You can enter up to": "최대 입력 가능:",
                    "Items will be filtered as you type": "입력하는 대로 걸러져요",
                    "No lists yet": "아직 별 모음이 없어요",

            // 仓库主页 分支保护
                // [/Your ([^ ]+) branch isn't protected/, "您的 $1 分支不受保护"], // 仓库主页 分支保护
                "Your": "내",
                "branch isn't protected": "작업 갈래가 보호되지 않아요", // 新版仓库概述
                "Protect this branch from force pushing or deletion, or require status checks before merging.": "이 작업 갈래를 강제 덮어쓰기나 삭제로부터 보호하거나, 합치기 전에 검사를 거치게 하세요.",
                "View documentation.": "도움말 문서 보기.",
                "Protect this branch": "이 작업 갈래 보호",
                "Dismiss": "닫기",

            // 仓库主页 Dependabot 警告框
                "We found potential security vulnerabilities in your dependencies.": "이 저장소가 쓰는 부품에서 보안 약점이 발견됐어요.",
                "Only the owner of this repository can see this message.": "이 메시지는 저장소 주인만 볼 수 있어요.",
                "See Dependabot alerts": "Dependabot 경고 보기",

            // 空仓库
                "This repository is empty.": "빈 저장소예요.",
                "Care to check out the": "기다리는 동안",
                "GitHub Channel on YouTube": "YouTube의 GitHub 채널",
                "while you wait?": "을 보시는 건 어때요?",

            // 已上架的 GitHub Action 项目
                "Use this GitHub action with your project": "이 GitHub Action을 내 프로젝트에 쓰기",
                "Add this Action to an existing workflow or create a new one": "이 Action을 기존 자동 작업에 넣거나 새로 만드세요",
                "View on Marketplace": "Marketplace에서 보기",

            // 未上架的 GitHub Action 项目
                "You can publish this Action to the GitHub Marketplace": "이 Action을 GitHub Marketplace에 올릴 수 있어요",
                "Draft a release": "배포판 초안 쓰기",

            // 访问已删除的分支
            "This commit does not belong to any branch on this repository, and may belong to a fork outside of the repository.": "이 저장 기록은 이 저장소의 어느 작업 갈래에도 속하지 않아요. 다른 곳의 복사본에 속한 것일 수 있어요.",

            // 最近有了新提交提醒
            // [/had recent pushes less than/, "有了最近的推送，不到"], //最近有了新提交提醒
            // [/had recent pushes/, "有了最近的推送，"], //最近有了新提交提醒

            "Navigate back to": "돌아가기:", // 小屏模式

            // 左侧正文

            // 文档栏目(仅 Andoid UA)
            "Menu": "메뉴",

            // 自述文件(README.md)
            "Filter headings": "제목 거르기",
            "Edit file": "파일 수정",

            // 默认分支被重命名提醒框
                "The default branch has been renamed!": "기본 작업 갈래 이름이 바뀌었어요!",
                "is now named": "새 이름:",
                "If you have a local clone, you can update it by running the following commands.": "내 컴퓨터에 받아 둔 사본이 있으면 아래 명령으로 맞출 수 있어요.",
                "OK, got it": "알겠어요",

                // 上游仓库分支重命名
                    "The default branch on the parent repository has been renamed!": "원본 저장소의 기본 작업 갈래 이름이 바뀌었어요!",
                    "renamed its default branch": "기본 작업 갈래 이름을 바꿨어요:",
                    "You can rename this fork's default branch to match in": "이 복사본의 기본 작업 갈래 이름도 맞춰 바꿀 수 있어요:",
                    "branch settings": "작업 갈래 설정",

            "Draft a new release": "새 배포판 초안 쓰기",
            "branch": "작업 갈래",
            "branches": "작업 갈래",
            "tag": "버전 표시",
            "tags": "버전 표시",

            "Go to file": "파일 찾기",
                "No matches found": "맞는 결과가 없어요",
                "Go to folder": "폴더로 가기",
                "See all results": "모든 결과 보기",
            "Add file": "파일 추가",
                // 添加文件 下拉菜单
                "Create new file": "새 파일 만들기",
                "Upload files": "파일 올리기",
                "Upload file": "파일 올리기", // Android UA

            // 代码 下拉菜单
                "Local": "내 컴퓨터",
                    "Clone": "내 컴퓨터로 받기(클론)",
                        "Clone with HTTPS url": "HTTPS 주소로 받기",
                        "Clone with SSH url": "SSH 주소로 받기",
                        "Clone with GitHub CLI command": "GitHub CLI 명령으로 받기",
                        // HTTPS
                        "Clone using the web URL.": "웹 주소로 받아요.",
                        // SSH
                        "You don't have any public SSH keys in your GitHub account.": "GitHub 계정에 공개 SSH 키가 없어요.",
                        "You can": "여기서",
                        "add a new public key": "새 공개 키를 추가하거나",
                        ", or try cloning this repository via HTTPS.": ", HTTPS로 받아 보세요.",

                        "Use a password-protected SSH key.": "비밀번호로 보호된 SSH 키를 쓰세요.",
                        // GitHub CLI
                        "Work fast with our official CLI.": "공식 CLI로 빠르게 작업하세요.",
                        "Learn more about the CLI": "CLI 더 알아보기",

                    "Open in GitHub Copilot app": "GitHub Copilot 앱에서 열기",

                    "Open with GitHub Desktop": "GitHub Desktop으로 열기",
                        "Launching GitHub Desktop": "GitHub Desktop 실행 중",
                            "If nothing happens,": "아무 일도 안 일어나면,",
                            "download GitHub Desktop": "GitHub Desktop을 내려받고",
                            "and try again.": "다시 시도하세요.",
                    "Open with Visual Studio": "Visual Studio로 열기",
                    "Download ZIP": "ZIP으로 내려받기",

                    "Code 55% faster with AI pair programming.": "AI와 함께 코딩하면 55% 더 빨라요.",
                        "Start my free trial": "무료 체험 시작",
                        "Don't show again": "다시 보지 않기",

                    "Which remote URL should I use?": "어떤 주소를 써야 하나요?",
                    "Copy url to clipboard": "주소를 클립보드에 복사",
                    // "Copy to clipboard": "复制到剪切板",
                    // "Copied!": "✅ 复制成功!",

                // 代码空间
                    // 维护提示
                        "Codespaces is undergoing maintenance. Users may experience connection issues during this time, for more details please visit": "Codespaces 점검 중이에요. 이 기간에 연결이 불안정할 수 있어요. 자세한 내용은 다음을 보세요:",
                        "Codespaces will be undergoing maintenance. Users may experience connection issues during this time, for more details please visit": "Codespaces 점검이 예정돼 있어요. 이 기간에 연결이 불안정할 수 있어요. 자세한 내용은 다음을 보세요:",
                        "this announcement": "공지",
                    "Your workspaces in the cloud": "클라우드의 내 작업 공간",
                    //[/Create a codespace on ([^ ]+)/, "在 $1 上创建代码空间"],
                    "Codespace repository configuration": "Codespace 저장소 설정",
                        "New with options...": "옵션 골라서 새로 만들기...",
                        "Configure dev container": "개발 컨테이너 설정",
                        "Set up prebuilds": "미리 준비 설정",
                        "Manage codespaces": "Codespaces 관리",
                        "Share a deep link": "바로가기 링크 공유",
                            "Share codespace configuration": "Codespace 설정 공유",
                            "Choose which settings from this configuration to include when sharing": "공유할 때 넣을 설정을 고르세요",
                            "Quick start": "빠른 시작",
                            "Automatically create or reuse the most recent matching codespace.": "맞는 최근 Codespace를 다시 쓰거나 자동으로 새로 만들어요.",
                            "Read more about creating a link.": "링크 만들기 더 알아보기.",
                            "Snippets": "코드 조각",
                            "Use the following snippets to embed an “Open in Codespaces” button for this configuration in your own page or README.": "아래 코드 조각으로 내 페이지나 README에 이 설정의 “Codespaces에서 열기” 버튼을 넣을 수 있어요.",
                        "What are codespaces?": "Codespaces가 뭔가요?",
                    "No codespaces": "Codespace 없음",
                    "You don't have any codespaces with this repository checked out": "이 저장소로 만든 Codespace가 없어요",
                    "Opening in codespace": "Codespace에서 여는 중",
                    //[/Create codespace on ([^ ]+)/, "在 $1 上创建代码空间"],
                    "Learn more about codespaces...": "Codespaces 더 알아보기...",
                    "Codespace usage for this repository is paid for by": "이 저장소의 Codespace 사용료를 내는 곳:",

                    "On current branch": "지금 작업 갈래",
                        "No codespaces on current branch": "지금 작업 갈래에 Codespace가 없어요",
                        "Auto-deletes": "자동 삭제",
                    "On other branches": "다른 작업 갈래",
                    "Active": "사용 중",
                        "Open in ...": "열기...",
                            "Open in browser": "브라우저에서 열기",
                            "Open in Visual Studio Code": "Visual Studio Code에서 열기",
                            "Open in JetBrains Gateway": "JetBrains Gateway에서 열기",
                            "Open in JupyterLab": "JupyterLab에서 열기",
                        "Rename": "이름 바꾸기",
                            "Change codespace display name to...": "Codespace 표시 이름 바꾸기...",
                        "Export changes to a branch": "변경 내용을 작업 갈래로 내보내기",
                            "This will create a new branch with any unpushed changes": "아직 올리지 않은 변경 내용으로 새 작업 갈래를 만들어요",
                            "Create branch": "작업 갈래 만들기",
                        "Change machine type": "컴퓨터 사양 바꾸기",
                            "Change codespace machine type": "Codespace 컴퓨터 사양 바꾸기",
                            "Machine type": "컴퓨터 사양",
                                "2-core": "2코어",
                                "4-core": "4코어",
                            "Need even more power?": "더 좋은 사양이 필요하세요?",
                            "Contact our team": "저희 팀에 문의해서",
                            "to enable 32-core or GPU machines.": "32코어나 GPU 컴퓨터를 쓰세요.",
                            "Update codespace": "Codespace 업데이트",
                        "Stop codespace": "Codespace 멈추기",
                    "Show more actions for codespace": "Codespace 작업 더 보기",
                        "Open in Browser": "브라우저에서 열기",
                        "Open in Visual Studio Code": "Visual Studio Code에서 열기",
                        "Open in JetBrains Gateway": "JetBrains Gateway에서 열기",
                        "Open in JupyterLab": "JupyterLab에서 열기",
                        "Rename": "이름 바꾸기",
                            "Rename codespace": "Codespace 이름 바꾸기",
                            "Name": "이름",
                        "Auto-delete codespace": "Codespace 자동 삭제",
                        "Export changes to a branch": "변경 내용을 작업 갈래로 내보내기",
                            "This will create a new branch with any unpushed changes": "아직 올리지 않은 변경 내용으로 새 작업 갈래를 만들어요",
                            "Checking branch status": "작업 갈래 상태 확인 중",
                            "Create branch": "작업 갈래 만들기",
                        "Export changes to a fork": "변경 내용을 복사본으로 내보내기",
                            "You do not have write access to this codespace's repository. This will create a new fork of the repository at": "이 Codespace의 저장소에 쓸 권한이 없어요. 다음 위치에 저장소 복사본을 새로 만들고",
                            ", reassign your codespace to that fork, and export your changes to a new branch.": ", Codespace를 그 복사본으로 옮긴 뒤 변경 내용을 새 작업 갈래로 내보내요.",
                            "Create fork": "복사본 만들기",
                        "Change machine type": "컴퓨터 사양 바꾸기",
                            "Change codespace machine type": "Codespace 컴퓨터 사양 바꾸기",
                            "Update codespace": "Codespace 업데이트",
                        "Stop codespace": "Codespace 멈추기",
                    "No changes": "바뀐 것 없음",
                    "Uncommitted changes": "저장하지 않은 변경 내용",

                    "You seem to have a billing issue. Please adjust your billing settings to continue using codespaces.": "결제에 문제가 있는 것 같아요. Codespaces를 계속 쓰려면 결제 설정을 고치세요.",

                    // 删除对话框
                        "Are you sure?": "정말 할까요?",

                // Copilot
                    "Describe a task...": "할 일을 설명하세요...",
                    "Start task": "작업 시작",
                    // Copilot cloud agent 仓库首页
                    "Copilot cloud agent handles routine tasks so you can focus on core work": "Copilot 클라우드 에이전트가 반복 작업을 맡아서 중요한 일에 집중할 수 있어요",
                    "handles routine tasks so you can focus on core work": "이(가) 반복 작업을 맡아서 중요한 일에 집중할 수 있어요",
                    " handles routine tasks so you can focus on core work": " 이(가) 반복 작업을 맡아서 중요한 일에 집중할 수 있어요",
                    "Save time by offloading testing, dependency upgrades, migrations and maintenance to agents.": "테스트, 부품 업그레이드, 옮기기, 유지 관리를 에이전트에게 맡겨 시간을 아끼세요.",
                    "Create pull requests from Copilot Chat, CLI, IDEs or assign an Issue to Copilot to get started.": "Copilot 대화, CLI, 개발 도구에서 수정 제안을 만들거나, 문의·버그 글을 Copilot에게 맡겨 시작하세요.",
                    "Create pull requests from Copilot Chat, CLI, IDEs or assign an issue to Copilot to get started.": "Copilot 대화, CLI, 개발 도구에서 수정 제안을 만들거나, 문의·버그 글을 Copilot에게 맡겨 시작하세요.",
                    "Create pull requests from Copilot Chat, CLI, IDEs, or assign an issue to Copilot to get started.": "Copilot 대화, CLI, 개발 도구에서 수정 제안을 만들거나, 문의·버그 글을 Copilot에게 맡겨 시작하세요.",
                    "View Copilot cloud agent capabilities": "Copilot 클라우드 에이전트가 할 수 있는 일 보기",
                    "Copilot cloud agent capabilities": "Copilot 클라우드 에이전트가 할 수 있는 일",
                    "capabilities": "할 수 있는 일",
                    " capabilities": " 할 수 있는 일",
                    "Available on paid plans. Try it with Copilot Pro — free for 30 days": "유료 요금제에서 쓸 수 있어요. Copilot Pro로 써 보세요 — 30일 무료",
                    "Available on paid plans.": "유료 요금제에서 쓸 수 있어요.",
                    "Try it with Copilot Pro — free for": "Copilot Pro로 써 보세요 — 무료 기간:",
                    "Try it with Copilot Pro - free for": "Copilot Pro로 써 보세요 - 무료 기간:",
                    "free for": "무료 기간:",
                    "days before": "일",
                    "Start free trial": "무료 체험 시작",

                    // [/Codespace \"(.+)\" stopped./, "代码空间 “$1” 已停止。"],
                    // [/Codespace \"(.+)\" deleted./, "代码空间 “$1” 已删除。"],
                    // [/Are you sure you want to delete (.+)\?/, "您确定要删除 $1 吗？"],

            "Use this template": "이 템플릿 쓰기",
                "Create a new repository": "새 저장소 만들기",
                "Open in a codespace": "Codespace에서 열기",

            // 个人仓库 当前分支状态
            "This branch is": "이 작업 갈래는",
            "ahead of": "앞서 있어요:", // 新版仓库概述
            "behind": "뒤처져 있어요", // 新版仓库概述
            "This branch is up to date with": "이 작업 갈래는 최신 상태예요:", // 新版仓库概述

            "Contribute": "기여하기",
                // 贡献按钮下拉菜单
                "This branch is not ahead of the upstream": "이 작업 갈래는 원본보다 앞선 내용이 없어요",
                "No new commits yet. Enjoy your day!": "새 저장 기록이 없어요. 좋은 하루 보내세요!",
                "Open a pull request to contribute your changes upstream.": "수정 제안을 올려 변경 내용을 원본에 보태 보세요.",
                "This branch is not behind the upstream": "이 작업 갈래는 원본보다 뒤처지지 않았어요",
                "Open pull request": "수정 제안 올리기",

            "Sync fork": "원본과 맞추기",
                // 同步复刻按钮下拉菜单
                "This branch is out-of-date": "이 작업 갈래가 오래됐어요",
                "Update branch to merge the latest changes from the upstream repository into this branch.": "원본 저장소의 최신 변경 내용을 이 작업 갈래에 합쳐 업데이트하세요.",
                // [/Update branch to keep this branch up-to-date by syncing (\d+) commits? from the upstream repository./, "通过从上游仓库同步 $1 个提交来更新分支，以使该分支保持最新。"], // 同步复刻
                "Update branch to keep this branch up-to-date by syncing": "이 작업 갈래를 최신으로 맞추려면 업데이트하세요. 맞출 대상:",
                "from the upstream repository.": "(원본 저장소에서)",
                "Learn more about syncing a fork": "복사본을 원본과 맞추는 방법 더 알아보기",
                // [/This branch is not behind the upstream ([^ ]+)/, "该分支不落后与上游 $1"], // 同步复刻
                "No new commits to fetch. Enjoy your day!": "가져올 새 저장 기록이 없어요. 좋은 하루 보내세요!", //相同
                "Compare": "비교",
                "Update branch": "작업 갈래 업데이트",

                "This branch has conflicts that must be resolved": "이 작업 갈래에 꼭 해결해야 하는 충돌이 있어요",
                // [/Discard (\d+) commits? to make this branch match the upstream repository. (\d+)commits? will be removed from this branch./, "丢弃 $1 个提交，以使本分支与上游仓库一致。$2 个提交将从本分支中删除。"],
                "Discard": "버리기", // 新版仓库概述
                "to make this branch match the upstream repository.": "해서 이 작업 갈래를 원본과 똑같이 맞추세요.", // 新版仓库概述
                "will be removed from this branch.": "이(가) 이 작업 갈래에서 지워져요.", // 新版仓库概述
                "You can resolve merge conflicts using the command line and a text editor.": "명령줄과 텍스트 편집기로 충돌을 해결할 수 있어요.",
                // [/Discard (\d+) commits?/, "丢弃 $1 个提交"],
                "Discarding changes...": "변경 내용 버리는 중...",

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
            "Latest commit": "최근 저장",
            "Folders and files": "폴더와 파일",
            "commit": "번 저장",
            "commits": "번 저장",
            "failure": "실패",
            "success": "성공",
            "Approved": "승인됨",
            // [/([\d,]+) Commits?/, "$1 次提交"], // 新版仓库概述
            "Open commit details": "저장 기록 자세히 보기", // TODO: 修复该词条翻译不生效问题

            "Failed to load latest commit information.": "최근 저장 기록 정보를 불러오지 못했어요.",

            "View code": "코드 보기", //小屏模式

            // 仓库缺失 README 提醒
            "Help people interested in this repository understand your project by adding a README.": "README를 추가해서 이 저장소에 관심 있는 사람들이 프로젝트를 이해하도록 도와주세요.",
            "Help people interested in this repository understand your project.": "이 저장소에 관심 있는 사람들이 프로젝트를 이해하도록 도와주세요.",
            "Add a README": "README 추가",

            // 右侧栏
            "Watchers": "소식 받는 사람",
            "Forks": "복사본(Fork)",
            // 与用户名同名仓库 编辑 README
            "is a special repository.": "은(는) 특별한 저장소예요.",
            "Its": "이 저장소의",
            "will appear on your public profile.": "이(가) 내 공개 프로필에 보여요.",
            "Edit README": "README 수정",
            "Visit profile": "프로필 보기",

            "is special. If you": "은(는) 특별해요. 만약",
            "make this a public repository": "공개 저장소로 바꾸면",
            ", its": ", 이 저장소의",
            "Go to Settings": "설정으로 가기",

            // 组织下.github 仓库 README
                "is a special repository. Create a": "은(는) 특별한 저장소예요. 다음을 만들면",
                "and it will appear on the organization's profile!": "조직 프로필에 보여요!",
                "Add profile README": "프로필 README 추가",

                "is a special repository.": "은(는) 특별한 저장소예요.",
                "will appear on the organization's profile.": "이(가) 조직 프로필에 보여요.",

            // 组织下.github-private 仓库 README
                "Add a README with an overview of your project.": "프로젝트를 소개하는 README를 추가하세요.",
                "The": " ",
                // [/will appear on ([^ ]+)'s member profile, visible only to organization members./, "将出现在 $1 的成员资料中，仅对组织成员可见。"],

            // "About": "关于"，
            "No description, website, or topics provided.": "소개, 웹사이트, 주제가 아직 없어요.",
            "Readme": "README",
            "Repository files navigation": "저장소 파일 메뉴",
            "Contributing": "참여 안내",
            "View license": "라이선스 보기",
                "GPL-3.0 license": "GPL-3.0 라이선스",
                "AGPL-3.0 license": "AGPL-3.0 라이선스",
                "LGPL-3.0 license": "LGPL-3.0 라이선스",
                "MIT license": "MIT 라이선스",
                "Apache-2.0 license": "Apache-2.0 라이선스",
                "CC-BY-SA-4.0 license": "CC-BY-SA-4.0 라이선스",
                "OFL-1.1 license": "OFL-1.1 라이선스",
                "0BSD license": "0BSD 라이선스",
                "BSD-3-Clause license": "BSD-3-Clause 라이선스",
                "CC0-1.0 license": "CC0-1.0 라이선스",
                "WTFPL license": "WTFPL 라이선스",
                "Unknown": "알 수 없음",
            "Code of conduct": "행동 규칙",
            "Security policy": "보안 정책",
            "Cite this repository": "이 저장소 인용하기",
                "If you use this software in your work, please cite it using the following metadata.": "작업에 이 소프트웨어를 쓰셨다면 아래 정보로 인용해 주세요.",
                "Learn more about CITATION files.": "인용(CITATION) 파일 더 알아보기.",
                "View citation file": "인용 파일 보기",
            "Activity": "활동",
            "Custom properties": "맞춤 속성",
            "star": "별",
            "stars": "별",
            "watching": "소식 받는 중",
            "fork": "복사본",
            "forks": "복사본",
            "Report repository": "저장소 신고",
            "Public repository": "공개 저장소", //小屏模式
            "Private repository": "비공개 저장소", //小屏模式

            // 仓库描述编辑 对话框
            "Edit repository details": "저장소 정보 수정",
                "characters remaining": "자 남음",
            "Description": "설명",
            "Short description of this repository": "이 저장소에 대한 짧은 설명",
            "Website": "웹사이트",
            "Enter a valid URL": "올바른 주소를 입력하세요",
            "Use your GitHub Pages website": "내 GitHub Pages 웹사이트 쓰기",
            "Topics": "주제",
                "(press backspace or delete to remove)": "(지우려면 백스페이스나 Delete 키)",
            "(separate with spaces)": "(띄어쓰기로 구분)",
            "Suggested:": "추천:",
                "Add this topic": "이 주제 추가",
                "Decline this topic": "이 주제 거절",
                    "This isn’t relevant": "관련 없어요",
                    "This is too specific": "너무 좁아요",
                    "This is too general": "너무 넓어요",
                    "I just don’t like it": "그냥 마음에 안 들어요",
            "Include in the home page": "첫 화면에 넣기",

                // 顶部提醒
                "Your repository details have been saved.": "저장소 정보를 저장했어요.",

            "Releases": "배포판",
                "No releases published": "올라온 배포판이 없어요",
                "Latest": "최신",
                "Create a new release": "새 배포판 만들기",
            // "Packages": "软件包",
                "No packages published": "올라온 패키지가 없어요",
                "Publish your first package": "첫 패키지 올리기",
            "Sponsor this project": "이 프로젝트 후원하기",
                "Learn more about GitHub Sponsors": "GitHub Sponsors 더 알아보기",
            "Used by": "이 저장소를 쓰는 곳",
            "Contributors": "참여자",
                "No contributors": "참여자 없음",
            "Environments": "실행 환경",
            "Deployments": "웹 게시 기록(Deployments)",
                "+ more deployments": "+ 게시 기록 더 보기",
            "Languages": "언어",

            // "branch": "分支",
            // "branches": "分支",
            // "release": "次发布",
            // "releases": "次发布",
            // "contributor": "个贡献者",
            // "contributors": "个贡献者",

        // 新版仓库概述
            // /<user-name>/<repo-name>#coc
                "Add a code of conduct": "행동 규칙 추가",
                "Define community standards, signal a welcoming and inclusive project, and outline procedures for handling abuse by adding a code of conduct.": "행동 규칙을 추가해서 커뮤니티 기준을 정하고, 누구나 환영하는 프로젝트임을 알리고, 악성 행동을 다루는 방법을 정하세요.",

            // /<user-name>/<repo-name>#license
                "License": "라이선스",
                "Add a license": "라이선스 추가",
                "Add a license to your repository to make it clear how others can use, change, and contribute to your project.": "라이선스를 추가해서 다른 사람이 이 프로젝트를 어떻게 쓰고, 고치고, 참여할 수 있는지 분명히 하세요.",

            // /<user-name>/<repo-name>#security
                "Add a security policy": "보안 정책 추가",
                "Help your community understand how to securely report security vulnerabilities for your project.": "이 프로젝트의 보안 약점을 안전하게 알리는 방법을 커뮤니티에 알려 주세요.",

        // Action 仓库 右侧栏
            "Suggested workflows": "추천 자동 작업",
            "Based on your tech stack": "내가 쓰는 기술에 맞춘 추천",
            "Set up": "설정하기",
            "Configure": "설정",
            "More workflows": "자동 작업 더 보기",
            "Dismiss suggestions": "추천 숨기기",

        // 仓库复刻中...
            // [/Forking ([^ ]+)/, "复刻 $1 中"], // 复刻中...
            "Generating your repository...": "저장소를 만드는 중...",
            "It should only take a few seconds.": "몇 초면 돼요.",
            "Refresh": "새로고침",

        // 初始化空仓库 /<user-name>/<repo-name>/
            "Start coding with Codespaces": "Codespaces로 코딩 시작하기",
                "Add a README file and start coding in a secure, configurable, and dedicated development environment.": "README 파일을 추가하고 안전하고 설정 가능한 전용 개발 환경에서 코딩을 시작하세요.",
                "Create a codespace": "Codespace 만들기",
            // 组织仓库
            "Set up GitHub Copilot": "GitHub Copilot 설정",
                "Use GitHub's AI pair programmer to autocomplete suggestions as you code.": "GitHub의 AI 짝꿍이 코딩하는 동안 다음 내용을 자동으로 추천해 줘요.",
                "Get started with GitHub Copilot": "GitHub Copilot 시작하기",
            "Add collaborators to this repository": "이 저장소에 공동 작업자 추가",
                "Search for people using their GitHub username or email address.": "GitHub 사용자 이름이나 이메일 주소로 사람을 찾으세요.",
                "Invite collaborators": "공동 작업자 초대",
            "Quick setup": "빠른 설정",
            "— if you’ve done this kind of thing before": "— 해 본 적이 있다면",
            "Set up in Desktop": "GitHub Desktop으로 설정",
            "Get started by": "시작하려면",
            "creating a new file": "새 파일을 만들거나",
            "uploading an existing file": "가지고 있는 파일을 올리세요",
            ". We recommend every repository include a": ". 모든 저장소에 이것을 넣길 추천해요:",
            ", and": ", 및",
            "…or create a new repository on the command line": "…또는 명령줄에서 새 저장소 만들기",
            "…or push an existing repository from the command line": "…또는 명령줄에서 기존 저장소 올리기",
            "…or import code from another repository": "…또는 다른 저장소에서 코드 가져오기",
            "You can initialize this repository with code from a Subversion, Mercurial, or TFS project.": "Subversion, Mercurial, TFS 프로젝트의 코드로 이 저장소를 시작할 수 있어요.",
            "Import code": "코드 가져오기",
            "ProTip!": "유용한 팁!",
                "Use the URL for this page when adding GitHub as a remote.": "GitHub를 원격 저장소로 추가할 때 이 페이지 주소를 쓰세요.",

        // 文件管理器 /<user-name>/<repo-name>/tree/<branch>/<文件夹路径>/
          // /<user-name>/<repo-name>/?search=1
          // /<user-name>/<repo-name>/tree/?search=1
            // 文件树侧边栏
                "Expand file tree": "파일 목록 펼치기",
                "Collapse file tree": "파일 목록 접기",
                "Search this repository": "이 저장소에서 검색",

                // 搜索框
                    "Go to file": "파일 찾기",
                        "No matches found": "맞는 결과가 없어요",
                        "Go to folder": "폴더로 가기",
                        "See all results": "모든 결과 보기",

            "Add file": "파일 추가",
                // 添加文件 下拉菜单
                "Create new file": "새 파일 만들기",
                "Upload files": "파일 올리기",

            // 新三个点
                "Copy path": "경로 복사",
                "Copy permalink": "고정 링크 복사",
                "Delete directory": "폴더 삭제",
                "View options": "보기 옵션",
                    "Center content": "가운데 정렬",

            "Copied path!": "✅ 경로를 복사했어요!",

            "History": "이력",

            "Top": "맨 위",
            "Jump to file": "파일로 바로 가기",

            "Name": "이름",
            "Last commit message": "마지막 저장 메시지",
            "Last commit date": "마지막 저장 날짜",

            // 编辑按钮
            "Edit README": "README 수정", // md 文件

            // 超过 1000 个文件截断提示
            "Sorry, we had to truncate this directory to": "죄송해요, 이 폴더는 다음 개수까지만 보여 줘요:",
                "files.": "개 파일.",
                "entries were": "개 항목이",
                "omitted from the list. Latest commit info may be omitted.": "목록에서 빠졌어요. 최근 저장 정보가 빠질 수 있어요.",

        // 文件管理器 - 议题模板 /<user-name>/<repo-name>/tree/<branch>/.github/ISSUE_TEMPLATE
            "Customize the issue creation experience with a": "글 쓰기 화면을 바꾸려면 다음 파일을 쓰세요:",
            "file.": "파일.",
            "Learn more about configuring a template chooser.": "양식 고르기 화면 설정 더 알아보기.",

    },
    "regexp": [ // 正则翻译
        // 个人仓库 贡献和同步复刻操作后 信息提示条
        [/Successfully fetched and fast-forwarded from upstream ([^ ]+)\./, "원본 $1에서 가져와 맞췄어요."],
        [/Successfully discarded changes and synchronized branch to match upstream ([^ ]+)\./, "변경 내용을 버리고 원본 $1과 똑같이 맞췄어요."],
        ...I18N["ko"]["repository-public"]["regexp"],
        [/^(\d+) characters? remaining$/, "$1자 더 쓸 수 있어요"],
        [/^Subscribe to events for ([^\s/]+\/[^\s/]+)$/, "$1 알림 받을 일"],
        [/^Showing ([\d,]+) files?\.$/, "파일 $1개 표시."],
        [/^Selected: (.+)$/, "선택됨: $1"],
        [/More than (\d+) unreleased commits since ([^ ]+)/, "$2 이후 아직 배포판에 없는 저장 기록 $1개 이상"],
        [/(\d+) unreleased commits since ([^ ]+)/, "$2 이후 아직 배포판에 없는 저장 기록 $1개"],
        [/commits by (.+)/, "$1 님의 저장 기록"],
        [/Signed-off-by: (.*)/, "서명한 사람: $1"], // TODO: 修复该词条翻译不生效问题
        [/Branch ([^ ]+) was renamed to ([^ ]+)./, "작업 갈래 $1의 이름이 $2(으)로 바뀌었어요."],
        [/Your ([^ ]+) branch isn't protected/, "내 $1 작업 갈래가 보호되지 않아요"], // 仓库主页 分支保护
        [/([\d,]+) Commits?/, "저장 기록 $1개"], // 新版仓库概述
        [/Create a codespace on (.+)/, "$1에서 Codespace 만들기"], // 仓库主页 创建代码空间
        [/Create codespace on (.+)/, "$1에서 Codespace 만들기"],
        [/Codespace \"(.+)\" stopped./, "Codespace “$1”을(를) 멈췄어요."],
        [/Codespace \"(.+)\" deleted./, "Codespace “$1”을(를) 삭제했어요."],
        [/Are you sure you want to delete (.+)\?/, "$1을(를) 삭제할까요?"],
        [/Sponsor ([^ ]+)?/, "$1 후원하기"], // 赞助按钮 对话框 标题
        [/\+ ([\d,]+) releases?/, "+ 배포판 $1개"], // 仓库首页右侧栏 发行版
        [/\+ ([\d,]+) packages?/, "+ 패키지 $1개"], // 仓库首页右侧栏 软件包
        [/\+ ([\d,]+) contributors?/, "+ 참여자 $1명"], // 仓库首页右侧栏 贡献者
        [/\+ ([\d,]+) environments?/, "+ 실행 환경 $1개"], // 仓库首页右侧栏 环境
        [/\+ ([\d,]+) deployments?/, "+ 웹 게시 기록 $1개"], // 仓库首页右侧栏 部署
        // 同步复刻
        [/Update branch to keep this branch up-to-date by syncing (\d+) commits? from the upstream repository./, "원본 저장소에서 저장 기록 $1개를 가져와 이 작업 갈래를 최신으로 맞추세요."],
        [/This branch is not behind the upstream ([^ ]+)/, "이 작업 갈래는 원본 $1보다 뒤처지지 않았어요"],
        [/Discard (\d+) commits? to make this branch match the upstream repository. (\d+) commits? will be removed from this branch./, "저장 기록 $1개를 버리고 원본과 똑같이 맞춰요. 이 작업 갈래에서 저장 기록 $2개가 지워져요."],
        [/Discard (\d+) commits?/, "저장 기록 $1개 버리기"],
        [/Successfully fetched and merged from upstream ([^ ]+)/, "원본 $1에서 가져와 합쳤어요."],
        // 贡献
        [/This branch is not ahead of the upstream ([^ ]+)\./, "이 작업 갈래는 원본 $1보다 앞선 내용이 없어요."],
        [/This branch is (\d+) commits? ahead of ([^ ]+)\./, "이 작업 갈래는 $2보다 저장 기록 $1개 앞서 있어요."],
        // 个人仓库当前分支状态
        [/This branch is up to date with ([^ ]+)\./, "이 작업 갈래는 $1과 같은 최신 상태예요."],
        [/(\d+) commits? ahead/, "저장 기록 $1개 앞섬"],
        [/(\d+) commits? behind/, "저장 기록 $1개 뒤처짐"],
        [/(\d+) commits?/, "저장 기록 $1개"], // 新版仓库概述
        [/Save (.+?) to your computer and use it in GitHub Desktop./, "$1을(를) 내 컴퓨터에 저장하고 GitHub Desktop에서 쓰세요."],
        [/Available on paid plans\. Try it with Copilot Pro\s*[—-]\s*free for (\d+) days?\.?/, "유료 요금제에서 쓸 수 있어요. Copilot Pro로 써 보세요 — $1일 무료."],
        [/Available on paid plans\. Try it with Copilot Pro\s*[—-]\s*free for (\d+) days? before\.?/, "유료 요금제에서 쓸 수 있어요. Copilot Pro로 써 보세요 — $1일 무료."],
        [/free for (\d+) days? before\.?/, "$1일 무료."],
        [/Save time by offloading testing, dependency upgrades, migrations and maintenance to agents\.\s*Create pull requests from Copilot Chat, CLI, IDEs,? or assign an [Ii]ssue to Copilot to get started\./, "테스트, 부품 업그레이드, 옮기기, 유지 관리를 에이전트에게 맡겨 시간을 아끼세요. Copilot 대화, CLI, 개발 도구에서 수정 제안을 만들거나, 문의·버그 글을 Copilot에게 맡겨 시작하세요."],
        [/Forking ([^ ]+)/, "$1 복사하는 중"], // 复刻中...
        [/Fork your own copy of ([^ ]+)/, "$1을(를) 내 계정으로 복사"], // 复刻按钮提示
        [/will appear on ([^ ]+)'s member profile, visible only to organization members./, "이(가) 조직 회원에게만 보이는 $1 님의 회원 프로필에 나와요."],
        [/and ([^ ]+) were installed on this repository/, "및 $1이(가) 이 저장소에 설치됐어요"], // 顶部提示：市场应用（如果有）
        [/([^ ]+) and (\d+) other licenses found/, function(all, lic, num){
            var licKey = {'Unknown': '알 수 없음'};
            return (licKey[lic] || lic) + ' 외 라이선스 ' + num + '개';
        }],
        [/First (\d+) files? shown./, "처음 파일 $1개만 보여 줘요."],
        [/Copy \"(.+)\" to clipboard/, "“$1”을(를) 클립보드에 복사"],
        // 代码 -> 代码空间
        [/(\d+) changes?/, "변경 $1개"],
        [/(.+) has unpushed changes, are you sure you want to delete\?/, "$1에 아직 올리지 않은 변경 내용이 있어요. 정말 지울까요?"],
        // 标星
        [/Star ([^ ]+)/, "$1에 별 주기"],
        [/Unstar ([^ ]+)/, "$1 별 취소"],
    ],
    "title": {
        "regexp": [
            [/(.+) at (.+?) · (.+)/, "$1 · 작업 갈래 $2 · $3"],
            [/(.+) at (.+)/, "$1 · 작업 갈래 $2"],
        ],
    },
}));
defineI18nAlias(I18N["ko"], "repository/tree", "repository");

defineI18nPage(I18N["ko"], "repository/releases", () => ({ // 仓库 - 发行版页面
    "static": { // 静态翻译
        ...I18N["ko"]["repository-public"]["static"],

        // 发行版 页面 /<user-name>/<repo-name>/releases
            "Releases": "배포판",
            // 无发行版时
            "There aren’t any releases here": "아직 배포판이 없어요",
            "You can create a release to package software, along with release notes and links to binary files, for other people to use. Learn more about releases in": "배포판을 만들어 프로그램을 묶고, 설명과 설치 파일 링크를 함께 올려 다른 사람이 쓸 수 있게 할 수 있어요. 배포판에 대해 더 알아보기:",
            "our docs": "도움말 문서",
            "Releases are powered by": "배포판은",
            "tagging specific points of history": "저장소의 특정 시점에 버전 표시를 붙여서",
            "in a repository. They’re great for marking release points like": "만들어요. 이런 버전 이름을 붙이기 좋아요:",
            "Create a new release": "새 배포판 만들기",

            // 有发行版时
            "Draft a new release": "새 배포판 초안 쓰기",
            "Find a release": "배포판 찾기",

                // 搜索未找到
                "No releases found": "배포판이 없어요",
            // 左侧栏
            "On this page": "이 페이지 목차",
            "Collapse sidebar": "옆 창 접기",
            "Expand sidebar": "옆 창 펼치기",
            "Pre-release": "시험판",
            "Latest": "최신",
            "Draft": "초안",

            "Release list": "배포판 목록",

            "Compare": "비교",
                "Choose a tag to compare": "비교할 버전 고르기",
                "Find a tag": "버전 표시 찾기",
                "View all tags": "모든 버전 표시 보기",

            "Read more": "더 읽기",
            "Contributors": "참여자",
            "Assets": "내려받을 파일",
            "Source code": "소스 코드", // 뒤에 " (zip)", " (tar.gz)"가 따로 붙어요
            // [/Show all (\d+) assets?/, "显示所有 $1 个资产？"],

            "Join discussion": "토론 참여",

            // [/Edit: (.*)/, "编辑：$1"],
            // [/Delete: (.*)/, "删除：$1"],

        // 发行版 标签卡 /<user-name>/<repo-name>/tags
            "Create release": "배포판 만들기",
            "Edit release": "배포판 수정",

            "Toggle commit message": "저장 메시지 보이기/숨기기",

            "Notes": "설명",
            "Downloads": "내려받기",

            "Delete tag": "버전 표시 삭제",
                    "Delete this tag?": "이 버전 표시를 지울까요?",
                // 删除标签 对话框
                    "This will delete the information for the tag": "다음 버전 표시 정보를 지워요:",
                    "and cannot be undone.": "되돌릴 수 없어요.",
                    "Delete this tag": "이 버전 표시 지우기",

        // 某个发行版标签 /<user-name>/<repo-name>/releases/tag/<tag>
            // 不存在发行版时
            // "Create release": "创建发行版",
            "from tag": "버전 표시에서",
            // "Edit": "编辑",
            "release": "배포판",

            // "Read release notes": "阅读发布说明",
            // 状态词
            "released this": "배포함",
            "tagged this": "버전 표시를 붙임",
            "drafted this": "초안을 씀",
            "Delete tag?": "버전 표시를 지울까요?",

            // 删除标签对话框
            "This will delete the information for this tag and cannot be undone.": "이 버전 표시 정보를 지우면 되돌릴 수 없어요.",
            "I understand, delete this tag": "알겠어요, 이 버전 표시를 지울게요",

            // 存在发行版时
            // 15 commits to master since this release

            "Delete release": "배포판 삭제",
            "Delete this release?": "이 배포판을 지울까요?",
            // 删除发行版对话框
            // "This will delete the information for this release.": "这将会删除该发行版的信息。",
                "This will delete the information for the release": "다음 배포판 정보를 지워요:",
            "Delete this release": "이 배포판 지우기",

            // 顶部提醒框
            "Your tag was removed": "버전 표시를 지웠어요",
            "Your release was removed": "배포판을 지웠어요",

        // 创建发行版 /releases/new 和 编辑发行版 /releases/edit/<tag>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            // 提醒条
            "This is a draft and won’t be seen by the public unless it’s published.": "초안이라서 올리기 전에는 다른 사람에게 보이지 않아요.",
            "This is a draft and won’t be seen by the public unless it is published": "초안이라서 올리기 전에는 다른 사람에게 보이지 않아요",
            "Discard draft": "초안 버리기",

            "New Release": "새 배포판", // 上方
            "New release": "새 배포판", // 下方

            "Release notes": "배포판 설명",
                "Select a previous tag to create generated release notes": "이전 버전 표시를 고르면 설명을 자동으로 만들어 줘요",

            "Choose a tag": "버전 표시 고르기",
                "Find or create a new tag": "버전 표시 찾기 또는 새로 만들기",
                "Search or create a new tag": "버전 표시 찾기 또는 새로 만들기",
            "Tag:": "버전 표시:",
                "Select tag": "버전 표시 고르기",
                "Create new tag": "새 버전 표시 만들기",
            "Target:": "대상:",
                "Pick a branch or recent commit": "작업 갈래나 최근 저장 기록 고르기",
                "Filter branches…": "작업 갈래 거르기…",
                "Filter recent commits…": "최근 저장 기록 거르기…",
                "Recent Commits": "최근 저장 기록",
            "Choose an existing tag, or create a new tag on publish": "이미 있는 버전 표시를 고르거나, 올릴 때 새로 만드세요",
            "Choose an existing tag, or create a new tag when you publish this release.": "이미 있는 버전 표시를 고르거나, 이 배포판을 올릴 때 새로 만드세요.",

            "Loading tag information…": "버전 표시 정보를 불러오는 중…",
            "Create new tag:": "새 버전 표시 만들기:",
            // 在筛选标签框输入 标签时
            "on publish": "올릴 때",
            // 输入结果
            "Duplicate tag name": "버전 표시 이름이 겹쳐요",
                "This tag already has release notes. Would you like to": "이 버전 표시에는 이미 설명이 있어요. 다음을 할까요:",
                "edit them?": "설명을 수정할까요?",
                "edit the existing notes": "기존 설명 수정",
                "Existing tag": "이미 있는 버전 표시",
            "Invalid tag name": "올바르지 않은 버전 표시 이름",
                "We weren’t able to create the release for you. Make sure you have a valid tag.": "배포판을 만들지 못했어요. 버전 표시가 올바른지 확인하세요.",
                "There was an error creating your Release: tag name can't be blank, tag name is not well-formed, published releases must have a valid tag.": "배포판을 만들다 오류가 났어요: 버전 표시 이름이 비었거나 형식이 틀렸어요. 올리는 배포판에는 올바른 버전 표시가 있어야 해요.",
                "We can’t create a tag with this name. Take a look at the suggestions in the sidebar for example tag names.": "이 이름으로는 버전 표시를 만들 수 없어요. 옆 창의 이름 예시를 참고하세요.",
            "Excellent! This tag will be created from the target when you publish this release.": "좋아요! 이 배포판을 올릴 때 대상에서 이 버전 표시가 만들어져요.",

            "Release title": "배포판 제목",
            "Previous tag:": "이전 버전 표시:",

            "Previous tag": "이전 버전 표시",
                "Auto": "자동",
                "auto": "자동",
                "Select previous tag to compare": "비교할 이전 버전 표시 고르기",
                    "Find previous tag": "이전 버전 표시 찾기",
            "Generate release notes": "배포판 설명 자동 만들기",
                "Select a valid tag to automatically add the Markdown for all the merged pull requests from this diff and contributors of this release": "올바른 버전 표시를 고르면 이번에 반영된 수정 제안과 참여자 목록을 Markdown으로 자동 추가해요",
                "Automatically add the Markdown for all the merged pull requests from this diff and contributors of this release": "이번에 반영된 수정 제안과 참여자 목록을 Markdown으로 자동 추가해요",
                "Clear existing notes to automatically add the Markdown for all the merged pull requests from this diff and contributors of this release": "기존 설명을 지우고 이번에 반영된 수정 제안과 참여자 목록을 Markdown으로 자동 추가해요",

                "There were no pull requests associated with the commits included in this release.": "이 배포판의 저장 기록과 연결된 수정 제안이 없어요.",

            "Describe this release": "이 배포판을 설명하세요",

            // 编辑器按钮(老版)
                "Add heading text": "제목 넣기",
                "Add bold text, <Ctrl+b>": "굵게, <Ctrl+b>",
                "Add italic text, <Ctrl+i>": "기울임, <Ctrl+i>",
                "Add a quote, <Ctrl+Shift+.>": "인용 넣기, <Ctrl+Shift+.>",
                "Add code, <Ctrl+e>": "코드 넣기, <Ctrl+e>",
                "Add a link, <Ctrl+k>": "링크 넣기, <Ctrl+k>",
                "Add a bulleted list, <Ctrl+Shift+8>": "글머리 목록 넣기, <Ctrl+Shift+8>",
                "Add a numbered list, <Ctrl+Shift+7>": "번호 목록 넣기, <Ctrl+Shift+7>",
                "Add a task list, <Ctrl+Shift+l>": "체크리스트 넣기, <Ctrl+Shift+l>",
                "Directly mention a user or team": "사용자나 팀 바로 언급하기",
                "Reference an issue, pull request or discussion": "글, 수정 제안, 토론 참조하기",
                "Add saved reply": "저장한 답글 넣기",
                    "Select a reply": "답글 고르기",
                        "Filter saved replies": "저장한 답글 거르기",
                        "Create a new saved reply": "자주 쓰는 답글 새로 만들기",
                "Attach files by dragging & dropping, selecting or pasting them.": "끌어다 놓기, 선택, 붙여넣기로 파일을 첨부하세요.",

            // 附加文件
            "Attach binaries by dropping them here or selecting them.": "여기에 끌어다 놓거나 골라서 설치 파일을 첨부하세요.",
            "Uploading your release now…": "배포판을 올리는 중…",
            "Uploading your file now…": "파일을 올리는 중…",
            "An attachment with that filename already exists.": "같은 이름의 첨부 파일이 이미 있어요.",
            "Try a different file.": "다른 파일로 해 보세요.",
            "We don’t support that file type.  try zipping it.": "지원하지 않는 파일 형식이에요. 압축해서 올려 보세요.",
            "Try another file.": "다른 파일로 해 보세요.",
            "Yowza, that’s a big file.": "와, 파일이 정말 크네요.",
            "Try again": "다시 시도하세요:",
            "With a file smaller than 2GB.": "2GB보다 작은 파일로.",
            "This file is empty.": "빈 파일이에요.",
            "with a file that’s not empty.": "내용이 있는 파일로.",
            "Something went really wrong, and we can’t process that file.": "문제가 생겨서 그 파일을 처리할 수 없어요.",
            "Try again.": "다시 시도하세요.",

            // "Delete and try uploading this file again.": "删除并重新上传。",
            "Upload failed. Delete and try uploading this file again.": "올리지 못했어요. 지우고 다시 올려 보세요.",
            "will be deleted": "이(가) 지워져요",
            "Remove": "빼기",
            "Undo": "되돌리기",

            "Set as a pre-release": "시험판으로 설정",
                "This release is labeled as non-production ready.": "이 배포판은 아직 정식으로 쓰기엔 이른 시험판이에요.",
                "This release will be labeled as non-production ready": "이 배포판은 정식으로 쓰기엔 이른 시험판으로 표시돼요",
            "Create a discussion for this release": "이 배포판에 대한 토론 만들기",
                "People will be able to leave comments and reactions on this release using Discussions.": "사람들이 토론방에서 이 배포판에 댓글과 반응을 남길 수 있어요.",
                        "Category:": "분류:",
                            "Announcements": "공지",
                            "General": "일반",
                            "Ideas": "아이디어",
                            "Polls": "투표",
                            "Q&A": "질문과 답변",
                            "Show and tell": "자랑하기",
            "Set as the latest release": "최신 배포판으로 설정", //edit
                "This release is labeled as the latest for this repository.": "이 배포판은 이 저장소의 최신 배포판으로 표시돼 있어요.",
                "This release will be labeled as the latest for this repository.": "이 배포판이 이 저장소의 최신 배포판으로 표시돼요.",

            "Publish release": "배포판 올리기",
                "Publishing…": "올리는 중…",
            "Update release": "배포판 업데이트",
                "Saving release…": "배포판 저장 중…",
            "Save draft": "초안 저장",
            "Saved!": "저장했어요!",
            "Saving draft failed. Try again?": "초안을 저장하지 못했어요. 다시 시도할까요?",

            // 丢弃草案 对话框
            "Are you sure?": "정말 할까요?",
            "This will delete the information for this draft.": "이 초안 정보를 지워요.",
            "Delete this draft": "이 초안 지우기",
            "Release label": "배포판 표시",
                "None": "없음",
                "Label release as non-production ready": "시험판으로 표시",
                "Label release as the latest for this repository": "이 저장소의 최신 배포판으로 표시",
            "Additional settings": "추가 설정",

            // 右侧栏
            "Tagging suggestions": "버전 표시 이름 추천",
            "It’s common practice to prefix your version names with the letter": "버전 이름 앞에는 보통 이 글자를 붙여요:",
            ". Some good tag names might be": ". 좋은 이름 예시:",
            "If the tag isn’t meant for production use, add a pre-release version after the version name. Some good pre-release versions might be": "정식으로 쓸 버전이 아니라면 버전 이름 뒤에 시험판 표시를 붙이세요. 좋은 예시:",

            "Semantic versioning": "유의적 버전 규칙",
            "If you’re new to releasing software, we highly recommend to": "배포판을 처음 만든다면 꼭 이것부터 보세요:",
            "learn more about semantic versioning.": "유의적 버전 규칙 더 알아보기.",

            "A newly published release will automatically be labeled as the latest release for this repository.": "새로 올린 배포판은 이 저장소의 최신 배포판으로 자동 표시돼요.",
            "If \'Set as the latest release\' is unchecked, the latest release will be determined by higher semantic version and creation date.": "'최신 배포판으로 설정'을 끄면 버전 번호가 높고 만든 날이 늦은 것이 최신이 돼요.",
            "Learn more about release settings.": "배포판 설정 더 알아보기.",

       // 创建 Action 发行版到市场 /releases/new?marketplace 和 编辑 /releases/edit/... >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
            "Release Action": "Action 배포",
                "Publish this release to the GitHub Marketplace": "이 배포판을 GitHub Marketplace에 올리기",
                "You must": "먼저",
                "accept the GitHub Marketplace Developer Agreement": "GitHub Marketplace 개발자 약관에 동의해야",
                "before publishing an Action.": "Action을 올릴 수 있어요.",

                "Publish this Action to the GitHub Marketplace": "이 Action을 GitHub Marketplace에 올리기",
                "Your Action will be discoverable in the Marketplace and available in GitHub search.": "내 Action을 Marketplace와 GitHub 검색에서 찾을 수 있게 돼요.",

                "Your action.yml needs changes before it can be published.": "올리기 전에 action.yml을 고쳐야 해요.",
                "Everything looks good! You have all the required information.": "모두 좋아요! 필요한 정보가 다 있어요.",

                "Name": "이름",
                    "- Name must be unique. Cannot match an existing action, user or organization name.": "- 이름은 하나뿐이어야 해요. 기존 Action, 사용자, 조직 이름과 같으면 안 돼요.",
                "Description": "설명",
                "Icon": "아이콘",
                "Color": "색",

                "A README exists.": "README가 있어요.",

                "Primary Category": "주 분류",
                    "Choose an option": "고르세요",
                "Another Category": "다른 분류",
                    "— optional": "— 선택",

        // 发行版评论
            "No significant changes": "큰 변화 없음", // GitHub Action 生成的发行版

        // 反应相关
            "You reacted": "내가 반응함",
            "All reactions": "모든 반응", // Android UA

    },
    "regexp": [ // 正则翻译
        [/Show all (\d+) assets?/, "내려받을 파일 $1개 모두 보기"],
        [/(\d+) commits?/, "저장 기록 $1개"],
        [/to ([^ ]+) since this release/, "(이 배포판 이후 $1에 쌓인 저장 기록)"],  // $1 分支在此发行版之后有 xxx 个提交
        [/This will delete the information for the release ([^ ]+)./, "$1 배포판 정보를 지워요."],
        [/Toggle (.*)'s commit message/, "$1의 저장 메시지 보이기/숨기기"],
        [/Edit: (.*)/, "수정: $1"],
        [/Delete: (.*)/, "삭제: $1"],
        [/Remove attached binary ([^ ]+)/, "$1 첨부 파일 빼기"],
        [/and (\d+) other contributors/, "외 참여자 $1명"],
        [/You and (\d+) others? reacted/, "나와 $1명이 반응함"],
        [/^([^ ]+) and ([^ ]+)/, "$1, $2"], // 发行版 - 贡献者（2位
        [/(\d+) (people|person) reacted/, "$1명이 반응함"],
        [/There are no releases containing \"([^ ]+)\"./, "“$1”이(가) 들어간 배포판이 없어요."],
        [/Edit (.+)/, "$1 수정"],
        [/^([^ ]+) will be created on publish/, "$1은(는) 올릴 때 만들어져요"],
        [/^([^ ]+) is used by another release/, "$1은(는) 이미 다른 배포판에서 쓰고 있어요"], // 省略部分内容
        ...I18N["ko"]["repository-public"]["regexp"],
    ],
    "title": {
        "regexp": [
            [/Releases?/, "배포판"],
            [/Tags/, "버전 표시"],
            [/New release/, "새 배포판"],
        ],
    },
}));
defineI18nAlias(I18N["ko"], "repository/tags", "repository/releases");

defineI18nPage(I18N["ko"], "stars", () => ({ // 星标 https://github.com/stars/<user-name>
    "static": { // 静态翻译
        "Your Stars": "내가 별 준 저장소",
        "Browse your starred repositories and topics": "내가 별 준 저장소와 주제 둘러보기",
        "Your Starred Repositories": "내가 별 준 저장소",
        "Browse your starred repositories": "내가 별 준 저장소 둘러보기",
        "Your Starred Topics": "내가 별 준 주제",
        "Browse your starred topics": "내가 별 준 주제 둘러보기",

        "Browse starred repositories and topics": "별 준 저장소와 주제 둘러보기",
        "Starred Repositories": "별 준 저장소", // 他人
        "Browse starred repositories": "별 준 저장소 둘러보기", // 他人
        "Starred Topics": "별 준 주제", // 他人
        "Browse starred topics": "별 준 주제 둘러보기", // 他人

        "Search stars…": "별 준 항목 검색…",
        "Sort:": "정렬:",
            // 筛选下拉
            "Sort options": "정렬 옵션",
            "Recently starred": "최근 별 준 순",
            "Recently active": "최근 활동 순",
            "Most stars": "별 많은 순",

        "Sponsor": "후원하기",
        "Unstar": "별 줌",
        "See all starred repositories": "별 준 저장소 모두 보기",
        "See all starred topics": "별 준 주제 모두 보기",

        "You don’t have any starred topics, yet.": "아직 별 준 주제가 없어요.",
        "As you": "GitHub를",
        "explore GitHub": "둘러보다가",
        "star topics to save them for later and they’ll show up here.": "마음에 드는 주제에 별을 주면 나중에 보도록 여기에 모여요.",

        // 右侧栏
        "All stars": "모든 별",
        "All repositories": "모든 저장소",
        "Your repositories": "내 저장소",
        "Others’ repositories": "다른 사람의 저장소",
        "Topics": "주제",

        "Filter by languages": "언어로 거르기",
        "Jump to a friend": "친구에게 가기",
    },
    "regexp": [ // 正则翻译
    ],
    "title": {
        "static": {
            "Your starred topics": "내가 별 준 주제",
        },
    },
}));

defineI18nPage(I18N["ko"], "search", () => ({ // 搜索页面
    "static": { // 静态翻译
        "More than": "초과:",
        "ms": "밀리초", // 时间，前面"结果"走正则匹配
        "View topic": "주제 보기", //搜索结果中的主题
        // 搜索 https://github.com/search >>>>>>>>>>>>>>>>>>>>>>>>
            "Search GitHub": "GitHub 검색",

            // ProTip
            "ProTip!": "유용한 팁!",
            "Press the": "다시 누르세요:",
            "key to activate the search input again and adjust your query.": "키를 누르면 검색창이 다시 켜져 검색어를 고칠 수 있어요.",
            "For an": "더 자세한",
            "advanced search": "고급 검색",
            ", use our": "을 하려면 이것을 쓰세요:",
            "prefixes": "접두어",

            // 搜索技巧 对话框 (忽略 不翻译)
            "Search cheat sheet": "검색 요령표",
            "GitHub’s search supports a variety of different operations. Here’s a quick cheat sheet for some of the common searches.": "GitHub 검색은 여러 조건을 쓸 수 있어요. 자주 쓰는 검색 요령을 모았어요.",
            "For more information, visit our": "더 알아보려면 다음을 보세요:",
            "search help section": "검색 도움말",
            "Basic search": "기본 검색",
            "This search": "이 검색어는",
            "Finds repositories with…": "이런 저장소를 찾아요…",
            "Repository search": "저장소 검색",
            "Code search": "코드 검색",
            "Issue search": "문의·버그 글 검색",
            "User search": "사용자 검색",

        // 搜索结果页面 https://github.com/search?q=  >>>>>>>>>>>>>>>>>>>>>>>>
            // 左侧菜单
            "Filter by": "거르기",
            "Code": "코드",
            "Repositories": "저장소",
            "Commits": "저장 기록",
            "Discussions": "토론방(Discussions)",
            "Topics": "주제",
            "Users": "사용자",

            "States": "상태",

            "Languages": "언어",
            "More languages...": "언어 더 보기...",

            // &type=code
            "Files with identical content are grouped together.": "내용이 같은 파일은 한데 묶었어요.",
                "Hide these extra files instead": "이 중복 파일 숨기기",

            "More repositories...": "저장소 더 보기...",
            "Paths": "경로",
            "More directories...": "폴더 더 보기...",

            // &type=registrypackages
            "Types": "종류",

            // &type=issues
            "State": "상태",

            "Advanced": "고급",
                "Owner": "주인",
                "Size": "크기",
                "Number of followers": "팔로워 수",
                "Number of forks": "복사본 수",
                "Number of stars": "별 수",
                "Date created": "만든 날",
                "Date pushed": "마지막으로 올린 날",
                "Topic": "주제",
                "License": "라이선스",
                "Archived": "보관됨(수정 중단)",

                // &type=code
                "Symbol": "코드 요소",
                "Exclude archived": "보관된 것 빼기",

                // &type=issues
                "Close reason": "닫은 이유",
                "Has linked pull request": "연결된 수정 제안 있음",
                "Author": "작성자",
                "Assignee": "담당자",
                "Mentioned user": "언급된 사용자",
                "Mentioned team": "언급된 팀",
                "Commenter": "댓글 단 사람",
                "Involved user": "관련된 사용자",
                "Label": "분류 표시",
                "Milestone": "목표 일정",
                "Number of comments": "댓글 수",
                "Number of interactions": "반응 수",

                // &type=pullrequests
                "CI status": "자동 검사(CI) 상태",
                "Review status": "검토 상태",
                "Merged": "반영됨",
                "Not merged": "반영 안 됨",

                // &type=discussions
                "Organization": "조직",
                "Involves user": "관련된 사용자",

                // &type=users
                "Full name": "전체 이름",
                "Location": "지역",
                "Language": "프로그래밍 언어",
                "Sponsorable": "후원 가능",

                // &type=commits
                "Committer": "저장한 사람",
                "Author email": "작성자 이메일",
                "Committer email": "저장한 사람 이메일",
                "Merge commits": "합치기 저장 기록",
                "Hash": "해시값",
                "Parent hash": "이전 해시값",
                "Tree hash": "폴더 해시값",

            "Advanced search": "고급 검색",
                // &type=wikis
                "User": "사용자",
                "Repository": "저장소",
                "Last updated date": "마지막 업데이트 날짜",
                // &type=topics
                "Curated topics": "엄선한 주제",
                "Featured topics": "추천 주제",
                "Number of repositories": "저장소 수",
                "Creation date": "만든 날",

            "Cheat sheet": "검색 요령",
            "Sort by:": "정렬:",

            "Sort by": "정렬", // Android UA
                // 筛选下拉
                // &type=repositories
                "Sort options": "정렬 옵션",
                "Best match": "가장 잘 맞는 순",
                "Most stars": "별 많은 순",
                "Fewest stars": "별 적은 순",
                "Most forks": "복사본 많은 순",
                "Fewest forks": "복사본 적은 순",
                "Recently updated": "최근 업데이트 순",
                "Least recently updated": "오래전 업데이트 순",
                // 提交
                "Recently committed": "최근 저장 순",
                "Least recently committed": "오래전 저장 순",
                "Recently authored": "최근 작성 순",
                "Least recently authored": "오래전 작성 순",
                // 议题
                "Most commented": "댓글 많은 순",
                "Least commented": "댓글 적은 순",
                "Newest": "최신순",
                "Oldest": "오래된 순",
                // 讨论
                "Highest score": "점수 높은 순",
                "Lowest score": "점수 낮은 순",
                // 软件包
                "Most downloads": "내려받기 많은 순",
                "Fewest downloads": "내려받기 적은 순",
                // 用户
                "Most followers": "팔로워 많은 순",
                "Fewest followers": "팔로워 적은 순",
                "Most recently joined": "최근 가입 순",
                "Fewest recently joined": "오래전 가입 순",
                "Least recently joined": "오래전 가입 순",
                "Most repositories": "저장소 많은 순",
                "Fewest repositories": "저장소 적은 순",

            "More options": "옵션 더 보기",
            "your search": "내 검색", // Android UA
            "View search docs": "검색 도움말 보기",

            // 部分状态词
            "Updated": "업데이트:", // &type=repositories
            "committ": "저장",
            "committed": "저장함", // &type=commits
            "Opened": "열림:", // &type=issues
            "Last updated": "최근 업데이트", // &type=wikis
            "posted": "올림", // &type=discussions

            // 保存对话框
            "Create saved search": "검색 저장하기",
                "Use saved searches to filter your results more quickly": "검색을 저장해 두면 결과를 더 빨리 거를 수 있어요",
                "Name": "이름",
                "Query": "검색식",
                "To see all available qualifiers, see our": "쓸 수 있는 검색 조건 전체는 다음을 보세요:",
                "documentation": "도움말 문서",

                "Name has already been taken": "이미 쓰고 있는 이름이에요",

            // &type=repositories
                "Sponsor": "후원하기",
                // [/Sponsor ([^ ]+)?/, "赞助 $1"], // 赞助按钮 对话框 标题
                // 赞助对话框
                "External links": "외부 링크",
                "Learn more about funding links in repositories": "저장소 후원 링크 더 알아보기",
                "Report abuse": "신고하기",

                // 右侧栏
                    "Sponsor open source projects you depend on": "내가 쓰는 오픈 소스 프로젝트를 후원하세요",
                    "Contributors are working behind the scenes to make open source better for everyone—give them the help and recognition they deserve.": "참여자들은 모두를 위해 오픈 소스를 더 좋게 만들려고 뒤에서 애쓰고 있어요. 그들에게 마땅한 도움과 인정을 보내 주세요.",
                    "Explore sponsorable projects": "후원할 수 있는 프로젝트 둘러보기",

                    "How can we improve search?": "검색을 어떻게 개선하면 좋을까요?",
                    "Give feedback": "의견 보내기",
                        // 对话框
                        "Provide feedback": "의견 보내기",
                            "We read every piece of feedback, and take your input very seriously.": "보내 주신 의견은 하나하나 꼼꼼히 읽고 진지하게 반영해요.",
                            "Include my email address so I can be contacted": "연락받을 수 있게 내 이메일 주소 넣기",
                            "Submit feedback": "보내기",

            // &type=code
                // [/Show ([\d,]+) more matches?/, "显示更多 $1 处匹配"],
                "This file contains": "이 파일에",
                "more": "개 더",
                "match": "일치",
                "matches": "일치",
                "not shown.": "이(가) 숨겨져 있어요.",
                "See all": "모두 보기:",
                "matche in the full file": "개 일치 (전체 파일에서)",
                "matches in the full file": "개 일치 (전체 파일에서)",
                // 未登录
                "Sign in to search code on GitHub": "GitHub에서 코드를 검색하려면 로그인하세요",
                "Before you can access our code search functionality please sign in or create a free account.": "코드 검색을 쓰려면 로그인하거나 무료 계정을 만드세요.",

            // &type=issues
                "Learn how you can use GitHub Issues to plan and track your work.": "GitHub 문의·버그 게시판으로 작업을 계획하고 관리하는 법을 알아보세요.",
                "Save views for sprints, backlogs, teams, or releases. Rank, sort, and filter issues to suit the occasion. The possibilities are endless.": "작업 주기, 밀린 일, 팀, 배포판별로 보기를 저장하세요. 상황에 맞게 글을 순위 매기고, 정렬하고, 거를 수 있어요.",
                "Learn more about GitHub Issues": "GitHub 문의·버그 게시판 더 알아보기",

            // &type=registrypackages
                "Learn GitHub Packages": "GitHub Packages 알아보기",
                "GitHub Packages is a platform for hosting and managing packages, including containers and other dependencies. Get started with publishing or installing packages yourself.": "GitHub Packages는 컨테이너와 여러 부품을 올리고 관리하는 곳이에요. 직접 패키지를 올리거나 설치해 보세요.",
                "Learn more about GitHub Packages": "GitHub Packages 더 알아보기",

            // &type=topics
                "Related:": "관련:",

            // &type=registrypackages
                "latest": "최신",

            "Your search did not match any": "검색에 맞는 것이 없어요:",
            "code": "코드",
            "issue": "문의·버그 글",
            "issues": "문의·버그 글",
            "pull request": "수정 제안",
            "pull requests": "수정 제안",
            "discussion": "토론",
            "discussions": "토론",
            "commit": "저장 기록",
            "commits": "저장 기록",
            "package": "패키지",
            "packages": "패키지",
            "wikis": "Wiki",
            "Try one of the tips below to find more code": "아래 팁을 써서 코드를 더 찾아보세요",
            "Try one of the tips below to find more repositories": "아래 팁을 써서 저장소를 더 찾아보세요",
            "You could try one of the tips below.": "아래 팁을 써 보세요.",

            "However we found": "대신 이것을 찾았어요:",
            "code results": "개 코드 결과",
            "code result": "개 코드 결과",
            "and": "및",
            "that matched your search query. Alternatively try one of the tips below.": "(검색어와 맞는 결과). 아래 팁을 써 볼 수도 있어요.",

            "Search across repositories": "여러 저장소에서 검색",
                "Within a repository:": "저장소 안에서:",
                "Across several:": "여러 저장소에서:",
                "Alternative way:": "다른 방법:",

                "Note that we don't currently support regular expressions in the repo or org qualifiers. For more information on search syntax, see our": "repo나 org 조건에는 아직 정규식을 쓸 수 없어요. 검색 문법은 다음을 보세요:",
                "syntax guide": "문법 안내",

            "Search across an organization": "조직 전체에서 검색",
                "Within an organization:": "조직 안에서:",
                "User's code:": "사용자의 코드:",

            "Find a particular file extension": "특정 확장자 찾기",
                "With .txt extensions:": ".txt 확장자:",
                "JavaScript and TypeScript files:": "JavaScript와 TypeScript 파일:",

                "The path qualifier can search the entire file path, not just the extension, and supports regular expressions. For more information, see our": "path 조건은 확장자뿐 아니라 파일 경로 전체를 검색하고 정규식도 쓸 수 있어요. 자세한 내용은 다음을 보세요:",

            "Why wasn't my code found?": "왜 내 코드가 안 나오나요?",
                "When you search within a repository for the first time, please note that the repository undergoes indexing.": "저장소 안에서 처음 검색하면 저장소 색인 작업이 먼저 진행돼요.",
                "This process may take a few minutes.": "몇 분 걸릴 수 있어요.",

                "The index currently includes more than 70 million popular public repositories, plus all private repositories that users search for.": "색인에는 인기 있는 공개 저장소 7천만 개 이상과, 사용자가 검색한 모든 비공개 저장소가 들어 있어요.",
                "Beyond that, we also don't include all files in the search index:": "그리고 모든 파일이 검색 색인에 들어가지는 않아요:",
                    "Vendored and generated code is excluded": "외부에서 가져온 코드와 자동 생성된 코드는 빠져요",
                    "Empty files and files over 350 kiB are excluded": "빈 파일과 350 kiB가 넘는 파일은 빠져요",
                    "Only UTF-8 encoded files are indexed": "UTF-8 인코딩 파일만 색인돼요",
                    "Very large repositories may not be indexed": "아주 큰 저장소는 색인되지 않을 수 있어요",

                "We intend to continue to increase the amount of code available in the index as much as possible. If we are missing files that are useful to you, feel free to": "색인에 들어가는 코드를 계속 늘려 갈 거예요. 필요한 파일이 빠져 있다면 언제든",
                "provide feedback here": "여기에 의견을 보내 주세요",

            "Regular expressions": "정규식",
                "Sparse followed by index:": "sparse 뒤에 index:",
                "Lines that end with return:": "return으로 끝나는 줄:",
                "File paths matching:": "맞는 파일 경로:",

                "Note that you'll have to escape any slashes in the regex. For more information, see our": "정규식 안의 슬래시(/)는 모두 이스케이프해야 해요. 자세한 내용은 다음을 보세요:",

            "Saved searches": "저장한 검색",
                "Always searching within the same organization or set of repositories? Try constructing a query and click the save button in the top right corner.": "늘 같은 조직이나 저장소 묶음에서 검색하나요? 검색식을 만든 뒤 오른쪽 위 저장 버튼을 눌러 보세요.",

            "You could try an": "이것을 써 볼 수 있어요:",

        // 高级搜索 https://github.com/search/advanced >>>>>>>>>>>>>>>>>>>>>>>>
            // 高级搜索
            // "Advanced search": "高级搜索",
            "Search": "검색",
            "Advanced options": "고급 옵션",
            "From these owners": "이 주인의 것",
            "In these repositories": "이 저장소 안",
            "Created on the dates": "만든 날짜",
            "Written in this language": "이 언어로 작성",
            "Any language": "모든 언어",
                "Popular": "인기",
                "Everything else": "그 밖의 언어",

            "Repositories options": "저장소 옵션",
            "With this many stars": "별 개수",
            "With this many forks": "복사본 개수",
            "Of this size": "크기",
            "Pushed to": "마지막으로 올린 날",
            "With this license": "이 라이선스",
                "Any license": "모든 라이선스",
                "Licenses": "라이선스",
                "License families": "라이선스 계열",
            "Return repositories": "저장소 결과",
            "not": "제외",
            // "and": "要",
            "only": "만",
            "including forks.": "복사본 포함.",

            "Code options": "코드 옵션",
            "With this extension": "이 확장자",
            "Of this file size": "파일 크기",
            "In this path": "이 경로 안",
            "With this file name": "이 파일 이름",
            "Return code": "코드 결과",
            // "Return code from forked repositories": "搜索结果包括被复刻的仓库。",

            "Issues options": "문의·버그 글 옵션",
            "In the state": "상태",
                "open/closed": "열림/닫힘",
                "open": "열림",
                "closed": "닫힘",
            "With the reason": "닫은 이유",
                "any reason": "모든 이유",
                "completed": "완료",
                "not planned": "진행 안 함",
                "reopened": "다시 열림",
            "With this many comments": "댓글 개수",
            "With the labels": "이 분류 표시",
            "Opened by the author": "이 사람이 쓴 글",
            "Mentioning the users": "이 사용자를 언급한 글",
            "Assigned to the users": "이 사용자가 담당한 글",
            "Updated before the date": "이 날짜 전에 업데이트",

            "Users options": "사용자 옵션",
            "With this full name": "전체 이름",
            "From this location": "지역",
            "With this many followers": "팔로워 수",
            "With this many public repositories": "공개 저장소 수",
            "Working in this language": "주로 쓰는 언어",
            "Wiki options": "위키 옵션",

    },
    "regexp": [ // 正则翻译
        [/Filters?/, "필터"], // Android UA
        [/(\d+(k|M|B)?) results?/, "결과 $1개"], // 顶部，数字后可能带 K、M、B 三种字母其中一个
        [/(\d+(k|M|B)?) files?/, "파일 $1개"], // 同上 https://github.com/search?q=<keyword>&type=code
        [/More than ([\d,]+) results?/, "결과 $1개 이상"],
        [/Show ([\d,]+) more matches?/, "일치 $1개 더 보기"],
        [/(\d+) issues? needs? help/, "도움이 필요한 글 $1개"],
        [/Sponsor ([^ ]+)?/, "$1 후원하기"], // 赞助按钮 对话框 标题
        [/on (.+)/, "$1"], // 日期去除 on
    ],
    "selector": [ // 元素筛选器规则
    ],
    "title": {
        "static": {
            "Repository search results": "저장소 검색 결과",
            "Code search results": "코드 검색 결과",
            "Issue search results": "문의·버그 글 검색 결과",
            "Pull request search results": "수정 제안 검색 결과",
            "Discussion search results": "토론 검색 결과",
            "User search results": "사용자 검색 결과",
            "Commit search results": "저장 기록 검색 결과",
            "Package search results": "패키지 검색 결과",
            "Wiki search results": "위키 검색 결과",
            "Topic search results": "주제 검색 결과",
            "Marketplace search results": "Marketplace 검색 결과",
        },
    },
}));
defineI18nAlias(I18N["ko"], "repository/search", "search");
// I18N["ko"]["installations/new"] = I18N["ko"]["login/oauth"];

defineI18nPage(I18N["ko"], "explore", () => ({ // 探索页面
    "static": { // 静态翻译

        // github.com/explore
            "Explore": "둘러보기",
            "Topics": "주제",
            "Trending": "인기 급상승",
            "Collections": "모음집",
            "Events": "행사",
            "GitHub Sponsors": "GitHub Sponsors",
            "Get email updates": "이메일로 소식 받기",
            "Change email updates": "이메일 소식 설정 바꾸기", // 已设置邮件更新通知

            // 右侧信息栏
            "Trending repositories": "인기 급상승 저장소",
                "today": "오늘",
            "See more trending repositories": "인기 급상승 저장소 더 보기",
            "Trending developers": "인기 급상승 개발자",
            "See more trending developers": "인기 급상승 개발자 더 보기",

            // 中间信息栏
            "Here's what we found based on your interests...": "내 관심사에 맞춰 찾은 것들이에요...",
            "Here's what's popular on GitHub today...": "오늘 GitHub에서 인기 있는 것들이에요...", // 未登录
                "This recommendation was generated by GitHub computers": "GitHub가 자동으로 고른 추천이에요",
                "Based on repositories you’ve starred": "내가 별 준 저장소를 바탕으로",
                "Based on topics you've starred": "내가 별 준 주제를 바탕으로",
                "Based on people you follow": "내가 팔로우하는 사람을 바탕으로",
                "Based on repositories you’ve viewed": "내가 본 저장소를 바탕으로",
                "Based on your public repository contributions": "내 공개 저장소 활동을 바탕으로",
                "App recommended by GitHub": "GitHub 추천 앱",
                "Staff pick": "GitHub 직원 추천",
                "This recommendation was created by GitHub staff": "GitHub 직원이 고른 추천이에요",
                "Upcoming event recommended by GitHub": "GitHub 추천 행사",
                "For the Love of Code submission": "For the Love of Code 출품작", // 机翻

            "Trending repository": "인기 급상승 저장소", // 未登录
            "Popular topic": "인기 주제", // 未登录

            "Star topics that interest you": "관심 있는 주제에 별을 주세요",
            "and we'll show you the latest from the octoverse.": "그러면 관련 최신 소식을 보여 드릴게요.",
            "Explore more topics": "주제 더 둘러보기",

            "Collection recommended by GitHub": "GitHub 추천 모음집",

            "That's everything we found for you, for now.": "지금은 여기까지예요.",
                "Come back soon to see what we find next,": "곧 다시 와서 새로 찾은 것을 보거나,",
                "get email updates.": "이메일로 소식을 받아 보세요.",
                "check how often you receive email updates.": "이메일 소식을 얼마나 자주 받을지 확인하세요.", // 已设置邮件更新通知

            "Updated": "업데이트:",
            "See more matching repositories": "맞는 저장소 더 보기",

        // github.com/explore/email
            "Explore email newsletter": "둘러보기 이메일 소식",
                "Get email updates about what GitHub finds for you based on your interests": "내 관심사에 맞춰 GitHub가 찾은 소식을 이메일로 받아 보세요",

            "None": "없음",
                "Email isn’t for everyone. Or maybe you’ve just made github.com/explore your homepage. We won’t send you any emails.": "이메일이 안 맞는 분도 있죠. github.com/explore를 시작 페이지로 쓰셔도 돼요. 이메일은 보내지 않을게요.",
            "Daily": "매일",
                "Start your day with a delicious cup of coffee (or perhaps an artisan matcha latte) and interesting repositories every day.": "맛있는 커피(아니면 말차 라테) 한 잔과 함께 매일 재미있는 저장소로 하루를 시작하세요.",
            "Weekly": "매주",
                "The perfect way to keep on top of everything GitHub. Every Tuesday, we’ll send you an email with everything we found for you in the past week based on your interests.": "GitHub 소식을 놓치지 않는 가장 좋은 방법이에요. 매주 화요일에 지난 한 주 동안 내 관심사에 맞춰 찾은 것을 이메일로 보내 드려요.",
            "Monthly": "매달",
                "The best option for lurkers who want to keep up with major happenings in the open source world.": "오픈 소스 세상의 큰 소식만 가끔 챙겨 보고 싶은 분께 딱 맞아요.",
            "Unsubscribed!": "구독을 취소했어요!",
            "Subscribed!": "구독했어요!",

    },
    "regexp": [ // 正则翻译
        [/([\d,]+) more/, "$1개 더"],
        [/([\d,]+) starred topics?/, "별 준 주제 $1개"],
        [/([\d,]+) starred repositories?/, "별 준 저장소 $1개"],
        [/There are ([\d,]+) public repositories? matching this topic/, "이 주제와 맞는 공개 저장소가 $1개 있어요"],
        [/See the ([\d,]+) items? in this collection/, "이 모음집의 항목 $1개 보기"],
        [/Topic: ([^ ]+)/, "주제: $1"],
    ],
    "title": {
        "static": {
            "Explore GitHub": "GitHub 둘러보기",
        },
    },
}));

defineI18nPage(I18N["ko"], "topics", () => ({ // 探索-->主题页面
    "static": { // 静态翻译

        // github.com/topics
            "Explore": "둘러보기",
            "Topics": "주제",
            "Trending": "인기 급상승",
            "Collections": "모음집",
            "Events": "행사",
            "GitHub Sponsors": "GitHub Sponsors",
            "Get email updates": "이메일로 소식 받기",
            "Change email updates": "이메일 소식 설정 바꾸기", // 已设置邮件更新通知

            "Browse popular topics on GitHub.": "GitHub의 인기 주제를 둘러보세요.",
            "All featured topics": "모든 추천 주제",
            "Popular topics": "인기 주제",
            "Unstar": "별 줌",

        // github.com/topics/<某主题>
            "Created by": "만든 사람",
            "Released": "처음 나온 해",
            "Latest release": "최신 배포판",

            "Related Topics": "관련 주제",
            "Updated": "업데이트:",
            "Sponsor": "후원하기",

            "Language:": "언어:",
                "Filter by language": "언어로 거르기",
                "All": "전체",
            "Sort:": "정렬:",
                "Sort options": "정렬 옵션",
                "Most stars": "별 많은 순",
                "Fewest stars": "별 적은 순",
                "Most forks": "복사본 많은 순",
                "Fewest forks": "복사본 적은 순",
                "Recently updated": "최근 업데이트 순",
                "Least recently updated": "오래전 업데이트 순",

            "Improve this page": "이 페이지 개선하기",
                "Add a description, image, and links to the": "다음 주제 페이지에 설명, 이미지, 링크를 추가해서",
                "topic page so that developers can more easily learn about it.": "개발자들이 더 쉽게 알아볼 수 있게 해 주세요.",
                "Curate this topic": "이 주제 정리하기",
            "Add this topic to your repo": "내 저장소에 이 주제 붙이기",
                "To associate your repository with the": "내 저장소를 다음 주제와 연결하려면",
                "topic, visit your repo's landing page and select \"manage topics.\"": "저장소 첫 화면에서 \"주제 관리\"를 고르세요.",

            // 没有任何仓库
                // 原句：The <主题名> topic hasn't been used on any public repositories, yet.
                "The": " ",
                    "topic hasn't been used on any public repositories, yet.": "주제를 쓴 공개 저장소가 아직 없어요.",
                "Explore topics": "주제 둘러보기",

    },
    "regexp": [ // 正则翻译
        [/followers?/, "팔로워"],
        [/Here are ([\d,]+) public repositories? matching this topic.../, "이 주제와 맞는 공개 저장소가 $1개 있어요..."],
        [/Topic: ([^ ]+)/, "주제: $1"],
    ],
    "title": {
        "static": {
            "Topics on GitHub": "GitHub의 주제",
        },
        "regexp": [
            [/GitHub Topics/, "GitHub 주제"],
        ],
    },
}));

defineI18nPage(I18N["ko"], "trending", () => ({ // 热门页面
    "static": { // 静态翻译
        "Explore": "둘러보기",
        "Topics": "주제",
        "Trending": "인기 급상승",
        "Collections": "모음집",
        "Events": "행사",
        "GitHub Sponsors": "GitHub Sponsors",
        "Get email updates": "이메일로 소식 받기",
        "Change email updates": "이메일 소식 설정 바꾸기", // 已设置邮件更新通知

        "See what the GitHub community is most excited about today.": "오늘 GitHub 커뮤니티에서 가장 주목받는 저장소예요.",
        "See what the GitHub community is most excited about this week.": "이번 주 GitHub 커뮤니티에서 가장 주목받는 저장소예요.",
        "See what the GitHub community is most excited about this month.": "이번 달 GitHub 커뮤니티에서 가장 주목받는 저장소예요.",

        "These are the developers building the hot tools today.": "오늘 인기 있는 도구를 만들고 있는 개발자예요.",
        "These are the developers building the hot tools this week.": "이번 주 인기 있는 도구를 만들고 있는 개발자예요.",
        "These are the developers building the hot tools this month.": "이번 달 인기 있는 도구를 만들고 있는 개발자예요.",

        "Repositories": "저장소",
        "Developers": "개발자",

        "Sponsor": "후원하기",
        "Built by": "만든 사람:",

        "Spoken Language:": "설명 언어:",
            "Select a spoken language": "설명 언어 고르기",
            "This setting can be saved in your": "이 설정은 다음 곳에 저장할 수 있어요:",
            "This setting can be updated in your": "이 설정은 다음 곳에서 바꿀 수 있어요:",
            "profile settings.": "프로필 설정.",
            "Filter spoken languages": "설명 언어 거르기",
            "Clear spoken language": "설명 언어 지우기",
            "Any": "전체",
            // 弹窗
            "Filter by spoken language": "설명 언어로 거르기",
                "Select your preferred spoken language in order to see matching trending results.": "원하는 설명 언어를 고르면 그 언어로 된 인기 급상승 결과를 보여 줘요.",
                "Got it!": "알겠어요!",
        "Language:": "프로그래밍 언어:",
            "Select a language": "언어 고르기",
            "Filter languages": "언어 거르기",
            "Unknown languages": "알 수 없는 언어",
        "Date range:": "기간:",
            "Adjust time span": "기간 바꾸기",
                "Today": "오늘",
                "This week": "이번 주",
                "This month": "이번 달",
        "Sponsorable:": "후원 가능:",
            "GitHub Sponsors participation": "GitHub Sponsors 참여 여부",
            "Sponsorable developers": "후원받을 수 있는 개발자",
            "All developers": "모든 개발자",
            "All": "전체",

        // 开发者页
        "Popular repo": "인기 저장소",

    },
    "regexp": [ // 正则翻译
        [/([\d,]+) stars? today/, "오늘 별 $1개"],
        [/([\d,]+) stars? this week/, "이번 주 별 $1개"],
        [/([\d,]+) stars? this month/, "이번 달 별 $1개"],
    ],
    "title": {
        "static": {
            "Trending repositories on GitHub today": "오늘 GitHub 인기 급상승 저장소",
            "Trending repositories on GitHub this week": "이번 주 GitHub 인기 급상승 저장소",
            "Trending repositories on GitHub this month": "이번 달 GitHub 인기 급상승 저장소",
            "Trending developers on GitHub today": "오늘 GitHub 인기 급상승 개발자",
            "Trending developers on GitHub this week": "이번 주 GitHub 인기 급상승 개발자",
            "Trending developers on GitHub this month": "이번 달 GitHub 인기 급상승 개발자",
        },
    },
}));

defineI18nPage(I18N["ko"], "orgs", () => ({ // 组织页面
    "static": { // 静态翻译
        ...I18N["ko"]["orgs-public"]["static"],
        //>>>>>>>>>>>>>>>>>> 组织主页/概况页 <<<<<<<<<<<<<<<<<<<<<
            // [/doesn't have any pinned public repositories yet./, "还没有任何置顶的公共仓库。"],
        "GitHub Copilot billing for": "GitHub Copilot 요금:",
        "is now usage-based. Set a per-user budget to manage costs.": "이(가) 이제 쓴 만큼 내는 방식이에요. 사용자별 예산을 정해 비용을 관리하세요.",
            "Set your budget": "예산 정하기",

            "followers": "팔로워",
            "Sponsor": "후원하기",

            "Send feedback": "의견 보내기",

            "Pinned": "고정됨",
            "Popular repositories": "인기 저장소",

            // 仓库
                // 搜索, 筛选 & 排序工具栏
                "Find a repository…": "저장소 찾기…",
                // "Type": "类型", // 与全局冲突 使用 Selector 规则翻译
                    // 下拉菜单
                    "Select type": "종류 고르기",
                    "All": "전체",
                    "Public": "공개",
                    "Private": "비공개",
                    "Sources": "원본",
                    "Forks": "복사본(Fork)",
                    "Archived": "보관됨(수정 중단)",
                    "Can be sponsored": "후원 가능",
                    "Mirrors": "미러(복제본)",
                    "Templates": "템플릿(틀)",
                "Language": "프로그래밍 언어",
                    // 下拉菜单
                    "Select language": "언어 고르기",
                    "All languages": "모든 언어",
                "Sort": "정렬",
                    // 下拉菜单
                    "Select order": "정렬 고르기",
                    "Last updated": "최근 업데이트",
                    "Name": "이름",
                    // "Recently starred": "最近标星",
                    // "Recently active": "最近活跃",
                    // "Most stars": "最多星标",
                    // "Unstar": "取消星标",
                "New": "새로 만들기",

                // 筛选结果
                "result for": "개 결과:",
                "results for": "개 결과:",
                    "public": "공개",
                    "private": "비공개",
                    "source": "원본",
                    "forked": "복사본",
                    "archived": "보관됨(수정 중단)",
                    "sponsorable": "후원 가능",
                    "mirror": "미러",
                    "template": "템플릿(틀)",
                "repositories matching": "저장소 검색어:",
                // "result for repositories matching": "个结果在仓库中匹配了",
                // "results for repositories matching": "个结果在仓库中匹配了",
                // "repositories sorted by": "仓库，排序按",
                "written in": ", 언어:",
                // "results for repositories written in": "个结果在仓库中使用语言",
                // "star matching": "个星标匹配", //?tab=stars
                // "stars matching": "个星标匹配", //?tab=stars
                // "star written in": "个星标使用语言", //?tab=stars
                // "stars written in": "个星标使用语言", //?tab=stars
                "repositories sorted by": "저장소, 정렬:",
                "sorted by": ", 정렬:",
                    "last updated": "최근 업데이트",
                    "name": "이름",
                    "stars": "별",
                "all": "전체",
                "repositories written in": "저장소, 언어:",

                "Clear filter": "필터 지우기",

                // [/([^ ]+) doesn’t have any repositories that match./, "$1 没有任何匹配的仓库"],
                "No repositories matched your search.": "검색에 맞는 저장소가 없어요.",

                // 项目 状态词
                "Updated": "업데이트:",
                "Forked from": "원본:",

            // 右侧栏
                "View as:": "보기 기준:",
                    "Switch profile context": "보는 사람 바꾸기",
                    "Member": "회원",
                        "Member of": "소속:", // 成员 - 浮动信息卡
                        "- same time": "- 같은 시간대", // 成员 - 浮动信息卡

                // 公共视角
                    "You are viewing the README and pinned repositories as a public user.": "지금 README와 고정 저장소를 외부 사용자 입장에서 보고 있어요.",

                // 组织成员视角
                    // [/You are viewing the README and pinned repositories as a member of the ([^ ]+) organization./, "您正在以 $1 组织成员的身份查看自述文件和置顶仓库。"],

                "You can": "여기서",
                "create a README file": "README 파일 만들기",
                "pin repositories": "저장소 고정하기",
                "visible to anyone.": "누구나 볼 수 있어요.",
                "visible only to members of the organization.": "조직 회원만 볼 수 있어요.",

                "Get started with tasks": "할 일로 시작하기",
                "that most successful organizations complete.": "(잘 되는 조직 대부분이 끝낸 일이에요.)",
                "hide the tasks we've suggested": "추천 할 일 숨기기",
                "on this page and bring them back later.": "(이 페이지에서 숨겼다가 나중에 다시 꺼낼 수 있어요.)",

                "Top discussions this past month": "지난 한 달 인기 토론",
                "Set up discussions to engage with your community!": "토론방을 열어 커뮤니티와 소통하세요!",
                "Turn on discussions": "토론방 켜기",
                    "Nothing to see here yet!": "아직 볼 게 없어요!",
                    "Discussions are for sharing announcements, creating conversation in your community, answering questions, and more.": "토론방에서는 공지를 나누고, 커뮤니티와 대화하고, 질문에 답하는 등 여러 일을 할 수 있어요.",
                    "Start a new discussion": "새 토론 시작",
                    "View all discussions": "모든 토론 보기", // 组织讨论

                // "People": "成员",
                    "This organization has no public members. You must be a member to see who’s a part of this organization.": "이 조직에는 공개 회원이 없어요. 회원이어야 누가 속해 있는지 볼 수 있어요.",
                    "Invite someone": "사람 초대",
                        // 邀请对话框
                        // [/Invite a member to/, "邀请成员加入"],
                        "Search by username, full name or email address": "사용자 이름, 전체 이름, 이메일 주소로 찾기",
                        "Invite": "초대",
                        "Invite a billing manager": "결제 관리자 초대",
                        "Authenticate your members with SAML single sign-on": "SAML 통합 로그인으로 회원 인증하기",
                        "Try risk-free for 30 days": "30일 동안 부담 없이 써 보기",
                        "learn more about SAML": "SAML 더 알아보기",
                        ", or": ", 또는",
                        "dismiss this message": "이 메시지 닫기",
                    "View all": "모두 보기",

                "Top languages": "주로 쓰는 언어",
                    "Loading…": "불러오는 중…",
                "Most used topics": "많이 쓴 주제",
                "Developer Program Member": "개발자 프로그램 회원",
                "Report abuse": "신고하기",

            "Create new repository": "새 저장소 만들기",
            "Import": "가져오기",

            "This organization has no repositories.": "이 조직에는 저장소가 없어요.",
            "View all repositories": "모든 저장소 보기",

            // 设置置顶
            "Edit pinned repositories": "고정 저장소 수정",
            "Select up to six public repositories you'd like to show to anyone.": "모두에게 보여 줄 공개 저장소를 6개까지 고르세요.",
            "Select up to six public, internal, or private repositories you'd like to show only to members of the organization.": "조직 회원에게만 보여 줄 공개·내부·비공개 저장소를 6개까지 고르세요.",
            "No repositories or gists found.": "저장소나 Gist가 없어요.",
            // 顶部提醒
            "You’re not a member of any teams in this organization.": "이 조직에서 속한 팀이 없어요.",
            "invited you to join the": "님이 초대했어요:",
            "organization": "조직",
            "View invitation": "초대 보기",

            // 新组织 入门任务
            "Loading tasks": "할 일 불러오는 중",
            "We think you’re gonna like it here.": "여기가 마음에 드실 거예요.",
            "We’ve suggested some tasks here in your organization's overview to help you get started.": "시작을 돕기 위해 조직 개요에 할 일 몇 가지를 추천해 두었어요.",
            "Invite your people": "함께할 사람 초대",
                "Invite your first member": "첫 회원 초대",
                    "Find people by their GitHub username or email address.": "GitHub 사용자 이름이나 이메일 주소로 사람을 찾으세요.",
                "Customize members' permissions": "회원 권한 정하기",
                    "Set everyone’s base permissions for your code.": "모든 회원의 기본 코드 권한을 정하세요.",
            "Collaborative coding": "함께 코딩하기",
                "See more about collaborative coding": "함께 코딩하기 더 보기",
                "Create a pull request": "수정 제안 만들기",
                    "Propose and collaborate on changes to a repository.": "저장소 변경을 제안하고 함께 작업하세요.",
                "Create a branch protection rule": "작업 갈래 보호 규칙 만들기",
                    "Enforce certain workflows for one or more branches.": "하나 이상의 작업 갈래에 정해진 작업 흐름을 따르게 하세요.",
            "Automation and CI/CD": "자동화와 CI/CD",
                "See more about automation and CI/CD": "자동화와 CI/CD 더 보기",
                "Auto-assign new issues": "새 글 담당자 자동 지정",
                    "Try automatically assigning work with GitHub Actions.": "GitHub Actions로 작업을 자동으로 맡겨 보세요.",
                "Run a continuous integration test": "자동 검사(CI) 실행",
                    "Validate your code using a CI workflow.": "자동 검사 작업으로 코드를 확인하세요.",
            "Discover new GitHub features": "GitHub 새 기능 알아보기",
                "See all features": "모든 기능 보기",
                "Client apps": "앱",
                "Project management": "프로젝트 관리",
                "Team administration": "팀 관리",
                "Community": "커뮤니티",

            // 组织关注 指引框
                "You can now follow organizations": "이제 조직을 팔로우할 수 있어요",
                "Organization activity like new discussions, sponsorships, and repositories will appear in": "새 토론, 후원, 저장소 같은 조직 활동이 여기에 나와요:",
                "your dashboard feed": "내 대시보드 새 소식",
                "OK, got it!": "알겠어요!",

            "This organization has no public repositories.": "이 조직에는 공개 저장소가 없어요.",

    },
    "regexp": [ // 正则翻译
        [/doesn't have any pinned public repositories yet./, "아직 고정한 공개 저장소가 없어요."],
        [/You are viewing the README and pinned repositories as a member of the ([^ ]+) organization./, "지금 README와 고정 저장소를 $1 조직 회원 입장에서 보고 있어요."],
        [/Invite a member to/, "조직에 회원 초대:"],
        [/\((\d+) issues? needs? help\)/, "(도움이 필요한 글 $1개)"],
        [/([^ ]+)’s past year of commit activity/, "$1의 지난 1년 저장 활동"],
        // 用户 - 浮动信息卡
        [/- (\d+)h (ahead|behind)/, function(all, num, compare){
            var compareKey = {ahead: '빠름', behind: '느림'};

            return '- ' + num + '시간 ' + compareKey[compare];
        }],
        [/, and (\d+) more/, ", 외 조직 $1곳"],
        ...I18N["ko"]["orgs-public"]["regexp"],
    ],
    "selector": [ // 元素筛选器规则
        ["#type-options > summary > span:nth-child(1)", "종류"], // 组织主页 --> 仓库标签页-->类型筛选器 Type
    ],
    "title": {
        "static": {
            "Choose a plan": "요금제 고르기",
        },
    },
}));

defineI18nAlias(I18N["ko"], "orgs/repositories", "page-profile/repositories");
