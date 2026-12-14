:root{--bg:#f4f6f9;--card:#fff;--ink:#14213d;--mute:#5b6678;--line:#d5dbe5;--acc:#0b6e8a;--ok:#1b7f4b;--bad:#b3261e;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#10151f;--card:#18202e;--ink:#e8edf5;--mute:#98a3b5;--line:#2c3649;--acc:#5cc3e0;--ok:#4cc88a;--bad:#ff8a80}}
:root[data-theme="dark"]{--bg:#10151f;--card:#18202e;--ink:#e8edf5;--mute:#98a3b5;--line:#2c3649;--acc:#5cc3e0;--ok:#4cc88a;--bad:#ff8a80}
*{box-sizing:border-box}html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Georgia,"Times New Roman",serif}
header{padding:22px 16px 10px;max-width:860px;margin:auto}
h1{margin:0;font-size:1.7rem;letter-spacing:-.01em}header p{margin:.2rem 0 0;color:var(--mute);font-family:system-ui,sans-serif;font-size:.92rem}
nav{display:flex;gap:6px;overflow-x:auto;max-width:860px;margin:auto;padding:8px 16px;font-family:system-ui,sans-serif}
nav button{flex:none;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:8px 12px;border-radius:8px;cursor:pointer;font-size:.88rem}
nav button[aria-selected=true]{background:var(--acc);color:#fff;border-color:var(--acc)}
button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
main{max-width:860px;margin:auto;padding:8px 16px 48px}
section{margin-top:18px}h2{font-size:1.25rem;margin:0 0 8px}h3{font-size:1.02rem;margin:0 0 6px;font-family:system-ui,sans-serif}
.box{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px}
ul{margin:0;padding-left:1.2rem}li{margin:4px 0}
.f{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px}
.f div{background:var(--card);border-left:4px solid var(--acc);border-radius:6px;padding:9px 12px}
.f small{display:block;color:var(--mute);font-family:system-ui,sans-serif;font-size:.78rem}.f b{font-weight:600}.f details{margin-top:6px;font-family:system-ui,sans-serif;font-size:.88rem}.f summary{cursor:pointer;color:var(--acc);font-weight:600}.f .sol{margin-top:4px;background:none;padding:0;border:0;line-height:1.5}
.tag{display:inline-block;font:600 .74rem system-ui,sans-serif;padding:2px 8px;border-radius:99px;margin-bottom:6px;color:#fff}
.t-Compute{background:#1f6f9a}.t-Identify{background:#6a4fb3}.t-Counterexample{background:#b3541e}.t-Proof{background:#1b7f4b}.t-Application{background:#8a6d00}.t-Concept{background:#a02c6b}
.tips{font-family:system-ui,sans-serif;font-size:.9rem}.tips .tag{margin:2px 6px 2px 0}
.bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-family:system-ui,sans-serif;font-size:.9rem;margin-bottom:10px}
.bar select,.bar button{padding:6px 10px;border-radius:6px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:.88rem;cursor:pointer}
.q{margin:12px 0}.q p{margin:.2rem 0 .6rem;font-size:1.02rem}
.opt{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:.96rem;cursor:pointer}
.opt:hover:not(:disabled){border-color:var(--acc)}.opt.ok{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 18%,var(--card))}.opt.no{border-color:var(--bad);background:color-mix(in srgb,var(--bad) 16%,var(--card))}
.why{margin-top:8px;padding:8px 12px;border-radius:8px;background:var(--bg);font-size:.92rem}
.score{margin-left:auto;font-weight:600}
.law{border-left:5px solid var(--acc)}.pf{margin:10px 0}.pf summary{cursor:pointer;font:600 .98rem system-ui,sans-serif;color:var(--acc)}.pf ol{margin:6px 0 0}.pf p{margin:8px 0 2px}.law input{margin-left:6px;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink);font:inherit;width:12rem;max-width:100%}.law label{font-family:system-ui,sans-serif;font-size:.9rem}
@media(max-width:520px){h1{font-size:1.4rem}}
