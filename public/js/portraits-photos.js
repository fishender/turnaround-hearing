/* ============================================================
   REAL PORTRAIT SOURCES
   ------------------------------------------------------------
   Local files live in public/assets/portraits/. The SVG portrait
   is always rendered underneath; if a photo is missing or fails,
   portraits.js hides the broken image and keeps the fallback.
   ============================================================ */

const CONGRESS = (id, source) => ({
  src: `assets/portraits/${id}.jpg`,
  credit: 'U.S. Congress official portrait (Congress.gov)',
  license: 'Public domain (U.S. government work)',
  source
});

export const PORTRAIT_PHOTOS = {
  jensen: {
    src: 'assets/portraits/jensen.jpg',
    credit: 'NVIDIA Newsroom / Jensen Huang executive headshot',
    license: 'NVIDIA press image, used here for editorial/commentary; © NVIDIA',
    source: 'https://nvidianews.nvidia.com/bios/jensen-huang'
  },

  scott: CONGRESS('scott', 'https://www.congress.gov/img/member/s001184.jpg'),
  warren: CONGRESS('warren', 'https://www.congress.gov/img/member/w000817.jpg'),
  kennedy: CONGRESS('kennedy', 'https://www.congress.gov/img/member/k000393.jpg'),
  banks: CONGRESS('banks', 'https://www.congress.gov/img/member/b001299.jpg'),
  ricketts: CONGRESS('ricketts', 'https://www.congress.gov/img/member/r000618.jpg'),
  cortez: CONGRESS('cortez', 'https://www.congress.gov/img/member/c001113.jpg'),
  gallego: CONGRESS('gallego', 'https://www.congress.gov/img/member/g000574_200.jpg'),
  britt: CONGRESS('britt', 'https://www.congress.gov/img/member/b001319.jpg'),
  rounds: CONGRESS('rounds', 'https://www.congress.gov/img/member/r000605.jpg'),
  warnock: CONGRESS('warnock', 'https://www.congress.gov/img/member/w000790.jpg'),
  vanhollen: CONGRESS('vanhollen', 'https://www.congress.gov/img/member/v000128.jpg'),
  reed: CONGRESS('reed', 'https://www.congress.gov/img/member/r000122.jpg'),
  blunt: CONGRESS('blunt', 'https://www.congress.gov/img/member/b001303_200.jpg'),
  cramer: CONGRESS('cramer', 'https://www.congress.gov/img/member/c001096_200.jpg'),
  crawford: {
    src: 'assets/portraits/crawford.jpg',
    credit: 'Official U.S. Congress portrait via unitedstates images',
    license: 'Public domain (U.S. government work)',
    source: 'https://unitedstates.github.io/images/congress/450x550/C001087.jpg'
  },
  himes: {
    src: 'assets/portraits/himes.jpg',
    credit: 'Official U.S. Congress portrait via unitedstates images',
    license: 'Public domain (U.S. government work)',
    source: 'https://unitedstates.github.io/images/congress/450x550/H001047.jpg'
  },

  alsobrooks: {
    src: 'assets/portraits/alsobrooks.jpg',
    credit: 'Official Senate portrait via VotersRight / unitedstates images',
    license: 'Public domain (U.S. government work)',
    source: 'https://media.votersright.org/politicians/A000382/450.jpg'
  },

  // Jensen Huang's reported defense team (December 2026 congressional
  // testimony). Portraits are editorial/commentary use; rights remain with the
  // respective firms/photographers.
  levy: {
    src: 'assets/portraits/lawyers/levy.jpg',
    credit: 'Joshua A. Levy portrait / Levy Firestone Muse',
    license: 'Editorial/commentary use; © Levy Firestone Muse',
    source: 'https://doisongphapluat.nguoiduatin.vn/profile-dinh-cao-cua-5-luat-su-dung-sau-ceo-nvidia-jensen-huang-co-nguoi-tung-la-co-van-thuong-vien-my-cuu-cong-to-vien-va-nhung-ten-tuoi-hang-dau-gioi-luat-a682387.html'
  },
  brown: {
    src: 'assets/portraits/lawyers/brown.jpg',
    credit: 'Walter Brown portrait / Getty (via report)',
    license: 'Editorial/commentary use; © Getty Images',
    source: 'https://doisongphapluat.nguoiduatin.vn/profile-dinh-cao-cua-5-luat-su-dung-sau-ceo-nvidia-jensen-huang-co-nguoi-tung-la-co-van-thuong-vien-my-cuu-cong-to-vien-va-nhung-ten-tuoi-hang-dau-gioi-luat-a682387.html'
  },
  fischman: {
    src: 'assets/portraits/lawyers/fischman.jpg',
    credit: 'Harris Fischman portrait / Paul, Weiss',
    license: 'Editorial/commentary use; © Paul, Weiss',
    source: 'https://doisongphapluat.nguoiduatin.vn/profile-dinh-cao-cua-5-luat-su-dung-sau-ceo-nvidia-jensen-huang-co-nguoi-tung-la-co-van-thuong-vien-my-cuu-cong-to-vien-va-nhung-ten-tuoi-hang-dau-gioi-luat-a682387.html'
  },
  reisner: {
    src: 'assets/portraits/lawyers/reisner.jpg',
    credit: 'Lorin L. Reisner portrait / Paul, Weiss',
    license: 'Editorial/commentary use; © Paul, Weiss',
    source: 'https://doisongphapluat.nguoiduatin.vn/profile-dinh-cao-cua-5-luat-su-dung-sau-ceo-nvidia-jensen-huang-co-nguoi-tung-la-co-van-thuong-vien-my-cuu-cong-to-vien-va-nhung-ten-tuoi-hang-dau-gioi-luat-a682387.html'
  },
  haag: {
    src: 'assets/portraits/lawyers/haag.jpg',
    credit: 'Melinda Haag portrait / Paul, Weiss',
    license: 'Editorial/commentary use; © Paul, Weiss',
    source: 'https://doisongphapluat.nguoiduatin.vn/profile-dinh-cao-cua-5-luat-su-dung-sau-ceo-nvidia-jensen-huang-co-nguoi-tung-la-co-van-thuong-vien-my-cuu-cong-to-vien-va-nhung-ten-tuoi-hang-dau-gioi-luat-a682387.html'
  }

};
