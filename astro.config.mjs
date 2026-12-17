// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://ictgreppi.github.io',
	base: '/sistemi_quinta',
	markdown: {
		gfm: true,
	},
	integrations: [
		starlight({
			title: 'Appunti di Sistemi e Reti',
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				},
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=JetBrains+Mono:wght@400;600&display=swap',
					},
				},
			],
			tableOfContents: {
				minHeadingLevel: 2,
				maxHeadingLevel: 4,
			},
			logo: {
				src: './src/assets/greppi_net.png',
			},
			customCss: [
				'./src/styles/custom.css',
			],
			components: {
				ThemeSelect: './src/components/MenuToggle.astro',
				Footer: './src/components/PageFooter.astro',
			},
			sidebar: [
				{
					label: '🌐 Infrastrutture di Rete',
					collapsed: true,
					items: [
						{ label: '1.1 Subnetting e VLSM', link: '/subnetting-vlsm/' },
						{ label: '1.2 Le VLAN e il Tagging', link: '/vlan/' },
						{ label: '1.3 Il routing', link: '/routing/' },
					],
				},
				{
					label: '🛡️ Sicurezza e Protezione',
					collapsed: true,
					items: [
						{ label: '2.1 Le VPN', link: '/vpn/' },
						{ label: '2.2 MFA e Zero Trust', link: '/mfa-zero/' },
						{ label: '2.3 IDS, IPS e DPI', link: '/ids-ips-dpi/' },
						{ label: '2.4 Attacchi e soluzioni', link: '/attacchi-soluzioni/' },
						{ label: '2.5 Firewall e ACL', link: '/firewall-acl/' },
						{ label: '2.6 AAA, RADIUS e 802.1X', link: '/aaa-radius-8021x/' },
						{ label: '2.7 Wi-Fi security', link: '/wifi-byod-8021x/' },
					],
				},
				{
					label: '📡 Tecnologie Avanzate',
					collapsed: true,
					items: [
						{ label: '3.1 Le reti MPLS', link: '/mpls/' },
						{ label: '3.2 Le reti SD-WAN', link: '/sdwan/' },
						{ label: '3.3 IoT e MQTT', link: '/iot-mqtt/' },
						{ label: '3.4 5G e Satellite', link: '/5g-satellite/' },
					],
				},
				{
					label: '🧩 Servizi di Rete e Livello Applicativo',
					collapsed: true,
					items: [
						{ label: '4.1 Il Protocollo DHCP', link: '/dhcp/' },
						{ label: '4.2 Il sistema DNS', link: '/dns/' },
						{ label: '4.3 Protocolli Web HTTP/HTTPS', link: '/http-https/' },
						{ label: '4.4 Active Directory e LDAP', link: '/ad-ldap/' },
					],
				},
				{
					label: '☁️ Cloud Computing e Virtualizzazione',
					collapsed: true,
					items: [
						{ label: '5.1 Virtualizzazione e Hypervisor', link: '/virtualizzazione-hypervisor/' },
						{ label: '5.2 Containerizzazione', link: '/containerizzazione/' },
						{ label: '5.3 Modelli di servizi Cloud', link: '/cloud/' },
						{ label: '5.4 Edge computing vs Cloud computing', link: '/edge-cloud/' },
					],
				},
				{
					label: '🔁 Alta Affidabilità e Resilienza',
					collapsed: true,
					items: [
						{ label: '6.1 Business continuity e Disaster Recovery', link: '/business-disaster/' },
					],
				},
				{
					label: '🗄️ Sviluppo Dati e Applicazioni',
					collapsed: true,
					items: [
						{ label: '7.1 Progettazione DB e Sviluppo web/API REST', link: '/info/' },
					],
				},
				{
					label: '🔌 Cablaggio Strutturato',
					collapsed: true,
					items: [
						{ label: '8.1 Introduzione al Cablaggio Strutturato', link: '/cab-strutt/' },
					],
				},
				{
					label: '📝 Seconda Prova',
					collapsed: true,
					items: [
						{ label: '9.1 Struttura sviluppo traccia', link: '/sviluppo-traccia/' },
						{ label: '9.2 Testo traccia', link: '/testo-traccia/' },
						{ label: '9.3 Sviluppo Traccia', link: '/traccia/' },
						{ label: '9.4 Traccia Simulazione', link: '/traccia-simul/' },
						{ label: '9.5 Sviluppo Simulazione', link: '/sviluppo-simul/' },
					],
				},
				{
					label: '🤖 Educazione Civica',
					collapsed: true,
					items: [
						{ label: 'Confini reali e confini virtuali', link: '/civica/' },
					],
				},
			],
		}),
	],
});
