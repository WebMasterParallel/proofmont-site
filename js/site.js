{
  const top = document.querySelector('.top'), hero = document.querySelector('.hero');
  const onScroll = () => top.classList.toggle('on', scrollY > hero.offsetHeight - 90);
  onScroll(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

  const menu = document.querySelector('.menu');
  menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });

  // The page has no server: the link goes into an email that the visitor sends.
  const link = document.getElementById('link'), mail = document.getElementById('mail'), gmail = document.getElementById('gmail'), copy = document.getElementById('copy');
  const to = 'contact@proofmont.com';
  const fill = () => {
    const v = link.value.trim(), body = 'Hi Proofmont,\n\nPlease check this product: ' + (v || '(product link)') + '\n\nThanks';
    mail.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Free check') + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));
    gmail.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + encodeURIComponent('Free check') + '&body=' + encodeURIComponent(body);
  };
  link.addEventListener('input', fill); fill();
  copy.addEventListener('click', () => navigator.clipboard.writeText(to).then(() => { copy.textContent = 'Copied'; setTimeout(() => copy.textContent = 'Copy', 1800); }, () => { copy.textContent = to; }));
}
