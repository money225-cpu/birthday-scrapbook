import { ScrapbookData } from '../types';
import ginghamBg from '../assets/images/blue_gingham_pattern_1785418681262.jpg';
import tulipBouquetImg from '../assets/images/blue_tulip_bouquet_1785418694219.jpg';
import cakeImg from '../assets/images/blue_birthday_cake_1785418705995.jpg';
import y1_7 from '../assets/images/y1 (7).jpeg';
import y1_10 from '../assets/images/y1 (10).jpeg';
import y1_11 from '../assets/images/y1 (11).jpeg';
import y1_4 from '../assets/images/y1 (4).jpeg';
import y1_5 from '../assets/images/y1 (5).jpeg';
import y1_6 from '../assets/images/y1 (6).jpeg';
import y1_13 from '../assets/images/y1 (13).jpeg';
import songMp3 from './Fujii_Kaze_-_Michi_Teyu_Ku_Overflowing_(mp3.pm).mp3';

export { ginghamBg, tulipBouquetImg, cakeImg };

export const defaultScrapbookData: ScrapbookData = {
  recipientName: 'Yong Yong',
  birthdayWish: 'ຂໍໃຫ້ມື້ນີ້ເປັນມື້ທີ່ແສນທີ່ແສນພິເສດທີ່ສຸດຂອງຢອງ!',
  letterTitle: 'Happy birthday, Yong Yong!',
  letterBody: `Happy birthday, Yong Yong! I hope your day is filled with love, laughter, and endless joy. Thank you for being my constant source of happiness and warmth. You deserve all the best things in the world today and always. I love you so much! ✨💙`,
  mainPhotoUrl: y1_13,
  photos: [
    {
      id: 'p1',
      url: y1_7,
      caption: 'Sweetest smile ✨',
      rotation: -3,
      tape: 'corners',
      partyHat: true,
    },
    {
      id: 'p2',
      url: y1_10,
      caption: 'Happy memories 💙',
      rotation: 2,
      tape: 'top',
    },
    {
      id: 'p3',
      url: y1_11,
      caption: 'Make a wish.. 🎂',
      rotation: -2,
      tape: 'corners',
      partyHat: true,
    },
    {
      id: 'p4',
      url: y1_4,
      caption: 'Brightest star 🌟',
      rotation: 3,
      tape: 'top',
    },
    {
      id: 'p5',
      url: y1_5,
      caption: 'Forever & always 💕',
      rotation: -1,
      tape: 'top',
    },
    {
      id: 'p6',
      url: y1_6,
      caption: 'Precious moments 📸',
      rotation: 2,
      tape: 'corners',
    }
  ],
  song: {
    title: 'Michi Teyu Ku ເພງທີ່ມີຄວາມໝາຍສຳຫລັບວັນເກີດຂອງຢອງ',
    artist: 'Fuji Kaze',
    coverUrl: 'https://youtu.be/ptiK8U4WlSc?si=hUMQXAWwFEFznLuY',
    youtubeId: 'v8o1p4_m_Lg', // "Best Part"
    audioUrl: songMp3
  },
  flowerMessages: [
    {
      id: 'f1',
      title: 'ຢອງເປັນຄົນທີ່ມີຄຸນຄ່າ',
      fullNote: 'ຢອງເປັນດັ່ງຄົນທີ່ນຳແສງສະຫວ່າງມາສູ່ໂລກໃນທຸກໆວັນ ການທີ່ຢອງໄດ້ໃຊ້ຊີວິດຢ່າງມີຄວາມສຸກນັ້ນ ຄືຄຳອວຍພອນທີ່ປະເສິດທີ່ສຸດ ທີ່ເຮົາຢາກໃຫ້ຢອງໄດ້ຮັບສິ່ງນັ້ນ. 💙'
    },
    {
      id: 'f2',
      title: 'ຂໍໃຫ້ເປັນວັນເກີດທີ່ມີແຕ່ຄວາມສູກເດີ້ ຢອງ',
      fullNote: 'ຂໍໃຫ້ຢອງມີຄວາມສຸກຫລາຍໆ ຄຶດອີ່ຫຍັງກໍຂໍໃຫ້ສົມຫວັງ ພັກຜ່ອນຫລາຍໆ ບໍ່ເຈັບບໍ່ປ່ວຍ ທຸກໆການເຕີບໂຕຂອງຢອງຈະະຍັງມີເຮົາຢູ່ຂ້າງຫລັງແບບນີ້ ສະເຫມິ! 🍯✨'
    },
    {
      id: 'f3',
      title: 'Have a great time on your birthday ຂໍໃຫ້ມີຊ່ວງເວລາດີໆໃນວັນເກີດນະ',
      fullNote: 'ບໍ່ວ່າຈະເກີດຫຍັງຂຶ້ນກໍຂໍໃຫ້ຢອງບໍ່ຍອມແພ້ຕໍ່ບັນຫາ ແລະ ອຸປະສັກ, ໃຫ້ຢອງຈື່ສະເຫມີວ່າ ທຸກຄວາມຜິດຫວັງຈະເປັນແຮງພັກດັນທີ່ເຮັດໃຫ້ຢອງເຕີບໂຕ, ສະນັ້ນຢ່າຢຸດທີ່ທີ່ຈະສູ້ ແລະ ເລື່ອງລາວໃດທີ່ເຮັດໃຫ້ຢອງຫນັກໃຈ ຫລື ເຄີຍທຸກໃຈກັບມັນໃນອະດີດກໍໃຫ້ປ່ອຍມັນໄປ💪🏻✨! 🌷'
    },
    {
      id: 'f4',
      title: 'Achieve your entire goal ຂໍໃຫ້ສຳເລັດທຸກເປົ້າຫມາຍນະ',
      fullNote: 'ບໍ່ວ່າຈະເປັນເລື່ອງການຮຽນພາສາຈີນ ກໍຂໍໃຫ້ຢອງປະສົບຜົນສຳເລັດທະລຸ HSK5 ສ່ວນຫນ້າທີ່ການງານການຂາຍເຄື່ອງກໍຂໍໃຫ້ປັງໆຂາຍຫມານໆ ແລະ ຮໍ່າຮຽນທັກສະວິຊາອັນໃດກໍຂໍໃຫ້ປະສົບຜົນສຳເລັດເດີ້ 🫶🏻✨. 🎵💙'
    },
    {
      id: 'f5',
      title: 'ຢອງຄືຂອງຂວັນທີ່ພິເສດທີ່ສຸດສຳຫລັບໂລກນີ້ ແລະ ສຳຫລັບຕົວຢອງເອງ',
      fullNote: 'ຄຳນີ້ມີຄ່າສະເຫມີ ຂອງຂວັນທີ່ດີທີ່ສຸດໃນໂລກນີ້ຄືຕົວຂອງເຮົາ ສະນັ້ນໂອບກອດຄວາມເປັນຕົວຕົນຂອງເຮົາ ແລະ ໃຊ້ຊີວິດຢ່າງມີຄວາມຫມັ້ນໃຈໄປເລີຍ🫶🏻. 💖'
    },
    {
      id: 'f6',
      title: "ຂໍໃຫ້ຢອງພູມໃຈໃນຕົວຂອງຕົວເອງ ແລະ ຮັກຕົວເອງຫຼາຍໆເນີ",
      fullNote: 'ສຸດທ້າຍໃນວັນນີ້ ໃນວັນເກີດຂອງຢອງ ເປັນມື້ວັນເກີດຂອງຢອງ ແລະກໍເປັນມື້ທຳອິດຂອງເດຶອນ ສະນັ້ນເຮົາກໍບໍ່ມີຫຍັງຫລາຍຂໍໃຫ້ແຕ່ຢອງ ຍິ້ມຫລາຍໆ ສົດໃສ ແລະ ຢ່າໃຫ້ໃຜມາພັງມັນລົງເດັດຂາດ ແລະ ພັດທະນາຮັກໂຕເອງທຸກໆບາດກ້າວເດີ້ ຫລື ຊິຮັກເຮົາກໍໄດ້ເຊັ່ນກັນ😭555. ! 🎁🎈'
    }
  ]
};
