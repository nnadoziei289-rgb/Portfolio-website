export type EstateCollection =
  | 'All'
  | 'Modernist Estates'
  | 'Waterfront Villas'
  | 'Sky Penthouses'
  | 'Architectural Land';

export type LightingMode = 'daylight' | 'golden' | 'evening';

export interface AtelierRoom {
  id: string;
  label: string;
  dims: string;
  img: string;
  specTitle: string;
  specDesc: string;
}

export interface AtelierResidence {
  id: string;
  title: string;
  location: string;
  collection: Exclude<EstateCollection, 'All'>;
  priceUSD: number;
  sqft: number;
  lot: string;
  beds: number;
  baths: number;
  yearBuilt: number;
  style: string;
  hoaMonthly: number;
  taxMonthly: number;
  lutron: boolean;
  wineCellar: boolean;
  amenity: string;
  mapX: number;
  mapY: number;
  coords: string;
  liveTourReady: boolean;
  image: string;
  rooms: AtelierRoom[];
}

export const ATELIER_ADVISOR_IMAGE = "https://lh3.googleusercontent.com/aida/ALJJyrDX9MqVyza1u1qI0w6gqfyVsqQ5LEDqtu1xOOFmj8r-SlOIUdapq3j_hhktJf99G5MPloN6GE-yvQlqX1pgt3oqA6JwLyTw8D87SegN4i6tMC805hozJaSIHmFXqMBK9pIzbkFyRABueicNsbwnczgwS3OtWNtpPJeqAChunzknlQQpEs3BdN8J0fTWJrEi7Kof5pQvidWUPRLWWbo07jpTm1pvufltBxp9_aM4XD4wXzvJvBqAtyMt_Vs";

