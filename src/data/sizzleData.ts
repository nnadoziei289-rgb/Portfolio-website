export interface SizzleGalleryDish {
  id: string;
  title: string;
  desc: string;
  price: number;
  image: string;
  alt: string;
}

export interface SizzleChef {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface SizzleKitchenStation {
  alt: string;
  chip: string;
  title: string;
  desc: string;
  image: string;
}

export interface SizzleTopping {
  id: string;
  name: string;
  note: string;
  price: number;
  image: string;
}

export type SizzleMenuCategory = 'all' | 'starters' | 'pasta' | 'grill' | 'desserts';

export interface SizzleMenuItem {
  id: string;
  title: string;
  category: Exclude<SizzleMenuCategory, 'all'>;
  diet: string[];
  price: number;
  desc: string;
  image: string;
}

export interface SizzleSeatingArea {
  id: string;
  name: string;
  capacity: string;
  desc: string;
  image: string;
}

export const SIZZLE_STATIC = {
  "logo": "/assets/uploads/sizzle_hut_brand_logo.png",
  "hero": "https://lh3.googleusercontent.com/aida/ALJJyrBnnl18Ur9vQCWZPb2dVwjWijvKNnJeIACICHwmkYjCR09kbG1kSMVUq59klm1AQroIbkUYTKg6zMjOcV05GyZzpa6R3tvNVKMtUOgfjENxsWeYxmhfQTggbD34BjK_C5Xn0FIrHsIxgnY7GceHqKUSPncau-A5UqBfStujNBEfY5-ryWcMziwURuQHe_7Xel_lmUz--wpkdTbIC5vXKu4ZzqGgElWFZH8MFSQC7eGsz-umtGGVACDNq-k",
  "crest": "https://lh3.googleusercontent.com/aida/ALJJyrDkYmZ-x7zMR8YhATSy_Fh7Ay4MtnyMAjj26K8dhrfEBWXLmzMKXucQXv2xaHEmWP6UtdfN9gTjIV8taOOAt84Wk8-Jv161vGuNA9sf-74rMEqfxeYs5sA41N0q6HqJndc4VxnvRze0zeICrm7-USacm5Zacjpyp7YYxsJNo-DadjYDCjK03nI3Ui57WO2t-EIET32BNU4CC-tf9uGlup0Q8760rrkhVUu5ax6LXB4mbKdHv1OFoBMB0Q",
  "plateBase": "https://lh3.googleusercontent.com/aida/ALJJyrAEd5wSCt_TNg_oSRzDJLUeL41Cl-IHX-b3li7hB7lGjKTzXho8k8uvVJ2WB3_jBBKwFST2Mlz5gJ2CaHJW47V6irOHYUm38HM82ycQIkMlRoAtgyCrpQAnfJllv8z0ko-1XeqIcGCflM2aSPGR5sUSi_wE8BMVy5vpe94W7TPJ9HxS5LSrVm_VdsrNGd7C4Pkxs7eFQJEH7ZcmnLGUaD8M97PQMxOXFkDdmJpBmyred9CiHHRjKEugzp3PFA",
  "guestEnjoying": "https://lh3.googleusercontent.com/aida/ALJJyrAxjdBLywusS5XdvY3a9o_yqevV9K4G7CjUJCVfwRpnZOQlBv7i_AIk7P2rYH93U46DQEqtiNsWZMSt5xLFmU1-YzAmexJRnrFFdY_DKHWmMN4wY5nIQIuVlV4Lq67OKr_T3rLmAmR2nIfYQkjlhtQt6GC0lqSjM1VgQSXzV4sHKS6PWCJoRwjQNFLQIGWamEvVyRneQ78x_Wx63zV9xbuhfld46JOW3kZj4Z6eji22xesH8jig7xVslcwaVmU",
  "diningRoom": "https://lh3.googleusercontent.com/aida/ALJJyrBNSibk9Re9JM6NHdDWr26BtZ8NBGaaYI5NA9zsDu6HcKi7Fc0kYgaDUd8NY7DxdDROPEeUO0JYA0VqZ1v8LDcihtTgU20QlxsDfuzJIG1w1KDmSlT4O2qgRT-hnIBX0BLcw2hYPifVeMxQr0N-nKO8xS0tqw1fXYcqpZ_6RWA_-xcgNAFm8yMFjugJjVdnVOuJ9sMtoRG27QU202tZrKSmms2Q1xzYHF9oQMLeAwJLEv35mqEyv4050PtUfp0"
} as const;

export const SIZZLE_PLATE_BASES = [
  { id: 'spaghetti', name: 'Artisan Spaghetti', price: 16.0 },
  { id: 'hearth-bowl', name: 'Hearth Bowl', price: 15.0 },
  { id: 'flatbread', name: 'Flatbread', price: 14.0 },
] as const;

export const SIZZLE_GALLERY_DISHES: SizzleGalleryDish[] = [
  {
    "id": "spaghetti-al-pomodoro",
    "title": "Spaghetti al Pomodoro",
    "desc": "Swirled in charred San Marzano sauce with sweet basil and aged Parmigiano.",
    "price": 22.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDPiggD0COQ-p9bjwCtG_VmXLJFVKYzR3MlxsWzHedgzHRksKhgGrjDG4t4QAdM_pjx5S-i3Fa0et9cYjDKRj1Il-x1C4Zp3X5p1a4YKGDw6B53M066vWgkl6p4VBpg4aDj9SFp-GCXsiVvWvekmq89KG_k8uYlqOAGQOpUMm8NqZeg7uPWnzDVZpdNXqkrM1v2F42IQJ5S6VQyPq1cYL2NC6VUPLJsveRfaYqeRwzcspooTV4jFD_O7RPLcERV",
    "alt": "Handmade Spaghetti al Pomodoro"
  },
  {
    "id": "oak-ember-ribeye",
    "title": "Oak-Ember Ribeye",
    "desc": "14oz prime cut seared over white oak with rosemary jus and blistered tomatoes.",
    "price": 48.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDUdxV4vkCuCCX6REwIfo3gmxLoqhcRJecubfHfGPZ-Ib8tRGUpiz8CM0SOlPnmRNVS5oB3KZU1XYRgE_wa-m2NQ7AJ4wLMRSArvWNi2Ec-PzVL_dEJl82161geL58sYFHqqZFSny-BQ7RNNpVHhaMdfcSsIuAOnLGsbJKO9cx2qp9h-oszPH5ysS10cymYKIf2NZuZ4pV5XJesfCH22BRE9deZUkNA9rs21Wq9xbSqH-U8V_zPfv8OwCs",
    "alt": "Oak-Ember Ribeye"
  },
  {
    "id": "chanterelle-flatbread",
    "title": "Chanterelle Flatbread",
    "desc": "48-hour sourdough blistered in our brick oven with wild chanterelles and thyme.",
    "price": 19.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAggq7vOu-9iafLXyheZVWQT5jb77z2xRrutKxbuXinXhZhtmt-LM_ZvqyJrPjHDW1A4ybGr4O51UWB4rb9uFOyvR-G6Djjx-1chHxPQ0hp4pjcgkKlO9HQHwu4COLOrXYSAP2rSEnAHLn3Q3npT2EOVuY3aEISOgE4zZIE95ogoSnbUpr1U0c3S2u2j5PU5-bKhMRSnCZNXxL2VMaJvTQ-BR7w2A70YwO2wj8mzhaobsNuKHzOm9Co8QQsri_VHzpB",
    "alt": "Chanterelle Flatbread"
  },
  {
    "id": "heirloom-burrata",
    "title": "Heirloom Burrata",
    "desc": "Creamy local burrata over blistered heirloom tomatoes, basil oil, and sea salt.",
    "price": 18.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCJ7e7iStyMH16CeQnUtSsp5vz2nN4JU30SaSd3zbEFp24Csj8MKXfKRx-MsOW_edBp0MkJuJFH1jRo9HJ4icYISYyk1A3kwVhxnNjZU7TE5Y18iDBHq-dBtdgTVlt-IcmzWIVlIEfadIGIcDxZU5PWe5i8R1oQkT51VQF5pCRYTPH2CN631WkeqzW0gU7CkOwTPYrR-aYQE7m2s1maM7EgsTblpuPYY_Y8MpKxMrNGVRHJi-9FgIWe5s2zBQ",
    "alt": "Heirloom Burrata"
  },
  {
    "id": "wood-fired-truffle-lasagna",
    "title": "Wood-Fired Truffle Lasagna",
    "desc": "Delicate fresh pasta sheets layered with roasted wild mushrooms, truffle b\u00e9chamel, and crisp Parmigiano edges.",
    "price": 24.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBozsmcd7Ct5KpYm44dtxOtKcN_N6vY_XVTBz87Bs6ADcJ-5Seqc5t0UyaxyadW8wCYszLuTJWuTQs7IhNv_tMNeowNOR5brYfhJ8N1yYPLEtirje6RigNL24plgb_dOXX5X_sCvZNM3wpFKKwb9b7d_7nVdq2BbeY496_99a3dBQ_8-Rvdzy8lLvcST5qg69oRP67lM25fPGV0B26W_lWM0_ddcbTdc7UKIk6KGMVmmIJnv4-EsNxANp0",
    "alt": "Wood-Fired Truffle Lasagna"
  },
  {
    "id": "herb-crusted-lamb-chops",
    "title": "Herb-Crusted Lamb Chops",
    "desc": "Double-cut pasture lamb rubbed in rosemary, garlic, and Calabrian chili seared over live coals.",
    "price": 38.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDACp4C1Z9cXXVnhmhPXJp-HrrPnMl0LRngQuNY5NYBx9xNx1T4zHYSK9i6HfguqRBGdVgXGNJORTxsjkJANR_wVS5nvuWthv2sKVEXkE4FpInX4QMRV4j74qX07WGqZzc9Z71GKmL8nM1jxgi-nlIEnXvO3pjGVZFfe3aSPCEtXmGNgvLH9_7ZAjWMEd3OlW_jX0ygaeSQOMGHakIcmwLyytPGDx67p8AeoFL2NP69CWCVc2O5gm6Adg",
    "alt": "Herb-Crusted Lamb Chops"
  },
  {
    "id": "hearth-roasted-pacific-sea-bass",
    "title": "Hearth-Roasted Pacific Sea Bass",
    "desc": "Crisp-skinned fillet roasted on cedar with Meyer lemon, capers, and braised fennel.",
    "price": 34.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCJ0FF7cneAZH4C3i9j5kgO0d11MvPTRwew-e2vZpAdhN4gzHDGZ4KH5rOObQMkCyEXvKDyK_QRHKsbugynpEWOiCzdvP7sGF2luHLpkfRLaV8Q23ez8is8cy38Rzt4jk1A2WWVbihMIOFE9hjEb9AG57RI1BKw_W7VEDhwDm5-YoedBwL31aSmO6oJhVunBYiRMu8OdW0SSuAZnxTKlaULWXHg2mRDfv9ldG6KH89tbMINKPFG",
    "alt": "Hearth-Roasted Pacific Sea Bass"
  },
  {
    "id": "short-rib-pappardelle",
    "title": "Short Rib Pappardelle",
    "desc": "Eight-hour red-wine braised short rib tossed with wide egg ribbons and gremolata.",
    "price": 28.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCGtYcaaeqbqyS4bk1v-nyAebCT1SHUwAtdwuUdbMWyY2zyi_ar6eTzlQPWYCcR1RYsN9KlOzUMnCpfd6lQiNUIdUawIoVpCIYNkCR3s8RHCIj0MNpJo2tzGfMJdW_eqI9ZgPvSkDmVCf6GOjDcPDALoqAptuvG9ewbgrhksFWCP6KHAjyTPSDO_RKs8KYYCVwvBKNgX20i2LRC9Qw46iziji0ocr-3Ia8SnubXXoU_7YWkIg6WrCZhcl1KUBKv7w",
    "alt": "Short Rib Pappardelle"
  },
  {
    "id": "roasted-fig-affogato",
    "title": "Roasted Fig Affogato",
    "desc": "Warm honey-charred black figs over fior di latte gelato drowned in double espresso.",
    "price": 11.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrClc7VN_WustAmRdGzDtKXWpSqZSAGRH0LCxcT-6mjKIgH4uLPSOh7mdscdLGYvcO1p-2LIKxjxnYy--a99lY_ImyiqyXmLYtJH6A_kUxOqtDwqXtrCXteaSvAUyFMi3zW4TWns-dnVCSCvS1FjoddnxChrQanlq05O5jLsDErz4uChdtYJ78XhkyXaLqK2Y3_MrFI0aq9qt6MRxBh6FFVodC7fAtunCXMYoA2qeKoLPaJnOTtCDpplnYs",
    "alt": "Roasted Fig Affogato"
  }
];

export const SIZZLE_CHEFS: SizzleChef[] = [
  {
    "name": "Chef Marco Bellini",
    "role": "Executive Chef & Founder",
    "bio": "18 years tending live-fire kitchens from Emilia-Romagna to Portland. Leads our white-oak hearth program and seasonal tasting plates.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBevEOZd4IiL3OBOlEcWFBn93gSUWLl3Imj0UIOjgm45319DVZ6_tLuvHFDBid1mG9FW06KU4OrKGTqkr93_lhKbw6mJ3LgmNLg7_74aiyM4cDdFaI9DB4vv27n6f47kO9Ybt_do05-lP2oIWBQZnM8-5umKMw5pbnyXZqZyBTdtBHEZ87oF2oVV5BDoeD9g5f-5jhhgLdFvhjY9eAjPQjpiAk0dKxIDZmD3vGtEuJYRq7JtCT6wOL1yva0-Q"
  },
  {
    "name": "Chef Elena Vance",
    "role": "Head of Pasta & Dough",
    "bio": "Shapes 48-hour fermented sourdough flatbreads and pasture-egg ribbons by hand on our marble pasta bench every morning.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAU20KuwjRVLhJRS5Lb3xeaIgjaNSbetwhupO-1khYgWzboYZNM0GpJBvb6Cs99ZxCqDIxbU8hyZLMbJdnzF5vUKx4NXPRLbAtDAu8bl1W258V3GvGo5tRUlaZb6em5rkfuAxJiH_WlHs4pnQHp54he7qI8Ush8irnecKDUxSGHfaRICh0xUQfxCLFYst-b_ofRJs6oNkmmYEgWPtGEs-BvhzpMoPn2ThFZ9LZD_Pqq9w_awkfXxSYp-pDM"
  },
  {
    "name": "Chef Mateo Ortiz",
    "role": "Live-Fire Grill Master",
    "bio": "Controls ember heat across three oak-fueled iron grates to deliver crisp crusts and deep smoky warmth on every roast.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBzX4SI_qZxbVU6W2mGlPM2dVTfELlmyPDJQladNVM7q-x3S83NG-40FPrJzhomd0rVQdXqXGhGYz0PtU-SZOSh0VTn4PVLVO5OsB3_c0lBsquJJdKcGPCdT-WrD0kV8v6ssSvQTGHJAlrKAoiJloH6PiLQ9K3hg6TFEqCV4iUnb3Hhvw3tzT179ab8bNqtl9HHAoGQxzIZDFMb2Nt4wqX751g9X__6Sac2L7qxEeMuvdA5RGIFCi6ZLzAC"
  },
  {
    "name": "Chef Maria Conti",
    "role": "Sous Chef \u00b7 Sauces & Provisions",
    "bio": "Simmers charred San Marzano pomodoro, truffle butter reductions, and small-batch basil pesto sourced from local farms.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBpM__OJVf7izk_Hwp84hgyByX43HlF_-3ZCQjy5T-3mj4DctESunicrRbUWElcQTQEqxwJdeHeHtkv-Org2mmf247hrDo8OR1oBVmeAWSJ3Cp3VYPw-3a_zwG212iSHplmaP9fLlTW58xDtDexWzVUAbqYe2OY96kWBOsen7m-BhMKDgfke4uROA7hIt1ZuFiGH8PT0XfjrJTcR5XBDiSV_PCS_ryNfzpGGwtnoC4bx92SWToJNqHRd-Xznw"
  },
  {
    "name": "Chef Julian Reed",
    "role": "Pastry & Hearth Baker",
    "bio": "Crafts our roasted fig affogato, poached pear galette, and warm honey-thyme focaccia to close out your evening.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrD_8foOi4W0dC65dAqEXIimnowGILKEiPMO2C-wMsdDhZPJVFQDCf74S8mFnE3uBNRSPicIFsVBCTUWipvrc2hf2Np3O-DmUW5DpgQE-aDPiCCXHFc_eWIEmkDWdnO29Dy40n7zd5GtyRG-iDQ22eK9XU0E9JvnsNNq1Vs2dNVedYUVGIarQK71_L1_wu8hU5ACSigxd6ymGerOL1IOIqokv4aiJEr5TMw5VHfozOqJMoqZs6o27LJ-or0f"
  },
  {
    "name": "Chef Nina Park",
    "role": "Beverage Director & Sommelier",
    "bio": "Curates small-producer Willamette Valley pinots, crisp Italian whites, and wood-charred citrus zero-proof aperitifs.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAZ5qaPRoFzwMlS9TslPgfILvvdkGDv3Y9ZbU7SumN0Xobk5vCH9vlkfsKfV1fT-zie1ZzyxahYm28YSfTktAEoQnwS3nkmrORBmJii9tQ42BMD3KicFQUilyh8u7wCtPXgGrtRn5VPOS-8J4plT1BBykAw9l8YrafjRsXSHqUTFmbh8i4K77SfH6iCIUm_5iJUAqzScWqLUETu6vbk4QWzE5vcmQXRnSW7m-r1KNIL7oRysGN3vIwn-GwE"
  }
];

export const SIZZLE_KITCHEN_TOUR: SizzleKitchenStation[] = [
  {
    "alt": "White-oak hearth fire",
    "chip": "01 \u00b7 Hearth",
    "title": "White-Oak Embers",
    "desc": "Seasoned Oregon oak burns down into glowing coals that give every roast and flatbread its signature smoky aroma.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAlQtDKDD_1gHrlrVCxsO3Wv6IIE-ajLNAsVMYolzekh9KlnvvdcMUJPiONVyayrdPKj4M1BH609o4ldaYn-hOlOMNTjxvMmKNneZXaH65okfw5FKZWcsLJ7jYz0fN8K_hLn61uUYm2lNcynGNlle7f1XxB2I-EtpvA-7c-32G9FDsiDVBtCasNe7N-xOYak021X1dgRj9tJrLgbTlWfF1TVaKCe7KejydAE8fKIniOJg5ywM6xZnVWko4bFDA"
  },
  {
    "alt": "Handmade pasta bench",
    "chip": "02 \u00b7 Pasta Bench",
    "title": "Morning Dough Table",
    "desc": "Golden pasture-raised egg yolks and stone-milled semolina are rolled into ribbons before every dinner service.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrC62p6sDGWNYU6ksB1YajguEAESva2jnD0CqslE93HE_YjQAIpV7hdKodnWxKAkVHSxu6FjXWCDWATbHV2kO8lFxYlPeTa4fAfIZ08FQ_yGUDonz3U39_qYWdF9o74mjOenIuDquOex_egTqypKY1wtIdFFKFMv-9YgPLtPN6CvAbkleAaRXhdzxaYM6d6F5NT_3kkKlzHQsZn1zBL5hIyG_SSPCJWYU1M8Q-vms-Iv3B1UcmmYeFZMT7Xt9HY"
  },
  {
    "alt": "Copper skillet pass",
    "chip": "03 \u00b7 Skillet Pass",
    "title": "Copper Pan Finishing",
    "desc": "Pasta meets sauce in heavy copper skillets so every strand is glazed and steaming when it reaches your table.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrChMqudRGrLF0VJOERwVU3jopnr2B4cSOWUmu2nDiIvPGeFhPdO4QQsqf3qrICnBAPbQaT_16VILExfKcPnD28Snp4Z15zY-Uix7Jo92rzAuKPpkPETcKRledl5x1gdPtK8Lr00C_RB0Q3spPrpssKHHM835Oit3xyqhkA8ndm6xDUdpj-uvnNmoP8gNvSr6f7dVxFTEqgGA4YekRW-YhvfDOaO_WZO-MA6DjDAaiEQkJB0F97FE9IvZ5LkMk4"
  },
  {
    "alt": "Fresh herb and tomato harvest",
    "chip": "04 \u00b7 Harvest",
    "title": "Living Herbs & Produce",
    "desc": "Sweet basil, rosemary, and vine-ripened heirloom tomatoes harvested at peak ripeness for bright, crisp flavor.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDw5_JAw82vSUXL6L-upZu6Ucjx4UUYNjyvAvSF7cbGYNL9zlVEgvvB4oxUw35_OWTGs5z1c4udZJvhr0GMkcYjTfkD2g_AnfQurU-4uvQNfvo5QfYTZzZhcs4FrCU2fJ_-3Yfkybdq7VraEFJFjT68B-UcG_taIaALMhHalh2B8yTo9IUVMtHrIHzaSSqdNLcSCfuKOY_SQjetD3sEv21COtn5t_GqvtqO0Z8sEUqwJM9XPeMHaBW5OFaZ"
  },
  {
    "alt": "Open flame iron grill",
    "chip": "05 \u00b7 Iron Grill",
    "title": "Live-Fire Searing",
    "desc": "Hand-cranked iron grates sear ribeye and lamb chops inches above live embers for a caramelized crust.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrARpTfP7UkumS3cSisSTD3tZ7MfcyfPU1HjDi77dDPG85JJsGeKbCTp4AX-mq_HGM3mkDAoZjalSxrE0MS1SObITJ0G4sn0qLrJq13q9yhQksjwOZvfAHGXaL34Qgm3c016v_SAzKBXxRZSPFAjt0TlTCaR3e2lmH-xeivuae4wXfokiFFter6RkhbPAc4_kziXwSoVFeM1an9k4IytACjlobqiNEWzujS30QGkqfN8tjOuy6oOLJxH_nmk"
  },
  {
    "alt": "Sourdough proofing boxes",
    "chip": "06 \u00b7 Proofing",
    "title": "48-Hour Sourdough",
    "desc": "Slow-fermented dough rests in cedar proofing boxes for an airy, blistered flatbread crust.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAGPZ5OphTGWS6CKN1w4QAz_wh8nftAyIAUTbVAff-aWGN69Izzz_Wz_P1cKIHWuIpFMW3DydmvYkbHM9-CmueiAplAOmrVjVpR2oOgdKKHToNAuBUjxbIxnFDa1AbS_WrmfnC7XJPLgjCYXVsQPTOrfZkAYIhN3rJMPVyPELaX7fyIXqK0ynID0hAyjrEwCMZLAq5hit1ptjUZWxgHaDUhEmlsjY3EXzUjQx9l3Gj-lsiIWymN_6LA7QCYcR-JNQ"
  },
  {
    "alt": "Oak wine cellar",
    "chip": "07 \u00b7 Cellar",
    "title": "Willamette & Old World",
    "desc": "Over 140 bottles selected to pair effortlessly with smoky wood-fired mains and bright tomato sauces.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCFFZX0selPXTtctLhEO9oAcF8YlZuoIoCmOaeVHTXna0fFZVvPoQp30QTTvHJI_a8EjNEhXeziD1mc65EffQoFAc_5iM4rZhZHt8EUR8prErr05LVdBVpBbKFxYOJoKaMz3qUmni9b_UajwBwaXHvowp7-uIGD-vpkQRE3lli2FAnStI9BMGkF1FwCLhCVGllWRjndjfy0dO-Tqws1gwfF-SzdwrrWtdZf6CDFnojMu52N1MvBhfA1eUBAMQ"
  },
  {
    "alt": "Chef counter dining",
    "chip": "08 \u00b7 Counter",
    "title": "Chef\u2019s Oak Counter",
    "desc": "Eight front-row seats directly facing the open brick oven for a lively, aromatic dinner experience.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrA1jvg3lhEbIVNapGm6U5UrvGvVaBa5Hk4zcQ4PlpE1gvOqpSKW1rX74izfs8CCsIgDRttmzfEdiNeSEDrbv1iA98F4qzlmLguXVepia06da5OXnlEXNAmi4OALNbn1elH_4BeJLULWC9xMAbHKFZ3hA2DgFlK0LeW0uXxzAUBNACjFzyZ7lfG7aZQ6iwn0_Ov02zlMFZ-K1Q3WkAXMYmRZ7ck9TmOTeAW8MuVbuwyGN3paYAeGQvr7oJeRLB0"
  }
];

export const SIZZLE_TOPPINGS: SizzleTopping[] = [
  {
    "id": "charred-tomatoes",
    "name": "Charred Tomatoes",
    "note": "Sweet vine-ripened \u00b7 GF, V",
    "price": 2.5,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrA0-5RQBJ_rjsfAlVPM4PaiJFQSHVbsBzoWovOCbU19dyuSuVtux2Zw7RvE35yOtZh3RwENew7a-ZZcvBHp_tYBLQ9dd_5hFdG2iN0DnP8PDBP476faw4nU2eoeqw9l22_H6BMopDjwNEsDQM0YCGEJJYU96f5SqS68IFwrBSWPIQHY0ysEYgi02QYj0Xc90MRZI2ZGvAsCvwXvGhr7_0-NMHswQ7pqNFJXV-pLRQDWx_koTjZg"
  },
  {
    "id": "wild-chanterelles",
    "name": "Wild Chanterelles",
    "note": "Thyme & garlic roasted \u00b7 GF, V",
    "price": 4.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDhEAEgH1pLBORJMfXoHMJxoU9vmWRFtLSEto701J9ja-AH_RymjyUXF4UXkZPMeED3C-EEDxLvPljVoMlniVoMtpv5gciULOhX7O0hjp-YpgJUJotK84gndpJuBoNKjR-tJYqySZ4k6YFG4EzKeCD8155dWh01dmEEqt0WTgS9vPMTK9aLE4RnIo51oGj3ZzK_HMjVLrgKWSoFp1gMLwVa6EtV28JFwirSoNJtNPllLHDwoxyZ5AnkZ5Y"
  },
  {
    "id": "fresh-burrata",
    "name": "Fresh Burrata",
    "note": "Creamy stracciatella \u00b7 GF, V",
    "price": 4.5,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCb6Uwrdfr6tzh2q3fdzXtXEtgmD0knNL0_w-qQe6HFDwE7HLoti6rf3GTrS4vFMlx2VNI-MzE7AcrOIHjelXRbolIxlGspsmC8Z4SoMmFG5TBOIilvD5Yk4g81GtqDrikSGT6BhXViSoG0NzeKWOLYl6X-SZ33wxtUgHLRYj_xC-x0c4EkZYOXuyFvX30IbYuVSxbvrKG20uJCJjNKAlXRKQ6TtOD3xsndSZxAeWwqIYF4DYE"
  },
  {
    "id": "sweet-basil-pesto",
    "name": "Sweet Basil Pesto",
    "note": "Pine nut & olive oil \u00b7 GF, V",
    "price": 2.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBD1GdTPSoLb6WUzebxKxS14OrOlOAodNZyTS_CYtzTFHjZmL8Dsan0kyWmHUZ6310P1tGyKfBLWr63yq-Km7UhTGRG0hABA2V6S37MFDROcwFkPx6Wy22UEEWz9S5Padx4sCKXk4apcFgCsy89A94N8RaPdkHDWYmx5_pumfMaZElZVucmwoy61d0GGi0OGhI_-75ZcknaxLkWP1RLxnpr50WM4NpsMO0axT6U2fQ-Q_pfPXhDy8nv"
  },
  {
    "id": "rosemary-chicken",
    "name": "Rosemary Chicken",
    "note": "Oak-grilled free-range \u00b7 GF",
    "price": 6.0,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCUYYUX0k61KEaYSpw5z8H1nUFi3X7pqKdgzo4_OC1hLXKEBx2MTB4y5hOzaeZ7wvLT_HgHahO5aHWf0zbOMbR2owcxTq5cNuFneVp2CINkGb0I-f9b58aXflB4SXr6LMDAVzc5Ad157HC4ltvSN5_Tp7Zo7anZIUxrNHrpUXszjoLbvHHXJJpKOezlYmSdBvW8mLmqQymg2C8kNyByLbd-EqNO058fh_lrM7rxMdKccurdxn7Fc1UrYTKE2w"
  },
  {
    "id": "calabrian-chili-oil",
    "name": "Calabrian Chili Oil",
    "note": "Slow-infused ember heat \u00b7 GF, V",
    "price": 1.5,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrATioE2sNyT_k7WfFFDmpjaCkaa-f2Sl_uhQXh9_L6ORn44D3md1C35xcLvZnKFEot6dxpnVyW4owqSJ3wbtbQQHoFsPRl25LZ4FF-EfSkHFq7IVWMu2cYUnIixhAl3P067ItuUP1ENymviNpfdeFAfkeYhxhZ_k3QExT2syCrmHiTfd2OwKbMKAJToHGjKu6z5JjwLJ4ZYJitgir1COpajpYdVVeApA9GmAMqJaEox0NH5BC9AVw"
  }
];

export const SIZZLE_MENU_ITEMS: SizzleMenuItem[] = [
  {
    "id": "ricotta-brown-butter-gnocchi",
    "title": "Ricotta Brown-Butter Gnocchi",
    "category": "pasta",
    "diet": [
      "V"
    ],
    "price": 23.0,
    "desc": "Hand-rolled potato & sheep's milk ricotta gnocchi with crispy sage and 24-month Parmigiano.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrClgci91YHzv2XOMhsquFLgrGjsIkx4rR3Cjs0ylZY5jGKxN1-hwVF27EXO7xPA9PfqHqSkZWw8-STYJsPqSKGXrqnUSdljVYAgZ93U3V-_cePvG58gT-6c8C8jKW9BS6RWtG0K2ZL0miZKdGZfUeDp58lYwT-Y50VjFUVYn-AeW2_35OIgEruFU1hm3I6JKmwHga2cCAti8SHikO_YO_FZIkTZ-kynBzqzJuoHflBmdUMSkuImfh6TNshS"
  },
  {
    "id": "wood-roasted-branzino",
    "title": "Wood-Roasted Branzino",
    "category": "grill",
    "diet": [
      "GF"
    ],
    "price": 34.0,
    "desc": "Whole Mediterranean sea bass roasted over white oak with charred fennel, Meyer lemon, and thyme.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAioJX9ZrL9q2A8YPc3w2MVqZc_D1qiADvxS_I4oJ9xR-f1HXnr4WCjfq3UJee2XfUk4zw8FBQ7Z32gmYEBol0FWJMWCvKtWFqZshQIZkIRE4aasVFX7LARdTEpfw9Dx71q84tWzASE5nzoA3PievhLx4OIT2-SKIiu3pGpvGAKyp-sxUUt48tPGSRT4FryS_UsyWuZb4qNrLc28vyYCD0USZzWGNR2wuqZpvsOjuJT1qp0DXylfH8JLDgTB4hR"
  },
  {
    "id": "saffron-truffle-arancini",
    "title": "Saffron Truffle Arancini",
    "category": "starters",
    "diet": [
      "V"
    ],
    "price": 15.0,
    "desc": "Crisp Carnaroli risotto spheres filled with smoked mozzarella over black truffle aioli.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrB7EXJBb5neXkPnm_L-8KbNjdPYAZsE4eSgyB6CmVR0Nx0z6RdMoQ2U86QfC0UNYj-ymdMhtmrSrrDaGFmGxCQX_xnH5qhP1kyVSLomqDiK4nDvWTxYvTiw5LtIRbt9mhSJzSKm3OfWf6b3lqz2TWAfmyjabhtPLUpwrYiUy25tJOJq0LOW0xC_6SQAnzLd9iDh1_uNhxvh9ywjtk-_QRO8XNbkNKAftryIzDFhXb7walSwTqS_tiiSKIJ7KliNvg"
  },
  {
    "id": "braised-short-rib-polenta",
    "title": "Braised Short Rib Polenta",
    "category": "grill",
    "diet": [
      "GF"
    ],
    "price": 36.0,
    "desc": "8-hour red wine braised beef short rib over creamy heirloom polenta with herb gremolata.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrC07esfJaqnV__caG6tEBQqVUKsrCYRz1SXawFa7AZyN_2KVfZSBT0S690sUvl9HHuApEGyEsBoD2bC3RUTE15OwJUYA8NpD9-8a2SRJc3YCX_YnnPMTFjr-rNCs-8pQAmtGEoF-c1sbp8lgZT8l5jkHv8f_UyD5ncFT51bn_BHAYtcmEkyhV5B9EAQVvCdQoE68IfWMhg_ezhNbgVv2aDYdDpX1GUBPsuOuq-cL4xDzeE1hYV4iRtVszRUfQhF"
  },
  {
    "id": "spaghetti-al-pomodoro",
    "title": "Spaghetti al Pomodoro",
    "category": "pasta",
    "diet": [
      "V",
      "Spicy"
    ],
    "price": 22.0,
    "desc": "Bronze-die spaghetti swirled in charred San Marzano sauce with sweet basil and Calabrian chili.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDPiggD0COQ-p9bjwCtG_VmXLJFVKYzR3MlxsWzHedgzHRksKhgGrjDG4t4QAdM_pjx5S-i3Fa0et9cYjDKRj1Il-x1C4Zp3X5p1a4YKGDw6B53M066vWgkl6p4VBpg4aDj9SFp-GCXsiVvWvekmq89KG_k8uYlqOAGQOpUMm8NqZeg7uPWnzDVZpdNXqkrM1v2F42IQJ5S6VQyPq1cYL2NC6VUPLJsveRfaYqeRwzcspooTV4jFD_O7RPLcERV"
  },
  {
    "id": "oak-ember-ribeye",
    "title": "Oak-Ember Ribeye",
    "category": "grill",
    "diet": [
      "GF"
    ],
    "price": 48.0,
    "desc": "14oz dry-aged Oregon ribeye seared over live white oak with roasted marrow butter and sea salt.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDUdxV4vkCuCCX6REwIfo3gmxLoqhcRJecubfHfGPZ-Ib8tRGUpiz8CM0SOlPnmRNVS5oB3KZU1XYRgE_wa-m2NQ7AJ4wLMRSArvWNi2Ec-PzVL_dEJl82161geL58sYFHqqZFSny-BQ7RNNpVHhaMdfcSsIuAOnLGsbJKO9cx2qp9h-oszPH5ysS10cymYKIf2NZuZ4pV5XJesfCH22BRE9deZUkNA9rs21Wq9xbSqH-U8V_zPfv8OwCs"
  },
  {
    "id": "chanterelle-flatbread",
    "title": "Chanterelle Flatbread",
    "category": "starters",
    "diet": [
      "V"
    ],
    "price": 19.0,
    "desc": "48-hour sourdough crust topped with wild Oregon chanterelles, fontina, and charred thyme.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAggq7vOu-9iafLXyheZVWQT5jb77z2xRrutKxbuXinXhZhtmt-LM_ZvqyJrPjHDW1A4ybGr4O51UWB4rb9uFOyvR-G6Djjx-1chHxPQ0hp4pjcgkKlO9HQHwu4COLOrXYSAP2rSEnAHLn3Q3npT2EOVuY3aEISOgE4zZIE95ogoSnbUpr1U0c3S2u2j5PU5-bKhMRSnCZNXxL2VMaJvTQ-BR7w2A70YwO2wj8mzhaobsNuKHzOm9Co8QQsri_VHzpB"
  },
  {
    "id": "poached-pear-galette",
    "title": "Poached Pear Galette",
    "category": "desserts",
    "diet": [
      "V"
    ],
    "price": 13.0,
    "desc": "Warm wood-fired Hood River pear tart with thyme honey drizzle and vanilla bean gelato.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCUkA2G5eTIxyhyi4E48K79zrtR30X3l9Kx-r0GfR_29aQXGbRR2VytQ5RQPsmV_evVIucz_OtMNpjmMPJKPzxVEuTpFCxuo0gjHmdaYyCnPjdAQ70jfBgjT8Qj6wvUpb_thR_vVzP4fwxZsW618FjMJPaRqzcI7ieQIvUyJbCVMfqTycL1hEsjM99AOpbOpeIc_xZ6Ndk3zbNXmpE8U2Z8iSmmfcSAqj0tldXbgJgFpiZgZnEKEZFR"
  },
  {
    "id": "roasted-fig-affogato",
    "title": "Roasted Fig Affogato",
    "category": "desserts",
    "diet": [
      "V",
      "GF"
    ],
    "price": 11.0,
    "desc": "Sweet cream gelato drowned in hot double espresso with caramelized mission figs.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrClc7VN_WustAmRdGzDtKXWpSqZSAGRH0LCxcT-6mjKIgH4uLPSOh7mdscdLGYvcO1p-2LIKxjxnYy--a99lY_ImyiqyXmLYtJH6A_kUxOqtDwqXtrCXteaSvAUyFMi3zW4TWns-dnVCSCvS1FjoddnxChrQanlq05O5jLsDErz4uChdtYJ78XhkyXaLqK2Y3_MrFI0aq9qt6MRxBh6FFVodC7fAtunCXMYoA2qeKoLPaJnOTtCDpplnYs"
  }
];

export const SIZZLE_SEATING_AREAS: SizzleSeatingArea[] = [
  {
    "id": "hearth-room",
    "name": "Hearth Dining Room",
    "capacity": "2\u20138 Guests",
    "desc": "Warm timber booths bathed in ambient pendant glow beside the main brick hearth.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBNSibk9Re9JM6NHdDWr26BtZ8NBGaaYI5NA9zsDu6HcKi7Fc0kYgaDUd8NY7DxdDROPEeUO0JYA0VqZ1v8LDcihtTgU20QlxsDfuzJIG1w1KDmSlT4O2qgRT-hnIBX0BLcw2hYPifVeMxQr0N-nKO8xS0tqw1fXYcqpZ_6RWA_-xcgNAFm8yMFjugJjVdnVOuJ9sMtoRG27QU202tZrKSmms2Q1xzYHF9oQMLeAwJLEv35mqEyv4050PtUfp0"
  },
  {
    "id": "oak-counter",
    "name": "Chef's Oak Counter",
    "capacity": "1\u20134 Guests",
    "desc": "Front-row live-fire seating watching handmade pasta meet heavy copper skillets.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrA1jvg3lhEbIVNapGm6U5UrvGvVaBa5Hk4zcQ4PlpE1gvOqpSKW1rX74izfs8CCsIgDRttmzfEdiNeSEDrbv1iA98F4qzlmLguXVepia06da5OXnlEXNAmi4OALNbn1elH_4BeJLULWC9xMAbHKFZ3hA2DgFlK0LeW0uXxzAUBNACjFzyZ7lfG7aZQ6iwn0_Ov02zlMFZ-K1Q3WkAXMYmRZ7ck9TmOTeAW8MuVbuwyGN3paYAeGQvr7oJeRLB0"
  },
  {
    "id": "garden-patio",
    "name": "Heated Garden Patio",
    "capacity": "2\u201312 Guests",
    "desc": "Covered cedar pergola strung with bistro lights, infrared heaters, and herb planters.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCkE18aybvyLmpmqayPFwv-HPEeHSDbKXgjaxz7jBOrLe-i-uORbNDr_3lNBgh3jkx5tci8A03qhFPf9IR3fpEMCWvTTcwyJ9ScLS674kOXPhQNSrqHj8WFl9XaIwCeSFchkEysyC__1Tlk9wpCjmZdku-icmfWncrfIGXB6QN1qQRyXyKkKH8Fu6WUzNFJoIrpzyqGckErKMMKrHkccsDBVhMb1iSCXmSHn7Zsb4DGQw2Z3Ziqh9XXyw"
  }
];
