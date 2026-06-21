import type { ProfileConfig } from "../types/config";

// 个人资料配置
export const profileConfig: ProfileConfig = {
	avatar: "https://bu.dusays.com/2026/06/18/6a33f6231d51d.jpg", // 相对于 /src 目录。如果以 '/' 开头，则相对于 /public 目录
	name: "南栀",
	bio: "无限进步",
	typewriter: {
		enable: true, // 启用个人简介打字机效果
		speed: 80, // 打字速度（毫秒）
	},
	links: [
		{
			name: "Bilibili",
			icon: "fa7-brands:bilibili",
			url: "https://space.bilibili.com/496009437",
		},
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/litkg3",
		},
	],
};
