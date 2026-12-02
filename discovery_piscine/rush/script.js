// 1) Dark / light mode (remembered in the browser)
const root = document.documentElement, themeBtn = document.getElementById('theme');
function setTheme(t){ root.dataset.theme = t; themeBtn.textContent = t === 'dark' ? '☀️' : '🌙'; try{ localStorage.setItem('theme', t); }catch(e){} }
let saved = null; try{ saved = localStorage.getItem('theme'); }catch(e){}
setTheme(saved || 'light');
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// 2) Filter skill cards by category
document.querySelectorAll('.filters button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#skills .card').forEach(c => {
    c.style.display = (btn.dataset.f === 'all' || c.dataset.cat === btn.dataset.f) ? '' : 'none';
  });
}));

// 3) Show / hide extra tip on each card
document.querySelectorAll('.more').forEach(btn => btn.addEventListener('click', () => {
  const tip = btn.nextElementSibling;
  tip.hidden = !tip.hidden;
  btn.textContent = tip.hidden ? 'Show tip' : 'Hide tip';
}));

// 4) Quiz
const questions = [
  {q:'What is the main goal of self-defense?', o:['Win the fight','Get away and reach safety','Scare people'], a:1},
  {q:'Which number calls the police in Thailand?', o:['191','1669','1155'], a:0},
  {q:'Where is the best place to run to?', o:['A dark alley','Your empty car','A busy, well-lit place'], a:2},
  {q:'Which one is an early sign you should leave?', o:['You feel uneasy about a person or place','You are walking in daylight','You are with friends'], a:0}
];
const box = document.getElementById('quiz-box');
let i = 0, score = 0;
function render(){
  if(i >= questions.length){
    box.innerHTML = `<h3>You scored ${score} / ${questions.length} 🎉</h3><button class="opt" id="again">Play again</button>`;
    document.getElementById('again').onclick = () => { i = 0; score = 0; render(); };
    return;
  }
  const cur = questions[i];
  box.innerHTML = `<h3>${i+1}. ${cur.q}</h3>` + cur.o.map((t,n) => `<button class="opt" data-n="${n}">${t}</button>`).join('');
  box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const n = +b.dataset.n;
    if(n === cur.a) score++;
    box.querySelectorAll('.opt').forEach(x => { x.disabled = true; x.classList.add(+x.dataset.n === cur.a ? 'ok' : (x === b ? 'bad' : 'x')); });
    setTimeout(() => { i++; render(); }, 900);
  });
}
render();
