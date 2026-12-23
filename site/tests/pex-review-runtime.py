from playwright.sync_api import sync_playwright,expect
from pathlib import Path
import json, sys, os
assert len(sys.argv)==2, "Usage: python tests/pex-review-runtime.py <offline review HTML>"
shot_dir=Path(os.environ.get("PEX_SHOT_DIR", "/tmp/da-shots"));shot_dir.mkdir(parents=True,exist_ok=True)
url=Path(sys.argv[1]).resolve().as_uri()
axe=str(Path(__file__).resolve().parents[1]/'node_modules/axe-core/axe.min.js')
PASS=[];errors=[];external=[];violations=[]
def check(name,test):
    assert test, name;PASS.append(name)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('PEX_CHROMIUM_EXECUTABLE','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--single-process'])
 pg=b.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1,reduced_motion='reduce')
 pg.on('pageerror',lambda e:errors.append(str(e)))
 pg.route('**/*',lambda r: (external.append(r.request.url),r.abort()) if r.request.url.startswith(('https:','http:')) else r.continue_())
 pg.goto(url);pg.wait_for_selector('#main-heading');pg.evaluate('document.fonts.ready');pg.locator('img.brand-lockup-image').wait_for()
 check('standalone file / Rubik / RTL / logo',pg.evaluate("document.dir==='rtl' && document.fonts.check('400 16px \"Rubik Variable\"','עיצוב') && document.querySelector('.brand-lockup-image').naturalWidth>0"))
 pg.evaluate("localStorage.setItem('design-academy:m01-isolated-review:65a8449-a216c5f6','sentinel');localStorage.setItem('design-academy:demo:goal:v1','keep-me')")
 def nav(route):
  pg.evaluate('(r)=>location.hash=r',route);pg.wait_for_timeout(140)
 def scenario(s):
  pg.locator('#pex-scenario').select_option(s);pg.wait_for_timeout(150)
 def count(v):return pg.locator('.pex-count b').first.inner_text()==v
 def scan(name):
  pg.add_script_tag(path=axe);r=pg.evaluate("async()=>await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})")
  violations.extend([{'surface':name,'id':v['id'],'impact':v['impact'],'nodes':[n['target'] for n in v['nodes']][:5]} for v in r['violations']]);PASS.append('axe scan '+name+' ('+str(len(r['violations']))+' reported)')
 check('returning count 5/15',count('5/15'))
 home=pg.locator('.pex-next-card');home.get_by_role('button',name='נסו ליישר את האלמנטים').click();check('alignment interaction',pg.locator('.pex-canvas').get_attribute('data-aligned')=='true');home.get_by_role('button',name='להחזיר את הפריסה').click()
 pg.screenshot(path=str(shot_dir/'home-final.png'),full_page=True);scan('home light')
 pg.get_by_role('link',name='המשך למידה',exact=True).click();pg.wait_for_timeout(200);check('resume actual lesson',pg.locator('#main-heading').inner_text().startswith('שיעור 2'))
 mark=pg.get_by_role('button',name='סמן כהושלם',exact=True);mark.click();pg.locator('dialog[open]').wait_for();check('completion 6/15',pg.locator('dialog .pex-count b').inner_text()=='6/15');scan('completion');pg.screenshot(path=str(shot_dir/'completion-final.png'));pg.keyboard.press('Escape');check('Escape returns mark focus',pg.evaluate("document.activeElement.id==='pex-mark'"))
 pg.reload();pg.wait_for_selector('#pex-mark');check('real mark reload',pg.locator('#pex-mark').get_attribute('aria-pressed')=='true');nav('/');check('home after reload 6/15',count('6/15'))
 pg.get_by_role('link',name='המשך למידה').click();pg.wait_for_timeout(150);check('next activity advances',pg.locator('#main-heading').inner_text().startswith('שיעור 3'));nav('/path/entry/m01-u02/l02');pg.locator('#pex-mark').click();nav('/');check('undo restores 5/15',count('5/15'))
 pg.get_by_role('button',name='עריכת יעד').click();pg.locator('#pex-goal').fill('לתרגל יישור ולבדוק תוצאה');pg.get_by_role('button',name='שמירה',exact=True).click();pg.reload();pg.wait_for_selector('.pex-goal-text');check('goal reload',pg.locator('.pex-goal-text').inner_text()=='לתרגל יישור ולבדוק תוצאה');pg.get_by_role('button',name='דילוג',exact=True).click();check('goal skip keeps progress',count('5/15'))
 nav('/path');check('9 modules actual 4 unit paths',pg.locator('.pex-path-unit').count()==4 and pg.locator('.pex-future-row').count()==8);scan('path light');pg.screenshot(path=str(shot_dir/'path-final.png'),full_page=True)
 nav('/path/entry/m01-u03/l02');pg.wait_for_selector('.m01-prose');pg.locator('.m01-prose details').evaluate_all('(ds)=>ds.forEach(d=>d.open=true)');pg.wait_for_timeout(200);check('actual embedded lesson PNG decode',pg.locator('.m01-prose img').count()>=1 and pg.locator('.m01-prose img').evaluate_all('(imgs)=>imgs.every(i=>i.complete&&i.naturalWidth>0)'))
 nav('/path/entry/m01-u03/l03');pg.locator('.pex-lesson-play .pex-art-toggle').click();check('optional lesson interaction without progress mark',pg.locator('.pex-lesson-play .pex-canvas').get_attribute('data-aligned')=='true' and pg.locator('#pex-mark').get_attribute('aria-pressed')=='false');pg.screenshot(path=str(shot_dir/'lesson-play-final.png'),full_page=True)
 scenario('pending');check('pending non-blocking',pg.locator('.pex-next-content').inner_text().find('משוב מקצועי ממתין')>=0 and pg.get_by_role('link',name='המשך למידה').count()==1)
 scenario('revision');check('revision recommendation',pg.get_by_role('link',name='חזרה לתרגול').count()==1);nav('/progress');before=pg.locator('.pex-count b').first.inner_text();pg.get_by_role('button',name='דיווח על תיקון').click();check('correction separate',pg.get_by_text('תיקון דווח · טרם נבדק').count()==1 and pg.locator('.pex-count b').first.inner_text()==before)
 scenario('unknown');check('unknown excludes progressbar and manual path',pg.get_by_role('progressbar').count()==0 and pg.get_by_role('link',name='בחירת פעילות').count()==1);nav('/path/entry/m01-u02/l02');check('unknown mark unavailable',pg.locator('#pex-mark').count()==0)
 scenario('save-error');pg.get_by_role('link',name='המשך למידה').click();pg.wait_for_timeout(120);pg.locator('#pex-mark').click();check('simulated save error, no false success',pg.locator('[role=alert]').count()==1 and pg.locator('dialog[open]').count()==0 and pg.locator('#pex-mark').get_attribute('aria-pressed')=='false')
 scenario('near-end');check('near end 14/15',count('14/15'));pg.get_by_role('link',name='המשך למידה').click();pg.wait_for_timeout(120);pg.locator('#pex-mark').click();pg.locator('dialog[open]').wait_for();check('module completion 15/15',pg.locator('dialog h2').inner_text()=='הגעת לסיום המודול!' and pg.locator('dialog .pex-count b').inner_text()=='15/15');pg.get_by_role('button',name='ביטול סימון').click();nav('/');check('completion undo 14/15',count('14/15'))
 scenario('guest');check('first visit voluntary navigation',pg.get_by_role('link',name='מתחילים ללמוד').count()==1 and count('0/15'));nav('/progress');pg.get_by_role('button',name='הדמיית תיעוד תוצר').click();check('recognition not completion or competence',count('0/15') and pg.get_by_text('טרם הוערכה',exact=True).count()==1 and pg.get_by_text('ניתוח ממשק ראשון תועד',exact=True).count()==1);scan('progress light')
 scenario('strengthen');nav('/progress');check('competency reinforcement distinct from activity',pg.get_by_text('נדרש חיזוק',exact=True).count()==1 and count('5/15'))
 scenario('goal-missed');check('missed goal no penalty',pg.get_by_text('לא הספקת?',exact=False).count()==1 and count('5/15'))
 scenario('returning');pg.get_by_role('button',name='מעבר למצב כהה').click();scan('home dark');nav('/progress');scan('progress dark');nav('/');pg.get_by_role('button',name='מעבר למצב בהיר').click()
 # Reflow only changed surfaces/expanded mobile reading, not prior full M01 matrix.
 for w in [320,390,768,1440]:
  pg.set_viewport_size({'width':w,'height':900})
  for r in ['/','/path','/progress','/path/entry/m01-u03/l03']:
   nav(r);pg.wait_for_timeout(60);check(f'reflow {w} {r}',pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'))
 pg.set_viewport_size({'width':390,'height':844});nav('/');pg.screenshot(path=str(shot_dir/'mobile-final.png'),full_page=True);pg.get_by_role('button',name='תפריט',exact=True).focus();pg.keyboard.press('Enter');check('mobile keyboard opens menu',pg.get_by_role('button',name='תפריט',exact=True).get_attribute('aria-expanded')=='true');pg.keyboard.press('Escape');check('mobile keyboard closes menu and restores focus',pg.get_by_role('button',name='תפריט',exact=True).get_attribute('aria-expanded')=='false' and pg.get_by_role('button',name='תפריט',exact=True).evaluate('(el)=>el===document.activeElement'))
 pg.keyboard.press('Enter');pg.get_by_role('navigation',name='ניווט ראשי').get_by_role('link',name='מסלול הלמידה').click();pg.wait_for_timeout(150);check('mobile route heading focus',pg.evaluate("document.activeElement.id==='main-heading'"));scan('mobile path light')
 check('original storage unchanged',pg.evaluate("localStorage.getItem('design-academy:m01-isolated-review:65a8449-a216c5f6')==='sentinel' && localStorage.getItem('design-academy:demo:goal:v1')==='keep-me'"))
 check('no page errors and no external requests',not errors and not external)
 print(json.dumps({'passed':len(PASS),'checks':PASS,'axe':violations,'errors':errors,'external':external},ensure_ascii=False,indent=2));b.close()
