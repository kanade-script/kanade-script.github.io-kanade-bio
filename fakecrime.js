/* ============================================================
   fakecrime-style profile — data + render
   Edit CONFIG below. Everything on the page comes from here.
   ============================================================ */

const TELEGRAM_URL = 'https://t.me/leconu';

const CONFIG = {
  title: 'leconu',
  username: 'leconu',
  description: 'Telegram-боты и современные сайты.\nПишите: ' + TELEGRAM_URL,

  assets: {
    banner: 'https://r2.fakecrime.bio/banners/ff587fa9-18f9-4559-a0a6-3f257f7f9d74.gif',
    background: 'https://r2.fakecrime.bio/backgrounds/8d0d7242-fb8e-4369-99dd-325bd06a995d.gif',
    favicon: 'https://r2.fakecrime.bio/favicons/d0283409-0734-450d-b3c5-244b5496feef.webp',
  },

  background: { blur: 20, opacity: 42 },

  // Header animation. style: 'canvas' → the drawn chili-hot backdrop,
  // 'image' → assets.banner. No lettering either way.
  banner: {
    style: 'canvas',
    palette: ['#ff2f12', '#ff8a00', '#c2003a', '#6d10b5', '#ff2e63', '#ffd166'],
    speed: 1,
    asterisk: true,
    asteriskOpacity: 0.14,
  },

  // Rendered in order.
  //   '_hr'            → divider
  //   '_quote:text'    → centered italic quote block
  //   '_head:text'     → headline line (brighter, larger)
  //   '_link:url|text' → inline link, opens in a new tab
  //   anything else    → a plain centered line
  bio: [
    '_hr',
    '_head:Создаю Telegram-ботов и современные сайты.',
    'Если у вас есть идея для проекта, я помогу воплотить её в жизнь.',
    '_hr',
    'Разрабатываю Telegram-ботов для автоматизации, приёма заявок, создания меню, обработки заказов и других задач.',
    'Также делаю сайты: лендинги, сайты-визитки, с адаптивным дизайном, анимацией и современными интерфейсами.',
    'Подхожу к каждому проекту индивидуально, уделяю внимание деталям и предлагаю решения, подходящие именно вам.',
  ],

  tags: ['t.me/leconu'],

  badges: [
    'Premium', 'Imagehost', 'Invited', 'Inviter', 'Trusted Advisor',
    'Verified', 'Zenith', 'Trendsetter', 'Pioneer', 'Discoverer', '1 Year',
  ],

  socials: [
    { icon: 'telegram', title: '@leconu', url: TELEGRAM_URL },
  ],

  // style: 'box' → full card with title/description. 'icon' → small icon row.
  links: [],

  // Empty code removes the Discord card entirely.
  discord: {
    code: '',
    name: '',
    online: 0,
    members: 0,
  },

  // Set useApi to true once the site runs behind the serverless API —
  // it then posts the visitor id to /api/visit for a real counter.
  views: { base: 3010, useApi: false },

  audio: {
    title: 'Dani California — Red Hot Chili Peppers',
    url: 'media/dani-california.mp3',
    volume: 0.3,
    loop: true,
  },

  snowflakes: { count: 34, glyphs: ['❆', '❅', '❄'] },

  reveal: { enabled: true, text: 'click your screen' },
};

/* ---------- icon set ---------- */

