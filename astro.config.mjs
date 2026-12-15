// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://mupix-docs.vercel.app',
	integrations: [
		starlight({
			title: 'MUPIX Docs',
			description:
				'Documentation for MUPIX, an educational operating system for i386 and riscv64.',
			logo: {
				src: './src/assets/mupix-logo.svg',
				alt: 'MUPIX',
			},
			favicon: '/favicon.svg',
			components: {
				SiteTitle: './src/components/SiteTitle.astro',
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/atailh4n/mupix',
				},
			],
			sidebar: [
				{
					label: 'Start Here',
					items: [
						{ slug: 'introduction' },
						{ slug: 'get-started' },
					],
				},
				{
					label: 'Architecture',
					items: [
						{ slug: 'arch/arch-i386' },
						{ slug: 'arch/adding-an-arch' },
					],
				},
				{
					label: 'Memory',
					items: [
						{ slug: 'memory/paging-and-vmm' },
						{ slug: 'memory/kernel-mm' },
					],
				},
				{
					label: 'Tasking',
					items: [{ slug: 'tasking/multitasking-and-scheduling' }],
				},
				{
					label: 'ABI',
					items: [{ slug: 'abi/syscalls' }],
				},
				{
					label: 'Filesystems',
					items: [
						{ slug: 'fs/filesystem' },
						{ slug: 'fs/vfs' },
						{ slug: 'fs/fat32' },
					],
				},
				{
					label: 'User Space',
					items: [{ slug: 'userspace/init-and-shell' }],
				},
			],
		}),
	],
});
