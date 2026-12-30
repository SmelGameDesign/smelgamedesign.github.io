# Macht aus dem Offline-Ordner die Seiten fuer den privaten Claude-Link (relative Links, css/site.css, MP3, Feedback zum Kopieren statt Chat).
# Aufruf nach "npm run ordner": python vorfuehren/claude_link.py "<Smel Portfolio>/website" "<Zielordner>"; CSS aus _astro/ als css/site.css dazulegen.
import re,os,sys,glob,html
W,N=sys.argv[1:]
MAIL=re.search(r'mailto:([^"]+)"',open(W+'/contact/index.html',encoding='utf-8').read())[1]
def mail(m):  # statt des Feedback-Chats: Text schreiben und kopieren (Mail-Links sperrt die Claude-App)
    name=html.escape(html.unescape(m[1]).split(' – ')[0]);i=re.sub(r'\W+','-',name.lower())
    return (f'<details class="feedback" data-copy="Feedback: {name}"><summary>Leave feedback</summary><form>'
        f'<label for="fb-{i}">What was unclear? What did you enjoy most? What would you change?</label>'
        f'<textarea id="fb-{i}" rows="4" maxlength="2000" required placeholder="Your message"></textarea>'
        f'<button type="submit" style="padding:.7rem 1.3rem;justify-self:start">Copy feedback</button>'
        f'<p role="status" style="margin:0">Then paste it into a chat or a mail to <span style="user-select:all;-webkit-user-select:all">{MAIL}</span></p></form></details>')
COPY="""<script>
for (const box of document.querySelectorAll('[data-copy]')) {
  const text = box.querySelector('textarea'), button = box.querySelector('button'), key = text.id;
  try { text.value = sessionStorage.getItem(key) || ''; } catch {}
  text.addEventListener('input', () => { button.textContent = 'Copy feedback'; try { sessionStorage.setItem(key, text.value); } catch {} });
  box.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const own = text.value;
    try { await navigator.clipboard.writeText(box.dataset.copy + '\\n\\n' + own.trim()); button.textContent = 'Copied!'; }
    catch { text.select(); button.textContent = 'Please copy the marked text'; }
  });
}
</script>"""
for f in glob.glob(W+'/**/index.html',recursive=True):
    p=os.path.relpath(f,W).replace('\\','/')
    if p.startswith('play/'):continue
    s=open(f,encoding='utf-8').read();pre='../'*p.count('/')
    s=re.sub(r'<details[^>]*class="feedback"[^>]*data-project="([^"]*)".*?</details>',mail,s,flags=re.S);assert 'data-address=' not in s
    s=re.sub(r'<script[^>]*>(?:(?!</script>).)*?feedback-error(?:(?!</script>).)*</script>','',s,flags=re.S)  # Skript des Chats
    if 'data-copy=' in s:s=s.replace('</body>',COPY+'</body>',1)
    if p!='index.html':s=re.sub(r'(</title>)(.*?<meta name="description" content="([^"]*)")',r'\1<meta name="claude:search" content="\3">\2',s,count=1,flags=re.S)
    s=re.sub(r'<link rel="canonical"[^>]*>|<meta (property="og|name="twitter)[^>]*>','',s)
    s=re.sub(r'(audio/[\w/-]+)\.(m4a|wav)"',r'\1.mp3"',s);s=re.sub(r'/_astro/[^"]*\.css','/css/site.css',s)
    def fix(m):
        u,h,fr=m[2].partition('#')
        if u=='' or u.endswith('/'):u+='index.html'
        return m[1]+pre+u+h+fr+'"'
    s=re.sub(r'((?:src|href|poster|data-src|data-image)=")/(?!/)([^"]*)"',fix,s)
    if p=='index.html':s=s.replace('</title>','</title><meta name="claude:search" content="Game design portfolio of Smel with six projects and a weekly devlog. A project list switches one large stage where Weather Witch, BarJazz and The Glooming Clouds can be played and three game trailers can be watched. Dark look with moving, project-coloured backgrounds.">',1)
    assert not re.findall(r'="/[^"]*"',s) and '_astro' not in s,p
    os.makedirs(os.path.dirname(f'{N}/{p}'),exist_ok=True);open(f'{N}/{p}','w',encoding='utf-8',newline='').write(s);print(p)