const svg = (body, opts = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" ${opts}>${body}</svg>`;

const ICONS = {
  discord: svg('<path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.028C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.098.245.197.372.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.106c.361.698.772 1.363 1.225 1.994a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>'),
  tiktok: svg('<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z"/>'),
  instagram: svg('<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324Zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z"/>'),
  fakecrime: svg('<path d="M16.27 3.273a1.636 1.636 0 0 0-2.699-1.703l-9.818 9.818A1.636 1.636 0 0 0 4.909 14.182h4.366a.545.545 0 0 1 .514.727L7.73 20.727a1.636 1.636 0 0 0 2.7 1.702l9.818-9.818A1.636 1.636 0 0 0 19.091 9.818h-4.36a.545.545 0 0 1-.515-.728Z"/>'),
  eye: svg('<path d="M12.015 7c4.751 0 8.063 3.012 9.504 4.636-1.401 1.837-4.713 5.364-9.504 5.364-4.42 0-7.93-3.536-9.478-5.407 1.493-1.647 4.817-4.593 9.478-4.593Zm0-2C4.446 5 0 11.551 0 11.551S4.835 19 12.015 19C19.748 19 24 11.551 24 11.551S19.709 5 12.015 5Zm-.015 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/>'),
  telegram: svg('<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0Zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635Z"/>'),
  link: svg('<path d="M11 4H4v14q.2 1.8 2 2h12a2 2 0 0 0 2-2v-5M9 15 20 4m-5 0h5v5"/>', 'class="stroke"'),
  play: svg('<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19Z"/>'),
  pause: svg('<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>'),
};

/* Badge art — keyed by the label shown in the tooltip. */
const BADGES = {
  Premium: svg('<path d="m11.186 1.108c.151-.311.468-.508.814-.508.347 0 .662.197.814.508 1.169 2.398 3.18 6.528 3.18 6.528s4.573.629 7.226.995c.484.066.78.475.78.896 0 .228-.086.46-.277.643-1.932 1.846-5.258 5.029-5.258 5.029s.812 4.52 1.283 7.142c.1.554-.33 1.058-.89 1.058-.146 0-.293-.035-.426-.107-2.362-1.258-6.431-3.421-6.431-3.421s-4.069 2.164-6.431 3.421c-.133.072-.281.107-.427.107-.558 0-.99-.505-.889-1.058.472-2.622 1.284-7.142 1.284-7.142s-3.328-3.184-5.258-5.029c-.192-.184-.278-.415-.278-.642 0-.422.299-.833.781-.898 2.653-.366 7.225-.995 7.225-.995s2.012-4.13 3.18-6.528Z"/>'),
  Imagehost: svg('<path fill-rule="evenodd" d="M4.5 1h15A3.5 3.5 0 0 1 23 4.5v15a3.5 3.5 0 0 1-3.5 3.5h-15A3.5 3.5 0 0 1 1 19.5v-15A3.5 3.5 0 0 1 4.5 1Zm5.85 7.15a2.2 2.2 0 1 0-4.4 0 2.2 2.2 0 0 0 4.4 0ZM4.3 19.7h15.4l-4.75-6.6-3.5 3.85-2.75-4.4Z"/>'),
  Invited: svg('<path d="M19.5 8.063h-1.875v-2.438a5.625 5.625 0 0 0-11.25 0v2.437H4.5a2.813 2.813 0 0 0-2.813 2.813v10.313A2.813 2.813 0 0 0 4.5 24h15a2.813 2.813 0 0 0 2.813-2.813V10.875A2.813 2.813 0 0 0 19.5 8.063Zm-10.313-2.437a2.813 2.813 0 0 1 5.626 0v2.438H9.188Zm4.219 11.438v1.781a1.406 1.406 0 1 1-2.812 0v-1.782a2.813 2.813 0 1 1 2.812 0Z"/>'),
  Inviter: svg('<path d="M10.886 14.781 9.302 16.365q-.429.417 0 .834l1.096 1.096q.417.429 0 .845l-.846.846q-.428.417-.845 0l-1.096-1.096q-.417-.428-.846 0l-.417.417q-.416.417 0 .846l1.096 1.096q.417.417 0 .833l-1.679 1.692q-.429.417-.846 0l-3.704-3.705q-.429-.428 0-.845l7.051-7.063a7.98 7.98 0 1 1 2.62 2.62ZM13.4 6.908a2.739 2.739 0 1 0 5.479 0 2.739 2.739 0 1 0-5.479 0Z"/>'),
  'Trusted Advisor': svg('<path d="M23.873 9.81c.086-.251.127-.508.127-.763 0-.77-.379-1.514-1.055-1.982-2.152-1.492-1.868-1.117-2.68-3.544-.339-1.014-1.321-1.7-2.429-1.696-2.654.008-2.193.153-4.335-1.354-.446-.314-.974-.471-1.501-.471s-1.055.157-1.502.471c-2.154 1.515-1.687 1.362-4.335 1.354-1.107-.003-2.09.683-2.429 1.696-.812 2.433-.533 2.055-2.68 3.544-.675.469-1.054 1.212-1.054 1.982 0 .255.041.512.127.763.83 2.428.827 1.963 0 4.38-.086.251-.127.509-.127.763 0 .77.379 1.514 1.055 1.982 2.147 1.489 1.869 1.114 2.68 3.544.339 1.014 1.321 1.7 2.429 1.696 2.654-.009 2.193-.152 4.335 1.354.446.314.974.471 1.501.471s1.055-.157 1.502-.471c2.141-1.506 1.681-1.362 4.335-1.354 1.107.003 2.09-.683 2.429-1.696.812-2.428.528-2.053 2.68-3.544.675-.468 1.054-1.212 1.054-1.982 0-.254-.041-.512-.127-.763-.831-2.427-.827-1.963 0-4.38Zm-7.565 1.984c.418.056.63.328.63.61 0 .323-.277.66-.844.705-.348.027-.434.312-.016.406.351.08.549.326.549.591 0 .314-.279.654-.913.771-.383.07-.421.445-.016.477.344.026.479.146.479.312 0 .466-.826 1.333-2.426 1.333-2.501.001-3.407-1.499-6.751-1.499v-4.964c1.766-.271 3.484-.817 4.344-3.802.239-.831.39-1.734 1.187-1.734 1.188 0 1.297 2.562.844 4.391.656.344 1.875.468 2.489.442.886-.036 1.136.409 1.136.745 0 .505-.416.675-.677.755-.304.094-.444.404-.015.461Z"/>'),
  Verified: svg('<path d="M23.334 11.96c-.713-.726-.872-1.829-.393-2.727.342-.64.366-1.401.064-2.062-.301-.66-.893-1.142-1.601-1.302-.991-.225-1.722-1.067-1.803-2.081-.059-.723-.451-1.378-1.062-1.77-.609-.393-1.367-.478-2.05-.229-.956.347-2.026.032-2.642-.776-.44-.576-1.124-.915-1.85-.915-.725 0-1.409.339-1.849.915-.613.809-1.683 1.124-2.639.777-.682-.248-1.44-.163-2.05.229-.61.392-1.003 1.047-1.061 1.77-.082 1.014-.812 1.857-1.803 2.081-.708.16-1.3.642-1.601 1.302s-.277 1.422.065 2.061c.479.897.32 2.001-.392 2.727-.509.517-.747 1.242-.644 1.96s.536 1.347 1.17 1.7c.888.495 1.352 1.51 1.144 2.505-.147.71.044 1.448.519 1.996.476.549 1.18.844 1.902.798 1.016-.063 1.953.54 2.317 1.489.259.678.82 1.195 1.517 1.399.695.204 1.447.072 2.031-.357.819-.603 1.936-.603 2.754 0 .584.43 1.336.562 2.031.357.697-.204 1.258-.722 1.518-1.399.363-.949 1.301-1.553 2.316-1.489.724.046 1.427-.249 1.902-.798.475-.548.667-1.286.519-1.996-.207-.995.256-2.01 1.145-2.505.633-.354 1.065-.982 1.169-1.7s-.135-1.443-.643-1.96Zm-12.584 5.43-4.5-4.364 1.857-1.857 2.643 2.506 5.643-5.784 1.857 1.857-7.5 7.642Z"/>'),
  Zenith: svg('<path fill-rule="evenodd" d="M11.345.717Q12 .1 12.655.717l3.14 2.958q.655.617 1.517.876l4.132 1.24q.862.259.655 1.135l-.992 4.198Q20.9 12 21.107 12.876l.992 4.198q.207.876-.655 1.135l-4.132 1.24q-.862.259-1.517.876l-3.14 2.958Q12 23.9 11.345 23.283l-3.14-2.958q-.655-.617-1.517-.876l-4.132-1.24q-.862-.259-.655-1.135l.992-4.198Q3.1 12 2.893 11.124L1.901 6.926q-.207-.876.655-1.135l4.132-1.24q.862-.259 1.517-.876ZM12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 1 1 0-17Z"/><path fill-rule="evenodd" d="M12 4.7a7.3 7.3 0 1 1 0 14.6 7.3 7.3 0 1 1 0-14.6Zm-.273 2.434Q12 6.6 12.273 7.134l4.054 7.932q.273.534-.327.534H8q-.6 0-.327-.534Z"/>'),
  Trendsetter: svg('<path fill-rule="evenodd" d="M12 1.781a2.738 2.738 0 0 1 5.109 1.369 2.738 2.738 0 0 1 3.741 3.741 2.738 2.738 0 0 1 1.369 5.109 2.738 2.738 0 0 1-1.369 5.109 2.738 2.738 0 0 1-3.741 3.741A2.738 2.738 0 0 1 12 22.219a2.738 2.738 0 0 1-5.109-1.369 2.738 2.738 0 0 1-3.741-3.741A2.738 2.738 0 0 1 1.781 12 2.738 2.738 0 0 1 3.15 6.891a2.738 2.738 0 0 1 3.741-3.741A2.738 2.738 0 0 1 12 1.781ZM12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 1 1 0-17Z"/><path fill-rule="evenodd" d="M12 4.7a7.3 7.3 0 1 1 0 14.6 7.3 7.3 0 1 1 0-14.6ZM8.2 8.65q0 .3.257.455l3.286 1.99q.257.155.514 0l3.286-1.99q.257-.155.257-.455V7.75q0-.3-.257-.145l-3.286 1.99q-.257.155-.514 0l-3.286-1.99q-.257-.155-.257.145Zm0 2.8q0 .3.257.455l3.286 1.99q.257.155.514 0l3.286-1.99q.257-.155.257-.455v-.9q0-.3-.257-.145l-3.286 1.99q-.257.155-.514 0l-3.286-1.99q-.257-.155-.257.145Zm0 2.8q0 .3.257.455l3.286 1.99q.257.155.514 0l3.286-1.99q.257-.155.257-.455v-.9q0-.3-.257-.145l-3.286 1.99q-.257.155-.514 0l-3.286-1.99q-.257-.155-.257.145Z"/>'),
  Pioneer: svg('<path fill-rule="evenodd" d="M12 1.985a3.204 3.204 0 0 1 5.887 1.912 3.204 3.204 0 0 1 3.638 5.008 3.204 3.204 0 0 1 0 6.19 3.204 3.204 0 0 1-3.638 5.008A3.204 3.204 0 0 1 12 22.015a3.204 3.204 0 0 1-5.887-1.912 3.204 3.204 0 0 1-3.638-5.008 3.204 3.204 0 0 1 0-6.19A3.204 3.204 0 0 1 6.113 3.897 3.204 3.204 0 0 1 12 1.985ZM12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 1 1 0-17Z"/><path fill-rule="evenodd" d="M12 4.7a7.3 7.3 0 1 1 0 14.6 7.3 7.3 0 1 1 0-14.6ZM8 10.3q0 .3.252.463l3.496 2.274q.252.163.504 0l3.496-2.274Q16 10.6 16 10.3v-1q0-.3-.252-.137l-3.496 2.274q-.252.163-.504 0L8.252 9.163Q8 9 8 9.3Zm0 3.2q0 .3.252.463l3.496 2.274q.252.163.504 0l3.496-2.274Q16 13.8 16 13.5v-1q0-.3-.252-.137l-3.496 2.274q-.252.163-.504 0l-3.496-2.274Q8 12.2 8 12.5Z"/>'),
  Discoverer: svg('<path fill-rule="evenodd" d="M12 2.226a3.872 3.872 0 0 1 6.911 2.863A3.872 3.872 0 0 1 21.774 12a3.872 3.872 0 0 1-2.863 6.911 3.872 3.872 0 0 1-6.911 2.863 3.872 3.872 0 0 1-6.911-2.863A3.872 3.872 0 0 1 2.226 12a3.872 3.872 0 0 1 2.863-6.911A3.872 3.872 0 0 1 12 2.226ZM12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 1 1 0-17Z"/><path fill-rule="evenodd" d="M12 4.7a7.3 7.3 0 1 1 0 14.6 7.3 7.3 0 1 1 0-14.6ZM8 12q0 .3.252.463l3.496 2.274q.252.163.504 0l3.496-2.274Q16 12.3 16 12v-1q0-.3-.252-.137l-3.496 2.274q-.252.163-.504 0l-3.496-2.274Q8 10.7 8 11Z"/>'),
  '1 Year': svg('<path d="M12 1.5 21.09 6.75v10.5L12 22.5 2.91 17.25V6.75Z"/><path d="M10.65 9.85 12.65 8.25v7.5"/>', 'class="stroke"'),
};

/* ---------- helpers ---------- */

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const fmtTime = (sec) => {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
};

/* ---------- banner animation ----------
   Chili-hot backdrop for the card header: drifting colour blobs, a slow
   light sweep, rising embers and an eight-arm asterisk. No lettering. */

const hexToRgb = (hex) => {
  const n = parseInt(String(hex).replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;

function startBannerAnimation(canvas) {
  const cfg = CONFIG.banner || {};
  const colors = (cfg.palette && cfg.palette.length
    ? cfg.palette
    : ['#ff2f12', '#ff8a00', '#c2003a', '#6d10b5', '#ff2e63']).map(hexToRgb);
  const speed = Number(cfg.speed) || 1;
  const asteriskAlpha = cfg.asteriskOpacity ?? 0.14;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 1;
  let h = 1;

  const blobs = colors.map((rgb, i) => ({
    rgb,
    ax: 0.24 + ((i * 0.13) % 0.42),
    ay: 0.26 + ((i * 0.19) % 0.38),
    fx: 0.18 + i * 0.05,
    fy: 0.14 + i * 0.04,
    phase: i * 1.7,
    radius: 0.34 + (i % 3) * 0.14,
  }));

  const embers = Array.from({ length: 26 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vy: 0.06 + Math.random() * 0.10,
    r: 0.5 + Math.random() * 1.6,
    sway: Math.random() * Math.PI * 2,
    warm: i % 3 !== 0,
  }));

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  // One tapered arm of the eight-point mark, drawn around (0,0).
  const arm = (angle, reach, waist) => {
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const px = -sa;
    const py = ca;
    const tipX = ca * reach;
    const tipY = sa * reach;
    const waistL = { x: px * waist, y: py * waist };
    const waistR = { x: -px * waist, y: -py * waist };
    const c1 = { x: ca * reach * 0.38 + px * waist * 1.25, y: sa * reach * 0.38 + py * waist * 1.25 };
    const c2 = { x: ca * reach * 0.38 - px * waist * 1.25, y: sa * reach * 0.38 - py * waist * 1.25 };

    ctx.beginPath();
    ctx.moveTo(waistL.x, waistL.y);
    ctx.quadraticCurveTo(c1.x, c1.y, tipX, tipY);
    ctx.quadraticCurveTo(c2.x, c2.y, waistR.x, waistR.y);
    ctx.quadraticCurveTo(0, 0, waistL.x, waistL.y);
    ctx.fill();
  };

  const draw = (t, dt) => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0a0406';
    // Doubled extents: the backing store is rounded, so CSS-scaled rects can
    // end on half-pixel boundaries and leave residue at the edges.
    ctx.fillRect(0, 0, w * 2, h * 2);

    // Colour blobs — additive, so overlapping hues read as molten.
    ctx.globalCompositeOperation = 'lighter';
    for (const b of blobs) {
      const x = (0.5 + Math.sin(t * b.fx + b.phase) * b.ax) * w;
      const y = (0.5 + Math.cos(t * b.fy + b.phase * 1.3) * b.ay) * h;
      const r = (b.radius + Math.sin(t * 0.7 + b.phase) * 0.07) * Math.max(w, h) * 0.85;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rgba(b.rgb, 0.55));
      g.addColorStop(0.5, rgba(b.rgb, 0.18));
      g.addColorStop(1, rgba(b.rgb, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Slow sweeping band of light.
    const ang = t * 0.22;
    const dx = Math.cos(ang) * w;
    const dy = Math.sin(ang) * h;
    const sweep = ctx.createLinearGradient(w / 2 - dx, h / 2 - dy, w / 2 + dx, h / 2 + dy);
    sweep.addColorStop(0, 'rgba(255,255,255,0)');
    sweep.addColorStop(0.44, 'rgba(255,205,150,0.10)');
    sweep.addColorStop(0.50, 'rgba(255,255,255,0.15)');
    sweep.addColorStop(0.56, 'rgba(255,205,150,0.10)');
    sweep.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sweep;
    ctx.fillRect(0, 0, w, h);

    // Embers drifting upward.
    for (const e of embers) {
      e.y -= e.vy * dt;
      if (e.y < -0.06) {
        e.y = 1.06;
        e.x = Math.random();
      }
      const px = (e.x + Math.sin(t * 1.1 + e.sway) * 0.015) * w;
      ctx.fillStyle = e.warm ? 'rgba(255,196,120,0.85)' : 'rgba(255,90,50,0.8)';
      ctx.beginPath();
      ctx.arc(px, e.y * h, e.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Eight-arm asterisk — the band's mark, drawn not typed.
    if (cfg.asterisk !== false) {
      const reach = Math.min(h * 0.78, w * 0.12);
      ctx.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(t * 0.16);
      ctx.fillStyle = `rgba(255,255,255,${asteriskAlpha})`;
      for (let i = 0; i < 8; i++) arm(i * (Math.PI / 4), reach, reach * 0.085);
      ctx.restore();
    }

    // Vignette so the header melts into the card.
    ctx.globalCompositeOperation = 'source-over';
    const vignette = ctx.createRadialGradient(
      w / 2, h / 2, Math.min(w, h) * 0.12,
      w / 2, h / 2, Math.max(w, h) * 0.72,
    );
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(0.60, 'rgba(0,0,0,0.30)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.82)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, w, h);

    // Erase the tail of the canvas instead of painting black over it: what
    // is left underneath is the card itself, so there is no seam at all.
    // The erase finishes well before the last row, then the remaining strip
    // is wiped flat — a gradient that is merely "almost transparent" at the
    // edge still bleeds one bright pixel line once the browser scales the
    // backing store down to the CSS box.
    ctx.globalCompositeOperation = 'destination-out';
    const fade = ctx.createLinearGradient(0, h * 0.48, 0, h * 0.86);
    fade.addColorStop(0, 'rgba(0,0,0,0)');
    fade.addColorStop(0.55, 'rgba(0,0,0,0.6)');
    fade.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, h * 0.48, w * 2, h * 0.38);
    // Solid wipe from the fade's end down — doubled extents so the erase
    // always covers past the bottom and right edges of the backing store
    // (rounded backing sizes leave half-pixel residue at the boundary).
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.fillRect(0, h * 0.86, w * 2, h * 2);
    ctx.globalCompositeOperation = 'source-over';
  };

  resize();

  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      resize();
      if (reduced) draw(0, 0);
    }).observe(canvas);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }

  if (reduced) {
    draw(0, 0);
    return;
  }

  let previous = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - previous) / 1000);
    previous = now;
    draw(now / 1000, dt);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/* ---------- render ---------- */

function applyTheme() {
  const root = document.documentElement.style;
  if (CONFIG.background?.blur != null) root.setProperty('--bg-blur', `${CONFIG.background.blur}px`);
  if (CONFIG.background?.opacity != null) root.setProperty('--bg-opacity', CONFIG.background.opacity / 100);

  const bg = $('#bg-image');
  if (CONFIG.assets.background) {
    bg.style.backgroundImage = `url("${CONFIG.assets.background}")`;
  } else {
    bg.style.background = 'radial-gradient(circle at 30% 20%, #1b1b2f, #090909 70%)';
  }

  document.title = CONFIG.title || CONFIG.username;

  if (CONFIG.assets.favicon) {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = CONFIG.assets.favicon;
    document.head.appendChild(link);
  }

  const meta = document.createElement('meta');
  meta.name = 'description';
  meta.content = CONFIG.description || '';
  document.head.appendChild(meta);
}

function renderIdentity() {
  const img = $('#banner');
  const canvas = $('#banner-canvas');
  const animated = CONFIG.banner?.style !== 'image' || !CONFIG.assets.banner;

  if (animated) {
    if (img) img.remove();
    canvas.hidden = false;
    startBannerAnimation(canvas);
  } else {
    img.src = CONFIG.assets.banner;
  }

  const name = $('#name');
  name.textContent = CONFIG.username;

  // A handful of drifting sparkles over the username.
  for (let i = 0; i < 6; i++) {
    const dot = document.createElement('span');
    dot.className = 'spark';
    dot.style.left = `${8 + Math.random() * 84}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDelay = `${(Math.random() * 2.4).toFixed(2)}s`;
    name.appendChild(dot);
  }
}

function renderBadges() {
  const wrap = $('#badges');
  wrap.innerHTML = CONFIG.badges.map((label) => {
    const art = BADGES[label];
    if (!art) return '';
    return `<div class="badge" role="img" aria-label="${esc(label)}">${art}<span class="tip">${esc(label)}</span></div>`;
  }).join('');
}

function renderTags() {
  $('#tags').innerHTML = CONFIG.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('');
}

function renderBio() {
  // One inline link per line, written as `_link:url|label`.
  const inline = (text) => {
    const at = text.indexOf('_link:');
    if (at === -1) return esc(text);

    const spec = text.slice(at + 6);
    const bar = spec.indexOf('|');
    const url = bar === -1 ? spec : spec.slice(0, bar);
    const label = bar === -1 ? spec : spec.slice(bar + 1);

    return `${esc(text.slice(0, at))}<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
  };

  const parts = CONFIG.bio.map((line) => {
    if (line === '_hr') return '<div class="hr"></div>';
    if (line.startsWith('_quote:')) return `<blockquote>${esc(line.slice(7))}</blockquote>`;
    if (line.startsWith('_head:')) return `<div class="line head">${inline(line.slice(6))}</div>`;
    return `<div class="line">${inline(line)}</div>`;
  });

  $('#bio').innerHTML = parts.join('');
}

function renderSocials() {
  const list = CONFIG.socials.filter((s) => ICONS[s.icon]);
  $('#socials').innerHTML = list.map((s) => `
    <a class="social" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.title)}">
      ${ICONS[s.icon]}
      <span class="tip">${esc(s.title)}</span>
    </a>`).join('');
}

function renderCards() {
  const list = CONFIG.links.filter((l) => l.style === 'box' && ICONS[l.icon]);
  $('#cards').innerHTML = list.map((l) => `
    <a class="link-card" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
      <div class="link-main">
        <div class="link-icon">${ICONS[l.icon]}</div>
        <div class="link-text">
          <p class="link-title">${esc(l.title)}</p>
          ${l.desc ? `<p class="link-desc">${esc(l.desc)}</p>` : ''}
        </div>
      </div>
      <div class="link-go">${ICONS.link}</div>
    </a>`).join('');

  const iconLinks = CONFIG.links.filter((l) => l.style === 'icon' && ICONS[l.icon]);
  if (iconLinks.length) {
    const row = document.createElement('div');
    row.className = 'socials';
    row.innerHTML = iconLinks.map((l) => `
      <a class="social" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.title)}">
        ${ICONS[l.icon]}
        <span class="tip">${esc(l.title)}</span>
      </a>`).join('');
    $('#cards').before(row);
  }
}

async function renderDiscord() {
  const card = $('#discord');
  const { code } = CONFIG.discord;
  if (!code) { card.remove(); return; }

  const paint = (name, online, members) => {
    card.href = `https://discord.gg/${code}`;
    card.innerHTML = `
      <div class="dc-avatar">${ICONS.discord}</div>
      <div class="dc-main">
        <p class="dc-name">${esc(name)}</p>
        <div class="dc-meta">
          <span><i class="dot on"></i>${online} Online</span>
          <span><i class="dot"></i>${members} Members</span>
        </div>
      </div>
      <div class="link-go">${ICONS.link}</div>`;
  };

  paint(CONFIG.discord.name, CONFIG.discord.online, CONFIG.discord.members);

  try {
    const res = await fetch(`https://discord.com/api/v9/invites/${code}?with_counts=true`);
    if (!res.ok) return;
    const j = await res.json();
    paint(j.guild?.name || CONFIG.discord.name, j.approximate_presence_count ?? 0, j.approximate_member_count ?? 0);
  } catch { /* offline — keep the configured numbers */ }
}

async function renderViews() {
  const el = $('#views');
  const count = $('#views-count');
  $('#views-icon').innerHTML = ICONS.eye;

  let value = Number(CONFIG.views.base) || 0;

  if (CONFIG.views.useApi) {
    let vid = localStorage.getItem('pf_vid');
    if (!vid) {
      vid = 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('pf_vid', vid);
    }
    try {
      const r = await fetch('/api/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vid }),
      });
      const j = await r.json();
      if (typeof j?.count === 'number') value += j.count;
    } catch { /* static page — fall back to the base number */ }
  }

  count.textContent = value.toLocaleString('en-US');
  el.hidden = false;
}

