import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, c as Cpu, d as ArrowDownToLine, f as ArrowDownRight, i as RotateCcw, l as ChevronRight, n as Shield, o as Gauge, r as ShieldCheck, s as Download, u as ChevronLeft } from "../_libs/lucide-react.mjs";
import { a as useScroll, c as AnimatePresence, i as useMotionValue, n as useTransform, o as motion, r as useSpring, s as MotionConfig, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DQBcDTVN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EASE_CINEMATIC = [
	.22,
	1,
	.36,
	1
];
var SPRING_TACTILE = {
	type: "spring",
	stiffness: 340,
	damping: 30,
	mass: .85
};
var VIEWPORT_REVEAL = {
	once: true,
	amount: .12
};
/**
* Scroll-triggered entrance using GPU-composited transform and opacity only.
* Always renders a consistent motion element for clean SSR hydration;
* MotionConfig(reducedMotion="user") suppresses motion when requested.
*/
function Reveal({ children, delay = 0, y = 20, className, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: VIEWPORT_REVEAL,
		transition: {
			duration: .62,
			delay,
			ease: EASE_CINEMATIC
		},
		className,
		...rest,
		children
	});
}
/**
* Tactile CTA anchor with subtle pointer-magnetic pull on fine pointers
* and physical press compression on tap.
*/
function MagneticLink({ children, href, download, className = "", strength = 6, onClick, ariaLabel }) {
	const ref = (0, import_react.useRef)(null);
	const prefersReduced = useReducedMotion();
	const rawX = useMotionValue(0);
	const rawY = useMotionValue(0);
	const x = useSpring(rawX, {
		stiffness: 320,
		damping: 24,
		mass: .5
	});
	const y = useSpring(rawY, {
		stiffness: 320,
		damping: 24,
		mass: .5
	});
	const handlePointerMove = (0, import_react.useCallback)((event) => {
		if (prefersReduced || event.pointerType !== "mouse") return;
		const node = ref.current;
		if (!node) return;
		const rect = node.getBoundingClientRect();
		const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
		const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
		rawX.set(offsetX * strength);
		rawY.set(offsetY * strength);
	}, [
		prefersReduced,
		rawX,
		rawY,
		strength
	]);
	const handlePointerLeave = (0, import_react.useCallback)(() => {
		rawX.set(0);
		rawY.set(0);
	}, [rawX, rawY]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
		ref,
		href,
		download,
		"aria-label": ariaLabel,
		onClick,
		onPointerMove: handlePointerMove,
		onPointerLeave: handlePointerLeave,
		style: {
			x,
			y
		},
		whileTap: { scale: .96 },
		transition: {
			duration: .16,
			ease: "easeOut"
		},
		className,
		children
	});
}
var PILLARS = [
	{
		label: "Execution",
		value: "100% On-Device"
	},
	{
		label: "System state",
		value: "Auto Restored"
	},
	{
		label: "Metrics",
		value: "Zero Fake FPS"
	}
];
function About() {
	const sectionRef = (0, import_react.useRef)(null);
	const prefersReduced = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"]
	});
	const quoteY = useTransform(scrollYProgress, [0, 1], [18, -18]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: sectionRef,
		className: "section section-rule",
		id: "about",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "about-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "About BOOST X"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "title",
					children: "A companion that puts the phone back."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted about-copy",
					children: "BOOST X lives directly on your Android device. It detects when a game comes to the foreground, applies the profile you saved, and restores your brightness, rotation, and Do Not Disturb state the moment you exit."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted about-copy",
					children: "Memory, battery, temperature, and ping are read from real system sources. Nothing here fabricates a frame rate, and nothing attempts hardware overclocking. Core optimization works offline, and every optional permission can be skipped without breaking the rest."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "about-statement",
				style: prefersReduced ? void 0 : { y: quoteY },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: .1,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
						className: "pull",
						children: "Silences alerts, frees background memory, and measures real device stats. Never fake FPS. Never overclocking."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "about-metrics",
						children: PILLARS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: item.value })] }, item.label))
					})]
				})
			})]
		})
	});
}
var latestRelease = [{
	versionName: "1.1.0",
	versionCode: 2,
	packageName: "com.boostx.app",
	sizeBytes: 4765204,
	sizeLabel: "4.77 MB",
	minSdk: 29,
	minAndroidLabel: "Android 10",
	targetSdk: 36,
	releaseDate: null,
	fileName: "BoostX-1.1.0.apk",
	apkUrl: "/releases/BoostX-1.1.0.apk"
}][0];
var SPECS = [
	["Current version", `${latestRelease.versionName} (build ${latestRelease.versionCode})`],
	["APK size", `${latestRelease.sizeLabel} (${latestRelease.sizeBytes.toLocaleString("en-US")} bytes)`],
	["Minimum Android", `${latestRelease.minAndroidLabel} (API ${latestRelease.minSdk})`],
	["Target SDK", `API ${latestRelease.targetSdk}`],
	["Package ID", latestRelease.packageName],
	["Release info", latestRelease.releaseDate ?? `Release ${latestRelease.versionName} · No release date stamped`]
];
var INSTALL_STEPS = [
	"Download the verified APK directly to your Android phone.",
	"Allow installation from your browser or Files app if prompted.",
	"Open BOOST X and grant only the permissions you want."
];
function Download$1() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section section-rule download",
		id: "download",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "download-glow",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "download-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "download-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Download"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "title",
						children: [
							"Get BOOST X ",
							latestRelease.versionName,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "muted download-lead",
						children: "Official Android APK package. Version, file size, and system requirements below are read directly from the release manifest."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "download-cta-row",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticLink, {
							href: latestRelease.apkUrl,
							download: latestRelease.fileName,
							className: "btn btn-primary btn-download",
							strength: 7,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "btn-icon",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download BOOST X APK" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "btn-size-tag mono",
									children: latestRelease.sizeLabel
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "download-trust",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, {
							className: "download-trust-icon",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Direct APK · No account · No ads · Opt-out diagnostics" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "install-steps",
						children: INSTALL_STEPS.map((text, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "install-step-num mono",
							children: ["0", idx + 1]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: text })] }, text))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .1,
				className: "download-spec-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "spec",
					children: SPECS.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mono",
						children: value
					})] }, label))
				})
			})]
		})]
	});
}
var QUESTIONS = [
	{
		q: "What is BOOST X?",
		a: "An Android gaming companion that prepares your phone before a match, displays real device telemetry, and restores your original system settings when you finish playing. It is not an overclocking tool and never fabricates frame rates."
	},
	{
		q: "How do I install BOOST X?",
		a: "Download the APK from the section above, open the downloaded file on your Android device, and allow installation from your browser or Files app if Android asks. Once installed, open BOOST X and allow only the permissions you want — any permission can be skipped."
	},
	{
		q: "Which Android versions are supported?",
		a: `This build requires ${latestRelease.minAndroidLabel} or newer (API ${latestRelease.minSdk}) and targets API ${latestRelease.targetSdk}.`
	},
	{
		q: "How do I update the application?",
		a: `When a newer release is published, download the updated APK here and install it over the existing app. Because the package ID remains ${latestRelease.packageName}, Android updates in place and keeps your saved profiles and session history on the device.`
	},
	{
		q: "Is BOOST X free?",
		a: `Version ${latestRelease.versionName} ships with no store billing, account sign-in, ads, or subscription flow. You download the APK and use it directly.`
	}
];
function Faq() {
	const [openIndex, setOpenIndex] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section section-rule",
		id: "faq",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "faq-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "faq-intro",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "FAQ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "title",
						children: "Before you install."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "muted faq-lead",
						children: "Straight answers about compatibility, permissions, updates, and what runs on your phone."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .08,
				className: "faq-list",
				children: QUESTIONS.map((item, index) => {
					const isOpen = openIndex === index;
					const panelId = `faq-panel-${index}`;
					const buttonId = `faq-trigger-${index}`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `faq-item${isOpen ? " is-open" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							id: buttonId,
							type: "button",
							"aria-expanded": isOpen,
							"aria-controls": panelId,
							className: "faq-trigger",
							onClick: () => setOpenIndex((prev) => prev === index ? null : index),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "faq-plus",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "faq-plus-icon" })
							})]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							initial: false,
							children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								id: panelId,
								role: "region",
								"aria-labelledby": buttonId,
								initial: {
									height: 0,
									opacity: 0
								},
								animate: {
									height: "auto",
									opacity: 1
								},
								exit: {
									height: 0,
									opacity: 0
								},
								transition: {
									duration: .28,
									ease: EASE_CINEMATIC
								},
								className: "faq-answer-wrap",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "faq-answer",
									children: item.a
								})
							})
						})]
					}, item.q);
				})
			})]
		})
	});
}
var FEATURES = [
	{
		surface: "Library",
		title: "Boost and play",
		body: "Launch any game from Continue Playing or your Library with one tap. BOOST X backs up brightness, rotation, and Do Not Disturb before applying your profile, then restores them when you leave."
	},
	{
		surface: "Memory",
		title: "Smart Memory Manager",
		body: "Inspect live RAM pressure and clear eligible background apps using Light, Balanced, or Strong cleanup. Essential apps — launcher, keyboard, phone, SMS, clock, and your Keep Running list — stay protected."
	},
	{
		surface: "Profiles",
		title: "A profile for every game",
		body: "Scan for installed games or add any app manually. Share one Default profile or customize per title: Do Not Disturb, memory cleanup, keep screen on, brightness & rotation locks, overheat & low-battery alerts, and ping host."
	},
	{
		surface: "Overlay",
		title: "Floating stats pill",
		body: "A lightweight in-game pill displays live memory, battery, device temperature, and network ping. It stays completely off until you allow overlay access, while the rest of your profile runs without it."
	},
	{
		surface: "Stats",
		title: "Sessions you can trust",
		body: "Track weekly play time, total sessions, average device temperature, battery delta, and average memory freed per game and per recent match — real measurements, never a synthetic FPS counter."
	},
	{
		surface: "Tools",
		title: "Utilities on the device",
		body: "Run a live ping and jitter Network Check against your chosen host, trigger screenshot or screen-record capture shortcuts, clear per-game cache, open Android game settings, or inspect processes with optional Shizuku support."
	}
];
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section section-rule",
		id: "features",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "feature-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "feature-intro",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Features"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "title",
						children: [
							"What ",
							latestRelease.versionName,
							" actually does."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "muted feature-lead",
						children: "Every control built into the shipping Android companion — transparent, reversible, and grounded in real system tools."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "feature-jump",
						href: "#showcase",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "See all 4 screens in action" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "→"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "feature-list",
				children: FEATURES.map((feature, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: Math.min(index * .05, .25),
					y: 16,
					className: "feature-row-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "feature-rail",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "feature-index",
							children: String(index + 1).padStart(2, "0")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "feature-surface",
							children: feature.surface
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "feature-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: feature.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: feature.body })]
					})]
				}) }, feature.title))
			})]
		})
	});
}
var FOOTER_LINKS = [
	{
		href: "#about",
		label: "About"
	},
	{
		href: "#features",
		label: "Features"
	},
	{
		href: "#showcase",
		label: "Showcase"
	},
	{
		href: "#why",
		label: "Why BOOST X"
	},
	{
		href: "#download",
		label: "Download"
	},
	{
		href: "#faq",
		label: "FAQ"
	},
	{
		href: "#privacy",
		label: "Privacy"
	},
	{
		href: "#contact",
		label: "Build Info"
	}
];
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "site-footer",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "footer-disclosures",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: "privacy",
				className: "disclosure-block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Privacy & Permissions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Everything stays on your phone." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "muted",
						children: [
							"BOOST X ",
							latestRelease.versionName,
							" requires no account. Games, profiles, play sessions, and memory cleanups remain in a local database on your device. If granted, permissions are used strictly on-device for:"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Usage access — detect foreground games and read per-game storage." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Display over other apps — render the optional floating stats pill." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Modify system settings — temporarily lock brightness and rotation." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Do Not Disturb access — silence calls and notifications during play." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Notifications & foreground service — keep active session restoration reliable." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Screen capture — triggered only when you tap screenshot or screen record." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "muted",
						children: "Network checks ping only the server host you choose, and Shizuku integration is optional. Optional anonymous usage & error diagnostics can be turned off anytime in Tools and never log installed apps or personal data. This website serves the APK directly and embeds no analytics or tracking backend."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: "contact",
				className: "disclosure-block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Release Identity"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Build ",
						latestRelease.versionName,
						"."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "muted",
						children: [
							"Version ",
							latestRelease.versionName,
							" does not expose a public support inbox. Installation, compatibility, and upgrade behavior are covered in the FAQ above."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "footer-meta-list",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Package" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mono",
							children: latestRelease.packageName
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Compatibility" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "mono",
							children: [
								latestRelease.minAndroidLabel,
								"+ (API ",
								latestRelease.minSdk,
								"–",
								latestRelease.targetSdk,
								")"
							]
						})] })]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "footer-bottom",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "footer-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "footer-brand",
						href: "#top",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/brand/boostx.svg",
							alt: "",
							width: "32",
							height: "32"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BOOST X" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "footer-links",
						"aria-label": "Footer",
						children: FOOTER_LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: link.href,
							children: link.label
						}, link.href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "copyright",
						children: "© 2026 BOOST X. On-device companion for Android."
					})
				]
			})
		})]
	});
}
var HEADLINE_LINES = [
	{
		text: "YOUR DEVICE.",
		accent: false
	},
	{
		text: "YOUR GAME.",
		accent: false
	},
	{
		text: "YOUR ADVANTAGE.",
		accent: true
	}
];
function Hero() {
	const sectionRef = (0, import_react.useRef)(null);
	const prefersReduced = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end start"]
	});
	const backdropY = useTransform(scrollYProgress, [0, 1], [0, 90]);
	const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 56]);
	const copyY = useTransform(scrollYProgress, [0, 1], [0, 28]);
	const pointerX = useMotionValue(0);
	const pointerY = useMotionValue(0);
	const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-7, 7]), {
		stiffness: 180,
		damping: 22
	});
	const rotateX = useSpring(useTransform(pointerY, [-1, 1], [6, -6]), {
		stiffness: 180,
		damping: 22
	});
	const handlePointerMove = (0, import_react.useCallback)((event) => {
		if (prefersReduced || event.pointerType !== "mouse") return;
		const rect = sectionRef.current?.getBoundingClientRect();
		if (!rect) return;
		const nx = (event.clientX - rect.left) / rect.width * 2 - 1;
		const ny = (event.clientY - rect.top) / rect.height * 2 - 1;
		pointerX.set(nx);
		pointerY.set(ny);
	}, [
		pointerX,
		pointerY,
		prefersReduced
	]);
	const handlePointerLeave = (0, import_react.useCallback)(() => {
		pointerX.set(0);
		pointerY.set(0);
	}, [pointerX, pointerY]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: sectionRef,
		className: "hero",
		id: "top",
		onPointerMove: handlePointerMove,
		onPointerLeave: handlePointerLeave,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			className: "hero-backdrop",
			"aria-hidden": "true",
			style: prefersReduced ? void 0 : { y: backdropY },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-aurora-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-aurora-secondary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-grid-horizon" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-noise" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hero-inner",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				className: "hero-copy",
				style: prefersReduced ? void 0 : { y: copyY },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						className: "hero-kicker",
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .5,
							ease: EASE_CINEMATIC
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker-dot",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Version ",
							latestRelease.versionName,
							" · ",
							latestRelease.minAndroidLabel,
							"+"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display",
						children: HEADLINE_LINES.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "display-mask",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								className: line.accent ? "display-line display-accent" : "display-line",
								initial: {
									y: "105%",
									opacity: 0
								},
								animate: {
									y: "0%",
									opacity: 1
								},
								transition: {
									duration: .68,
									delay: .1 + index * .09,
									ease: EASE_CINEMATIC
								},
								children: line.text
							})
						}, line.text))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						className: "lede",
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .6,
							delay: .36,
							ease: EASE_CINEMATIC
						},
						children: "Meet BOOST X — your smarter companion for a cleaner, more controlled gaming experience."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						className: "hero-actions",
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .56,
							delay: .45,
							ease: EASE_CINEMATIC
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticLink, {
							href: latestRelease.apkUrl,
							download: latestRelease.fileName,
							className: "btn btn-primary btn-hero",
							strength: 7,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "btn-icon",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download APK" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticLink, {
							href: "#features",
							className: "btn btn-ghost btn-hero",
							strength: 5,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Explore Features" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, {
								className: "btn-icon",
								"aria-hidden": "true"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.ul, {
						className: "hero-meta",
						"aria-label": "Release highlights",
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							duration: .55,
							delay: .58,
							ease: EASE_CINEMATIC
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [latestRelease.sizeLabel, " APK"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "On-Device Profiles" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No Fake FPS" })
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "hero-stage",
				"aria-hidden": "true",
				style: prefersReduced ? void 0 : { y: sculptureY },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					className: "hero-emblem-rig",
					initial: {
						opacity: 0,
						scale: .84
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						duration: .85,
						delay: .14,
						ease: EASE_CINEMATIC
					},
					style: prefersReduced ? void 0 : {
						rotateX,
						rotateY,
						transformPerspective: 1e3
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "emblem-halo" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "emblem-ring emblem-ring-outer" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "emblem-ring emblem-ring-inner" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "prism-shard prism-top-right" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "prism-shard prism-bottom-left" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "emblem-core",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "emblem-sheen" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/brand/boostx.svg",
								alt: "",
								width: "240",
								height: "240",
								decoding: "async",
								fetchPriority: "high"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "emblem-floor-shadow" })
					]
				})
			})]
		})]
	});
}
var NAV_LINKS = [
	{
		href: "#about",
		id: "about",
		label: "About"
	},
	{
		href: "#features",
		id: "features",
		label: "Features"
	},
	{
		href: "#showcase",
		id: "showcase",
		label: "Showcase"
	},
	{
		href: "#why",
		id: "why",
		label: "Why BOOST X"
	},
	{
		href: "#faq",
		id: "faq",
		label: "FAQ"
	}
];
function Nav() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [activeId, setActiveId] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 14);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		const elements = NAV_LINKS.map((l) => l.id).map((id) => document.getElementById(id)).filter((el) => el !== null);
		if (elements.length === 0) return;
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
			if (visible[0]?.target.id) setActiveId(visible[0].target.id);
		}, {
			rootMargin: "-25% 0px -55% 0px",
			threshold: [.1, .35]
		});
		for (const el of elements) observer.observe(el);
		return () => observer.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [open]);
	const close = () => setOpen(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "header-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "brand",
					href: "#top",
					"aria-label": "BOOST X Home",
					onClick: close,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "brand-mark-wrap",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/brand/boostx.svg",
							alt: "",
							width: "36",
							height: "36"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "brand-name",
						children: "BOOST X"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "nav-links",
					"aria-label": "Primary",
					children: NAV_LINKS.map((link) => {
						const isActive = activeId === link.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: link.href,
							className: isActive ? "nav-link is-active" : "nav-link",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: link.label }), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: "nav-active-rail",
								className: "nav-active-rail",
								transition: {
									type: "spring",
									stiffness: 420,
									damping: 34
								}
							})]
						}, link.href);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "header-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticLink, {
						href: "#download",
						className: "btn btn-primary btn-small",
						strength: 4,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, {
							className: "btn-icon",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "menu-toggle",
						"aria-expanded": open,
						"aria-controls": "mobile-nav",
						"aria-label": open ? "Close menu" : "Open menu",
						onClick: () => setOpen((value) => !value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: open ? "bar bar-1 is-open" : "bar bar-1" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: open ? "bar bar-2 is-open" : "bar bar-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: open ? "bar bar-3 is-open" : "bar bar-3" })
						]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.nav, {
			id: "mobile-nav",
			className: "mobile-panel",
			"aria-label": "Mobile",
			initial: {
				opacity: 0,
				y: -12
			},
			animate: {
				opacity: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				y: -8
			},
			transition: {
				duration: .24,
				ease: EASE_CINEMATIC
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mobile-panel-links",
				children: [...NAV_LINKS, {
					href: "#download",
					id: "download",
					label: "Download"
				}].map((link, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.a, {
					href: link.href,
					onClick: close,
					initial: {
						opacity: 0,
						x: -16
					},
					animate: {
						opacity: 1,
						x: 0
					},
					transition: {
						duration: .28,
						delay: .04 * index,
						ease: EASE_CINEMATIC
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mobile-panel-index",
						children: String(index + 1).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: link.label })]
				}, link.href))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mobile-panel-foot",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "On-device Android gaming companion" })
			})]
		}) })]
	});
}
var SCREENS = [
	{
		id: "library",
		tab: "Library",
		title: "Library & Boost",
		tag: "Primary Hub",
		caption: "Live Memory, Battery temperature, and Ping at a glance — paired with one-tap Boost and play.",
		src: "/screenshots/library.webp",
		alt: "BOOST X Library screen showing live memory 4.6 GB, battery 56% at 35.9°C, ping 80 ms, Continue playing Call of Duty with Boost and play button, and game search."
	},
	{
		id: "profiles",
		tab: "Profiles",
		title: "Game Profiles",
		tag: "Per-Title Control",
		caption: "Toggle Do Not Disturb, Free up memory cleanup strength, and protect essential Keep Running apps.",
		src: "/screenshots/profiles.webp",
		alt: "BOOST X Profiles screen showing Default profile, Do not disturb toggle, Free up memory toggle, Light Balanced Strong cleanup selector, and 10 protected apps."
	},
	{
		id: "stats",
		tab: "Stats",
		title: "Session Stats",
		tag: "Real Measurements",
		caption: "Review weekly play time, total sessions, average temperature, battery delta, and memory freed.",
		src: "/screenshots/stats.webp",
		alt: "BOOST X Stats screen showing 3 sessions, 37.4°C average temperature, 9 MB average freed, weekly play time chart, and Call of Duty recent session metrics."
	},
	{
		id: "tools",
		tab: "Tools",
		title: "Device Tools",
		tag: "Network & Capture",
		caption: "Access Smart Memory Manager, live ping & jitter Network Check, capture shortcuts, and game cache tools.",
		src: "/screenshots/tools.webp",
		alt: "BOOST X Tools screen showing Smart Memory Manager, live Wi-Fi ping and jitter Network check, Take screenshot and Record screen shortcuts, and Storage by game."
	}
];
var DESKTOP_SLOTS = {
	0: {
		x: -106,
		y: 0,
		scale: 1,
		rotateY: 0,
		opacity: 1,
		zIndex: 30
	},
	1: {
		x: 179,
		y: 22,
		scale: .82,
		rotateY: -9,
		opacity: .92,
		zIndex: 20
	},
	2: {
		x: 409,
		y: 46,
		scale: .73,
		rotateY: -15,
		opacity: .8,
		zIndex: 10
	},
	3: {
		x: -400,
		y: 34,
		scale: .78,
		rotateY: 13,
		opacity: .88,
		zIndex: 15
	}
};
var FLOAT_OFFSETS = [
	{
		duration: 6.4,
		delay: 0
	},
	{
		duration: 7.2,
		delay: .8
	},
	{
		duration: 6.8,
		delay: 1.5
	},
	{
		duration: 7.6,
		delay: .4
	}
];
function PhoneMockup({ screen, dominant = false, priority = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `phone-chassis${dominant ? " is-dominant" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "phone-side-buttons",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "side-btn side-btn-vol" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "side-btn side-btn-pwr" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "phone-bezel",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "phone-top-bezel",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "phone-speaker" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "phone-lens" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "phone-viewport",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: screen.src,
					alt: screen.alt,
					width: 460,
					height: 1024,
					loading: priority ? "eager" : "lazy",
					decoding: "async",
					draggable: false
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "phone-glass-glare",
					"aria-hidden": "true"
				})]
			})]
		})]
	});
}
var SLIDE_VARIANTS = {
	enter: (dir) => ({
		x: dir > 0 ? 72 : -72,
		opacity: 0,
		scale: .94
	}),
	center: {
		x: 0,
		opacity: 1,
		scale: 1
	},
	exit: (dir) => ({
		x: dir > 0 ? -72 : 72,
		opacity: 0,
		scale: .94
	})
};
function Showcase() {
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(0);
	const [direction, setDirection] = (0, import_react.useState)(1);
	const prefersReduced = useReducedMotion();
	const selectScreen = (0, import_react.useCallback)((nextIndex) => {
		if (nextIndex === activeIndex) return;
		const forwardDist = (nextIndex - activeIndex + SCREENS.length) % SCREENS.length;
		setDirection(forwardDist <= 2 ? 1 : -1);
		setActiveIndex(nextIndex);
	}, [activeIndex]);
	const step = (0, import_react.useCallback)((delta) => {
		setDirection(delta);
		setActiveIndex((prev) => (prev + delta + SCREENS.length) % SCREENS.length);
	}, []);
	const handleDragEnd = (0, import_react.useCallback)((_event, info) => {
		if (info.offset.x < -45 || info.velocity.x < -300) step(1);
		else if (info.offset.x > 45 || info.velocity.x > 300) step(-1);
	}, [step]);
	const activeScreen = SCREENS[activeIndex] ?? SCREENS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section section-rule showcase-section",
		id: "showcase",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "showcase-ambient",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "showcase-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Inside the app"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "title",
						children: "BUILT FOR YOUR GAME."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "showcase-sub",
						children: "Everything you need. One smarter gaming companion."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "showcase-tabs",
					role: "tablist",
					"aria-label": "BOOST X app screens",
					children: SCREENS.map((screen, index) => {
						const selected = index === activeIndex;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							id: `showcase-tab-${screen.id}`,
							"aria-selected": selected,
							"aria-controls": "showcase-caption-panel",
							className: selected ? "showcase-tab is-active" : "showcase-tab",
							onClick: () => selectScreen(index),
							children: [
								selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									layoutId: "showcase-tab-pill",
									className: "showcase-tab-pill",
									transition: SPRING_TACTILE
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "showcase-tab-num",
									children: ["0", index + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "showcase-tab-label",
									children: screen.tab
								})
							]
						}, screen.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .08,
				className: "showcase-desktop-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "showcase-desktop-stage",
					role: "group",
					"aria-label": "BOOST X screens preview",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "showcase-stage-glow",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "showcase-stage-floor",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "showcase-orbit-canvas",
							children: SCREENS.map((screen, index) => {
								const rel = (index - activeIndex + SCREENS.length) % SCREENS.length;
								const slot = DESKTOP_SLOTS[rel] ?? DESKTOP_SLOTS[0];
								const isDominant = rel === 0;
								const floatSpec = FLOAT_OFFSETS[index] ?? FLOAT_OFFSETS[0];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
									type: "button",
									onClick: () => selectScreen(index),
									"aria-label": `Focus ${screen.title} screen`,
									"aria-pressed": isDominant,
									className: `showcase-device-slot${isDominant ? " is-dominant" : ""}`,
									style: { zIndex: slot.zIndex },
									initial: false,
									animate: {
										x: slot.x,
										y: slot.y,
										scale: slot.scale,
										rotateY: slot.rotateY,
										opacity: slot.opacity
									},
									whileHover: prefersReduced ? void 0 : isDominant ? { y: slot.y - 4 } : {
										y: slot.y - 12,
										scale: slot.scale + .035,
										opacity: 1
									},
									transition: {
										type: "spring",
										stiffness: 250,
										damping: 28,
										mass: .95
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
										className: "showcase-float-inner",
										animate: prefersReduced ? void 0 : { y: [
											0,
											isDominant ? -7 : -5,
											0
										] },
										transition: prefersReduced ? void 0 : {
											duration: floatSpec.duration,
											delay: floatSpec.delay,
											repeat: Infinity,
											ease: "easeInOut"
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMockup, {
											screen,
											dominant: isDominant,
											priority: index === 0
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "showcase-device-tag",
										children: screen.tab
									})]
								}, screen.id);
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "showcase-mobile-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "showcase-carousel-stage",
					onKeyDown: (event) => {
						if (event.key === "ArrowRight") step(1);
						if (event.key === "ArrowLeft") step(-1);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "showcase-mobile-glow",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						initial: false,
						mode: "popLayout",
						custom: direction,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							custom: direction,
							variants: SLIDE_VARIANTS,
							initial: "enter",
							animate: "center",
							exit: "exit",
							transition: {
								duration: .34,
								ease: EASE_CINEMATIC
							},
							drag: "x",
							dragConstraints: {
								left: 0,
								right: 0
							},
							dragElastic: .22,
							onDragEnd: handleDragEnd,
							className: "showcase-swipe-slide",
							style: { touchAction: "pan-y" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMockup, {
								screen: activeScreen,
								dominant: true,
								priority: true
							})
						}, activeScreen.id)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "showcase-carousel-controls",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "carousel-arrow",
							onClick: () => step(-1),
							"aria-label": "Previous screenshot",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
								className: "carousel-arrow-icon",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "carousel-dots",
							role: "group",
							"aria-label": "Screenshot slide indicators",
							children: SCREENS.map((screen, index) => {
								const selected = index === activeIndex;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `View ${screen.title}`,
									"aria-current": selected ? "true" : void 0,
									className: selected ? "carousel-dot is-active" : "carousel-dot",
									onClick: () => selectScreen(index)
								}, screen.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "carousel-arrow",
							onClick: () => step(1),
							"aria-label": "Next screenshot",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
								className: "carousel-arrow-icon",
								"aria-hidden": "true"
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "showcase-caption-panel",
				role: "tabpanel",
				"aria-labelledby": `showcase-tab-${activeScreen.id}`,
				className: "showcase-caption-bar",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 6
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -6
						},
						transition: {
							duration: .22,
							ease: EASE_CINEMATIC
						},
						className: "showcase-caption-content",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "showcase-caption-meta",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "showcase-counter mono",
									children: [
										"0",
										activeIndex + 1,
										" / 0",
										SCREENS.length
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "showcase-badge",
									children: activeScreen.tag
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: activeScreen.title })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "muted",
							children: activeScreen.caption
						})]
					}, activeScreen.id)
				})
			})
		]
	});
}
var REASONS = [
	{
		num: "01",
		icon: Gauge,
		title: "Real readings, zero fake FPS",
		body: "Memory, battery temperature, battery level, and network ping are read directly from Android. BOOST X never displays fabricated FPS numbers or claims hardware overclocking."
	},
	{
		num: "02",
		icon: RotateCcw,
		title: "Restores your phone automatically",
		body: "Before launching your match, BOOST X records brightness, screen rotation, and Do Not Disturb settings — and puts every setting back when your game closes."
	},
	{
		num: "03",
		icon: ShieldCheck,
		title: "Essential apps stay protected",
		body: "System tools like your launcher, keyboard, phone, SMS, and clock — alongside any apps you add to Keep Running — are always excluded from background memory cleanup."
	},
	{
		num: "04",
		icon: Cpu,
		title: "Offline-first & permission-light",
		body: "No account sign-in and no ads. Games, profiles, and play sessions stay stored locally on your device, optional anonymous diagnostics can be turned off anytime in Tools, and any permission you skip only turns off that single tool."
	}
];
function WhyBoostX() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "section section-rule",
		id: "why",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "why-header",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Why BOOST X"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "title",
					children: "No hype. Full control."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted why-lead",
					children: "Built to respect how Android actually works — giving players cleaner launches and dependable session telemetry without bloat."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "why-grid",
			children: REASONS.map((reason, index) => {
				const Icon = reason.icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: index * .06,
					y: 18,
					className: "why-cell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "why-cell-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "why-num mono",
								children: reason.num
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "why-icon-wrap",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "why-icon" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: reason.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "muted",
							children: reason.body
						})
					]
				}, reason.num);
			})
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MotionConfig, {
		reducedMotion: "user",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#about",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Showcase, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhyBoostX, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download$1, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Faq, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Home as component };
