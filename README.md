# learnhub-fe
mini FE learn hub :>
2 cách để tổ chức source cơ bản:

src/
├── api/              # Gọi HTTP: axios instance + API của từng module
├── assets/           # Ảnh, font, CSS global
├── components/       # Component dùng lại nhiều nơi
│   ├── base/         # BaseButton, BaseInput (chỉ có UI, không có nghiệp vụ)
│   └── layout/       # TheHeader, TheSidebar
├── composables/      # useXxx(): logic dùng lại, viết bằng Composition API
├── layouts/          # DefaultLayout, AuthLayout
├── router/index.ts
├── stores/           # Pinia stores
├── types/            # Interface/type TS (if use TypeScript)
├── utils/            # Hàm thuần: format, validate...
├── views/            # Trang, mỗi trang gắn với một route
├── App.vue
└── main.ts

src/
├── app/                  # main.ts, App.vue, router gốc, plugins
├── features/
│   ├── auth/
│   │   ├── api/
│   │   ├── components/
│   │   ├── composables/
│   │   ├── stores/
│   │   ├── views/
│   │   ├── routes.ts     # Route của riêng feature
│   │   └── index.ts      # Phần feature cho phép bên ngoài dùng
│   ├── product/
│   └── order/
└── shared/               # Dùng chung: components, composables, utils, http