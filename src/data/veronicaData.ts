export type VeronicaCategory = 'All' | 'Kitchen' | 'Workspace' | 'Home' | 'Carry';

export interface VeronicaProduct {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<VeronicaCategory, 'All'>;
  price: number;
  rating: number;
  reviews: number;
  badge: string | null;
  image: string;
  description: string;
  dimensions: string;
  material: string;
  finishes: string[];
  gallery: Array<{ src: string; alt: string }>;
}

export const VERONICA_HERO_IMAGE = "https://lh3.googleusercontent.com/aida/ALJJyrBW2ToTb3gt6UCmn9C9CMfexrWY_pdhvvY1hGXogJMmjnJM7_iYxMIt62bI9Bps_82CkeWXLltlgbKn4Jf_N4UDRbe9fN5ApzTkBlve-B9vo3nvJPrgY6M3T3_iHJx1sWAqUTqEE-LjeJrTe_prqSS0hOcz9H_S16Hw1unQYUo0idcCsErbunz0xD1MYVq6ilL8XRcBsdARCUi7WkIHMJkDdT_XZ3YzpQYCnJS-6vnN8NYP5A-1eZzfmbMOwqI";

export const VERONICA_PRODUCTS: VeronicaProduct[] = [
  {
    "id": "pour-over",
    "title": "Stoneware Pour-Over Set",
    "subtitle": "Matte slate ceramic \u2022 600ml",
    "category": "Kitchen",
    "price": 48.0,
    "rating": 4.9,
    "reviews": 128,
    "badge": "Bestseller",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDsADDVhvjhel8jGgQ3APo95uNejbAEjs4Xvo8K-nJQ2PGq-uMX8orM7EmL70CKG16Y-EFbJFGECrmoH4OFcogiLAYXJcUd8iv7p_iMi_Z8epsb88WsyOTDZt3rIKMHvI0rpN2KItIANeUMXXJgRGfmjU_xKWdXw6jAUCJuEwcxmyWMbCvw1hC_T-c0StA0f0KDoycgP1tMAejE5ZzB8-EGWbNxSTMVJymDsxLKiAVH1Yq78EfQthg",
    "description": "Hand-finished stoneware dripper and carafe engineered for even thermal retention and clean morning brews.",
    "dimensions": "14.5 \u00d7 12 \u00d7 21 cm",
    "material": "Kiln-fired matte stoneware & walnut collar",
    "finishes": [
      "Matte Slate",
      "Warm Sand",
      "Obsidian"
    ],
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrDsADDVhvjhel8jGgQ3APo95uNejbAEjs4Xvo8K-nJQ2PGq-uMX8orM7EmL70CKG16Y-EFbJFGECrmoH4OFcogiLAYXJcUd8iv7p_iMi_Z8epsb88WsyOTDZt3rIKMHvI0rpN2KItIANeUMXXJgRGfmjU_xKWdXw6jAUCJuEwcxmyWMbCvw1hC_T-c0StA0f0KDoycgP1tMAejE5ZzB8-EGWbNxSTMVJymDsxLKiAVH1Yq78EfQthg",
        "alt": "Stoneware Pour-Over Set in Matte Slate"
      },
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrD10X_GEkQN4k0UmeiAgTBogB8OsGFIpZ91F5mEv0lH7IRBKz19_g2VkdoYDJOV5KHJjUMMkrRo_1FKI6PeIKeXXCFYgyL8dVy6D7VuPIve2Tq5dsj8BYPxVPFNY_dQCcdkAV0eKpUxV6fSXaUW_XM4Vh4YeHmBDclX3aT97PjHlj2_zxjXb2o9LmOBg8RIWBHz2UNeDR4X7i95lex2Soo0L-p5R7gTgdqI-1jnKt60kO2CHUcHVFZkdvdX4lNaNNs",
        "alt": "Fluted ceramic interior"
      },
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrBcByqgbpbKwsrvb69mUDGYC-gHShA_kjlldnCL_GySfIva3xAoz-hX8vANSCdNEaZTfTklwhet8GGP1sgnCK9cLNUaegGEBBUcwiRorDIDsfW0UVlj0e3L5hafh3nvSSK7kDWh6ifK1ZksY9WcXZoDxzP7pWyj1xl3drY5T9O8n8oAJPqmo1eQvxVLOooEzbvUAY75rq12EKT0fBkirjgWNq5sErT2SG4KxJ_1Vn9LOKr3Ku8bzfrV2hUtxAPHmPYo5es",
        "alt": "In-use kitchen scene"
      }
    ]
  },
  {
    "id": "desk-lamp",
    "title": "Halo Cordless Desk Lamp",
    "subtitle": "Anodized aluminum \u2022 3-step dim",
    "category": "Workspace",
    "price": 68.0,
    "rating": 4.8,
    "reviews": 94,
    "badge": "Top Rated",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrB7gOtERtkG2TV5hlu_41qYEkXrnIZoA__eQdFpJ2e7uZa18TIfcjMx3ba_99z6_gTK74SG9-cCH_fvCBoOCkjMJYed5d997OQ2TRN31GfV-IeNaq8O6V26PdtZcy2VtB9cAAOBxhk1U47UqQUo5xelvRHSvu6Pjaej30ihcQVm_Z1JzUm7YD0fDIOXHAv2pZJ5POHLF3G4oBbA-xsD-wr3nkLOJYDRPjiDKfbDRb_jw1dGADHNxeGg",
    "description": "Rechargeable warm-glow lamp with 36 hours of battery life and touch dimming for desks or bedside tables.",
    "dimensions": "13 \u00d7 13 \u00d7 34 cm",
    "material": "Anodized aluminum & warm-diffuser dome",
    "finishes": [
      "Anodized Slate",
      "Brushed Brass",
      "Chalk White"
    ],
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrB7gOtERtkG2TV5hlu_41qYEkXrnIZoA__eQdFpJ2e7uZa18TIfcjMx3ba_99z6_gTK74SG9-cCH_fvCBoOCkjMJYed5d997OQ2TRN31GfV-IeNaq8O6V26PdtZcy2VtB9cAAOBxhk1U47UqQUo5xelvRHSvu6Pjaej30ihcQVm_Z1JzUm7YD0fDIOXHAv2pZJ5POHLF3G4oBbA-xsD-wr3nkLOJYDRPjiDKfbDRb_jw1dGADHNxeGg",
        "alt": "Halo Cordless Desk Lamp"
      }
    ]
  },
  {
    "id": "canvas-tote",
    "title": "Waxed Canvas Everyday Tote",
    "subtitle": "18oz charcoal canvas \u2022 16\" laptop",
    "category": "Carry",
    "price": 54.0,
    "rating": 4.9,
    "reviews": 210,
    "badge": "Daily Essential",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDHrwvqUXS-2Uxg9od7yz48U-VNrqLWGTLrlkQ_pPJmReEctO2hnxxyIIOqF77gJgiK3K62-LBKhpMOyjrEakBvZaqubMcnXftnO4NY3l4Uv8jgyzxsm2muz33q3sSd3SGISMtm1pNe84ps91b3-JaWfcpunR5GCu180Zux5PLN64A0JRZnXt2LB2UAKFxPI5T0StdpGtIATWaA0axDrmQCr_loypcBCcNEzg5AvHmQwcYOze9bzM_dF5k",
    "description": "Water-resistant waxed cotton tote with full-grain leather handles, interior bottle sleeve, and zip pocket.",
    "dimensions": "42 \u00d7 36 \u00d7 14 cm",
    "material": "18oz dry-waxed cotton & saddle leather",
    "finishes": [
      "Charcoal Wax",
      "Field Olive",
      "Deep Indigo"
    ],
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrDHrwvqUXS-2Uxg9od7yz48U-VNrqLWGTLrlkQ_pPJmReEctO2hnxxyIIOqF77gJgiK3K62-LBKhpMOyjrEakBvZaqubMcnXftnO4NY3l4Uv8jgyzxsm2muz33q3sSd3SGISMtm1pNe84ps91b3-JaWfcpunR5GCu180Zux5PLN64A0JRZnXt2LB2UAKFxPI5T0StdpGtIATWaA0axDrmQCr_loypcBCcNEzg5AvHmQwcYOze9bzM_dF5k",
        "alt": "Waxed Canvas Everyday Tote"
      }
    ]
  },
  {
    "id": "ceramic-mug",
    "title": "Speckled Stoneware Mug Pair",
    "subtitle": "Terracotta & slate \u2022 Set of 2",
    "category": "Kitchen",
    "price": 34.0,
    "rating": 4.7,
    "reviews": 76,
    "badge": null,
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDCF37FojmI57DbxvdEeNlMmj_7vZ4Ovj1lP7VEX7CZBX1efkcGz3XPGE05y6UwQs8_nn7zeKVK8I1dLcYdvYixRNmxYbuT80taU1TRuD9T5P6skKu9AeRgxFnU1pDtWNHffcTLoy4HbZrHJG3hx9CECaDM7S3o4Zq-JFRfAuu535-6ABAOqXb6cTb7t6Chzr3obgXGMS8W5IqEv8MahIR0kvrJxF2e3Tr0h_S6J3X-1CC23usr2FB4XNA",
    "description": "Dishwasher-safe 12oz mugs with wide ergonomic handles and a tactile raw-clay foot.",
    "dimensions": "9 \u00d7 9 \u00d7 10.5 cm (12oz)",
    "material": "Speckled stoneware with raw-clay foot",
    "finishes": [
      "Terracotta & Slate",
      "All Slate",
      "Oatmeal"
    ],
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrDCF37FojmI57DbxvdEeNlMmj_7vZ4Ovj1lP7VEX7CZBX1efkcGz3XPGE05y6UwQs8_nn7zeKVK8I1dLcYdvYixRNmxYbuT80taU1TRuD9T5P6skKu9AeRgxFnU1pDtWNHffcTLoy4HbZrHJG3hx9CECaDM7S3o4Zq-JFRfAuu535-6ABAOqXb6cTb7t6Chzr3obgXGMS8W5IqEv8MahIR0kvrJxF2e3Tr0h_S6J3X-1CC23usr2FB4XNA",
        "alt": "Speckled Stoneware Mug Pair"
      }
    ]
  },
  {
    "id": "linen-throw",
    "title": "Belgian Waffle Linen Throw",
    "subtitle": "100% washed flax \u2022 50\" x 70\"",
    "category": "Home",
    "price": 78.0,
    "rating": 4.9,
    "reviews": 63,
    "badge": "Cozy Pick",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBuiAl96bLzFp6su-S0zvUqNHETgjL_X49QA86iJMDvXL8Kd-zsP5FBlGzmrvHyk4RveBoeaauoGuve45EVtSA2JonOiuKQhuCmXEkwaxfGQi-xFP0bnltiNjyeOfzeZF6kGEeTILZGLOgXszRtaRV3yqwkPJtpguyLN2F86yAMx5HHBa-EXBdZoG2F_SXSj2apcgtaTxZ0lgvtDpGO6Bw3yiNCLgcB0Km3njUQOtpj71c6p0YlvxyKRHw",
    "description": "Breathable, pre-washed European flax throw with deep honeycomb texture that softens with every wash.",
    "dimensions": "127 \u00d7 178 cm (50\" \u00d7 70\")",
    "material": "100% OEKO-TEX washed Belgian flax",
    "finishes": [
      "Dusk Indigo",
      "Warm Oat",
      "Clay Coral"
    ],
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrBuiAl96bLzFp6su-S0zvUqNHETgjL_X49QA86iJMDvXL8Kd-zsP5FBlGzmrvHyk4RveBoeaauoGuve45EVtSA2JonOiuKQhuCmXEkwaxfGQi-xFP0bnltiNjyeOfzeZF6kGEeTILZGLOgXszRtaRV3yqwkPJtpguyLN2F86yAMx5HHBa-EXBdZoG2F_SXSj2apcgtaTxZ0lgvtDpGO6Bw3yiNCLgcB0Km3njUQOtpj71c6p0YlvxyKRHw",
        "alt": "Belgian Waffle Linen Throw"
      }
    ]
  },
  {
    "id": "wireless-speaker",
    "title": "Tactile Knit Wireless Speaker",
    "subtitle": "360\u00b0 warm audio \u2022 USB-C",
    "category": "Workspace",
    "price": 89.0,
    "rating": 4.8,
    "reviews": 112,
    "badge": "New",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDwsEblesn1nZAWDxFBBGiyyr4bNerypbSXFpZbgo0J7uUAv5vsKQfpm5eWpcSVTwuBUHoJwxmQSf1jhR0cnyUtX4Lzwf-lUpIJLCLn2bamToHYPob83wBqyhzPtj6cKqvUAlkxv4IZiOkBlfg6rW_pk4lKnXxLS6JnUBLHbyvWPgk8MSx8qAXr6N-_VvfgXcdeXxnXNZnqACWw8SzW47mt7vAR5wK_QffqzwdZ0eSLCIGBJgSz_3Gc4LDDBwHqAA",
    "description": "Compact acoustic-weave Bluetooth speaker with a machined brass volume dial and 18-hour playback.",
    "dimensions": "15 \u00d7 15 \u00d7 11 cm \u00b7 680 g",
    "material": "Acoustic knit weave & machined brass dial",
    "finishes": [
      "Graphite Knit",
      "Heather Grey",
      "Midnight"
    ],
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/aida/ALJJyrDwsEblesn1nZAWDxFBBGiyyr4bNerypbSXFpZbgo0J7uUAv5vsKQfpm5eWpcSVTwuBUHoJwxmQSf1jhR0cnyUtX4Lzwf-lUpIJLCLn2bamToHYPob83wBqyhzPtj6cKqvUAlkxv4IZiOkBlfg6rW_pk4lKnXxLS6JnUBLHbyvWPgk8MSx8qAXr6N-_VvfgXcdeXxnXNZnqACWw8SzW47mt7vAR5wK_QffqzwdZ0eSLCIGBJgSz_3Gc4LDDBwHqAA",
        "alt": "Tactile Knit Wireless Speaker"
      }
    ]
  }
];
