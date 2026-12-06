const projects = [
  {
    name: "زيتون — Olive Agent",
    desc: "تطبيق ويب لإدارة وتصميم البيوت البلاستيكية، مع أدوات لرسم مخطط البيت وتحديد الأبواب والأقواس ومناطق شتلات الزيتون.",
    github: "https://github.com/OctopusOkhtobot/Zetton",
    netlify: "https://olive-agent.netlify.app/",
    image: "screenshots/olive-agent.png"
  },
  {
    name: "زراعي — تشخيص أمراض النبات",
    desc: "تطبيق تشخيص أمراض النبات والتعرف عليها، يساعد المزارعين على تحديد المشاكل الزراعية بسرعة.",
    github: "https://github.com/OctopusOkhtobot/zera2a",
    netlify: "https://octopusokhtobot.github.io/zera2a/",
    image: "screenshots/zera2a.png"
  },
  {
    name: "عيادة الأسنان الذكية",
    desc: "تطبيق عيادة أسنان مبسط لإدارة المواعيد والخدمات الطبية للأسنان.",
    github: "https://github.com/OctopusOkhtobot/sann",
    netlify: "https://octopusokhtobot.github.io/sann/",
    image: "screenshots/sann.png"
  },
  {
    name: "معاهد الشؤون الاجتماعية — درعا",
    desc: "منصة إلكترونية لمعاهد الشؤون الاجتماعية في درعا، لتسهيل الخدمات والإجراءات.",
    github: "https://github.com/OctopusOkhtobot/sijil-amileen-daraa",
    netlify: "https://madarsalshooon.netlify.app/",
    image: "screenshots/madarsalshooon.png"
  },
  {
    name: "لعبة بستان الزيتون",
    desc: "ازرع زيتون وأنواع مختلفة واكسب نقاط. لعبة ممتعة مستوحاة من الزراعة السورية.",
    github: "https://github.com/OctopusOkhtobot/game-of-OLIVE-",
    netlify: "https://octopusokhtobot.github.io/game-of-OLIVE-/",
    image: "screenshots/olive-game.png"
  },
  {
    name: "مدرب التجويد الذكي",
    desc: "تعلّم أحكام النون الساكنة والتنوين برواية حفص عن عاصم مع تلاوة الشيخ الحصري، وتدرّب مع دانة.",
    github: null,
    netlify: "https://glittery-dasik-5202ea.netlify.app/",
    image: "screenshots/dana.jpg"
  },
  {
    name: "عيادة الأسنان (نسخة أخرى)",
    desc: "نسخة محسنة من تطبيق عيادة الأسنان مع واجهة عربية كاملة.",
    github: "https://github.com/OctopusOkhtobot/sann",
    netlify: "https://dentistarabi.netlify.app/",
    image: "screenshots/dentistarabi.png"
  },
  {
    name: "زاحف بصري",
    desc: "إضافة تقرأ صورة أساسية ثم تفتح من ثلاثة إلى عشرة فروع. للصور، أو لموقعك على غيت هب.",
    github: null,
    netlify: "https://cobalt-sand-tulip-urban.grok.me/",
    image: "screenshots/swarm.jpg"
  },
  {
    name: "SpaceLogo — شعارات موشن",
    desc: "أفكار لشعارات متحركة. استخدم شعاراً جاهزاً أو اسمك، اختر فيديو للخلفية، وحرّك أجزاء الشعار. لأفكار أفضل سجّل الشاشة.",
    github: "https://github.com/OctopusOkhtobot/SpaceLogo",
    netlify: "https://octopusokhtobot.github.io/SpaceLogo/",
    image: "screenshots/spacelogo.png"
  },
  {
    name: "قهوة وشوكولا",
    desc: "لعبة خفيفة تجمع القهوة والشوكولا على لوحة واحدة. الرسائل تبويب من الأعلى، واللعبة هي الصفحة الأساسية.",
    github: null,
    netlify: "https://merry-jelly-6e39e5.netlify.app/",
    image: "screenshots/cup-chocolate.jpg"
  }
];

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = projects.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x200/1a2332/6b8e23?text=${encodeURIComponent(p.name)}'">
      <div class="card-content">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="card-links">
          ${p.github ? `<a href="${p.github}" target="_blank">GitHub</a>` : ''}
          ${p.netlify ? `<a href="${p.netlify}" target="_blank">الموقع المباشر</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderProjects);
