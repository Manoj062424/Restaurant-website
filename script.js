const yearEl = document.getElementById('year');
const menuList = document.getElementById('menuList');
const filters = document.querySelectorAll('.filter');
const reservationForm = document.getElementById('reservationForm');
const resSuccess = document.getElementById('resSuccess');
const clearBtn = document.getElementById('clearReservations');
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

yearEl.textContent = new Date().getFullYear();

const menuData = [
  { id:1, title:'Bruschetta', cat:'starters', price:'199', img:'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=200&q=80', desc:'Toasted bread with tomato & basil.'},
  { id:2, title:'Creamy Tomato Soup', cat:'starters', price:'149', img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=80', desc:'Served hot with herbs.'},
  { id:3, title:'Margherita Pizza', cat:'mains', price:'449', img:'https://picsum.photos/id/1025/200/200', desc:'Classic cheese & tomato.'},
  { id:4, title:'Grilled Salmon', cat:'mains', price:'599', img:'https://picsum.photos/id/292/200/200', desc:'With lemon butter sauce.'},
  { id:5, title:'Chocolate Lava Cake', cat:'desserts', price:'199', img:'https://picsum.photos/id/1080/200/200', desc:'Warm and gooey.'},
  { id:6, title:'Iced Lemon Tea', cat:'drinks', price:'99', img:'https://picsum.photos/id/1081/200/200', desc:'Refreshing & zesty.'}
];


function renderMenu(data) {
  menuList.innerHTML = '';
  data.forEach(item => {
    const li = document.createElement('li');
    li.className = 'menu-item';
    li.innerHTML = `
      <img src="${item.img}" alt="${item.title}" />
      <div class="info">
        <h3>${item.title} <span class="price">₹${item.price}</span></h3>
        <p class="small">${item.desc}</p>
      </div>
    `;
    menuList.appendChild(li);
  });
}
renderMenu(menuData);
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    if (cat === 'all') renderMenu(menuData);
    else renderMenu(menuData.filter(m => m.cat === cat));
  });
});
reservationForm.addEventListener('submit', e => {
  e.preventDefault();
  const reservation = {
    name: document.getElementById('resName').value.trim(),
    contact: document.getElementById('resContact').value.trim(),
    datetime: document.getElementById('resDatetime').value,
    guests: document.getElementById('resGuests').value,
    notes: document.getElementById('resNotes').value.trim(),
    createdAt: new Date().toISOString()
  };

  if (!reservation.name || !reservation.contact || !reservation.datetime) {
    showNotice('Please fill required fields.');
    return;
  }

  const existing = JSON.parse(localStorage.getItem('reservations') || '[]');
  existing.push(reservation);
  localStorage.setItem('reservations', JSON.stringify(existing));

  reservationForm.reset();
  showNotice('Reservation saved locally. We will contact you to confirm.', 4000);
});

clearBtn.addEventListener('click', () => {
  localStorage.removeItem('reservations');
  showNotice('Saved reservations cleared.', 2500);
});

function showNotice(text, duration=3000) {
  resSuccess.hidden = false;
  resSuccess.textContent = text;
  setTimeout(() => resSuccess.hidden = true, duration);
}

menuToggle.addEventListener('click', () => {
  const showing = nav.style.display === 'flex';
  nav.style.display = showing ? '' : 'flex';
});
