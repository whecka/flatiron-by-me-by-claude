# Viewport snapshots down a page for visual QA. Usage: python3 tools/snap.py path width height step scale out_prefix
import sys, asyncio
from playwright.async_api import async_playwright
from PIL import Image
path, W, H, step, scale, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1, is_mobile=W < 768, has_touch=W < 768)
        await ctx.add_init_script("try{sessionStorage.fiSeen=1;localStorage.setItem('fi-consent','deny')}catch(e){}")
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'net::' not in m.text and 'Failed to load' not in m.text else None)
        await pg.goto('http://localhost:8081' + path, wait_until='load')
        h = await pg.evaluate('document.documentElement.scrollHeight')
        for y in range(0, h, 400):
            await pg.evaluate(f'window.scrollTo(0,{y})'); await pg.wait_for_timeout(40)
        await pg.wait_for_timeout(500)
        n = 0
        for y in range(0, h, step):
            await pg.evaluate(f'window.scrollTo(0,{y})'); await pg.wait_for_timeout(350)
            f = f'{out}-{n:02d}.png'
            await pg.screenshot(path=f)
            im = Image.open(f); im = im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS); im.save(f)
            n += 1
        print('height', h, 'shots', n, 'errors', set(errs) or 'none')
        await b.close()
asyncio.run(main())