export const ATELIER_RESIDENCES: AtelierResidence[] = [
  {
    "id": "glass-pavilion",
    "title": "The Glass Pavilion",
    "location": "Beverly Hills, CA",
    "collection": "Modernist Estates",
    "priceUSD": 6850000,
    "sqft": 5800,
    "lot": "0.54 Acres",
    "beds": 5,
    "baths": 6,
    "yearBuilt": 2025,
    "style": "Warm Modernist Glass & Concrete",
    "hoaMonthly": 0,
    "taxMonthly": 6940,
    "lutron": true,
    "wineCellar": true,
    "amenity": "75ft Infinity Pool",
    "mapX": 26,
    "mapY": 42,
    "coords": "34.0901\u00b0 N, 118.4065\u00b0 W",
    "liveTourReady": true,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCdVF-jo6wRnupiTAfnn_ioAINkXgNlDnjBQKLbqh0ciW1HTEjhUamdiSYGAkFxNY9aa-pNtos7BEMuvsrWS91fcCWlxz0SuDfc5qwxxFBrqERHXxTVuSY7QlPJICb0sjhrWh9w0LN-MWeaXCT8DPJ4KJwHo9MVQCDnBOYGtd8NN9snn4zT9bZ30KDrKLfuXz_KlODht74pdU_kZChjO7O-3dokYJJguhSDzLUacv0ay-zEwUw",
    "rooms": [
      {
        "id": "exterior",
        "label": "00 Exterior",
        "dims": "120' \u00d7 85'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrCdVF-jo6wRnupiTAfnn_ioAINkXgNlDnjBQKLbqh0ciW1HTEjhUamdiSYGAkFxNY9aa-pNtos7BEMuvsrWS91fcCWlxz0SuDfc5qwxxFBrqERHXxTVuSY7QlPJICb0sjhrWh9w0LN-MWeaXCT8DPJ4KJwHo9MVQCDnBOYGtd8NN9snn4zT9bZ30KDrKLfuXz_KlODht74pdU_kZChjO7O-3dokYJJguhSDzLUacv0ay-zEwUw",
        "specTitle": "The Glass Pavilion Exterior",
        "specDesc": "Architectural concrete & glass facade \u2022 Curved staircase tower"
      },
      {
        "id": "parlor",
        "label": "01 Parlor & Foyer",
        "dims": "34' \u00d7 26'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrDurb_ro-yfFQxmhmBw4xM_MdifNm8YBz10oOg5w-OECO3ePxB2cq_e-5y5bG2Y4K4jJFvyLK2cnf_MYiIj4xolurr6syZFvRANJJEjGqWLIpHKZlbPf33hYrl-ytl1-LQphzFRKoPYxKu7rmhNSebLRD-S6Zjg5PvV8wUclTcI5dadDn1l9mVt830Yp6wMp6Dh00Ved3Lzr3r5nmd_snmjde-tu9Ii0azyW6MhyxDZQ5ts",
        "specTitle": "Curved Marble Foyer & Parlor",
        "specDesc": "Grand piano salon \u2022 Hand-forged balustrade \u2022 Chandelier atrium"
      },
      {
        "id": "living",
        "label": "02 Grand Living",
        "dims": "32' \u00d7 24'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBLwguJ6_7g9lSexJeFLL9dnA9U5IvHdkpqhTttokulViOkJoGQ6jxYLsSJc4w-J5AA5riZNBwAnpB-J06OVo1CHRNcymVXnIQVVz1bmDlRpKavYl8TrXI9Bwx5q2YjPIcJ-AIXlMwXAsQ5QbrimVUPZ92V759ydNOLR4FE20RIWXjEnnKVqmIqXa2Jjyet_yUMPm7nxIQSy9bTwr27MyMRMA_Jj_AW8UbVRjaLmYMmB5qd",
        "specTitle": "Open-Plan Marble Living Salon",
        "specDesc": "Panoramic sunset glazing \u2022 Custom minimalist seating"
      },
      {
        "id": "kitchen",
        "label": "03 Chef's Kitchen",
        "dims": "24' \u00d7 18'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrByB7S9R1hzP-AFiO4lqMfGxwKxhR3HGp3ldO1LU4PtP2PBfcOonmWx_1gtKwgwbR-n7mIumB-k3bIM_fmiNvrMCQEdmYmhc3WtGzjcdcDZbloHEIQH2tmHhJgfOqDrQ6IC3hb08iscUpX_cajLBpScuiMh5t_C5LC9g7RLjBlbJtpVx6ocH3irM1c67CHB97FlAAuIVAeuAlkpgtujdUdVvwuN8XaOAFyVbQljTqqr77zfDQ",
        "specTitle": "Monolithic Calacatta Kitchen",
        "specDesc": "Rift-cut white oak millwork \u2022 Brushed brass pendant lighting"
      },
      {
        "id": "pool",
        "label": "04 Swimming Pool",
        "dims": "65' \u00d7 20'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBw4p2Dxx4MUZTuTMGV5PnFxWYuwnn63rtw2nYDDJ4utQyzGFf-TDQc1RnYa4NcUsl_3AeN7g8qslvBh_6__cFnoghHZJ9OhIrw5x8Vti9hPnIUcHWM7dsBJhJqh5S-NJKu5m5yBQ8gzdVnJEXWwFreb4ExGxpY4tvUu9O9RLgMbnaxJy0pAHvVzwvEOFhaLmM6yZuU_NlFIciEBQryWnh8Wy-3V0QXo5Ypin0eQQcTDw",
        "specTitle": "Cantilevered Twilight Pool",
        "specDesc": "Zero-edge lap basin \u2022 Travertine sun deck"
      }
    ]
  },
  {
    "id": "villa-solis",
    "title": "Villa Solis Waterfront",
    "location": "Miami Beach, FL",
    "collection": "Waterfront Villas",
    "priceUSD": 8400000,
    "sqft": 7200,
    "lot": "0.62 Acres",
    "beds": 6,
    "baths": 7.5,
    "yearBuilt": 2024,
    "style": "Contemporary Coastal Villa",
    "hoaMonthly": 450,
    "taxMonthly": 8120,
    "lutron": true,
    "wineCellar": true,
    "amenity": "80ft Deep-Water Dock & Pool",
    "mapX": 74,
    "mapY": 64,
    "coords": "25.8103\u00b0 N, 80.1304\u00b0 W",
    "liveTourReady": true,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBxcIyLeYsO0Pi7zD8VgaEkeLsbGIWh4xO_YO-PFqa5Iq6h_X5PqwA32rojZAu30KGHzur4iW-3er4MXK1ERlnRLHqwW8adtGLxUvvMXXVyopNX6YWnN8iMNj7ow3Wx5Q2HahuSEOWJO7lnhColB4tkAjztwUcMO88UGSLPmB8M0EHT6dart3Y1-Fg11GUUBbxxOh2FKK9PcEXMwiy3Uykl1iRTFUOfF2bicK0aUpEYStAkO_8",
    "rooms": [
      {
        "id": "exterior",
        "label": "00 Exterior",
        "dims": "140' \u00d7 90'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBxcIyLeYsO0Pi7zD8VgaEkeLsbGIWh4xO_YO-PFqa5Iq6h_X5PqwA32rojZAu30KGHzur4iW-3er4MXK1ERlnRLHqwW8adtGLxUvvMXXVyopNX6YWnN8iMNj7ow3Wx5Q2HahuSEOWJO7lnhColB4tkAjztwUcMO88UGSLPmB8M0EHT6dart3Y1-Fg11GUUBbxxOh2FKK9PcEXMwiy3Uykl1iRTFUOfF2bicK0aUpEYStAkO_8",
        "specTitle": "Villa Solis Architectural Facade",
        "specDesc": "Three-level white stucco & glass elevation \u2022 Illuminated entry"
      },
      {
        "id": "parlor",
        "label": "01 Lakefront Parlor",
        "dims": "36' \u00d7 26'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrChabbZ2pgNl0HttUXT2nPqb0hfc4Fc7J39RnnU54QgoGCOxnTyPbOUiacq6iDi6iZwShDtSfLQ6StmLpvXq19XY_4XK9oiiFlP0wYEPPQNxb1RlZfKcPf5g3vpq4Acu3Re0OfEvgXgYePj_TP8SZDnRhGbc9WnKD_CNlApptdB5nuM2wMJX2Uke3v0UDwmLFG1NwGXaE-hv0VcujR1gT1voxlwR6Mke6nO0vEtHHHfMiFF",
        "specTitle": "Arched Waterfront Salon",
        "specDesc": "Custom linen banquettes \u2022 Direct deep-water bay sightline"
      },
      {
        "id": "living",
        "label": "02 Grand Living",
        "dims": "34' \u00d7 24'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBv0RfjU1n-udPZlMTHZghnUF8djwuKjlb53L5s3FtsEMou08m9uNwwncPdmLsouIt2PMfbo8R2wNUtPLWNUl-pvnQkScTMrdo0P5sIR86czuh8vSF0QD2kMetdV69ZA644dp4NkY1HWLbJ-Vyvt60Afzdvx1uwWCJxemn8N3Beth9gGtuumk8YBOtt-nEK5DlNQidKOO7arqXLDUVfBvgTMvsMtJmxJqyRwka0j4zfgx74",
        "specTitle": "Mediterranean Travertine Living",
        "specDesc": "White oak beamed ceiling \u2022 Floor-to-ceiling ocean view"
      },
      {
        "id": "kitchen",
        "label": "03 Chef's Kitchen",
        "dims": "26' \u00d7 18'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrCswzGieHINaA8QxfH9jvO-Q6OO-jyaqYk8IkGY5KEcqAnpWinC_gdqB9eVoJELp4kde3C_H0KW2vK0dNaPsdVZ3SOkf8futU8TCDxgRWzkqGPGatBRlkCjem6pH4KXJCupmhnNbxDv6tLIO9OTpfxcfYp5zCR8dJ3vTZGVL2DKzaITn82EQ0JwbVTtVNn2zVqJBMCpV-j0TFeVc6EKaLUWO_Dm2yWi-HFFFFXq5jLHuLyI",
        "specTitle": "Book-Matched Quartzite Kitchen",
        "specDesc": "Sub-Zero integrated wine columns \u2022 Brushed brass hardware"
      },
      {
        "id": "pool",
        "label": "04 Swimming Pool",
        "dims": "75' \u00d7 22'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrCaLyPPSdEBt4gFogipo_KWHen5btEuxCk2o8qDf1E6xIypfGS-iNEdXtKzT_FZUxAwhzNkCBPyu4PCFCRoGBqcuRLJnZovfEKPUVNvp1pkSz2fvMqg9xaNWEZs0NyiuFVGqmLAqItKNsbme_VyYiHHoLMq9tvolcS9BEEPFiJMDiNIKDHwrnsDGX3xrTdpH4RqbKUwjgbdbLc28mghapjTBK0Lp9AHzQFC2f4GVYZx",
        "specTitle": "Bayfront Infinity Pool & Dock",
        "specDesc": "80ft deep-water yacht frontage \u2022 Travertine sun deck"
      }
    ]
  },
  {
    "id": "skyline-penthouse",
    "title": "Skyline Penthouse 42B",
    "location": "Tribeca, New York",
    "collection": "Sky Penthouses",
    "priceUSD": 5950000,
    "sqft": 3450,
    "lot": "1,200 sq ft Terrace",
    "beds": 3,
    "baths": 3.5,
    "yearBuilt": 2023,
    "style": "Industrial Sky Loft Penthouse",
    "hoaMonthly": 4280,
    "taxMonthly": 5610,
    "lutron": true,
    "wineCellar": false,
    "amenity": "Private Roof Plunge Spa",
    "mapX": 80,
    "mapY": 28,
    "coords": "40.7195\u00b0 N, 74.0089\u00b0 W",
    "liveTourReady": true,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAlDeSP91t5QkQAKK42Xh2YC4vrSSp6Fwgyvfn4JC-ySEyGgggS0ZuRg6zC-iRV6-f3UUNFKmnF6D65oOJReSKtldb0QelNbfZiFM1hue_lC3_3qsAo6cQrBjSe53vCVCeM_UZL2n_9dpUXq3Vd9Ey5Vu-mSBEgZiBp9xZaHvsZZ_O-jKJGWAXpneDmtZDMn5uPJ5k7P9scG6TaEOQJ8eiPryy6S0PgW-1t-UAavDa70QSatjQ",
    "rooms": [
      {
        "id": "exterior",
        "label": "00 Exterior",
        "dims": "90' \u00d7 45'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrAlDeSP91t5QkQAKK42Xh2YC4vrSSp6Fwgyvfn4JC-ySEyGgggS0ZuRg6zC-iRV6-f3UUNFKmnF6D65oOJReSKtldb0QelNbfZiFM1hue_lC3_3qsAo6cQrBjSe53vCVCeM_UZL2n_9dpUXq3Vd9Ey5Vu-mSBEgZiBp9xZaHvsZZ_O-jKJGWAXpneDmtZDMn5uPJ5k7P9scG6TaEOQJ8eiPryy6S0PgW-1t-UAavDa70QSatjQ",
        "specTitle": "Penthouse Tower Crown",
        "specDesc": "Full-floor limestone & glass facade \u2022 Private upper terrace"
      },
      {
        "id": "parlor",
        "label": "01 Sky Parlor",
        "dims": "38' \u00d7 28'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrC-354UjDaJU6J5YFbkCoM-Un0rR1lUIHvmlo77BXUeVYk833nbFYe9zhApBfCy4ddbsoodQURgkkQQ8YNxq-uVdFbrzQfZ0IHq2jJNwz-2G_L1zPgsCvT1R7OigrUaORIs9aAwoX5azwsIdzr1T7QtebEMsj1DslRt4_dZYrnaq-MoY_XgQm9mO0U7Ghvxy5co3lC8vzjd0EInI7v8pbAUvEJRhRVzFP7SYAQlaJVsuDH-",
        "specTitle": "Tribeca Sky Parlor",
        "specDesc": "Corner skyline glazing \u2022 Travertine feature wall"
      },
      {
        "id": "living",
        "label": "02 Sky Living Salon",
        "dims": "32' \u00d7 24'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrD3ru8QcSu51KV8PWlducdGfaAOR4_FPfYseWWtFoIyEYYPXpMvS-hWscoEtzutAaQbAtzAtSXC0ZRoahiIMxwLdGOYa2WpjzdeAbQo7zFDdUx7XJbrvdMzgn3GMW98FKxgrLI6QqH0us5HDawKB50PRkua1JmzguV_mxEoPo8izSvp5eT0CpZGXzfF5QP-1DNr1lxtHNAaNbYSg5v7Nqe7flqH_kWCDtd-S0kW429v1e0s",
        "specTitle": "Manhattan Panorama Living",
        "specDesc": "Fluted travertine hearth \u2022 Custom boucl\u00e9 seating"
      },
      {
        "id": "kitchen",
        "label": "03 Chef's Kitchen",
        "dims": "22' \u00d7 16'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrB1n3koxx0nRl3_ZecvH-XJ8MY7r3eO62IIflQIhmhwMPr5WuvrBtEvq6UlZNAdNdK6F_Igy3lCI12kIBngZUkz0izU7YNHdEPzOI_j8BvcDg0-AtA2uGq7xbi6Vida51sljFY1UMMfv6P0K7x564cYgiiStGWWudBHs-zK-eD64BEsptzsqsO3Ntq4NrOn7Lvk41RLrSGMejdAMkvH0P3jnqDHD2njGnL_AZjtk1w6cizI",
        "specTitle": "Smoked Oak Gallery Kitchen",
        "specDesc": "Brass-inlaid millwork \u2022 Travertine waterfall island"
      },
      {
        "id": "pool",
        "label": "04 Rooftop Pool",
        "dims": "48' \u00d7 14'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrAbgSZb-WWijrqiKka17BoVZGimhzkKsaXV1ci1AklF1YDTAu_YXaOqdAFDv7KWv2b7tSlFb6LwVm7HnMMx84YrXQ3jcIEisS0oRuQuFv-JYCVWmk42v9Qs_Oj343stf5RDWgalY59kSG2KMhym4fZTjRj9M0wpdjFLLuxNtv9MrNxdvW-uobc3LRrQZVh7xyEAr_4sYnYUUvc-IYQzjsBpRrya-mqWsjZj_yNqzijUww",
        "specTitle": "Rooftop Infinity Lap Pool",
        "specDesc": "Twilight skyline views \u2022 Heated stone surround"
      }
    ]
  },
  {
    "id": "casa-travertino",
    "title": "Casa Travertino",
    "location": "Santa Barbara, CA",
    "collection": "Modernist Estates",
    "priceUSD": 7250000,
    "sqft": 6150,
    "lot": "1.10 Acres",
    "beds": 5,
    "baths": 5.5,
    "yearBuilt": 2024,
    "style": "Honed Travertine Courtyard Villa",
    "hoaMonthly": 0,
    "taxMonthly": 7280,
    "lutron": true,
    "wineCellar": true,
    "amenity": "Olive Grove & Lap Basin",
    "mapX": 18,
    "mapY": 52,
    "coords": "34.4367\u00b0 N, 119.6321\u00b0 W",
    "liveTourReady": true,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrB4xg9hYubQOiLq92MY1yxyJuzoswqhSiBWCIwXd3u0pM6cFPjWzGKu37KD7XxPDaOWT6-q03aTpQePbTV9IakjiuCk6ZMj-wm_RvDDm7Z--ZCrYnjp4uWqs92UynQkb7bgeSu4il9bsl8asS7vu2MUod2M8A2NgAhyvfdA_CJRbgSjctoYhDl9Ysm7ZKueunIiVSKRVGMxy7GeScrKPMcOiSvsyJ_540JHSYozjqOhoXhXy2Q",
    "rooms": [
      {
        "id": "exterior",
        "label": "00 Exterior",
        "dims": "110' \u00d7 75'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrB4xg9hYubQOiLq92MY1yxyJuzoswqhSiBWCIwXd3u0pM6cFPjWzGKu37KD7XxPDaOWT6-q03aTpQePbTV9IakjiuCk6ZMj-wm_RvDDm7Z--ZCrYnjp4uWqs92UynQkb7bgeSu4il9bsl8asS7vu2MUod2M8A2NgAhyvfdA_CJRbgSjctoYhDl9Ysm7ZKueunIiVSKRVGMxy7GeScrKPMcOiSvsyJ_540JHSYozjqOhoXhXy2Q",
        "specTitle": "Casa Travertino Exterior",
        "specDesc": "Dark stone & cedar architectural elevation \u2022 Illuminated steps"
      },
      {
        "id": "parlor",
        "label": "01 Bright Foyer Parlor",
        "dims": "30' \u00d7 22'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBqgI8XPuMgZiW-wz0oTr1LD5FesCbD5m_8uz2r5RcvkNUJwUs8B6qzGWqM9fCCHSmGJu8djfG-NkWJuXzZHPEjzVCGmFanrKZBpzzhp_lj-c5eEt4whk7H5p5LNPsfjCHeuwHuzpPiycaMLHtaNb8iRTuhIFBWsNGJ3YMrn6pzawxjhFOAXh_ebRRhDpd9Nogc7FadMk08hDMW1-JnFN8v13H_47ZQ2Xnz823tVewhD_HM",
        "specTitle": "Two-Story Modernist Parlor",
        "specDesc": "Sculptural staircase \u2022 Natural daylight atrium"
      },
      {
        "id": "living",
        "label": "02 Grand Living",
        "dims": "30' \u00d7 24'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBaQVxo6toypcAw9D-bDN6TidA0RhKNukxeSDWjmw0tDoRu4VVfS8mAYZEBVKkH98AbLhlql0JYAC2nVKjZrmpFFgetvX2Q_jJtAUWKZGj3UNcQ35PQRizFf4t-b0mFE_OuSbSwQMafl8dTGJ4bZ6kEETph5QMbQGe2FfGZgwedU_axJqDum6hAQkCCJ9PlES8MjJ3mvLqneOMEaY1EfN1icbhkpb7yuTEnVeHv21J6NKM",
        "specTitle": "Cedar-Soffit Great Room",
        "specDesc": "Floor-to-ceiling pocket doors \u2022 Limestone hearth"
      },
      {
        "id": "kitchen",
        "label": "03 Chef's Kitchen",
        "dims": "24' \u00d7 18'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrDVnWyi6mway5EgP0YOrJUs8kudm51RjE-vo-W5vv49Fia3gwBr4VabfUhwtvkjHUPLewAQDnvaXhOMIv_aFRTS-M1A0Sr4UtWKDryzGjLlweIunbRDBwkyJ6VGp9af_sNGq6YR_RVAiiPhCSQCXqbNZoY4iRQeZM5ESTmVZMSAGpN3vpsWMMTZzjTEa2OL3sFvnwL9BdNOWRIpDMz-wANOD1sRParV3BeLmB01D2PtLEOX",
        "specTitle": "Limestone & White Oak Kitchen",
        "specDesc": "Walk-in prep pantry \u2022 Brass fixtures"
      },
      {
        "id": "pool",
        "label": "04 Courtyard Pool",
        "dims": "55' \u00d7 18'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBuJv8qqQbub1p1t62TjvK0nb3WjAwtCRfXjHAspb5dNX_rKEEusf4k0j_Dntk0qpfCxMdPGaF0fiVRfjznQoyPVprFog5XGiKtSH0uY_GGxy3msDSq-iyW49wGx0-VZV-xf_I1-EO34I0TL5jvctZSEqitYj3xdrtemu_YkBMn74NbUuN-Lfvo6C9snIWM17jChiiQ7D78c_coZRsXwkDrqXbtQqcEwGsTu1vDKMotmA",
        "specTitle": "Travertine Courtyard Pool",
        "specDesc": "Shaded heritage oak canopy \u2022 Outdoor dining pavilion"
      }
    ]
  },
  {
    "id": "cliffside-timber",
    "title": "Cliffside Timber Retreat",
    "location": "Big Sur, CA",
    "collection": "Architectural Land",
    "priceUSD": 9600000,
    "sqft": 4850,
    "lot": "4.80 Acres",
    "beds": 4,
    "baths": 4.5,
    "yearBuilt": 2025,
    "style": "Cantilevered Cedar & Board-Formed Concrete",
    "hoaMonthly": 0,
    "taxMonthly": 9150,
    "lutron": true,
    "wineCellar": true,
    "amenity": "Pacific Overlook Thermal Spa",
    "mapX": 15,
    "mapY": 32,
    "coords": "36.2704\u00b0 N, 121.8081\u00b0 W",
    "liveTourReady": true,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCJ8tra76H7ruUcb2EdEWYKccGlRN2QyRmj7PIoRjSFplfQAEcrvQA4A3BFX-zba5mVXrnbLkvXV_yAQAUD_cP5dtl0Ccl1eEKlYz0kPIxW8-77piW5EvpVqgDXfkLLMVW7w7AG81T1DBFYuFrk2ZFC5l45FnPS44iPPQZd8LjEKgwKQUl3wEfzV-U4-u6UR5AfcKrEPIDppmtkON_CxYVs-iUf1dy6SoXHsaA_9Kw8yi5-G60",
    "rooms": [
      {
        "id": "exterior",
        "label": "00 Exterior",
        "dims": "130' \u00d7 80'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrCJ8tra76H7ruUcb2EdEWYKccGlRN2QyRmj7PIoRjSFplfQAEcrvQA4A3BFX-zba5mVXrnbLkvXV_yAQAUD_cP5dtl0Ccl1eEKlYz0kPIxW8-77piW5EvpVqgDXfkLLMVW7w7AG81T1DBFYuFrk2ZFC5l45FnPS44iPPQZd8LjEKgwKQUl3wEfzV-U4-u6UR5AfcKrEPIDppmtkON_CxYVs-iUf1dy6SoXHsaA_9Kw8yi5-G60",
        "specTitle": "Coastal Bluff Exterior",
        "specDesc": "Charred cedar & board-formed concrete \u2022 Pacific horizon deck"
      },
      {
        "id": "parlor",
        "label": "01 Atrium Parlor",
        "dims": "30' \u00d7 22'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrD6xMdavxZcCQQg0g-cp7m71t-P_uElktroC9ydqRLRk4HXljTQy6Wl6ZV2ZL7XrXZkMr-OC_dPz-3eCM1wra9yT4hXRIgqY8L0dyOpUpX1aGFtjgHNC5Zk3a3e6oe6PfU91G6SN_OxvfmJdoIdqGfpnbE448y0YRwvr09NMWq_Kgdrb3vVOOz5a_TMyUvqffjxModWu3FASOsJ_YgAnaiKBp-ujoEcwaCHJX--QSybdVkB",
        "specTitle": "Double-Height Grand Parlor",
        "specDesc": "Chandelier atrium \u2022 Sculptural mezzanine gallery"
      },
      {
        "id": "living",
        "label": "02 Ocean Living Room",
        "dims": "32' \u00d7 24'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrARREyw32aqsXfHXAcSeODiB9svIOU5zS5QzZZ0q1k215e1PcmZL6LOuiioflvwn5Sme1WabWDSRYoW-mIRtlMNMw0jKZo5d7yWCIS7Wwb7wH9Ts5dwlXH_Ei503PqblYgPQvQHxVV-Wx2AFzvrG7tTFrur7UbRnoPTFnSqgoXxGbkqi2DWaqZ63MO8jL1Kwk4LTsAsRUzqNJxOEm8QkM_tqFsTuJbDlmbFFx_tBQ0JFqkK",
        "specTitle": "Pacific Horizon Salon",
        "specDesc": "Cantilevered steel frame \u2022 Coastal stone hearth"
      },
      {
        "id": "kitchen",
        "label": "03 Chef's Kitchen",
        "dims": "22' \u00d7 18'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrAoo_g6JbjztiD4q71aIGhdzmNiUzJV3G7CUrh5mZZ_X7eawXdY1eoo7DloYwE5s3P7Wa8hcQajaHAXbbRUK-6CLXUcMFccf-7t391j_bObf-EXvGyf-xEQlBkR0NqZfSdpdvJFeUhUFX5WIGgn4MoVUmOp82pZ7mrQ69WpgQaBHSGAIawNXkh1gynMQATsFoCy7M3sQ2qLc34BXUQ50Ys2G45MJvWJOpzZZEM4ijENJsqx",
        "specTitle": "Coastal Cedar & Soapstone Kitchen",
        "specDesc": "Custom oak cabinetry \u2022 Ocean-facing island"
      },
      {
        "id": "pool",
        "label": "04 Cliffside Pool",
        "dims": "52' \u00d7 16'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrCqTBt-IiQhe2qOkIn0bkJREJxxck4_YCJo5_GSmjCPArF_iGA9xa2EKb09lbcx9NWV0p78iJh4R812hLtFvlbzkh5SMtrFFc9jqYmIVqRby34TfSIrd11H_b66ZehOFe1xtG7mb4IkYrDHA5tsdtgDi1XGrF5L1wCeCRAx4NMjbyBZhKFunEUB8M3eJk6lqIVvqrTLxKcBV70PkKnSPAF1w5mZG3iiBgJZBJZnFptRFg",
        "specTitle": "Cantilevered Coastal Pool",
        "specDesc": "Timber & concrete terrace \u2022 Ocean breeze lounge"
      }
    ]
  },
  {
    "id": "courtyard-residence",
    "title": "The Courtyard Residence",
    "location": "Aspen, CO",
    "collection": "Waterfront Villas",
    "priceUSD": 11200000,
    "sqft": 6900,
    "lot": "0.88 Acres",
    "beds": 6,
    "baths": 6.5,
    "yearBuilt": 2025,
    "style": "Alpine Limestone & Bronze Pavilion",
    "hoaMonthly": 620,
    "taxMonthly": 8940,
    "lutron": true,
    "wineCellar": true,
    "amenity": "Heated Reflection Pool & Ski Room",
    "mapX": 44,
    "mapY": 36,
    "coords": "39.1911\u00b0 N, 106.8175\u00b0 W",
    "liveTourReady": true,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCA1J6EJhFTEUL8kHHtb4t884cYl2LExgkkuaAYgP0T4otlWbnH9CHf_VMS7OEGZ2fcvlua-Kh0gt4ZiDINaBt8-T433-5O8SMlIPpnBsGUT9p0w-fcfZ2XBQg_05c_U3TqtUNN7gcZUEjUd6PsWTzC9ZudKOEvI3oAPShUJFeOlsQL59NFuvRkXLQamYq0owy1PuDHtZq67lj0aqZUiyHntmvOvPaHdzgTXiIhnUbZzQjCbBY",
    "rooms": [
      {
        "id": "exterior",
        "label": "00 Exterior",
        "dims": "115' \u00d7 70'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrCA1J6EJhFTEUL8kHHtb4t884cYl2LExgkkuaAYgP0T4otlWbnH9CHf_VMS7OEGZ2fcvlua-Kh0gt4ZiDINaBt8-T433-5O8SMlIPpnBsGUT9p0w-fcfZ2XBQg_05c_U3TqtUNN7gcZUEjUd6PsWTzC9ZudKOEvI3oAPShUJFeOlsQL59NFuvRkXLQamYq0owy1PuDHtZq67lj0aqZUiyHntmvOvPaHdzgTXiIhnUbZzQjCbBY",
        "specTitle": "Courtyard Residence Exterior",
        "specDesc": "Black steel & stone facade \u2022 Illuminated travertine walkway"
      },
      {
        "id": "parlor",
        "label": "01 Entry Parlor",
        "dims": "28' \u00d7 22'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrDT_vQKTZHfsaXm9Dq5GtaxnXWMPh7sSgw0N2T2QXIfKoinXYfXLMYyA_Sd8ivvO98_fc_j3uXvXER9__P-pgj5846Tzom765xx7X7X_MiRlEMqLVtjDCiDpPvhpeY7Av6nXBRsTcTfzrLzwcB8C6iMzcvmakL2ZmJsPr0F9ISQbkxV3v_gDqTnnwwObtLFNKvgjrvO9Lmmksz2_wjz1P70KAZWQq93FkdgNaP7qPA6pYbJ",
        "specTitle": "Marble Gallery Parlor",
        "specDesc": "Brass-trimmed paneling \u2022 Classic sculptural console"
      },
      {
        "id": "living",
        "label": "02 Great Room",
        "dims": "30' \u00d7 24'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrBB0drc6x7ikn-lcIEpFAeqdDIWMgbyDyGW8mmIXKyDMHuCDnEwEYizMhIQw2YyLccr9xShwyuVJW7jMyAIMnyhXMq1SXJo5nkUTCuuQ6lq2VoZKwDVfW3Um-CRvQ4P_N5i4DkQD3GJ1YV3sxEiUbGPFLaUt5vQ0dz2hC7VMLp2xy93izj10rLXtCDsss5fCaM61hb2kuuD7cUEauAco-DfYt_8pIZRsby49Q6kEGpcO7mS",
        "specTitle": "Rammed-Earth Living Salon",
        "specDesc": "Pocket glass walls \u2022 Travertine fireplace"
      },
      {
        "id": "kitchen",
        "label": "03 Chef's Kitchen",
        "dims": "22' \u00d7 18'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrDlX_e_aslX6Oa112xS1iZQD8Io_8ljRaiWxCwxanEQjwoFVUGn1vYspFb_Eu2p48XPiRsuI_i9sm27e0PqlDB7go-BRM5WG9ZTTAv8AwOeNAv7eaErvnGoeg6e9lRaTE4gsKAPxf7KbwtNKwnVZ8UX1ANva5KvH26Hv35lKHLKy599Mcfl_hgNPwh2eT3yiiUoa_EY_QDWVz6Nmrmf0vEc9lbBxYhLwwZyTGwRZ-UgiVCs",
        "specTitle": "Desert Modernist Kitchen",
        "specDesc": "Honed travertine waterfall island \u2022 Walnut millwork"
      },
      {
        "id": "pool",
        "label": "04 Courtyard Pool",
        "dims": "36' \u00d7 16'",
        "img": "https://lh3.googleusercontent.com/aida/ALJJyrCUwIao__gkWI_omCBD92lSw0nak3e1luYNVxPnyfxU5jV2TTj99C6z0AO0e7eKTrkdH76i99zGpMlPWKwdpl0f9XPgNNhs0ur_S0jgeX7yNfVoJ7GP5rjG7fmn8cn65dmOs3VInmoM-ZwuDhYGJEbkT04a63dTAwmxVFXDgFHCgodi4bELhS_IjqU_N8sfoHopp6j9mqbC2z6oUzcNxm2j2LOccmHgb4aZ9XLlH5rF",
        "specTitle": "Sunken Fire & Plunge Pool",
        "specDesc": "Desert courtyard terrace \u2022 Custom stone seating"
      }
    ]
  }
];
