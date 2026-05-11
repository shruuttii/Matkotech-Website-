with open(r'index.css', 'r', encoding='utf-8') as f:
    content = f.read()

marker = '.nav-toggle span:nth-child(3) { top: 20px; }'
pos = content.find(marker)
if pos == -1:
    print('MARKER NOT FOUND')
    exit(1)

insert_after = pos + len(marker)
print(f'Found marker at pos {pos}')

hero_css = """

/* Home page navbar override */
body.home-page .navbar:not(.scrolled) .nav-link { color: #ffffff !important; text-shadow: 0 2px 4px rgba(0,0,0,0.3); }
body.home-page .navbar:not(.scrolled) .nav-link:hover { color: #ffffff !important; opacity: 0.85; }
body.home-page .navbar:not(.scrolled) .nav-link::after { background: var(--orange); }
body.home-page .navbar:not(.scrolled) .nav-link.active { color: #ffffff !important; text-shadow: 0 2px 4px rgba(0,0,0,0.3); opacity: 1; }
body.home-page .navbar:not(.scrolled) .nav-link.active::after { background: var(--orange); height: 3px; }
body.home-page .navbar:not(.scrolled) .nav-toggle span { background: white !important; box-shadow: 0 1px 3px rgba(0,0,0,0.2); }
body.home-page .navbar:not(.scrolled) .lang-dropdown-btn { color: #ffffff !important; text-shadow: 0 2px 4px rgba(0,0,0,0.3); }
body.home-page .navbar:not(.scrolled) .lang-dropdown-btn svg { color: #ffffff !important; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4)); }
body.home-page .navbar:not(.scrolled) .nav-logo img { filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3)); }

/* ===== HERO V3 (HOME - ROBOT PCB BACKGROUND) ===== */
.hero-v3 {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  position: relative;
  background: #050d1a;
  overflow: hidden;
}
.hero-bg-image {
  position: absolute; inset: 0;
  background-image: url('hero_robot_pcb_bg.png');
  background-size: cover;
  background-position: center right;
  background-repeat: no-repeat;
  z-index: 0;
  animation: heroBgZoom 20s ease-in-out infinite alternate;
}
@keyframes heroBgZoom {
  0%   { transform: scale(1.0) translateX(0); }
  100% { transform: scale(1.06) translateX(-15px); }
}
#hero-particles {
  position: absolute; inset: 0; width: 100%; height: 100%;
  z-index: 1; pointer-events: none;
}
.hero-v3-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(5,13,26,0.88) 0%, rgba(5,13,26,0.65) 40%, rgba(5,13,26,0.25) 70%, rgba(5,13,26,0.1) 100%);
  z-index: 2;
}
.hero-v3-overlay-left {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, rgba(5,13,26,0.72) 0%, rgba(5,13,26,0.32) 50%, transparent 100%);
  z-index: 3;
}
.hero-v3-container {
  position: relative; z-index: 10;
  display: flex; align-items: center; flex: 1;
  max-width: 1400px; margin: 0 auto;
  padding: 120px 64px 140px; width: 100%; gap: 40px;
}
.hero-v3-content {
  max-width: 620px; flex-shrink: 0;
  animation: fadeInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.hero-v3-spacer { flex: 1; }
@keyframes fadeInLeft {
  from { opacity: 0; transform: translateX(-40px); }
  to   { opacity: 1; transform: translateX(0); }
}
.hero-v3-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(249,115,22,0.15);
  border: 1px solid rgba(249,115,22,0.4);
  color: #FB923C; padding: 8px 18px; border-radius: 100px;
  font-size: 0.82rem; font-weight: 600; letter-spacing: 0.05em;
  text-transform: uppercase; margin-bottom: 28px;
  backdrop-filter: blur(8px);
  animation: fadeInLeft 1s 0.1s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.hero-v3-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(3rem, 6vw, 5rem);
  color: #ffffff; line-height: 1.08; margin-bottom: 24px;
  font-weight: 700; letter-spacing: -0.02em;
  text-shadow: 0 4px 24px rgba(0,0,0,0.5);
  animation: fadeInLeft 1s 0.2s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.hero-accent-green {
  color: #22C55E;
  text-shadow: 0 0 40px rgba(34,197,94,0.5), 0 4px 24px rgba(0,0,0,0.5);
}
.hero-v3-subtitle {
  font-size: 1.05rem; color: rgba(255,255,255,0.82);
  line-height: 1.7; margin-bottom: 40px; font-weight: 400;
  text-shadow: 0 2px 8px rgba(0,0,0,0.6);
  animation: fadeInLeft 1s 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.hero-v3-actions {
  display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
  animation: fadeInLeft 1s 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.hero-btn-primary {
  display: inline-flex; align-items: center; gap: 10px;
  background: var(--orange); color: #ffffff;
  padding: 14px 28px; border-radius: 100px;
  font-size: 0.95rem; font-weight: 700;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 20px rgba(249,115,22,0.45);
  position: relative; overflow: hidden;
}
.hero-btn-primary::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
  border-radius: inherit;
}
.hero-btn-primary:hover {
  background: var(--orange-hover); transform: translateY(-3px);
  box-shadow: 0 8px 32px rgba(249,115,22,0.55), 0 0 0 4px rgba(249,115,22,0.15);
}
.hero-btn-primary svg { transition: transform 0.3s ease; }
.hero-btn-primary:hover svg { transform: translateX(4px); }
.hero-btn-secondary {
  display: inline-flex; align-items: center; gap: 10px;
  background: rgba(255,255,255,0.08); color: #ffffff;
  padding: 14px 24px; border-radius: 100px;
  font-size: 0.95rem; font-weight: 600;
  border: 1px solid rgba(255,255,255,0.25);
  backdrop-filter: blur(12px);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.hero-btn-secondary:hover {
  background: rgba(255,255,255,0.15);
  border-color: rgba(255,255,255,0.45);
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.3);
}
.hero-features-bar {
  position: relative; z-index: 10;
  display: flex; align-items: stretch;
  background: rgba(5,13,26,0.88);
  border-top: 1px solid rgba(34,197,94,0.22);
  backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  animation: fadeInUp 1s 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.hero-feature-item {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 10px; padding: 22px 24px; flex: 1;
  border-right: 1px solid rgba(255,255,255,0.07);
  cursor: default; transition: all 0.3s ease;
  position: relative; overflow: hidden;
}
.hero-feature-item:last-child { border-right: none; }
.hero-feature-item::before {
  content: ''; position: absolute; inset: 0;
  background: transparent; transition: background 0.3s ease;
}
.hero-feature-item:hover::before { background: rgba(34,197,94,0.06); }
.hero-feature-item:hover { transform: translateY(-2px); }
.hero-feature-icon {
  width: 44px; height: 44px; border-radius: 50%;
  background: rgba(34,197,94,0.1);
  border: 1px solid rgba(34,197,94,0.25);
  display: flex; align-items: center; justify-content: center;
  color: #22C55E; transition: all 0.3s ease;
  position: relative; z-index: 1;
}
.hero-feature-item:hover .hero-feature-icon {
  background: rgba(34,197,94,0.2);
  border-color: rgba(34,197,94,0.5);
  box-shadow: 0 0 20px rgba(34,197,94,0.3);
  transform: scale(1.12);
}
.hero-feature-item span {
  font-size: 0.78rem; font-weight: 600;
  color: rgba(255,255,255,0.72); text-align: center;
  letter-spacing: 0.03em; position: relative; z-index: 1;
  transition: color 0.3s ease;
}
.hero-feature-item:hover span { color: rgba(255,255,255,0.95); }
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (max-width: 1024px) { .hero-v3-container { padding: 110px 40px 130px; } }
@media (max-width: 768px) {
  .hero-v3-container { padding: 100px 24px 110px; }
  .hero-v3-title { font-size: clamp(2.4rem, 8vw, 3.5rem); }
  .hero-features-bar { flex-wrap: wrap; }
  .hero-feature-item { width: 50%; padding: 18px 16px; border-right: 1px solid rgba(255,255,255,0.07); }
  .hero-feature-item:nth-child(2n) { border-right: none; }
  .hero-feature-item:nth-child(n+3) { border-top: 1px solid rgba(255,255,255,0.07); }
}
@media (max-width: 480px) {
  .hero-features-bar { display: none; }
  .hero-v3-container { padding: 85px 20px 90px; }
  .hero-v3-content { max-width: 100%; }
  .hero-bg-image { background-position: 70% center; }
}

/* ===== CAPABILITIES V3 (DARK CARDS) ===== */
.capabilities-v3 { padding: 100px 24px; background: #fdfdfd; }
.cap-container { max-width: 1200px; margin: 0 auto; }
"""

new_content = content[:insert_after] + hero_css + content[insert_after:]
with open(r'index.css', 'w', encoding='utf-8') as f:
    f.write(new_content)
print('DONE - Hero CSS inserted successfully')
print(f'New file size: {len(new_content)} bytes')
