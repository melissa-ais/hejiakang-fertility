const matchingForm = document.querySelector('#matching-form');
const matchingTopic = document.querySelector('#topic');
const nextStep = document.querySelector('#next-step');
const matchingResult = document.querySelector('#matching-result');
const resultTitle = document.querySelector('#matching-result-title');
const resultText = document.querySelector('#matching-result-text');
const primaryLink = document.querySelector('#matching-primary');
const lineLink = document.querySelector('#site-nav .navbtn');

const supplementTool = { label: '開始保健品需求評估', href: './supplements.html' };
const routes = {
  fertility: {
    label: '開始備孕營養評估',
    href: './fertility.html',
    prompt: '先整理目前的備孕階段，以及想和藥師談的問題。'
  },
  energy: { ...supplementTool, prompt: '可以先從作息與日常習慣，整理想和藥師討論的問題。' },
  sleep: { ...supplementTool, prompt: '可以先記下平常的就寢時間，以及想討論的作息問題。' },
  eyes: { ...supplementTool, prompt: '可以先整理平常看螢幕的時間與想詢問的用眼問題。' },
  medication: {
    label: '建立用藥清單',
    href: './medication.html',
    prompt: '把藥袋和保健品包裝上的名稱抄進清單，日後帶著清單詢問藥師。'
  },
  unsure: {
    label: '瀏覽健康專欄',
    href: './articles.html',
    prompt: '先瀏覽常見的用藥與保健品問題，挑一個想進一步了解的主題。'
  }
};

matchingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const topicLabel = matchingTopic.selectedOptions[0].textContent;
  const unsure = matchingTopic.value === 'unsure';
  const paths = {
    tool: routes[matchingTopic.value],
    line: {
      label: '開啟 LINE 官方帳號',
      href: lineLink.href,
      prompt: unsure ? '可以先告訴藥師您想了解的問題。' : '可以先說「我想詢問' + topicLabel + '」。'
    },
    store: {
      label: '查看門市資訊',
      href: './store.html',
      prompt: '先查看門市地址與營業時間，到店時再和藥師聊聊您想了解的主題。'
    }
  };
  const path = paths[nextStep.value];
  if (!path) return;

  const opensLine = nextStep.value === 'line';
  resultTitle.textContent = unsure ? '您的下一步' : topicLabel + '｜下一步';
  resultText.textContent = path.prompt;
  primaryLink.textContent = path.label;
  primaryLink.href = path.href;
  primaryLink.target = opensLine ? '_blank' : '_self';
  primaryLink.rel = opensLine ? 'noopener' : '';
  matchingForm.hidden = true;
  matchingResult.hidden = false;
  resultTitle.focus({ preventScroll: true });
  matchingResult.closest('.matching-panel').scrollIntoView({ block: 'start' });
});

document.querySelector('#matching-edit').addEventListener('click', () => {
  matchingResult.hidden = true;
  matchingForm.hidden = false;
  matchingTopic.focus();
});

matchingForm.hidden = false;