function renderSnow() {
  const { count, glyphs } = CONFIG.snowflakes;
  const wrap = $('#snow');
  const frag = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const el = document.createElement('i');
    const size = (0.55 + Math.random() * 1.7).toFixed(2);
    const fall = (2.5 + Math.random() * 2.5).toFixed(1);
    const spin = (7 + Math.random() * 13).toFixed(1);

    el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    el.style.left = (Math.random() * 100).toFixed(1) + '%';
    el.style.fontSize = size + 'em';
    el.style.opacity = (0.32 + Math.random() * 0.58).toFixed(2);
    el.style.setProperty('--sway', (Math.random() * 4 - 2).toFixed(1) + 'em');
    el.style.animationDuration = fall + 's';
    el.style.animationDelay = (-Math.random() * fall) + 's';
    if (Math.random() < 0.5) el.style.filter = 'blur(.06em)';

    el.innerHTML = `<b style="--spin:${(Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 180)}deg;animation-duration:${spin}s;animation-delay:${(-Math.random() * spin).toFixed(1)}s">${el.textContent}</b>`;
    frag.appendChild(el);
  }
  wrap.appendChild(frag);
}

function setupReveal() {
  const reveal = $('#reveal');
  const text = $('#reveal-text');

  if (!CONFIG.reveal.enabled) {
    reveal.remove();
    $('#stage').classList.add('enter');
    return;
  }

  text.innerHTML = CONFIG.reveal.text;
  document.body.classList.add('locked');

  const dismiss = () => {
    if (reveal.classList.contains('hidden')) return;
    reveal.classList.add('hidden');
    document.body.classList.remove('locked');
    $('#stage').classList.add('enter');
    player.play().catch(() => {});
    setTimeout(() => reveal.remove(), 400);
  };

  reveal.addEventListener('click', dismiss, { once: true });
}

