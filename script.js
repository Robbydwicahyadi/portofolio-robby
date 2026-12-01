'use strict';

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const projectModal = document.getElementById('projectModal');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeButton = projectModal.querySelector('.close-btn');
let previouslyFocusedElement = null;
const profileModal = document.getElementById('profileModal');
const profileForm = document.getElementById('profileForm');
const profileFormMessage = document.getElementById('profileFormMessage');
const profileAvatar = document.getElementById('profileAvatar');
const profileStorageKey = 'robbyPortfolioProfile';
const defaultProfile = {
  name: 'Robby Dwi Cahyadi',
  nim: '2403311066',
  campus: 'Universitas Satya Terra Bhinneka',
  focus: 'Web, Mobile & UI/UX Design',
  location: 'Medan, Sumatera Utara',
  email: '',
  phone: '',
  instagram: 'https://www.instagram.com/rbby_16/',
  github: 'https://github.com/Robbydwicahyadi',
  photo: ''
};

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle('active', isActive);
      filterButton.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
      card.hidden = filter !== 'semua' && card.dataset.category !== filter;
    });
  });
});

function bukaDetail(title, category, description) {
  previouslyFocusedElement = document.activeElement;
  modalTitle.textContent = title;
  modalCategory.textContent = category;
  modalCategory.className = 'category-pill';

  if (category === 'Pemrograman') {
    modalCategory.classList.add('pill-code');
  } else if (category === 'Desain') {
    modalCategory.classList.add('pill-design');
  } else {
    modalCategory.classList.add('pill-web');
  }

  modalDesc.textContent = description;
  projectModal.classList.add('is-open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeButton.focus();
}

function tutupDetail() {
  if (!projectModal.classList.contains('is-open')) {
    return;
  }

  projectModal.classList.remove('is-open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (previouslyFocusedElement instanceof HTMLElement) {
    previouslyFocusedElement.focus();
  }
}

filterButtons.forEach((button) => {
  button.setAttribute('aria-pressed', String(button.classList.contains('active')));
});

projectModal.setAttribute('aria-hidden', 'true');
projectModal.setAttribute('role', 'dialog');
projectModal.setAttribute('aria-modal', 'true');
projectModal.setAttribute('aria-labelledby', 'modalTitle');
closeButton.setAttribute('role', 'button');
closeButton.setAttribute('tabindex', '0');
closeButton.setAttribute('aria-label', 'Tutup dialog');

closeButton.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    tutupDetail();
  }
});

projectModal.addEventListener('click', (event) => {
  if (event.target === projectModal) {
    tutupDetail();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    tutupDetail();
    tutupEditProfil();
  }
});

function initialsFor(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase() || 'RD';
}

function setContactLink(link, value, isEmail) {
  if (!value || (!isEmail && !validProfileUrl(value))) {
    link.hidden = true;
    link.removeAttribute('href');
    return;
  }

  link.hidden = false;
  if (isEmail) {
    link.textContent = `Email: ${value}`;
  }
  link.href = isEmail ? `mailto:${value}` : value;
}

function setPhoneLink(link, value) {
  const phone = value.trim();
  if (!phone || !/^\+?[0-9\s().-]{7,20}$/.test(phone)) {
    link.hidden = true;
    link.removeAttribute('href');
    return;
  }

  link.hidden = false;
  link.textContent = `Telepon: ${phone}`;
  link.href = `tel:${phone.replace(/[^\d+]/g, '')}`;
}

function renderProfile(profile) {
  document.getElementById('heroName').textContent = profile.name;
  document.getElementById('heroNim').textContent = profile.nim;
  document.getElementById('profileName').textContent = profile.name;
  document.getElementById('profileNim').textContent = profile.nim ? `NIM: ${profile.nim}` : '';
  document.getElementById('profileCampus').textContent = profile.campus;
  document.getElementById('profileFocus').textContent = profile.focus;
  document.getElementById('profileLocation').textContent = profile.location;
  document.getElementById('footerProfileName').textContent = profile.name;
  document.getElementById('footerProfileNim').textContent = profile.nim;
  document.getElementById('footerProfileCampus').textContent = profile.campus;

  profileAvatar.replaceChildren();
  if (profile.photo) {
    const image = document.createElement('img');
    image.src = profile.photo;
    image.alt = `Foto profil ${profile.name}`;
    profileAvatar.append(image);
  } else {
    profileAvatar.textContent = initialsFor(profile.name);
    profileAvatar.setAttribute('aria-label', `Inisial profil ${initialsFor(profile.name)}`);
  }

  setPhoneLink(document.getElementById('profilePhone'), profile.phone || '');
  setPhoneLink(document.getElementById('footerProfilePhone'), profile.phone || '');
  setContactLink(document.getElementById('profileEmail'), profile.email, true);
  setContactLink(document.getElementById('footerProfileEmail'), profile.email, true);
  setContactLink(document.getElementById('profileInstagram'), profile.instagram, false);
  setContactLink(document.getElementById('footerProfileInstagram'), profile.instagram, false);
  setContactLink(document.getElementById('profileGithub'), profile.github, false);
  setContactLink(document.getElementById('footerProfileGithub'), profile.github, false);
}

