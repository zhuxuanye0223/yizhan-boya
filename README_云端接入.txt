一站博雅 V13：基于原始 V12 HTML 的云端接入工作版。

1. 保留原版背景、Logo GIF、书写动画和页面设计。
2. 需在 Supabase Authentication > URL Configuration 添加 Netlify 站点 URL 和 Redirect URLs；邮箱注册可能需要验证。
3. 注册需填写真实邮箱、用户名、密码；登录是邮箱+密码，用户名为论坛公开昵称。安全的纯用户名+密码登录尚需额外服务器端认证代理。
4. 已将收藏、提醒、搜索历史、论坛帖子和评论改为 Supabase 云端操作。
5. 使用的是浏览器公开的 Supabase publishable key。严禁将 secret/service_role/database password 上传 GitHub。
6. 此版尚未在你的实际 Supabase 项目或 iPhone/桌面浏览器里完成端到端测试；发布前先备份 V12，并在预览部署中测试。
7. 原版 V12 本地数据不会自动迁移云端。
8. 论坛默认展示最近500帖、最近3000条评论（分页后续可继续优化）。

部署：将此文件夹内的文件上传至 GitHub 仓库根目录（不要只上传 ZIP），通过 Netlify 预览部署验证后发布。