/* ---------- music ---------- */

const player = {
  audio: null,
  el: null,
  playing: false,

  init() {
    if (!CONFIG.audio?.url) return;

    this.audio = $('#audio');
    this.el = $('#music');

    this.audio.src = CONFIG.audio.url;
    this.audio.loop = !!CONFIG.audio.loop;
    this.audio.volume = CONFIG.audio.volume ?? 0.3;

    $('#music-title').textContent = CONFIG.audio.title || 'audio';
    this.el.hidden = false;

    const btn = $('#music-toggle');
    const seek = $('#music-seek');
    const time = $('#music-time');

    const paintIcon = () => {
      btn.innerHTML = this.playing ? ICONS.pause : ICONS.play;
      btn.setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    };
    paintIcon();

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.audio.paused) this.play(); else this.pause();
    });

    this.audio.addEventListener('play', () => { this.playing = true; paintIcon(); });
    this.audio.addEventListener('pause', () => { this.playing = false; paintIcon(); });
    this.audio.addEventListener('timeupdate', () => {
      const d = this.audio.duration;
      time.textContent = fmtTime(this.audio.currentTime);
      if (seek && Number.isFinite(d) && d > 0) seek.value = String((this.audio.currentTime / d) * 1000);
    });
    this.audio.addEventListener('loadedmetadata', () => {
      seek.max = '1000';
    });

    if (seek) {
      seek.addEventListener('input', () => {
        const d = this.audio.duration;
        if (Number.isFinite(d) && d > 0) this.audio.currentTime = (Number(seek.value) / 1000) * d;
      });
    }
  },

  play() { return this.audio ? this.audio.play() : Promise.resolve(); },
  pause() { this.audio?.pause(); },
};

/* ---------- boot ---------- */

document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  renderIdentity();
  renderBadges();
  renderTags();
  renderBio();
  renderSocials();
  renderCards();
  renderDiscord();
  renderViews();
  renderSnow();
  player.init();
  setupReveal();
});
