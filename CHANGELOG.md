## [1.7.1](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.7.0...v1.7.1) (2026-12-10)

### Bug Fixes

* **deps:** update npm dependencies ([#193](https://github.com/ibm-hyper-protect/contract-ui/issues/193)) ([0489b4e](https://github.com/ibm-hyper-protect/contract-ui/commit/0489b4ec784e8863c8ed0829daf1589960ae9dc2))

### Miscellaneous Chores

* **deps:** update dependency electron to ^45.7.0 ([#194](https://github.com/ibm-hyper-protect/contract-ui/issues/194)) ([ca18e92](https://github.com/ibm-hyper-protect/contract-ui/commit/ca18e927aa38aa620a7cc45d62f24c367e144804))
* **deps:** update devdependencies ([#192](https://github.com/ibm-hyper-protect/contract-ui/issues/192)) ([4170cf5](https://github.com/ibm-hyper-protect/contract-ui/commit/4170cf5ef06e3efce197dd8d60d63fbcdeba638c))
* **deps:** update devdependencies to ^1.27.28 ([#191](https://github.com/ibm-hyper-protect/contract-ui/issues/191)) ([c744f40](https://github.com/ibm-hyper-protect/contract-ui/commit/c744f40aa23cb1fa29d028ba3ad8e97b0962be23))

## [1.7.0](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.6.1...v1.7.0) (2026-12-07)

### Features

* updated packages and added SBOM ([4e1153b](https://github.com/ibm-hyper-protect/contract-ui/commit/4e1153b10766624250f30e2139f470db6239d25c))

## [1.6.1](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.6.0...v1.6.1) (2026-12-07)

### Bug Fixes

* **deps:** update dependency js-yaml to ^5.5.1 ([#190](https://github.com/ibm-hyper-protect/contract-ui/issues/190)) ([d24a049](https://github.com/ibm-hyper-protect/contract-ui/commit/d24a04939537ea22b373c4493465c82f208d10d7))

### Miscellaneous Chores

* **deps:** update devdependencies ([#189](https://github.com/ibm-hyper-protect/contract-ui/issues/189)) ([5055fa1](https://github.com/ibm-hyper-protect/contract-ui/commit/5055fa14e06983b35d7b86924d2d181fb94e8ff6))

## [1.6.0](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.5.0...v1.6.0) (2026-12-03)

### Features

* **assignments:** allow several users per role when creating a build ([#180](https://github.com/ibm-hyper-protect/contract-ui/issues/180)) ([836b266](https://github.com/ibm-hyper-protect/contract-ui/commit/836b2665aa1979736c5438bb932c1aee4f543ddc))

### Bug Fixes

* **builds:** resolve filter lock and creator name update in build table ([#185](https://github.com/ibm-hyper-protect/contract-ui/issues/185)) ([affbccf](https://github.com/ibm-hyper-protect/contract-ui/commit/affbccf0275789081ae49ab576cf51e509c6958f))

### Miscellaneous Chores

* **deps:** update devdependencies ([#188](https://github.com/ibm-hyper-protect/contract-ui/issues/188)) ([d53a4a7](https://github.com/ibm-hyper-protect/contract-ui/commit/d53a4a7161d8d0be48dfed5c5e58ec0524280820))

## [1.5.0](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.4.0...v1.5.0) (2026-12-02)

### Features

* reduce app size ([f3e0e1b](https://github.com/ibm-hyper-protect/contract-ui/commit/f3e0e1b926ba92d25763a2f53309121d6d052f51))

### Miscellaneous Chores

* **deps:** update node.js to >=26.14.0 ([#187](https://github.com/ibm-hyper-protect/contract-ui/issues/187)) ([be11b5e](https://github.com/ibm-hyper-protect/contract-ui/commit/be11b5e2d9d75d3d222956313ebb68db399090bc))

## [1.4.0](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.10...v1.4.0) (2026-12-02)

### Features

* **auth:** add IBM w3id SSO login with state validation ([#148](https://github.com/ibm-hyper-protect/contract-ui/issues/148)) ([0b0111d](https://github.com/ibm-hyper-protect/contract-ui/commit/0b0111d261e4d10ca1f44b88dbcddedaa7d2afe8))
* **builds:** continue as the assigned next-step role ([#156](https://github.com/ibm-hyper-protect/contract-ui/issues/156)) ([4357a97](https://github.com/ibm-hyper-protect/contract-ui/commit/4357a9772ce8d5d9c0086af17983da68b9806ad1)), closes [#152](https://github.com/ibm-hyper-protect/contract-ui/issues/152)
* **builds:** rework submission forms — YAML, certificates and review ([#121](https://github.com/ibm-hyper-protect/contract-ui/issues/121)) ([8c07274](https://github.com/ibm-hyper-protect/contract-ui/commit/8c07274f9f26a83a3ea8818416615d146186d977))
* **certificates:** group ccco versions by mod release ([#167](https://github.com/ibm-hyper-protect/contract-ui/issues/167)) ([2618c81](https://github.com/ibm-hyper-protect/contract-ui/commit/2618c81fc2e99d061d106e05f4b233321fc1cf62))
* **certificates:** Select runtime platforms — fetch exact certificate versions ([#135](https://github.com/ibm-hyper-protect/contract-ui/issues/135)) ([fa9a962](https://github.com/ibm-hyper-protect/contract-ui/commit/fa9a962b181f5c5f8e1b6ceee91cde9aabd6e803)), closes [#132](https://github.com/ibm-hyper-protect/contract-ui/issues/132) [#134](https://github.com/ibm-hyper-protect/contract-ui/issues/134)
* **contracts:** Validate section input — import Podman play manifests ([#133](https://github.com/ibm-hyper-protect/contract-ui/issues/133)) ([de62cd4](https://github.com/ibm-hyper-protect/contract-ui/commit/de62cd48720efba53457833b879ec004f63c4256)), closes [#132](https://github.com/ibm-hyper-protect/contract-ui/issues/132)
* **forms:** explain contract inputs and their sources ([#157](https://github.com/ibm-hyper-protect/contract-ui/issues/157)) ([493d30b](https://github.com/ibm-hyper-protect/contract-ui/commit/493d30b55c3740d3a707b754e6e3a1f28d6d74fe)), closes [#153](https://github.com/ibm-hyper-protect/contract-ui/issues/153)
* **import:** support Compose and Podman Play file batches ([#169](https://github.com/ibm-hyper-protect/contract-ui/issues/169)) ([71d36a0](https://github.com/ibm-hyper-protect/contract-ui/commit/71d36a01686c285cf0f5b49bd1fe37af9566fad2))
* **keys:** Support multiple devices — manage identity keys per client ([#99](https://github.com/ibm-hyper-protect/contract-ui/issues/99)) ([9589bb4](https://github.com/ibm-hyper-protect/contract-ui/commit/9589bb42af5341c0557e8a3d7a9b4ce450c9ff82))
* some more chages ([9bfe31d](https://github.com/ibm-hyper-protect/contract-ui/commit/9bfe31d37693e31e7d7c7553da47d3fccd09e955))
* System Logs — Carbon event table and expandable details ([#110](https://github.com/ibm-hyper-protect/contract-ui/issues/110)) ([3b6e7da](https://github.com/ibm-hyper-protect/contract-ui/commit/3b6e7da1fb9bda3508f41200a5c32749b2dff6ea))
* **ui:** add dark/light theme toggle ([#162](https://github.com/ibm-hyper-protect/contract-ui/issues/162)) ([b995ce4](https://github.com/ibm-hyper-protect/contract-ui/commit/b995ce4009fd3708787efbf13b4b59b2f8a00ffd))
* **ui:** refine loading states — restore Carbon command palette ([#159](https://github.com/ibm-hyper-protect/contract-ui/issues/159)) ([a1bebba](https://github.com/ibm-hyper-protect/contract-ui/commit/a1bebba828a5725b7d69129f1b0ed498b939b16e))
* **users:** rework user management — search, filters and compact roles ([#112](https://github.com/ibm-hyper-protect/contract-ui/issues/112)) ([8deb320](https://github.com/ibm-hyper-protect/contract-ui/commit/8deb320425a44fd99da5564caed07ee1622bf126))
* **workload:** import self-contained Docker Compose ([#154](https://github.com/ibm-hyper-protect/contract-ui/issues/154)) ([fffc60e](https://github.com/ibm-hyper-protect/contract-ui/commit/fffc60e0f5690b968604bb02fafede8e90b81171)), closes [#150](https://github.com/ibm-hyper-protect/contract-ui/issues/150)

### Bug Fixes

* **attestation:** reset removed uploads and validate certificate files ([#171](https://github.com/ibm-hyper-protect/contract-ui/issues/171)) ([e9e5af9](https://github.com/ibm-hyper-protect/contract-ui/commit/e9e5af94352a2699189112dbb96c1b4efe2ffbb6))
* **builds:** clarify workflow progress and next actions ([#116](https://github.com/ibm-hyper-protect/contract-ui/issues/116)) ([ae3597c](https://github.com/ibm-hyper-protect/contract-ui/commit/ae3597c613dc372d6dfd40710f58bc59dc0fde8f))
* **builds:** rework contract completion — finalisation and export ([#123](https://github.com/ibm-hyper-protect/contract-ui/issues/123)) ([2dfae92](https://github.com/ibm-hyper-protect/contract-ui/commit/2dfae923b0d3bc46037f0b2f325e3834a5f0b518))
* CI/CD for semantic release ([366dbe1](https://github.com/ibm-hyper-protect/contract-ui/commit/366dbe1034a06a3975e4576ff4e567140a4392b4))
* **deps:** update dependency axios to ^1.21.0 ([#117](https://github.com/ibm-hyper-protect/contract-ui/issues/117)) ([7a9b5ac](https://github.com/ibm-hyper-protect/contract-ui/commit/7a9b5ac97da4c0295cb539da91c5788a2a0fddde))
* **deps:** update dependency axios to ^1.21.1 ([#149](https://github.com/ibm-hyper-protect/contract-ui/issues/149)) ([ecf881f](https://github.com/ibm-hyper-protect/contract-ui/commit/ecf881f53c35951e0b1d9a5f06f46e7b8379b2f6))
* **deps:** update dependency d3 to ^7.9.2 ([#131](https://github.com/ibm-hyper-protect/contract-ui/issues/131)) ([8e65d25](https://github.com/ibm-hyper-protect/contract-ui/commit/8e65d25ac2447304a0ba56495976e93feaee05d0))
* **deps:** update dependency js-yaml to v5 ([#165](https://github.com/ibm-hyper-protect/contract-ui/issues/165)) ([db636e8](https://github.com/ibm-hyper-protect/contract-ui/commit/db636e8f887dc428025da496d1710af9be0848f0))
* **deps:** update dependency react-router-dom to ^7.18.3 ([#44](https://github.com/ibm-hyper-protect/contract-ui/issues/44)) ([722cd46](https://github.com/ibm-hyper-protect/contract-ui/commit/722cd46b92579770a046293225a478d108ea220e))
* **deps:** update dependency react-router-dom to ^7.18.4 ([#54](https://github.com/ibm-hyper-protect/contract-ui/issues/54)) ([451eb6c](https://github.com/ibm-hyper-protect/contract-ui/commit/451eb6c938e1f52631f79ae711482c162b24f185))
* **deps:** update dependency react-router-dom to ^7.18.5 ([#118](https://github.com/ibm-hyper-protect/contract-ui/issues/118)) ([038b968](https://github.com/ibm-hyper-protect/contract-ui/commit/038b968c0d1ab3da673a00ad4da3e0cebb0809a8))
* **deps:** update dependency react-router-dom to ^7.18.7 ([#183](https://github.com/ibm-hyper-protect/contract-ui/issues/183)) ([9b2da28](https://github.com/ibm-hyper-protect/contract-ui/commit/9b2da285f92a5b5e5e19f8445998d42bf5c8e61b))
* **deps:** update dependency sass to ^1.104.0 ([#47](https://github.com/ibm-hyper-protect/contract-ui/issues/47)) ([189459e](https://github.com/ibm-hyper-protect/contract-ui/commit/189459efec21d235c7f14691598126903ac425b7))
* **deps:** update dependency sass to ^1.104.1 ([#53](https://github.com/ibm-hyper-protect/contract-ui/issues/53)) ([cfa5dcc](https://github.com/ibm-hyper-protect/contract-ui/commit/cfa5dcc54a312f049f83641fd6cba06220828828))
* **deps:** update dependency sass to ^1.105.1 ([#65](https://github.com/ibm-hyper-protect/contract-ui/issues/65)) ([9be7e0c](https://github.com/ibm-hyper-protect/contract-ui/commit/9be7e0c1f1312209d4f13fb44217ba6265fdb14d))
* **deps:** update dependency sass to ^1.105.2 ([#79](https://github.com/ibm-hyper-protect/contract-ui/issues/79)) ([592592d](https://github.com/ibm-hyper-protect/contract-ui/commit/592592d9a5f5e6b751844aabf863f7ee65d4fcc6))
* **deps:** update dependency sass to ^1.107.0 ([#126](https://github.com/ibm-hyper-protect/contract-ui/issues/126)) ([2f95b1a](https://github.com/ibm-hyper-protect/contract-ui/commit/2f95b1a50df5513181e8bb5c896fa1016b016b16))
* **deps:** update dependency sass to ^1.107.1 ([#129](https://github.com/ibm-hyper-protect/contract-ui/issues/129)) ([e3cdde2](https://github.com/ibm-hyper-protect/contract-ui/commit/e3cdde241df1546b2caaee1433c40501497f75db))
* **deps:** update dependency sass to ^1.108.1 ([#145](https://github.com/ibm-hyper-protect/contract-ui/issues/145)) ([7b68dc9](https://github.com/ibm-hyper-protect/contract-ui/commit/7b68dc9063c749955cb3be34bd528a17e76949fc))
* **deps:** update dependency sass to ^1.108.2 ([#160](https://github.com/ibm-hyper-protect/contract-ui/issues/160)) ([e030fe5](https://github.com/ibm-hyper-protect/contract-ui/commit/e030fe51dd9e886436f9c3a7051f80a7e06bfaf1))
* **deps:** update dependency zustand to ^5.1.0 ([#144](https://github.com/ibm-hyper-protect/contract-ui/issues/144)) ([c410df3](https://github.com/ibm-hyper-protect/contract-ui/commit/c410df3ff874f0ad96073d1de0c4e71408f921c9))
* **deps:** update npm dependencies ([#139](https://github.com/ibm-hyper-protect/contract-ui/issues/139)) ([6f46d1f](https://github.com/ibm-hyper-protect/contract-ui/commit/6f46d1f03270647de1717b024eff4cf1a8a66a66))
* **deps:** update npm dependencies ([#143](https://github.com/ibm-hyper-protect/contract-ui/issues/143)) ([45fdb51](https://github.com/ibm-hyper-protect/contract-ui/commit/45fdb51dbc42a5babd47be75e123a7261b8e5603))
* **deps:** update npm dependencies ([#177](https://github.com/ibm-hyper-protect/contract-ui/issues/177)) ([6f4dc27](https://github.com/ibm-hyper-protect/contract-ui/commit/6f4dc27a6ccc04b9018fb0866f078f738f47718b))
* **deps:** update npm dependencies ([#35](https://github.com/ibm-hyper-protect/contract-ui/issues/35)) ([d2f224a](https://github.com/ibm-hyper-protect/contract-ui/commit/d2f224a10a0d14184206090033095299bb3daaf6))
* **deps:** update npm dependencies ([#51](https://github.com/ibm-hyper-protect/contract-ui/issues/51)) ([2f89d3c](https://github.com/ibm-hyper-protect/contract-ui/commit/2f89d3c220358aed2a4fea06ed3ad0420f00093d))
* **deps:** update npm dependencies ([#60](https://github.com/ibm-hyper-protect/contract-ui/issues/60)) ([fc9f9c3](https://github.com/ibm-hyper-protect/contract-ui/commit/fc9f9c39432a321ad269c08a569e0d88f05ee318))
* **deps:** update npm dependencies ([#61](https://github.com/ibm-hyper-protect/contract-ui/issues/61)) ([4a8c832](https://github.com/ibm-hyper-protect/contract-ui/commit/4a8c832c59696828bdee0b0696e79d289c164534))
* **deps:** update npm dependencies ([#71](https://github.com/ibm-hyper-protect/contract-ui/issues/71)) ([cb7115f](https://github.com/ibm-hyper-protect/contract-ui/commit/cb7115f5598894b871ca61521448ec68a94792b6))
* **deps:** update npm dependencies ([#96](https://github.com/ibm-hyper-protect/contract-ui/issues/96)) ([2e8161f](https://github.com/ibm-hyper-protect/contract-ui/commit/2e8161f84366951e8c694eb3f2d016e4d18739d8))
* **deps:** update npm dependencies to ^1.27.19 ([#49](https://github.com/ibm-hyper-protect/contract-ui/issues/49)) ([622e963](https://github.com/ibm-hyper-protect/contract-ui/commit/622e96362fd6f525e54020ff1682c03d11a4beda))
* **deps:** update npm dependencies to ^1.27.20 ([#56](https://github.com/ibm-hyper-protect/contract-ui/issues/56)) ([3095f22](https://github.com/ibm-hyper-protect/contract-ui/commit/3095f229fc0709d0903de206ef1c74c4473863c7))
* **deps:** update npm dependencies to ^1.27.21 ([#68](https://github.com/ibm-hyper-protect/contract-ui/issues/68)) ([8879dce](https://github.com/ibm-hyper-protect/contract-ui/commit/8879dce449d7e9fc47d19f526950627368fcb769))
* **deps:** update npm dependencies to ^1.27.23 ([#105](https://github.com/ibm-hyper-protect/contract-ui/issues/105)) ([0d60a54](https://github.com/ibm-hyper-protect/contract-ui/commit/0d60a54033cf75611b81adab3ba41cdb8b7631c7))
* **deps:** update npm dependencies to ^1.27.24 ([#124](https://github.com/ibm-hyper-protect/contract-ui/issues/124)) ([e91e673](https://github.com/ibm-hyper-protect/contract-ui/commit/e91e673ef63dde7b8a24d572502b6153c13abd85))
* **deps:** update npm dependencies to ^1.27.25 ([#127](https://github.com/ibm-hyper-protect/contract-ui/issues/127)) ([4a43235](https://github.com/ibm-hyper-protect/contract-ui/commit/4a432350193de5a1c707267ada70ed1e3aa8eb66))
* **deps:** update npm dependencies to ^19.3.1 ([#76](https://github.com/ibm-hyper-protect/contract-ui/issues/76)) ([32505b9](https://github.com/ibm-hyper-protect/contract-ui/commit/32505b9d67d9f3c6e9a5eb420493b6bfa0a988c5))
* **keys:** Preserve passphrase whitespace ([#137](https://github.com/ibm-hyper-protect/contract-ui/issues/137)) ([f1344a3](https://github.com/ibm-hyper-protect/contract-ui/commit/f1344a385969b217ce887bdb00d4d8206096f7d3))
* **palette:** connect commands — navigation, dialogs and export ([#114](https://github.com/ibm-hyper-protect/contract-ui/issues/114)) ([0564fe1](https://github.com/ibm-hyper-protect/contract-ui/commit/0564fe14e8051416b0a44ecc7ce9ccfbf2d759df))
* resolve assignment table layout and home dashboard issues ([#85](https://github.com/ibm-hyper-protect/contract-ui/issues/85), [#92](https://github.com/ibm-hyper-protect/contract-ui/issues/92)) ([#93](https://github.com/ibm-hyper-protect/contract-ui/issues/93)) ([cf7170c](https://github.com/ibm-hyper-protect/contract-ui/commit/cf7170c90ec59c1e7a5a23ea159943765d2400fc))
* **settings:** align account layout and configure Carbon controls ([#91](https://github.com/ibm-hyper-protect/contract-ui/issues/91)) ([3636635](https://github.com/ibm-hyper-protect/contract-ui/commit/363663549d522758aef7002762cbcf4a6ebacca8))
* **ui:** align Add Signing Key form with Carbon Design System ([#89](https://github.com/ibm-hyper-protect/contract-ui/issues/89)) ([7fd038d](https://github.com/ibm-hyper-protect/contract-ui/commit/7fd038d6c4bb99bfc469caee59088072d22ffc42)), closes [#82](https://github.com/ibm-hyper-protect/contract-ui/issues/82)
* **ui:** align AppShell navbar with Carbon Design System ([#90](https://github.com/ibm-hyper-protect/contract-ui/issues/90)) ([acc57cc](https://github.com/ibm-hyper-protect/contract-ui/commit/acc57cce69862ad9e67a6535927074ad488335ac))
* **ui:** align Build Management toolbar and filter panel with Carbon Design System ([#88](https://github.com/ibm-hyper-protect/contract-ui/issues/88)) ([ac6499c](https://github.com/ibm-hyper-protect/contract-ui/commit/ac6499cffa7f6c3e61fd419ae3c60d872866ff7f)), closes [#77](https://github.com/ibm-hyper-protect/contract-ui/issues/77)
* **ui:** redesign hash chain visualization to align with Carbon Design System ([#87](https://github.com/ibm-hyper-protect/contract-ui/issues/87)) ([66d7ff4](https://github.com/ibm-hyper-protect/contract-ui/commit/66d7ff49056fd42b21f41a91ce7bf985e2c7aaaf)), closes [#77](https://github.com/ibm-hyper-protect/contract-ui/issues/77)
* **ui:** rework analytics — unify credential health and activity review ([#104](https://github.com/ibm-hyper-protect/contract-ui/issues/104)) ([cc89ddf](https://github.com/ibm-hyper-protect/contract-ui/commit/cc89ddf7c59ff224dbcb1af2d2a4d56b39c3ade1))
* **ui:** rework build statistics — align metrics and stage breakdown ([#108](https://github.com/ibm-hyper-protect/contract-ui/issues/108)) ([29e684e](https://github.com/ibm-hyper-protect/contract-ui/commit/29e684ee344c22ebdb3cc0230f13e9d574fefbbf))
* **ui:** standardize page headings and typography ([#101](https://github.com/ibm-hyper-protect/contract-ui/issues/101)) ([5a1e256](https://github.com/ibm-hyper-protect/contract-ui/commit/5a1e256ef74fa8ed0f73406b0efcb8aac852ee58))
* **workflow:** tidy submitted section receipts ([#173](https://github.com/ibm-hyper-protect/contract-ui/issues/173)) ([9149ebb](https://github.com/ibm-hyper-protect/contract-ui/commit/9149ebb7d3ae3e5e4b0b87d426b2a262c9fcf7fb))

### Miscellaneous Chores

* **deps:** update dependency @vitejs/plugin-react to ^6.1.1 ([#43](https://github.com/ibm-hyper-protect/contract-ui/issues/43)) ([9158207](https://github.com/ibm-hyper-protect/contract-ui/commit/9158207c6d61f3fcccf47149fda8f7482b7ef7ed))
* **deps:** update dependency @vitejs/plugin-react to ^6.1.2 ([#67](https://github.com/ibm-hyper-protect/contract-ui/issues/67)) ([b7b7e1a](https://github.com/ibm-hyper-protect/contract-ui/commit/b7b7e1a13adad4ea80c5708b686be474c1b3fa17))
* **deps:** update dependency @vitejs/plugin-react to ^6.2.1 ([#130](https://github.com/ibm-hyper-protect/contract-ui/issues/130)) ([61fe15d](https://github.com/ibm-hyper-protect/contract-ui/commit/61fe15deed453231f77d92a1a83d296b1b010056))
* **deps:** update dependency concurrently to ^10.0.5 ([#36](https://github.com/ibm-hyper-protect/contract-ui/issues/36)) ([6951487](https://github.com/ibm-hyper-protect/contract-ui/commit/6951487dc09a139c8fda2d4f0869f997648917f4))
* **deps:** update dependency concurrently to ^10.0.7 ([#146](https://github.com/ibm-hyper-protect/contract-ui/issues/146)) ([7ef3bb5](https://github.com/ibm-hyper-protect/contract-ui/commit/7ef3bb5d5c16acf8016c376d26c193b16907b39a))
* **deps:** update dependency electron to ^43.3.0 ([#32](https://github.com/ibm-hyper-protect/contract-ui/issues/32)) ([adca015](https://github.com/ibm-hyper-protect/contract-ui/commit/adca0154413aae11124fea8c2482e71a79b89d63))
* **deps:** update dependency electron to ^43.4.1 ([#39](https://github.com/ibm-hyper-protect/contract-ui/issues/39)) ([9840f45](https://github.com/ibm-hyper-protect/contract-ui/commit/9840f455c47f3c5f989089a7ae8a8f8204098436))
* **deps:** update dependency electron to ^44.1.0 ([#45](https://github.com/ibm-hyper-protect/contract-ui/issues/45)) ([7cd274c](https://github.com/ibm-hyper-protect/contract-ui/commit/7cd274c83f06464208aac78839cab2f87f1641be))
* **deps:** update dependency electron to ^44.1.1 ([#46](https://github.com/ibm-hyper-protect/contract-ui/issues/46)) ([8611d14](https://github.com/ibm-hyper-protect/contract-ui/commit/8611d14cfd0e0ca96cfc84d264f2beb0b6b38e8e))
* **deps:** update dependency electron to ^44.2.0 ([#48](https://github.com/ibm-hyper-protect/contract-ui/issues/48)) ([e84efec](https://github.com/ibm-hyper-protect/contract-ui/commit/e84efecea54e484f51b8c717955e1296ae40936f))
* **deps:** update dependency electron to ^44.3.0 ([#50](https://github.com/ibm-hyper-protect/contract-ui/issues/50)) ([fd2867e](https://github.com/ibm-hyper-protect/contract-ui/commit/fd2867e3c601f26dc4c75654f6d49fda756a1043))
* **deps:** update dependency electron to ^44.4.1 ([#55](https://github.com/ibm-hyper-protect/contract-ui/issues/55)) ([2839689](https://github.com/ibm-hyper-protect/contract-ui/commit/28396891475c050ed19ad315ad8cc05b06534948))
* **deps:** update dependency electron to ^44.4.2 ([#57](https://github.com/ibm-hyper-protect/contract-ui/issues/57)) ([9cfcfba](https://github.com/ibm-hyper-protect/contract-ui/commit/9cfcfba292b2e29674927b10b89fc3ea07a43927))
* **deps:** update dependency electron to ^44.4.3 ([#58](https://github.com/ibm-hyper-protect/contract-ui/issues/58)) ([e6e9aa3](https://github.com/ibm-hyper-protect/contract-ui/commit/e6e9aa39272102749acbbbee4fdda19f573da3c0))
* **deps:** update dependency electron to ^44.4.5 ([#59](https://github.com/ibm-hyper-protect/contract-ui/issues/59)) ([4be8da1](https://github.com/ibm-hyper-protect/contract-ui/commit/4be8da1779d93abb6e12e6250da3aef3887122e4))
* **deps:** update dependency electron to ^44.6.0 ([#70](https://github.com/ibm-hyper-protect/contract-ui/issues/70)) ([f1bdc57](https://github.com/ibm-hyper-protect/contract-ui/commit/f1bdc57079413b88d0d5378ef1addd7237f7cf88))
* **deps:** update dependency electron to ^44.7.0 ([#72](https://github.com/ibm-hyper-protect/contract-ui/issues/72)) ([317be2f](https://github.com/ibm-hyper-protect/contract-ui/commit/317be2f32cc8232d2f58c721b4f11513d801ae3f))
* **deps:** update dependency electron to ^44.7.1 ([#74](https://github.com/ibm-hyper-protect/contract-ui/issues/74)) ([555c63c](https://github.com/ibm-hyper-protect/contract-ui/commit/555c63c3674d3f8cf02e6928894432e7e149a7b7))
* **deps:** update dependency electron to ^44.7.2 ([#75](https://github.com/ibm-hyper-protect/contract-ui/issues/75)) ([8ac555c](https://github.com/ibm-hyper-protect/contract-ui/commit/8ac555cd5b8e15f2371b747038fa3da0ea91b60d))
* **deps:** update dependency electron to ^44.8.0 ([#80](https://github.com/ibm-hyper-protect/contract-ui/issues/80)) ([ef75a30](https://github.com/ibm-hyper-protect/contract-ui/commit/ef75a309a704ca12367dcf019b0faa702953f931))
* **deps:** update dependency electron to ^44.9.0 ([#83](https://github.com/ibm-hyper-protect/contract-ui/issues/83)) ([161433f](https://github.com/ibm-hyper-protect/contract-ui/commit/161433fa0a217f35c2273b7395d84883f0af990d))
* **deps:** update dependency electron to ^44.9.2 ([#94](https://github.com/ibm-hyper-protect/contract-ui/issues/94)) ([58a93cd](https://github.com/ibm-hyper-protect/contract-ui/commit/58a93cdc08fee30f76202339b7b76068186a6919))
* **deps:** update dependency electron to ^45.1.0 ([#119](https://github.com/ibm-hyper-protect/contract-ui/issues/119)) ([ba21271](https://github.com/ibm-hyper-protect/contract-ui/commit/ba21271970bcf4ca3d7399d0855a0dc8253a8c12))
* **deps:** update dependency electron to ^45.2.1 ([#128](https://github.com/ibm-hyper-protect/contract-ui/issues/128)) ([8e6d6bb](https://github.com/ibm-hyper-protect/contract-ui/commit/8e6d6bbeb7514a1fe495aeef29eed15a2e6359af))
* **deps:** update dependency electron to ^45.2.2 ([#138](https://github.com/ibm-hyper-protect/contract-ui/issues/138)) ([c99c7a0](https://github.com/ibm-hyper-protect/contract-ui/commit/c99c7a0d67e442753045381f42de84348e6f37c5))
* **deps:** update dependency electron to ^45.2.3 ([#140](https://github.com/ibm-hyper-protect/contract-ui/issues/140)) ([7c80378](https://github.com/ibm-hyper-protect/contract-ui/commit/7c80378a3eddc8553d1b9b7b6aff71ab518cad54))
* **deps:** update dependency electron to ^45.3.1 ([#164](https://github.com/ibm-hyper-protect/contract-ui/issues/164)) ([51821d0](https://github.com/ibm-hyper-protect/contract-ui/commit/51821d0f8cb9d60f3f8fd230a8299e6bdd55e7ec))
* **deps:** update dependency electron to ^45.3.2 ([#174](https://github.com/ibm-hyper-protect/contract-ui/issues/174)) ([7e05e1c](https://github.com/ibm-hyper-protect/contract-ui/commit/7e05e1ce51ea8cd55b4d09972a59590025483a78))
* **deps:** update dependency electron to ^45.3.3 ([#175](https://github.com/ibm-hyper-protect/contract-ui/issues/175)) ([3711a2b](https://github.com/ibm-hyper-protect/contract-ui/commit/3711a2b7a211a2e1a7165a2b89d29499569d6d7e))
* **deps:** update dependency electron to ^45.3.4 ([#176](https://github.com/ibm-hyper-protect/contract-ui/issues/176)) ([b62e187](https://github.com/ibm-hyper-protect/contract-ui/commit/b62e1876604598a016fa6b2d888b9ac74c4601ae))
* **deps:** update dependency electron to ^45.4.1 ([#178](https://github.com/ibm-hyper-protect/contract-ui/issues/178)) ([c3259c6](https://github.com/ibm-hyper-protect/contract-ui/commit/c3259c60ce591d61e7a91b30062b11c3c7653911))
* **deps:** update dependency electron to ^45.5.0 ([#184](https://github.com/ibm-hyper-protect/contract-ui/issues/184)) ([7d83d54](https://github.com/ibm-hyper-protect/contract-ui/commit/7d83d54e70d52fce217af0a12fac4e9cc88b3958))
* **deps:** update dependency electron to v44 ([#42](https://github.com/ibm-hyper-protect/contract-ui/issues/42)) ([09ead12](https://github.com/ibm-hyper-protect/contract-ui/commit/09ead12d886cb2a921ddf70305cab81857b74a69))
* **deps:** update dependency electron to v45 ([#97](https://github.com/ibm-hyper-protect/contract-ui/issues/97)) ([d85c00b](https://github.com/ibm-hyper-protect/contract-ui/commit/d85c00b82962a897a3b4981b430befe608254cd4))
* **deps:** update dependency electron-builder to ^26.18.0 ([#106](https://github.com/ibm-hyper-protect/contract-ui/issues/106)) ([3b68396](https://github.com/ibm-hyper-protect/contract-ui/commit/3b68396284e7f65ab51f405a3838639d91b97b26))
* **deps:** update dependency vite to ^8.3.0 ([#52](https://github.com/ibm-hyper-protect/contract-ui/issues/52)) ([551161d](https://github.com/ibm-hyper-protect/contract-ui/commit/551161d5cf0a4f0732b9214abe0bd1fefc6dbfe4))
* **deps:** update dependency vite to ^8.3.1 ([#62](https://github.com/ibm-hyper-protect/contract-ui/issues/62)) ([a573b2d](https://github.com/ibm-hyper-protect/contract-ui/commit/a573b2d84129a6631a02dfdf6d9a198bb4352383))
* **deps:** update dependency vite to ^8.3.3 ([#69](https://github.com/ibm-hyper-protect/contract-ui/issues/69)) ([1ca7871](https://github.com/ibm-hyper-protect/contract-ui/commit/1ca78711b5c74c11d0ad88c4f93041bd15262013))
* **deps:** update dependency vite to ^8.3.6 ([#142](https://github.com/ibm-hyper-protect/contract-ui/issues/142)) ([93ca163](https://github.com/ibm-hyper-protect/contract-ui/commit/93ca1632254f839048f835ef503f12bae0d488bb))
* **deps:** update dependency vite to ^8.4.0 ([#186](https://github.com/ibm-hyper-protect/contract-ui/issues/186)) ([a2a835a](https://github.com/ibm-hyper-protect/contract-ui/commit/a2a835ad4c2201b5a2cbd00ef39f4cc82bc66376))
* **deps:** update dependency wait-on to ^9.4.0 ([#63](https://github.com/ibm-hyper-protect/contract-ui/issues/63)) ([baad362](https://github.com/ibm-hyper-protect/contract-ui/commit/baad36289e8917b6457c53e3a32ce27770dc2cea))
* **deps:** update devdependencies ([#147](https://github.com/ibm-hyper-protect/contract-ui/issues/147)) ([b34cabe](https://github.com/ibm-hyper-protect/contract-ui/commit/b34cabe785a230b3a2df4efb4e7dd90138d0cd38))
* **deps:** update devdependencies ([#161](https://github.com/ibm-hyper-protect/contract-ui/issues/161)) ([81a3eab](https://github.com/ibm-hyper-protect/contract-ui/commit/81a3eab7a29023ce4f54dd2baeecbba7a28c9906))
* **deps:** update devdependencies ([#33](https://github.com/ibm-hyper-protect/contract-ui/issues/33)) ([57d0826](https://github.com/ibm-hyper-protect/contract-ui/commit/57d0826248bc299795b850e95cdab2681ca3d196))
* **deps:** update devdependencies ([#40](https://github.com/ibm-hyper-protect/contract-ui/issues/40)) ([a721a8c](https://github.com/ibm-hyper-protect/contract-ui/commit/a721a8c9a94c329176778c92e47029ab3ce59c70))
* **deps:** update devdependencies ([#64](https://github.com/ibm-hyper-protect/contract-ui/issues/64)) ([9d50948](https://github.com/ibm-hyper-protect/contract-ui/commit/9d50948147801bc0bef02dab2a5e94a09083da43))
* **deps:** update devdependencies ([#73](https://github.com/ibm-hyper-protect/contract-ui/issues/73)) ([fcefc2e](https://github.com/ibm-hyper-protect/contract-ui/commit/fcefc2e059c0021b4f43bd1e37dda1a319b230ea))
* **deps:** update devdependencies ([#95](https://github.com/ibm-hyper-protect/contract-ui/issues/95)) ([4800b92](https://github.com/ibm-hyper-protect/contract-ui/commit/4800b929ddb4c79705b6593fdda5b2bafb50ddd2))
* **deps:** update node.js to >=26.13.1 ([#163](https://github.com/ibm-hyper-protect/contract-ui/issues/163)) ([c5afb93](https://github.com/ibm-hyper-protect/contract-ui/commit/c5afb932f0a21ed16b719d9c2c90a935b1761ac0))
* **deps:** update node.js to v26 ([#125](https://github.com/ibm-hyper-protect/contract-ui/issues/125)) ([f0b13b8](https://github.com/ibm-hyper-protect/contract-ui/commit/f0b13b8bbd1aeea7830565aa972f5a1d1c569ba3))
* **deps:** update npm to >=12.2.0 ([#66](https://github.com/ibm-hyper-protect/contract-ui/issues/66)) ([4fa64a1](https://github.com/ibm-hyper-protect/contract-ui/commit/4fa64a17d0ea73415e7e5c89e3a0879fef5400e3))
* **deps:** update npm to >=12.2.2 ([#141](https://github.com/ibm-hyper-protect/contract-ui/issues/141)) ([0b998d2](https://github.com/ibm-hyper-protect/contract-ui/commit/0b998d20585adff8bdc701d0055900e3cdeb6894))

## [1.3.10](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.9...v1.3.10) (2026-07-31)

## [1.3.9](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.8...v1.3.9) (2026-07-30)

## [1.3.8](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.7...v1.3.8) (2026-07-30)

## [1.3.7](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.6...v1.3.7) (2026-07-29)

## [1.3.6](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.5...v1.3.6) (2026-07-25)

## [1.3.5](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.4...v1.3.5) (2026-07-24)

## [1.3.4](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.3...v1.3.4) (2026-07-23)

## [1.3.3](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.2...v1.3.3) (2026-07-22)

## [1.3.2](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.1...v1.3.2) (2026-07-21)

## [1.3.1](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.3.0...v1.3.1) (2026-07-20)

## [1.3.0](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.2.0...v1.3.0) (2026-07-20)

## [1.2.0](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.1.1...v1.2.0) (2026-07-20)

## [1.1.1](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.1.0...v1.1.1) (2026-07-02)

## [1.1.0](https://github.com/ibm-hyper-protect/contract-ui/compare/v1.0.1...v1.1.0) (2026-07-01)
