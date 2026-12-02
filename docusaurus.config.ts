import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
const config: Config = {
 title: 'Golden Kubestronaut Learning Path', tagline: 'Open-source cloud-native education for everyone',
 url: 'https://tattooeddevv.github.io', baseUrl: '/Golden-Kubestronaut-Learning-Path/',
 organizationName: 'TattooedDevv', projectName: 'Golden-Kubestronaut-Learning-Path',
 onBrokenLinks: 'throw', trailingSlash: true,
 markdown: {mermaid: true}, themes: ['@docusaurus/theme-mermaid'],
 presets: [['classic', {docs: {sidebarPath: './sidebars.ts', editUrl: 'https://github.com/TattooedDevv/Golden-Kubestronaut-Learning-Path/edit/main/'}, blog: false, theme: {customCss: './src/css/custom.css'}} satisfies Options]],
 themeConfig: {colorMode: {defaultMode: 'dark', respectPrefersColorScheme: true}, navbar: {title: 'Golden Kubestronaut', items: [{type:'docSidebar', sidebarId:'curriculum', position:'left', label:'Certifications'}, {href:'https://github.com/TattooedDevv/Golden-Kubestronaut-Learning-Path/blob/main/ROADMAP.md',label:'Roadmap',position:'left'}, {href:'https://github.com/TattooedDevv/Golden-Kubestronaut-Learning-Path/blob/main/CONTRIBUTING.md',label:'Contribute',position:'left'}, {href:'https://github.com/TattooedDevv/Golden-Kubestronaut-Learning-Path',label:'GitHub',position:'right'}]}, footer:{style:'dark',copyright:'Independent community learning project. Not affiliated with CNCF or the Linux Foundation.'}} satisfies ThemeConfig,
};
export default config;
