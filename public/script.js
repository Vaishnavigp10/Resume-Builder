const form = document.getElementById('resumeForm');
const previewBtn = document.getElementById('previewBtn');
const previewContent = document.getElementById('previewContent');
const msg = document.getElementById('msg');

function parseMultiLinesArea(text, kind){
  const lines = (text||'').split('\n').map(l => l.trim()).filter(Boolean);
  if(kind==='education'){
    return lines.map(l=>{
      const [inst,deg,years] = l.split('|').map(s=>s? s.trim(): '');
      const [from='',to=''] = (years||'').split('-').map(s=>s.trim());
      return { institution: inst||'', degree: deg||'', from, to };
    });
  }
  if(kind==='experience'){
    return lines.map(l=>{
      const [company, role, years, details] = l.split('|').map(s=>s? s.trim(): '');
      const [from='',to=''] = (years||'').split('-').map(s=>s.trim());
      return { company: company||'', role: role||'', from, to, details: details||'' };
    });
  }
  return [];
}

function buildPreview(data){
  const skills = data.skills ? (Array.isArray(data.skills)? data.skills : data.skills.split(',').map(s=>s.trim()).filter(Boolean)) : [];
  const edu = parseMultiLinesArea(data.education||'', 'education');
  const exp = parseMultiLinesArea(data.experience||'', 'experience');

  let html = `<div class="pv-top"><h2>${data.name||''}</h2><p><strong>${data.title||''}</strong> — ${data.location||''}</p><p>${data.email||''} • ${data.phone||''}</p><hr/><p>${data.summary||''}</p><h3>Skills</h3><p>${skills.join(' • ')}</p><h3>Experience</h3>`;
  exp.forEach(e=>{
    html += `<div class="pv-item"><strong>${e.role} @ ${e.company}</strong><div>${e.from} — ${e.to}</div><div>${e.details}</div></div>`;
  });
  html += `<h3>Education</h3>`;
  edu.forEach(ed=>{
    html += `<div class="pv-item"><strong>${ed.degree}</strong> — ${ed.institution} <div>${ed.from} — ${ed.to}</div></div>`;
  });
  html += `</div>`;
  return html;
}

previewBtn.addEventListener('click', ()=>{
  const fd = new FormData(form);
  const plain = Object.fromEntries(fd.entries());
  previewContent.innerHTML = buildPreview(plain);
});

form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const fd = new FormData(form);
  const data = Object.fromEntries(fd.entries());

  try{
    const res = await fetch('/api/resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const j = await res.json();
    if(j && j.success){
      // store for preview page
      localStorage.setItem('latest_resume_id', j.id);
      localStorage.setItem('latest_resume_data', JSON.stringify(data));
      msg.style.color='green';
      msg.textContent = 'Saved! Redirecting to preview...';
      // redirect to resume.html
      setTimeout(()=> window.location.href = '/resume.html', 800);
    } else {
      msg.style.color='crimson';
      msg.textContent = 'Error: ' + (j && (j.error || j.message) ? (j.error||j.message) : 'unknown');
    }
  }catch(err){
    msg.style.color='crimson';
    msg.textContent = 'Network error: ' + err.message;
  }
});