function populateProfileForm(profile) {
  Object.keys(defaultProfile).forEach((key) => {
    if (key !== 'photo') {
      profileForm.elements.namedItem(key).value = profile[key];
    }
  });
  profileForm.elements.namedItem('photo').value = '';
  profileFormMessage.textContent = '';
}

function bukaEditProfil() {
  const saved = localStorage.getItem(profileStorageKey);
  let profile = defaultProfile;
  let loadError = '';

  if (saved) {
    try {
      profile = { ...defaultProfile, ...JSON.parse(saved) };
    } catch (error) {
      loadError = 'Data profil tersimpan tidak dapat dibaca. Silakan isi ulang profil.';
    }
  }

  populateProfileForm(profile);
  profileFormMessage.textContent = loadError;
  profileModal.classList.add('is-open');
  profileModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  profileForm.elements.namedItem('name').focus();
}

function tutupEditProfil() {
  if (!profileModal.classList.contains('is-open')) {
    return;
  }

  profileModal.classList.remove('is-open');
  profileModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  document.getElementById('editProfileButton').focus();
}

function validProfileUrl(value) {
  if (!value) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch (error) {
    return false;
  }
}

function readProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result));
    reader.addEventListener('error', () => reject(new Error('Foto gagal dibaca. Silakan pilih file lain.')));
    reader.readAsDataURL(file);
  });
}

document.getElementById('editProfileButton').addEventListener('click', bukaEditProfil);
document.getElementById('closeProfileModal').addEventListener('click', tutupEditProfil);
document.getElementById('cancelProfileEdit').addEventListener('click', tutupEditProfil);

profileModal.addEventListener('click', (event) => {
  if (event.target === profileModal) {
    tutupEditProfil();
  }
});

profileForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  profileFormMessage.textContent = '';

  const formData = new FormData(profileForm);
  const photoFile = formData.get('photo');
  const instagram = formData.get('instagram').trim();
  const github = formData.get('github').trim();
  const phone = formData.get('phone').trim();
  if (phone && !/^\+?[0-9\s().-]{7,20}$/.test(phone)) {
    profileFormMessage.textContent = 'Masukkan nomor telepon yang valid, misalnya +62 812-3456-7890.';
    return;
  }
  if (!validProfileUrl(instagram) || !validProfileUrl(github)) {
    profileFormMessage.textContent = 'Tautan Instagram dan GitHub harus menggunakan alamat http:// atau https://.';
    return;
  }

  let photo = '';
  const saved = localStorage.getItem(profileStorageKey);
  if (saved) {
    try {
      photo = JSON.parse(saved).photo || '';
    } catch (error) {
      profileFormMessage.textContent = 'Data profil tersimpan tidak dapat dibaca. Simpan ulang profil untuk menggantinya.';
      return;
    }
  }

  if (photoFile instanceof File && photoFile.size > 0) {
    if (!photoFile.type.startsWith('image/') || photoFile.type === 'image/svg+xml') {
      profileFormMessage.textContent = 'Pilih file gambar yang valid selain SVG.';
      return;
    }
    if (photoFile.size > 2 * 1024 * 1024) {
      profileFormMessage.textContent = 'Ukuran foto maksimal 2 MB.';
      return;
    }

    try {
      photo = await readProfilePhoto(photoFile);
    } catch (error) {
      profileFormMessage.textContent = error.message;
      return;
    }
  }

  const profile = {
    name: formData.get('name').trim(),
    nim: formData.get('nim').trim(),
    campus: formData.get('campus').trim(),
    focus: formData.get('focus').trim(),
    location: formData.get('location').trim(),
    email: formData.get('email').trim(),
    phone,
    instagram,
    github,
    photo
  };

  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(profile));
  } catch (error) {
    profileFormMessage.textContent = 'Profil tidak dapat disimpan di browser. Coba foto yang lebih kecil atau hapus foto.';
    return;
  }

  renderProfile(profile);
  tutupEditProfil();
});

profileModal.setAttribute('role', 'dialog');
profileModal.setAttribute('aria-modal', 'true');
profileModal.setAttribute('aria-labelledby', 'profileModalTitle');
document.querySelector('#profileModal .modal-box > h3').id = 'profileModalTitle';

let initialProfile = defaultProfile;
const savedProfile = localStorage.getItem(profileStorageKey);
if (savedProfile) {
  try {
    initialProfile = { ...defaultProfile, ...JSON.parse(savedProfile) };
  } catch (error) {
    profileFormMessage.textContent = 'Data profil tersimpan tidak dapat dibaca. Silakan edit dan simpan ulang profil.';
  }
}
renderProfile(initialProfile);
