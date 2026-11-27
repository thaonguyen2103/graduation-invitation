const { renderInvitation } = require('./lib/renderInvitation');

try {
  const html = renderInvitation('lan-anh');
  console.log('Total HTML length:', html.length);
  console.log('Contains /img/Bo.png:', html.includes('/img/Bo.png'));
  console.log('Contains /img/discoball.png:', html.includes('/img/discoball.png'));
  console.log('Contains Lan Anh message:', html.includes('Cảm ơn Lan Anh đã luôn đồng hành'));
  console.log('Message inside #tx:', html.includes('<p class="hw" id="tx">Cảm ơn Lan Anh đã luôn đồng hành'));
  console.log('Has desktop media query:', html.includes('@media (min-width: 768px)'));
  console.log('No leftover 90KB base64:', !html.includes('data:image/webp;base64'));

  const defaultHtml = renderInvitation();
  console.log('Default invitation message in #tx:', defaultHtml.includes('<p class="hw" id="tx">Cảm ơn cậu đã luôn đồng hành'));
} catch (e) {
  console.error('Test error:', e);
  process.exit(1);
}
