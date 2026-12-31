# Changelog

## [0.3.0](https://github.com/runeazy/runeazy-learn/compare/v0.2.0...v0.3.0) (2026-12-31)


### Features

* **app:** hide the studio for now ([#86](https://github.com/runeazy/runeazy-learn/issues/86)) ([bce65bc](https://github.com/runeazy/runeazy-learn/commit/bce65bc0db15205f8dabbfb334e30d2ef7382f9e))
* **app:** hold the splash for 5 s on a visit's first page, with a bar that fills and a skip ([#70](https://github.com/runeazy/runeazy-learn/issues/70)) ([31bb4c6](https://github.com/runeazy/runeazy-learn/commit/31bb4c6fe6795f058c90c060cb3ae44471712c0d))
* **app:** link to a site's privacy policy where it has one ([#129](https://github.com/runeazy/runeazy-learn/issues/129)) ([a9d7177](https://github.com/runeazy/runeazy-learn/commit/a9d71771d0a024f9e4043619e518d98dc074d661))
* **app:** make a course from the topics in the studio at /studio/ ([#84](https://github.com/runeazy/runeazy-learn/issues/84)) ([876d010](https://github.com/runeazy/runeazy-learn/commit/876d0109a947aceeb192d0c9ae371b7d324aaa95))
* **app:** play a course from its link at /courses/ ([#83](https://github.com/runeazy/runeazy-learn/issues/83)) ([3779d26](https://github.com/runeazy/runeazy-learn/commit/3779d26c3e3bb8017034df48d5200bb81807d332))
* **app:** point teachers to the studio from the learn page ([#85](https://github.com/runeazy/runeazy-learn/issues/85)) ([d77c5a7](https://github.com/runeazy/runeazy-learn/commit/d77c5a7a5fdb468fa91f36f5bd2d32567b8149d4))
* **app:** show the splash for at least 0.5 s on a visit's first page, then fade ([#69](https://github.com/runeazy/runeazy-learn/issues/69)) ([e7c3c3d](https://github.com/runeazy/runeazy-learn/commit/e7c3c3d2d690694655baf8cc15999770721fd928))
* **content:** add the course format, carried in a link or a file ([#82](https://github.com/runeazy/runeazy-learn/issues/82)) ([8f36f73](https://github.com/runeazy/runeazy-learn/commit/8f36f7330da7d736f4e2d398b344eb3cdbe946e7))
* **playground:** preview the database model in an isolated engine studio ([#120](https://github.com/runeazy/runeazy-learn/issues/120)) ([189109d](https://github.com/runeazy/runeazy-learn/commit/189109d47303a56f3c6dd28ab6f0490c02678293)), closes [#109](https://github.com/runeazy/runeazy-learn/issues/109)


### Bug Fixes

* **a11y:** name the search button by the label it shows ([#61](https://github.com/runeazy/runeazy-learn/issues/61)) ([c9c78ad](https://github.com/runeazy/runeazy-learn/commit/c9c78ad9972d5573506ce300733806f42cf71573))
* **app:** fit the top bar of home and the catalogue on a phone ([#126](https://github.com/runeazy/runeazy-learn/issues/126)) ([e5e8587](https://github.com/runeazy/runeazy-learn/commit/e5e85872dca92736804113552c8a61da070aa9c3))
* **app:** load the page again when a release leaves it without a file ([#128](https://github.com/runeazy/runeazy-learn/issues/128)) ([5045328](https://github.com/runeazy/runeazy-learn/commit/5045328b7dcb51cc3177df694b1aa8452fafa39e))
* **app:** show a choice as a menu when its options do not fit the card ([#127](https://github.com/runeazy/runeazy-learn/issues/127)) ([0af22fd](https://github.com/runeazy/runeazy-learn/commit/0af22fdad787fbbe5d3ef3753212a1b63adc8617))


### Performance Improvements

* **app:** draw the first screen without react's fallback delay, with a branded splash ([#68](https://github.com/runeazy/runeazy-learn/issues/68)) ([c42556e](https://github.com/runeazy/runeazy-learn/commit/c42556ebda77e37a918a784666a8f9cc84384a88))
* **app:** drop what no page reads from the lesson catalogue ([#67](https://github.com/runeazy/runeazy-learn/issues/67)) ([8009f1c](https://github.com/runeazy/runeazy-learn/commit/8009f1cf61da32bb204598403bcf3230efa13886))
* **app:** inline the theme script so the first paint waits on no request ([#65](https://github.com/runeazy/runeazy-learn/issues/65)) ([e08a671](https://github.com/runeazy/runeazy-learn/commit/e08a671b41c20d11e01961c92139863506cfaf36))
* **app:** load the software pages' data on demand, not before the learn page ([#71](https://github.com/runeazy/runeazy-learn/issues/71)) ([207f90e](https://github.com/runeazy/runeazy-learn/commit/207f90e5c0576daa14891f5b52d5c9904c9c17b3))
* **app:** load the topic-only styles with the topic frame ([#64](https://github.com/runeazy/runeazy-learn/issues/64)) ([d3db972](https://github.com/runeazy/runeazy-learn/commit/d3db972312e9e1c9e4c1d59d24a9e8d4cd13a982))
* **app:** start the lesson catalogue's download with the page ([#66](https://github.com/runeazy/runeazy-learn/issues/66)) ([7566be2](https://github.com/runeazy/runeazy-learn/commit/7566be27370596e5493d81c235d83074bfc095be))

## [0.2.0](https://github.com/runeazy/runeazy-learn/compare/v0.1.2...v0.2.0) (2026-12-16)


### Features

* **app:** write llms.txt after the build ([#58](https://github.com/runeazy/runeazy-learn/issues/58)) ([33f275c](https://github.com/runeazy/runeazy-learn/commit/33f275cdc84e072ae2578cd2cae4881abb7cf3a2))

## [0.1.2](https://github.com/runeazy/runeazy-learn/compare/v0.1.1...v0.1.2) (2026-12-15)


### Bug Fixes

* **deps:** pin actions to commit shas and patch cross-spawn ([#56](https://github.com/runeazy/runeazy-learn/issues/56)) ([4b8298a](https://github.com/runeazy/runeazy-learn/commit/4b8298a7400f76784af4794d656cd683c342a45a))

## [0.1.1](https://github.com/runeazy/runeazy-learn/compare/v0.1.0...v0.1.1) (2026-12-15)


### Bug Fixes

* **release:** publish to github packages instead of npmjs ([#53](https://github.com/runeazy/runeazy-learn/issues/53)) ([cbbabb6](https://github.com/runeazy/runeazy-learn/commit/cbbabb6b6c003922e1df82ee6caac6fd1a74dcfd))

## 0.1.0 (2026-12-15)


### Features

* curriculum review pilots and the four networking topics ([#5](https://github.com/runeazy/runeazy-learn/issues/5)) ([bc7cf9f](https://github.com/runeazy/runeazy-learn/commit/bc7cf9f8f8d81e6a76456e40a28567faa5aaa3ad))
* **learn:** rebuild agents, evaluating AI and embedding pipelines lessons ([#16](https://github.com/runeazy/runeazy-learn/issues/16)) ([47dcc4b](https://github.com/runeazy/runeazy-learn/commit/47dcc4b80d73fdcbda8e0707ae8b88acd3b6e9a0))
* **learn:** rebuild Amdahl's law from its sources and honour reduced motion ([#18](https://github.com/runeazy/runeazy-learn/issues/18)) ([e648577](https://github.com/runeazy/runeazy-learn/commit/e6485771367315cc7016b2723badff57e2dfd699))
* **learn:** rebuild eighteen build a cloud lessons with named real systems ([#40](https://github.com/runeazy/runeazy-learn/issues/40)) ([4d9c965](https://github.com/runeazy/runeazy-learn/commit/4d9c965bb3b7caf3bd9674130565abbd5407603a))
* **learn:** rebuild erasure coding, leaf-spine and quotas lessons from sources ([#19](https://github.com/runeazy/runeazy-learn/issues/19)) ([2f3090e](https://github.com/runeazy/runeazy-learn/commit/2f3090e0993631955172f573e2036f6503843b55))
* **learn:** rebuild gpu cluster networks, training checkpoints and ai power lessons ([#8](https://github.com/runeazy/runeazy-learn/issues/8)) ([fa9515d](https://github.com/runeazy/runeazy-learn/commit/fa9515ddb89dc4c3d1e657f94385db7fdf1421f0))
* **learn:** rebuild inside a data centre and AI cost and capacity lessons ([#17](https://github.com/runeazy/runeazy-learn/issues/17)) ([c569122](https://github.com/runeazy/runeazy-learn/commit/c56912228f2d03074ddd55802d9f254f3f6e2b8e))
* **learn:** rebuild machine learning, neural networks and training vs inference lessons ([#13](https://github.com/runeazy/runeazy-learn/issues/13)) ([6085b13](https://github.com/runeazy/runeazy-learn/commit/6085b135f0bced3ad6388bbf128fad25d427e557))
* **learn:** rebuild managed databases, cloud cost and lock-in lessons ([#12](https://github.com/runeazy/runeazy-learn/issues/12)) ([0dea1dc](https://github.com/runeazy/runeazy-learn/commit/0dea1dc916124e4b9ab73f8ba6f124b95972f40e))
* **learn:** rebuild prompting, fine-tuning and retrieval-augmented generation lessons ([#15](https://github.com/runeazy/runeazy-learn/issues/15)) ([992b70e](https://github.com/runeazy/runeazy-learn/commit/992b70e473b6c5af9e18c3299d089004ed6c3899))
* **learn:** rebuild quantisation, gpu memory bandwidth and model parallelism lessons ([#7](https://github.com/runeazy/runeazy-learn/issues/7)) ([863a367](https://github.com/runeazy/runeazy-learn/commit/863a3674e18f2eac60e9073a44ee73d31a562d35))
* **learn:** rebuild racks, hypervisors and vm placement lessons ([#9](https://github.com/runeazy/runeazy-learn/issues/9)) ([74b712a](https://github.com/runeazy/runeazy-learn/commit/74b712adf90cc6003fc2daf0af0961986756fef7))
* **learn:** rebuild sdn, network block storage and control plane lessons ([#10](https://github.com/runeazy/runeazy-learn/issues/10)) ([1d89b2a](https://github.com/runeazy/runeazy-learn/commit/1d89b2a0f3baa83898f84c2c1617cebaf17ba1c9))
* **learn:** rebuild the 17 valkey use lessons with named real systems ([#46](https://github.com/runeazy/runeazy-learn/issues/46)) ([7eb7cfd](https://github.com/runeazy/runeazy-learn/commit/7eb7cfd6ae9f22ee35bc97534113d0dbad5ae0db))
* **learn:** rebuild the 19 valkey inside lessons with named real systems ([#47](https://github.com/runeazy/runeazy-learn/issues/47)) ([32d2aa4](https://github.com/runeazy/runeazy-learn/commit/32d2aa412cfad52c6a364b46abb4866ae6817085))
* **learn:** rebuild the aws ec2, auto scaling and lambda lessons from aws documentation ([#31](https://github.com/runeazy/runeazy-learn/issues/31)) ([20f1c42](https://github.com/runeazy/runeazy-learn/commit/20f1c42e74878de23b9b1af7e00c99ea99f04683))
* **learn:** rebuild the aws ecs, eks and s3 lessons from aws documentation ([#32](https://github.com/runeazy/runeazy-learn/issues/32)) ([4b2c26e](https://github.com/runeazy/runeazy-learn/commit/4b2c26ed1ea4aad1a458a5a86d99f37a05acfd84))
* **learn:** rebuild the aws regions, iam and vpc lessons from aws documentation ([#29](https://github.com/runeazy/runeazy-learn/issues/29)) ([b0b4f67](https://github.com/runeazy/runeazy-learn/commit/b0b4f67f2143c57479c32431b9aa1e5825e9deb5))
* **learn:** rebuild the four kubernetes as a service lessons with named real systems ([#41](https://github.com/runeazy/runeazy-learn/issues/41)) ([6bdbc8a](https://github.com/runeazy/runeazy-learn/commit/6bdbc8a970990c5b3034c67839e13abbfc9a472f))
* **learn:** rebuild the graph databases simulation from Apache AGE's source ([#25](https://github.com/runeazy/runeazy-learn/issues/25)) ([662d97b](https://github.com/runeazy/runeazy-learn/commit/662d97bd53258465c962366565ce663593e5a502))
* **learn:** rebuild the nineteen postgresql use and inside lessons with named real systems ([#44](https://github.com/runeazy/runeazy-learn/issues/44)) ([c7655db](https://github.com/runeazy/runeazy-learn/commit/c7655db127cd5b8efd6ea7eddcfb0c0932c323e8))
* **learn:** rebuild the postgresql backups and mvcc lessons from docs and source ([#26](https://github.com/runeazy/runeazy-learn/issues/26)) ([4b2a579](https://github.com/runeazy/runeazy-learn/commit/4b2a579b27ec0fec8f3d2a1bfcb2d0a2ca45c568))
* **learn:** rebuild the remaining twelve aws lessons from aws documentation ([#34](https://github.com/runeazy/runeazy-learn/issues/34)) ([136723e](https://github.com/runeazy/runeazy-learn/commit/136723e4148c6f54d3d1bbaed8e85b83b0718564))
* **learn:** rebuild the thirteen valkey as a service lessons with named real systems ([#39](https://github.com/runeazy/runeazy-learn/issues/39)) ([2bb3e9f](https://github.com/runeazy/runeazy-learn/commit/2bb3e9fdb3d73851d1914a14aa37f634866aa5e5))
* **learn:** rebuild the twelve postgresql as a service lessons with named real systems ([#38](https://github.com/runeazy/runeazy-learn/issues/38)) ([9186930](https://github.com/runeazy/runeazy-learn/commit/9186930edcf0d257a7d3627868b3dc5fba34ad33))
* **learn:** rebuild the twenty google cloud lessons from google cloud documentation ([#35](https://github.com/runeazy/runeazy-learn/issues/35)) ([5e9f985](https://github.com/runeazy/runeazy-learn/commit/5e9f985cd3786e1df75846d6f0d7f2da56176a5b))
* **learn:** rebuild the twenty-two azure lessons from microsoft learn documentation ([#36](https://github.com/runeazy/runeazy-learn/issues/36)) ([e8d4fe0](https://github.com/runeazy/runeazy-learn/commit/e8d4fe0bb987fed2f12c9adebb2ac92bd06764b3))
* **learn:** rebuild tokens, embeddings and large language models lessons ([#14](https://github.com/runeazy/runeazy-learn/issues/14)) ([ee0732e](https://github.com/runeazy/runeazy-learn/commit/ee0732ef2b583182443c4b35174e4eadd441d7b6))
* **learn:** rebuild what a cloud is, iaas paas saas and shared responsibility lessons ([#11](https://github.com/runeazy/runeazy-learn/issues/11)) ([af5bfb2](https://github.com/runeazy/runeazy-learn/commit/af5bfb2edccf8255bfe22bff3562ae4540c10952))
* the app, open, on the engine and the content ([#4](https://github.com/runeazy/runeazy-learn/issues/4)) ([a6c7b4f](https://github.com/runeazy/runeazy-learn/commit/a6c7b4f01e78fa6f259078ef87c74d568c31451f))
* the learn engine, content and playground ([f6600da](https://github.com/runeazy/runeazy-learn/commit/f6600da3b9f4f21658489cc8187a4b7c3a050fb7))


### Bug Fixes

* **learn:** audit cap theorem, message queues and rate limiting lessons ([#22](https://github.com/runeazy/runeazy-learn/issues/22)) ([6147890](https://github.com/runeazy/runeazy-learn/commit/6147890e861647dce60f689b3f8037a5ad0ffad3))
* **learn:** audit cdn, replication and sharding lessons against sources ([#21](https://github.com/runeazy/runeazy-learn/issues/21)) ([6458a7b](https://github.com/runeazy/runeazy-learn/commit/6458a7b1221a57341c40a2e0ae8441648e8e1930))
* **learn:** audit dns, caching and load balancer lessons against sources ([#20](https://github.com/runeazy/runeazy-learn/issues/20)) ([f1c4e86](https://github.com/runeazy/runeazy-learn/commit/f1c4e86e4181ecb44b6bdb055de20c54fd1049b1))
* **learn:** audit http, rest api and scaling lessons against sources ([#23](https://github.com/runeazy/runeazy-learn/issues/23)) ([e75b8ef](https://github.com/runeazy/runeazy-learn/commit/e75b8ef21cd8d32f04b7750303fdaadbeecdc04f))
* **learn:** audit the remaining 139 lessons against their sources ([#24](https://github.com/runeazy/runeazy-learn/issues/24)) ([5b0fa37](https://github.com/runeazy/runeazy-learn/commit/5b0fa37a80db250746ee48361ef7cf24f2998c63))
* **learn:** close the five review follow-ups ([#51](https://github.com/runeazy/runeazy-learn/issues/51)) ([a5d24ef](https://github.com/runeazy/runeazy-learn/commit/a5d24efdf677f30a4292b0393ba058e49ab5c3ce))
* **learn:** close the stale amdahls-law follow-up in the review ledger ([#27](https://github.com/runeazy/runeazy-learn/issues/27)) ([6c79cad](https://github.com/runeazy/runeazy-learn/commit/6c79cadbb9fab49cfb5b806514a973ae8c32f77a))
* **learn:** close the stale products follow-up in the review ledger ([#50](https://github.com/runeazy/runeazy-learn/issues/50)) ([2c6f10e](https://github.com/runeazy/runeazy-learn/commit/2c6f10eee965a5f3feb8d5f74c864abd3826d962))
* **learn:** name every source in the 165 tools and cloud lessons, and track them in the ledger ([#28](https://github.com/runeazy/runeazy-learn/issues/28)) ([c34c66e](https://github.com/runeazy/runeazy-learn/commit/c34c66e47bc87b70e08090d4b7684271a774d992))
* **learn:** teach the valkey 9.2.2 replica election delay in the automatic failover lesson ([#49](https://github.com/runeazy/runeazy-learn/issues/49)) ([41d49f9](https://github.com/runeazy/runeazy-learn/commit/41d49f9c2be744fb951a22cab76dc7038f6dd375))
* **learn:** use known part types so four lesson stages draw ([#43](https://github.com/runeazy/runeazy-learn/issues/43)) ([37178aa](https://github.com/runeazy/runeazy-learn/commit/37178aae4535a781446d6573106895b8aa3fec7a))


### Performance Improvements

* **learn:** load hook pictures on demand instead of in the lesson catalogue ([#30](https://github.com/runeazy/runeazy-learn/issues/30)) ([836f3f2](https://github.com/runeazy/runeazy-learn/commit/836f3f2335503ff8195affd15296eeb1c549f3b7))
