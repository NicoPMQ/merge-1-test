(() => {
    // Téléphone, tablette et ordinateur à petite mémoire : les mêmes dessins, bien plus légers. ?leger=1 ou ?leger=0 pour comparer.
    const force = new URLSearchParams(location.search).get("leger");
    if (force === "0" || (force !== "1" && window.matchMedia?.("(pointer: coarse)")?.matches !== true && !(navigator.deviceMemory < 8))) return;
    const paquets = {"index.pck":{"bytes":32710164,"type":"application/octet-stream","sha256":"710302b43e3b956304fadc6a9a34dab01e094ae0d50655123238022c0e1bfbf9","startup":true,"parts":[{"path":"payload/leger-index-base-00-cda755bfc730dfa6.gz","rawBytes":4194304,"compressedBytes":4051465,"sha256":"cda755bfc730dfa6b43bf70ca9b8d52ab0af06f25ab1b70229c53102a1b26f43"},{"path":"payload/leger-index-base-01-436c1e4afb5dd3ef.gz","rawBytes":4194304,"compressedBytes":4106065,"sha256":"436c1e4afb5dd3ef256432e375b3bd8a75ca8a8e662225714a99fc6cfbf422f9"},{"path":"payload/leger-index-base-02-41415df9836db84f.gz","rawBytes":4194304,"compressedBytes":4041780,"sha256":"41415df9836db84f0573bb77bf4d4a90797b87e01f2c0380515d3a66eb96cd33"},{"path":"payload/leger-index-base-03-1ee6d201bde4a9bf.gz","rawBytes":4194304,"compressedBytes":2849209,"sha256":"1ee6d201bde4a9bff2f7f52377e6f0505d15f7c6c9a7d8722182313402e39d27"},{"path":"payload/leger-index-base-04-736afbb4e10ac1cb.gz","rawBytes":4194304,"compressedBytes":893127,"sha256":"736afbb4e10ac1cbd2a11365fc8ae6633a6baefef5da4dc548714058f9b8c223"},{"path":"payload/leger-index-base-05-fb34d169f25a14a3.gz","rawBytes":4194304,"compressedBytes":1138071,"sha256":"fb34d169f25a14a3f2b513acaf117cc27d9ffbf52003dfd00bc028b9c3390ce7"},{"path":"payload/leger-index-base-06-ef19df02a1fac5e1.gz","rawBytes":4194304,"compressedBytes":2648003,"sha256":"ef19df02a1fac5e1e26b3cb62bdbb344c35711d27e337023588a1aee4f6f9c9b"},{"path":"payload/leger-index-base-07-817ffb311fc1fa7a.gz","rawBytes":3350036,"compressedBytes":2866675,"sha256":"817ffb311fc1fa7abdf261e47501768a2918a31bc651e82aeb5d0d0e18b82c51"}]},"chapter-content.pck":{"bytes":77797360,"type":"application/octet-stream","sha256":"6a32561e3b6b9c85e905b257fb5f1baaca571324935b6fbf6f92845fb23d7e61","startup":false,"parts":[{"path":"payload/leger-chapter-content-00-1ecb0edbd39073bd.gz","rawBytes":4194304,"compressedBytes":4133857,"sha256":"1ecb0edbd39073bddf44368ae0a537b022e32b513004c2672ef5f6576299ec4d"},{"path":"payload/leger-chapter-content-01-fd946793df5966f8.gz","rawBytes":4194304,"compressedBytes":4087897,"sha256":"fd946793df5966f816091062f7cd966c88adb77a991c3b758485f071b0526697"},{"path":"payload/leger-chapter-content-02-c1138bb570eaf9d9.gz","rawBytes":4194304,"compressedBytes":4031532,"sha256":"c1138bb570eaf9d91f5d6974a8d51492693492027983ba9af62f8e9030ea4239"},{"path":"payload/leger-chapter-content-03-1bcb6ddd09e6ba37.gz","rawBytes":4194304,"compressedBytes":4101814,"sha256":"1bcb6ddd09e6ba37d8ae84376c8bd610a614161c352f66bb6bd45097046c8f7a"},{"path":"payload/leger-chapter-content-04-fcdcba63283c8488.gz","rawBytes":4194304,"compressedBytes":4097003,"sha256":"fcdcba63283c8488a1b2409772a6f1a07c739c99588c3ab79afad54711bb31b0"},{"path":"payload/leger-chapter-content-05-b824d81ef8f3c1ff.gz","rawBytes":4194304,"compressedBytes":4127894,"sha256":"b824d81ef8f3c1ff5a2ccd107fcdb35fb8ca5a0e22c1d1b5246c6f6bfa6873f8"},{"path":"payload/leger-chapter-content-06-3bdd4d0837a9673c.gz","rawBytes":4194304,"compressedBytes":4151599,"sha256":"3bdd4d0837a9673c45a8721e1e60d56ce0502ddab3962982fe284c7e27cf2156"},{"path":"payload/leger-chapter-content-07-33721dda19cb85d5.gz","rawBytes":4194304,"compressedBytes":4194044,"sha256":"33721dda19cb85d540734bf4f682bed599b259c4a6ac15a045500ec1e2a2e0d4"},{"path":"payload/leger-chapter-content-08-d1ed18f780be2f38.gz","rawBytes":4194304,"compressedBytes":4194380,"sha256":"d1ed18f780be2f38f6663b59c5807d00b71fab5e3b81578940f85f2d1e12415f"},{"path":"payload/leger-chapter-content-09-6d6b7e8f6d560cdd.gz","rawBytes":4194304,"compressedBytes":4193932,"sha256":"6d6b7e8f6d560cdd26bef7c45abc1d5ec8d5e5363fe3fc3cbc13212b7173a15e"},{"path":"payload/leger-chapter-content-10-350ac2f77d534eb8.gz","rawBytes":4194304,"compressedBytes":4181092,"sha256":"350ac2f77d534eb808253bf6bb5a620b5c8d31dc4d95f587e6f11b1e7fcab7a2"},{"path":"payload/leger-chapter-content-11-8dfbd85da0da8522.gz","rawBytes":4194304,"compressedBytes":4126194,"sha256":"8dfbd85da0da8522957ca03efd1ef4a02e8d76ff198e69843130479d5c9b0a4d"},{"path":"payload/leger-chapter-content-12-204328bc9fdff5f4.gz","rawBytes":4194304,"compressedBytes":4124691,"sha256":"204328bc9fdff5f4466607dc26bb029f5f4025a8db399c1e1c544745a8acf47b"},{"path":"payload/leger-chapter-content-13-03a81fda35d5ce37.gz","rawBytes":4194304,"compressedBytes":4125787,"sha256":"03a81fda35d5ce37d7077912be3d6d60d9df19c0bb9079c11ea180c410e10f7c"},{"path":"payload/leger-chapter-content-14-7c73ae90f3511261.gz","rawBytes":4194304,"compressedBytes":4123205,"sha256":"7c73ae90f35112617c53c4e35dedad8b06618444b1bbda6f926cf49724f0d574"},{"path":"payload/leger-chapter-content-15-560e5f0f848bb91a.gz","rawBytes":4194304,"compressedBytes":4124149,"sha256":"560e5f0f848bb91a129e1456912a01fc736b10daabae47b835371ba243dd53f8"},{"path":"payload/leger-chapter-content-16-6970fed13e9849cf.gz","rawBytes":4194304,"compressedBytes":3949440,"sha256":"6970fed13e9849cff32923f76cf1f80e6579146653be936d62107209c1471ae4"},{"path":"payload/leger-chapter-content-17-cea3b96b252675ec.gz","rawBytes":4194304,"compressedBytes":4068963,"sha256":"cea3b96b252675ec579ab3f454c474da8efe97f47c18dc01c5cb70bfee2a26c3"},{"path":"payload/leger-chapter-content-18-0badd8c50c83764e.gz","rawBytes":2299888,"compressedBytes":2011110,"sha256":"0badd8c50c83764e42c42b8f8e35a11882974ac58113be02353fe5a24ffed0ad"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":48520132,"type":"application/octet-stream","sha256":"f4d6b3599e8b2f6714ff3d986069d4669e9aa3aaf36b822e41e5b5978edd32ab","startup":false,"parts":[{"path":"payload/leger-chapter-street-00-1cb73740c8cdc335.gz","rawBytes":4194304,"compressedBytes":4093560,"sha256":"1cb73740c8cdc335a64af0c9cb6ebaf4cd58ced066e7ff85b6950c9d04cf3d7f"},{"path":"payload/leger-chapter-street-01-4e62964ef9f7ba3a.gz","rawBytes":4194304,"compressedBytes":4135096,"sha256":"4e62964ef9f7ba3a2123601910918fca803389af078050fb46a7d2803e411867"},{"path":"payload/leger-chapter-street-02-31f2b2764fcdf143.gz","rawBytes":4194304,"compressedBytes":4110672,"sha256":"31f2b2764fcdf14381df5926e8cae45edb67f535ad059497e416c9b3dfac106d"},{"path":"payload/leger-chapter-street-03-60a761c7298dfeb1.gz","rawBytes":4194304,"compressedBytes":4096647,"sha256":"60a761c7298dfeb11d1ff6f049dea8e6aa877c570448e1e86d81aebbb7991ead"},{"path":"payload/leger-chapter-street-04-85b90a52c6de3feb.gz","rawBytes":4194304,"compressedBytes":4125542,"sha256":"85b90a52c6de3feb66cfff7b0b12a9f544365ff74fa9a0d795e26aae17b5ebea"},{"path":"payload/leger-chapter-street-05-8963ce55f9146277.gz","rawBytes":4194304,"compressedBytes":4155661,"sha256":"8963ce55f9146277c69615c1835b917b4241adeae127880f499a4fe9061c05b6"},{"path":"payload/leger-chapter-street-06-149d9fe48982f813.gz","rawBytes":4194304,"compressedBytes":4014890,"sha256":"149d9fe48982f813f2bfc8d7dcfdb413ffb82d4dce05881a0de5896beb8b7bae"},{"path":"payload/leger-chapter-street-07-8304521349f7cdd0.gz","rawBytes":4194304,"compressedBytes":4153644,"sha256":"8304521349f7cdd05abe2f99d4bd677c7e077b6b0a072e29ba3acfbaf54a96bd"},{"path":"payload/leger-chapter-street-08-6de1b18fbe68f0b7.gz","rawBytes":4194304,"compressedBytes":4157246,"sha256":"6de1b18fbe68f0b77a3cc7c7603037b6146926452082d75df3c76045415c0a68"},{"path":"payload/leger-chapter-street-09-7438847817999fcb.gz","rawBytes":4194304,"compressedBytes":4008411,"sha256":"7438847817999fcbd4b7443cbb53a2378c58c00d2e0389000991ff8888df5bab"},{"path":"payload/leger-chapter-street-10-ec2a299838aed7fd.gz","rawBytes":4194304,"compressedBytes":4172903,"sha256":"ec2a299838aed7fd3f6f65d4efb3bf374f347c4176cd4527a08e2e34776cb4fb"},{"path":"payload/leger-chapter-street-11-5e64676aab58a4ec.gz","rawBytes":2382788,"compressedBytes":2339944,"sha256":"5e64676aab58a4ec3daa66643b87f479bcc7d7d9e86b21ab48ec5009cb8848dd"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":23420840,"type":"application/octet-stream","sha256":"7e8f4bc9919fb2b6a4af01bf00614b7ef664e433cb640cd515098125307af794","startup":false,"parts":[{"path":"payload/leger-chapter-alley-00-412a8b4395f8fc8c.gz","rawBytes":4194304,"compressedBytes":4150314,"sha256":"412a8b4395f8fc8c811afdcdd44edee2e7a870d76811bf7f17e7461d4ebaec6c"},{"path":"payload/leger-chapter-alley-01-36059b7f68260766.gz","rawBytes":4194304,"compressedBytes":4184928,"sha256":"36059b7f6826076647e5ea2a610b99b4384ac0292981ca7432cb86e63bd2667e"},{"path":"payload/leger-chapter-alley-02-4574df1882d09d68.gz","rawBytes":4194304,"compressedBytes":4172916,"sha256":"4574df1882d09d68a73f0dc2b9a0fda71f0250a695c65119c395a274e6c2eed2"},{"path":"payload/leger-chapter-alley-03-6d2a4a6fe423e1bf.gz","rawBytes":4194304,"compressedBytes":4039174,"sha256":"6d2a4a6fe423e1bff94be54171b780584ed904233598dbf6793c19133d01a365"},{"path":"payload/leger-chapter-alley-04-6e12b29596d3c4a0.gz","rawBytes":4194304,"compressedBytes":4188327,"sha256":"6e12b29596d3c4a08134f65e5bbb02cda1b0e03bab505fc706753514b4486654"},{"path":"payload/leger-chapter-alley-05-782e1fb513a6868f.gz","rawBytes":2449320,"compressedBytes":2431886,"sha256":"782e1fb513a6868f5d8fa40c893b9f2d0248b9921d431173d9de6f77fa37d35f"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":30934876,"type":"application/octet-stream","sha256":"e3a834c1255198c91df9bea4547853ac24cc5dda16a934d34faf49041c47ecc1","startup":false,"parts":[{"path":"payload/leger-chapter-roboshack-00-db3b653c1356bfd9.gz","rawBytes":4194304,"compressedBytes":4133618,"sha256":"db3b653c1356bfd95f896ad869e154a338debf6009a2f331f09eb55f8ff4921a"},{"path":"payload/leger-chapter-roboshack-01-073a57251247d8c8.gz","rawBytes":4194304,"compressedBytes":4106234,"sha256":"073a57251247d8c8ee921de742ef3922c7330cd77bf9bf9adcc3aa278bf1e1d6"},{"path":"payload/leger-chapter-roboshack-02-dc09728373b08ec7.gz","rawBytes":4194304,"compressedBytes":4025433,"sha256":"dc09728373b08ec788f325ea3cbf05ed144d385b76101f9a385ac0adf99ee5a2"},{"path":"payload/leger-chapter-roboshack-03-365461d199a34fae.gz","rawBytes":4194304,"compressedBytes":4088411,"sha256":"365461d199a34fae88995c8d87c38af872f1318fdec43bb42ea95f6b1e2663d9"},{"path":"payload/leger-chapter-roboshack-04-926a96f7afa470a2.gz","rawBytes":4194304,"compressedBytes":4173902,"sha256":"926a96f7afa470a277ac4b6184a737a31fc13dec3f7d511823ea32ab62bb1b2c"},{"path":"payload/leger-chapter-roboshack-05-e5a14d3586deec2e.gz","rawBytes":4194304,"compressedBytes":4171743,"sha256":"e5a14d3586deec2edb6235bbfd732810e32ae332c28e18e9c9b78fd01c69d13d"},{"path":"payload/leger-chapter-roboshack-06-447fbe8692456d73.gz","rawBytes":4194304,"compressedBytes":4175506,"sha256":"447fbe8692456d73384ff24b197b29b97f7fc1d18dd440155a962bba0a985644"},{"path":"payload/leger-chapter-roboshack-07-0c15349b2e806b29.gz","rawBytes":1574748,"compressedBytes":1551750,"sha256":"0c15349b2e806b29d373dbb6d7d481b6467bc07bd0564e2893f0bc7cfdb19c7a"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-staff_room.pck":{"bytes":4447160,"type":"application/octet-stream","sha256":"84d32a21e7df0815bd4ae14e34c756829ef40944c0951702b1064c74d321f45c","startup":false,"parts":[{"path":"payload/leger-chapter-staff_room-00-6dd023246f2e3070.gz","rawBytes":4194304,"compressedBytes":4030043,"sha256":"6dd023246f2e3070842d257226c1228faaab93938e639af926783d16571bc30a"},{"path":"payload/leger-chapter-staff_room-01-a25f43ad22a0aea9.gz","rawBytes":252856,"compressedBytes":237344,"sha256":"a25f43ad22a0aea9e09a2cadd9406ed8e818e3e0fe42e49871dfc35c460289a5"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}},"chapter-sperm_bank.pck":{"bytes":3697804,"type":"application/octet-stream","sha256":"bc447ec3c92d7147d22fb04c7f5dc2dea2a584837a98f86cbe550b558c257651","startup":false,"parts":[{"path":"payload/leger-chapter-sperm_bank-00-812a7df8ebe899b0.gz","rawBytes":3697804,"compressedBytes":3568774,"sha256":"812a7df8ebe899b059794b7b773722f801a7341981e7ae61d1e73e66b64eb6f0"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-terminus.pck":{"bytes":30952476,"type":"application/octet-stream","sha256":"d24ffc5bc5a708929312654b3d160b2698285869ea77333611ede33718cce0d6","startup":false,"parts":[{"path":"payload/leger-chapter-terminus-00-4c0eab1e0c9a2f6b.gz","rawBytes":4194304,"compressedBytes":4167273,"sha256":"4c0eab1e0c9a2f6b5ed0c5b0e545573e1683fae4dd2acd616a5e4abddef62c80"},{"path":"payload/leger-chapter-terminus-01-b3d56784490e9431.gz","rawBytes":4194304,"compressedBytes":4115587,"sha256":"b3d56784490e943192175f3316d154b617e8c1d0b3965247a5444b174259c717"},{"path":"payload/leger-chapter-terminus-02-1ec2acc4144bbe26.gz","rawBytes":4194304,"compressedBytes":4092031,"sha256":"1ec2acc4144bbe26d9b912483a6420b0acc061f8f6c6eee6a3d1e67dc5e98ff2"},{"path":"payload/leger-chapter-terminus-03-11c7eb3e50c7272c.gz","rawBytes":4194304,"compressedBytes":4120221,"sha256":"11c7eb3e50c7272ceda5af598e5f9fc55582dae02018e7025225c2ec3d6f58fd"},{"path":"payload/leger-chapter-terminus-04-2df8deb6582da211.gz","rawBytes":4194304,"compressedBytes":4127139,"sha256":"2df8deb6582da2118675cc54750edd5a116b540d0a3e36304a8e4a7ef53d0f33"},{"path":"payload/leger-chapter-terminus-05-469a88ee47ca0c22.gz","rawBytes":4194304,"compressedBytes":4090520,"sha256":"469a88ee47ca0c222c8bd674329f7cf78feefa829b6a8a8f96d13734e953d04e"},{"path":"payload/leger-chapter-terminus-06-90d985320cac1217.gz","rawBytes":4194304,"compressedBytes":4104001,"sha256":"90d985320cac1217959ddac87c3fdc70964ea54e7a6d647e8a4fb8b2d64eb2d7"},{"path":"payload/leger-chapter-terminus-07-f2ee638f669cebf1.gz","rawBytes":1592348,"compressedBytes":1580274,"sha256":"f2ee638f669cebf16b3b058b60769c3771630763fcf7bb7eae4e25eb9f2d770b"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_terminus/terminus_main_hd.webp"],"stage":"terminus"}},"chapter-comptoir.pck":{"bytes":40225192,"type":"application/octet-stream","sha256":"d0febeba52e5b3707db5435ffe8246688ddabaa7bcb87cf54cdfdc1c104009bf","startup":false,"parts":[{"path":"payload/leger-chapter-comptoir-00-1bdba1e1cf3c1016.gz","rawBytes":4194304,"compressedBytes":4027122,"sha256":"1bdba1e1cf3c10162fdd41ab522f16fa366d590fb9ba7fb4b0afde3e8135b5cf"},{"path":"payload/leger-chapter-comptoir-01-677c4a26c5fce606.gz","rawBytes":4194304,"compressedBytes":4141930,"sha256":"677c4a26c5fce60632136413fdb762618b53edb9a3a69262b597c673d7269cbe"},{"path":"payload/leger-chapter-comptoir-02-7697aa98a8add677.gz","rawBytes":4194304,"compressedBytes":4172316,"sha256":"7697aa98a8add67771406db1d54884895761d5fc78e6ee6735b0467cc8e7600e"},{"path":"payload/leger-chapter-comptoir-03-2f7420642bcea9c6.gz","rawBytes":4194304,"compressedBytes":4173444,"sha256":"2f7420642bcea9c673a376f6d9c34f4dd9689e3108aed77126a9758f485dc01e"},{"path":"payload/leger-chapter-comptoir-04-7ee412e561868be9.gz","rawBytes":4194304,"compressedBytes":3798807,"sha256":"7ee412e561868be9482c0ed7257a274c1c5eb60b9107176e605157cff0603031"},{"path":"payload/leger-chapter-comptoir-05-2322e34e2da3b4f1.gz","rawBytes":4194304,"compressedBytes":4111999,"sha256":"2322e34e2da3b4f17317331394ec594f15a7719e9e35066cf9f90da7ef042bd6"},{"path":"payload/leger-chapter-comptoir-06-f4f72051e949b35a.gz","rawBytes":4194304,"compressedBytes":4147926,"sha256":"f4f72051e949b35a461ddc8b4d15dbe00fd4c8d484438e42d3f1204e0d55faad"},{"path":"payload/leger-chapter-comptoir-07-ad4cd134aad43487.gz","rawBytes":4194304,"compressedBytes":4104072,"sha256":"ad4cd134aad4348759fe3e081cebbcc623993721f5520bd6607e9edc01e9943c"},{"path":"payload/leger-chapter-comptoir-08-42963361a6c6920d.gz","rawBytes":4194304,"compressedBytes":4098480,"sha256":"42963361a6c6920d3fc2f8dade0a366d13aa9c546e3bdd0ecb639b1e762b73d8"},{"path":"payload/leger-chapter-comptoir-09-e695c7a0b30c89b3.gz","rawBytes":2476456,"compressedBytes":2239314,"sha256":"e695c7a0b30c89b3749ca8d8582167ec82954f1dc530cb938eb53693eec6a1f6"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/bar.dat"],"stage":"comptoir"}},"chapter-attentes.pck":{"bytes":41115032,"type":"application/octet-stream","sha256":"77437ea22f7211199298156bb0a7211a9a67317d7dcbf93fc485dd230b60730c","startup":false,"parts":[{"path":"payload/leger-chapter-attentes-00-c9a968945d79dbde.gz","rawBytes":4194304,"compressedBytes":4033394,"sha256":"c9a968945d79dbde237e54e6808c258b862165cc9d44501de52d548fa26e7bf1"},{"path":"payload/leger-chapter-attentes-01-f82fd84613d269ba.gz","rawBytes":4194304,"compressedBytes":3905901,"sha256":"f82fd84613d269ba21dd8508834a92dbbb2a219ee237b08d4899534f0e986c4d"},{"path":"payload/leger-chapter-attentes-02-872978bca8298fbf.gz","rawBytes":4194304,"compressedBytes":3973393,"sha256":"872978bca8298fbf11ee87ec0b778ee4d2ed7b504852370b658b33c479e76c36"},{"path":"payload/leger-chapter-attentes-03-116dc69f4acad640.gz","rawBytes":4194304,"compressedBytes":3973882,"sha256":"116dc69f4acad64015c94dad3ab0974abe5dfe90f592db73d0b3a65545ab0025"},{"path":"payload/leger-chapter-attentes-04-96d5b9c5223650ef.gz","rawBytes":4194304,"compressedBytes":3901882,"sha256":"96d5b9c5223650efe830fc8f24189bd39783737772969be164dcbda99e5348e9"},{"path":"payload/leger-chapter-attentes-05-c820b1a0abba19cd.gz","rawBytes":4194304,"compressedBytes":4113622,"sha256":"c820b1a0abba19cd84b94ddce070d8804841d457514a1ba89d2e68aff1af568d"},{"path":"payload/leger-chapter-attentes-06-c7a1ac26630c9eb7.gz","rawBytes":4194304,"compressedBytes":4130018,"sha256":"c7a1ac26630c9eb76286f8e5fade48630dfa07a362ba854e077fcc89a2fe7240"},{"path":"payload/leger-chapter-attentes-07-81859bad5dc4ed21.gz","rawBytes":4194304,"compressedBytes":4190667,"sha256":"81859bad5dc4ed21c1b5e4277cd27b63e949861f5c4f9b28f479b1eaed5dd7b5"},{"path":"payload/leger-chapter-attentes-08-56dffc1304441aa7.gz","rawBytes":4194304,"compressedBytes":4193665,"sha256":"56dffc1304441aa75178c1ef2b364adef51648df101de0f5f445e4ffe09642c5"},{"path":"payload/leger-chapter-attentes-09-023f75b4a1b734db.gz","rawBytes":3366296,"compressedBytes":3347096,"sha256":"023f75b4a1b734db2107101baaa0be1afc79684e6104713b7e276fb29197c8ea"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/attentes_jeu.dat"],"stage":"attentes"}},"chapter-lazare.pck":{"bytes":83007856,"type":"application/octet-stream","sha256":"bf5e10a5778bdca4129d897000de33f1987abb620362655a1960b301caadd2a4","startup":false,"parts":[{"path":"payload/leger-chapter-lazare-00-6fe132cd50b9ef78.gz","rawBytes":4194304,"compressedBytes":4194399,"sha256":"6fe132cd50b9ef7857c011254ab52f8b25f1c878b3f9f102ffb5fbfd02ad8023"},{"path":"payload/leger-chapter-lazare-01-6eb0b13e6be53a11.gz","rawBytes":4194304,"compressedBytes":4194036,"sha256":"6eb0b13e6be53a11b0dda16bfcb7d8438aa042a2c4eda3bb2e1063f084dd408f"},{"path":"payload/leger-chapter-lazare-02-fc32338126a0c87b.gz","rawBytes":4194304,"compressedBytes":4192282,"sha256":"fc32338126a0c87b5ccd6422ff7a82084a3507c2526fb487f5f8d5d0735cef76"},{"path":"payload/leger-chapter-lazare-03-ef463f7126bf82bb.gz","rawBytes":4194304,"compressedBytes":4192427,"sha256":"ef463f7126bf82bb8c47dcc1dd17af5196fefaa737f94dfa87ba2956517d2410"},{"path":"payload/leger-chapter-lazare-04-b9e96959c32a0206.gz","rawBytes":4194304,"compressedBytes":4192910,"sha256":"b9e96959c32a0206dd5e0eeb06e6b4d76c95b85f34f44c3f5f0e7057d7c6f1f5"},{"path":"payload/leger-chapter-lazare-05-42547191a67b9bea.gz","rawBytes":4194304,"compressedBytes":4192739,"sha256":"42547191a67b9bea18a4412848b25b56a99a44777d071112853afb21d00d3d44"},{"path":"payload/leger-chapter-lazare-06-b8d597dee002824a.gz","rawBytes":4194304,"compressedBytes":4192222,"sha256":"b8d597dee002824a774ccf16142f3bfc5dfdb40c0bdfe22274376f5307555157"},{"path":"payload/leger-chapter-lazare-07-95c9e3e05568ddc0.gz","rawBytes":4194304,"compressedBytes":4192737,"sha256":"95c9e3e05568ddc00cb0605ba29e2b8b7566c1c17fb164b4caa92000e10f44f3"},{"path":"payload/leger-chapter-lazare-08-37cfecd033d713db.gz","rawBytes":4194304,"compressedBytes":4193948,"sha256":"37cfecd033d713db2f8a642807407308e87181d74ed907085b39d6df88ae7a88"},{"path":"payload/leger-chapter-lazare-09-bdf663958247616c.gz","rawBytes":4194304,"compressedBytes":4189275,"sha256":"bdf663958247616ca07ce18e38b2c4a25ce2f0889d16cc4aadde51d56b53efaf"},{"path":"payload/leger-chapter-lazare-10-a9a11b5c49919971.gz","rawBytes":4194304,"compressedBytes":4190681,"sha256":"a9a11b5c499199719817c0e18f24c509bc6a422d424231c192bfc1979edece33"},{"path":"payload/leger-chapter-lazare-11-ecbf46c154007d9b.gz","rawBytes":4194304,"compressedBytes":4187781,"sha256":"ecbf46c154007d9bfefdd6f0d355965a9998201a17a5ccd825de260896a4062d"},{"path":"payload/leger-chapter-lazare-12-91ebbb78677761b9.gz","rawBytes":4194304,"compressedBytes":4190526,"sha256":"91ebbb78677761b9664bf1278d706625a9798a1ca7ddd065e11d8d328484c17b"},{"path":"payload/leger-chapter-lazare-13-f59a12ee274edf72.gz","rawBytes":4194304,"compressedBytes":4185784,"sha256":"f59a12ee274edf727361703c7b38e607212bb1b9d16d6266837c39c9873b63d9"},{"path":"payload/leger-chapter-lazare-14-39851638541318f9.gz","rawBytes":4194304,"compressedBytes":4188097,"sha256":"39851638541318f9657412af034b4b034fa74542b217949409da4b87ee3d9387"},{"path":"payload/leger-chapter-lazare-15-04eb32dffa115e86.gz","rawBytes":4194304,"compressedBytes":4188236,"sha256":"04eb32dffa115e866dbc74600d834ea6cced745c8f3e6b85e295490d62096c64"},{"path":"payload/leger-chapter-lazare-16-704d2189b1327bd1.gz","rawBytes":4194304,"compressedBytes":4184713,"sha256":"704d2189b1327bd13f353b350023332b20bb9b1bb8619f70b1fe58bb949b557b"},{"path":"payload/leger-chapter-lazare-17-7d4ef96893d4696c.gz","rawBytes":4194304,"compressedBytes":4186361,"sha256":"7d4ef96893d4696cb6a81379bec2b3d20088be2b1ce244fcbb1c3fd5dab7d0d2"},{"path":"payload/leger-chapter-lazare-18-95c90526295f60d0.gz","rawBytes":4194304,"compressedBytes":4034186,"sha256":"95c90526295f60d0aab8d3f7548d9b8905888b3680412fe90fc20f15c0ba8ec0"},{"path":"payload/leger-chapter-lazare-19-9cc78896909dc900.gz","rawBytes":3316080,"compressedBytes":2999963,"sha256":"9cc78896909dc9006eb49390508462241617b78046539cd303dd2d4d01d46165"}],"chapter":{"sample_resources":["res://game/world/lazare_actions/lazare.dat"],"stage":"lazare"}}};
    window.MergeLeger = { paquets, regler(config) { config.fileSizes["index.pck"] = paquets["index.pck"].bytes; } };
})();
(function installMergePayloadFetch(payloads) {
    "use strict";

    const nativeFetch = window.fetch.bind(window);
    const mobile = window.matchMedia?.("(pointer: coarse)")?.matches === true;

    // Keep the reader and decoded prefix. On phones, a tab switch stops
    // requesting parts and handing chunks to Godot. Never pause boot or saves.
    function waitForPage(signal) {
        return new Promise((resolve, reject) => {
            function check() {
                if (document.hidden && !signal?.aborted) return;
                document.removeEventListener("visibilitychange", check);
                signal?.removeEventListener("abort", check);
                if (signal?.aborted) reject(signal.reason);
                else resolve();
            }
            document.addEventListener("visibilitychange", check);
            signal?.addEventListener("abort", check, {once:true});
            check();
        });
    }

    function transferTimeout(controller, remaining) {
        let timer, started;
        function update() {
            if (timer !== undefined) {
                clearTimeout(timer);
                remaining = Math.max(0,remaining-(performance.now()-started));
                timer = undefined;
            }
            if (!mobile || !document.hidden) {
                if (mobile) started = performance.now();
                timer = setTimeout(()=>controller.abort(), remaining);
            }
        }
        if (mobile) document.addEventListener("visibilitychange",update);
        update();
        return () => {
            if (mobile) document.removeEventListener("visibilitychange",update);
            clearTimeout(timer);
        };
    }
    const base = new URL("./", document.baseURI);
    const byPath = new Map(
        Object.entries(payloads).map(([path, spec]) => [new URL(path, base).pathname, spec]),
    );
    const locations = ["street", "alley", "roboshack", "sperm_bank", "staff_room", "terminus"];
    const voices = Object.create(null);
    let voiceRooms = false;
    for (const [path, spec] of Object.entries(payloads)) {
        if (!spec.voice) continue;
        const {language, stage} = spec.voice;
        const key = stage ? language + "-" + stage : language;
        if (!["fr", "en"].includes(language) || (stage !== undefined && !locations.includes(stage)) ||
            path !== "voices-" + key + ".pck" || Object.hasOwn(voices, key))
            throw new Error("Paquet de voix inconnu " + path);
        if (stage) voiceRooms = true;
        voices[key] = {
            url: new URL(path, base).href,
            bytes: spec.bytes,
            sha256: spec.sha256,
            sample_resource: spec.voice.sample_resource,
            fallback_language: spec.voice.fallback_language,
        };
    }
    if (voiceRooms) for (const lang of ["fr", "en"]) {
        if (!voices[lang] || !locations.every(room => (voices[lang + "-" + room] || (lang === "en" && room === "terminus")) && payloads["chapter-" + room + ".pck"]))
            throw new Error("Découpage incomplet des voix " + lang);
    }
    const voiceManifest = JSON.stringify({
        version: 1,
        mode: Object.keys(voices).length > 0 ? "split" : "bundled",
        ...(voiceRooms ? { by_scene: true } : {}),
        packs: voices,
    });
    Object.defineProperty(window, "MergeVoicePacks", {
        value: Object.freeze({ manifest_json: () => voiceManifest, stream: streamVoice }),
    });
    const allowedVideoIds = new Set(["logo_intro", "intro_new_game", "premium_main_background_loop", "intro_new_game_en"]);
    const videos = Object.entries(payloads).filter(([, spec]) => spec.videoFallback);
    const videoWitness = id => `res://game/media/video/${id}.ogv`;
    const legacyVideo = videos.find(([path, spec]) => path === "videos-fallback.pck" &&
        !Object.hasOwn(spec.videoFallback, "id") && spec.videoFallback.sample_resource === videoWitness("logo_intro"));
    const videosById = new Map(videos.filter(([path, spec]) => {
        const { id, sample_resource: witness } = spec.videoFallback;
        return allowedVideoIds.has(id) && path === `video-fallback-${id}.pck` && witness === videoWitness(id);
    }).map(entry => [entry[1].videoFallback.id, entry]));
    function selectVideo(id) {
        if (id === undefined || id === "") return legacyVideo;
        return allowedVideoIds.has(id) ? videosById.get(id) ?? legacyVideo : undefined;
    }
    function videoManifest(id) {
        const video = selectVideo(id);
        if (!video) return "{}";
        const [path, spec] = video;
        return JSON.stringify({ url: new URL(path, base).href, bytes: spec.bytes, sha256: spec.sha256,
            sample_resource: spec.videoFallback.sample_resource, ...(spec.videoFallback.id ? { id: spec.videoFallback.id } : {}) });
    }
    async function fetchVideoBytes(reload, callback, id) {
        const video = selectVideo(id);
        let bytes = null;
        if (video) {
            const controller = new AbortController();
            const stopTimeout = transferTimeout(controller, 45000);
            try {
                const url = new URL(video[0], base);
                if (reload) url.searchParams.set("merge-video-reload", "1");
                const incoming = await window.fetch(url, { signal: controller.signal });
                if (incoming.ok && Number(incoming.headers.get("Content-Length")) === video[1].bytes) {
                    const data = await incoming.arrayBuffer();
                    if (data.byteLength === video[1].bytes) bytes = new Uint8Array(data);
                }
            } catch {
                // The Godot caller performs one retry and may continue with the media skipped.
            } finally {
                stopTimeout();
            }
        }
        callback(bytes);
    }
    function streamVideo(reload, writeChunk, complete, id) {
        return streamPayload(selectVideo(id)?.[1], reload, writeChunk, complete, 45000, 256 * 1024);
    }
    function beginVideo(reload, writeChunk, complete, id) {
        const controller = new AbortController();
        void streamPayload(selectVideo(id)?.[1], reload, writeChunk, complete, 45000, 256 * 1024, controller);
        return Object.freeze({ cancel: () => controller.abort() });
    }
    Object.defineProperty(window, "MergeVideoFallback", {
        value: Object.freeze({ manifest_json: videoManifest, fetch_bytes: fetchVideoBytes, stream: streamVideo, begin: beginVideo }),
    });
    const chapterFilename = "chapter-content.pck";
    const remainderFilename = "chapter-remainder.pck";

    function chapterBridge(filename) {
        const spec = payloads[filename];
        const manifest = JSON.stringify(spec ? {
            url: new URL(filename, base).href,
            bytes: spec.bytes,
            sha256: spec.sha256,
            sample_resources: spec.chapter.sample_resources,
            ...(spec.chapter.stage ? { stage: spec.chapter.stage } : {}),
        } : {});
        let transfer = null;
        let reload = false;
        function download(progressCallback) {
            if (!spec) return Promise.reject(new Error("Le contenu du chapitre est déjà compris dans le jeu."));
            if (!transfer) {
                transfer = { callbacks: new Set(), decoded: 0, promise: null };
                const current = transfer;
                current.promise = Promise.resolve().then(() => receiveChapter(spec, current, reload)).then(bytes => {
                    reload = false;
                    return bytes;
                }, error => {
                    reload = true;
                    throw error;
                }).finally(() => {
                    transfer = null;
                });
            }
            if (typeof progressCallback === "function" && !transfer.callbacks.has(progressCallback)) {
                transfer.callbacks.add(progressCallback);
                publishChapterProgress(progressCallback, transfer.decoded);
            }
            return transfer.promise;
        }
        const blockSize = spec?.chapter.stage ? 256 * 1024 : 0;
        return Object.freeze({ manifest_json: () => manifest, download,
            stream: (refresh, writeChunk, complete) => streamPayload(spec, refresh, writeChunk, complete, 3600000, blockSize) });
    }

    function publishChapterProgress(callback, bytes) {
        try {
            callback(bytes);
        } catch {
            // Playback UI has no ownership of the content transfer.
        }
    }

    async function receiveChapter(spec, transfer, reload) {
        const subtle = window.crypto?.subtle;
        if (!subtle) throw new Error("La vérification du chapitre nécessite un contexte HTTPS sécurisé.");
        const output = new Uint8Array(spec.bytes);
        const reader = reconstruct(spec, undefined, reload).getReader();
        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                if (transfer.decoded + value.byteLength > output.byteLength) {
                    throw new Error("La taille du chapitre est invalide.");
                }
                output.set(value, transfer.decoded);
                transfer.decoded += value.byteLength;
                for (const callback of transfer.callbacks) publishChapterProgress(callback, transfer.decoded);
            }
        } catch (error) {
            await reader.cancel(error).catch(() => {});
            throw error;
        } finally {
            reader.releaseLock();
        }
        if (transfer.decoded !== spec.bytes) throw new Error("Le chapitre téléchargé est incomplet.");
        const digest = new Uint8Array(await subtle.digest("SHA-256", output.buffer));
        const sha256 = Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
        if (sha256 !== spec.sha256) throw new Error("L’empreinte du chapitre téléchargé est invalide.");
        return output.buffer;
    }

    async function streamPayload(spec, reload, writeChunk, complete, timeoutMs, blockSize = 0, controller = new AbortController()) {
        if (!spec) {
            complete(false);
            return;
        }
        const stopTimeout = transferTimeout(controller, timeoutMs);
        const reader = reconstruct(spec, controller.signal, reload).getReader();
        const cancelReader = () => { void reader.cancel(controller.signal.reason).catch(() => {}); };
        controller.signal.addEventListener("abort", cancelReader, { once: true });
        let block = blockSize ? new Uint8Array(blockSize) : null;
        let filled = 0;
        let transferred = 0;
        let valid = false;
        try {
            while (true) {
                const { done, value } = await reader.read();
                if (controller.signal.aborted) throw new Error("La lecture a expiré.");
                if (done) break;
                transferred += value.byteLength;
                if (transferred > spec.bytes) throw new Error("La taille du paquet est invalide.");
                if (!block) {
                    writeChunk(value);
                    continue;
                }
                // Small folded blocks avoid a Godot callback for every decompression fragment.
                for (let offset = 0; offset < value.byteLength;) {
                    if (controller.signal.aborted) throw controller.signal.reason;
                    const take = Math.min(blockSize - filled, value.byteLength - offset);
                    block.set(value.subarray(offset, offset + take), filled);
                    filled += take;
                    offset += take;
                    if (filled === blockSize) {
                        writeChunk(block);
                        block = new Uint8Array(blockSize);
                        filled = 0;
                    }
                }
            }
            valid = transferred === spec.bytes;
            if (valid && filled > 0) writeChunk(block.subarray(0, filled));
        } catch (error) {
            valid = false;
            if (!controller.signal.aborted) await reader.cancel(error).catch(() => {});
        } finally {
            controller.signal.removeEventListener("abort", cancelReader);
            reader.releaseLock();
            stopTimeout();
        }
        complete(valid && !controller.signal.aborted);
    }

    function streamVoice(language, reload, writeChunk, complete) {
        const descriptor = Object.hasOwn(voices, language) ? voices[language] : null;
        const spec = descriptor && byPath.get(new URL(descriptor.url).pathname);
        return streamPayload(spec, reload, writeChunk, complete, 900000, 256 * 1024);
    }

    Object.defineProperty(window, "MergeChapterContent", {
        value: chapterBridge(chapterFilename),
    });
    if (Object.hasOwn(payloads, "chapter-street.pck")) {
        // Each scene owns its current download, observers and retry state.
        for (const stage of locations) {
            const filename = `chapter-${stage}.pck`;
            if (payloads[filename]?.chapter?.stage !== stage || Object.hasOwn(payloads, remainderFilename)) {
                throw new Error(`Découpage du chapitre invalide pour ${filename}.`);
            }
            Object.defineProperty(window, `MergeScene_${stage}`, { value: chapterBridge(filename) });
        }
        for (const stage of ["comptoir", "attentes", "lazare"]) {
            if (payloads[`chapter-${stage}.pck`]) Object.defineProperty(window, `MergeScene_${stage}`, { value: chapterBridge(`chapter-${stage}.pck`) });
        }
    } else if (Object.hasOwn(payloads, remainderFilename)) {
        Object.defineProperty(window, "MergeChapterRemainder", { value: chapterBridge(remainderFilename) });
    }

    function segmentReader(response, part) {
        const encoding = response.headers.get("Content-Encoding")?.trim().toLowerCase();
        const length = response.headers.get("Content-Length");
        // Some CDNs serve the stored .gz as HTTP gzip, which Fetch already decodes.
        // A different advertised length can be an outer gzip wrapper around the stored file.
        if ((encoding === "gzip" || encoding === "x-gzip") &&
                (length === null || Number(length) === part.compressedBytes)) {
            return response.body.getReader();
        }
        if (!("DecompressionStream" in window)) {
            void response.body.cancel().catch(() => {});
            throw new Error("Ce navigateur ne sait pas décompresser les données du jeu.");
        }
        return response.body.pipeThrough(new DecompressionStream("gzip")).getReader();
    }

    // Ce qui est descendu d'avance et pas encore servi : 160 Mo au téléphone, 400 Mo sur ordinateur.
    const RESERVE = (window.MergeLeger ? 160 : 400) * 1e6;
    const FILMS = ["clips/premium_main_background_loop-db6ce31378b397cb.mp4", "clips/intro_new_game_en-f10bb776e5009b9b.mp4", "clips/intro_new_game-e6916652cf74a466.mp4"];
    let enAttente = 0;
    // Chaque morceau est contrôlé ici ; le jeu n'a plus à relire tout le paquet.
    window.MergeSegmentsVerifies = true;
    const avance = new Map();
    // Recevoir et contrôler se fait à part, hors du fil qui dessine le jeu.
    // Le site garde parfois une réponse coincée pour une adresse : la redemander telle quelle, même avec « ?… », retombe dessus (70 s d'attente le 28 déc. 2026).
    // Un morceau muet 3 secondes est donc demandé aussi par une autre écriture de son adresse (un tiret en %2D), sans couper la première : la première réponse complète gagne.
    const OUVRIER = `
        let cache = false;
        const recus = []; // [moment, octets] des 3 dernières secondes, tous morceaux confondus
        const DELAIS = [3000, 4000, 6000, 10000, 15000, 30000];
        function noter(octets) {
            const t = performance.now();
            recus.push([t, octets]);
            while (recus.length && recus[0][0] < t - 3000) recus.shift();
        }
        // Une ligne lente mais vivante sert les morceaux à tour de rôle : patienter plus avant de doubler une demande.
        function patience(rang) {
            const t = performance.now();
            const debit = recus.reduce((n, r) => r[0] > t - 3000 ? n + r[1] : n, 0) / 3;
            return DELAIS[Math.min(rang, DELAIS.length) - 1] * (debit > 0 && debit < 1500000 ? 4 : 1);
        }
        function ecriture(url, rang) {
            if (rang === 1) return url;
            const coupure = url.lastIndexOf("/") + 1;
            let vu = 0;
            return url.slice(0, coupure) + url.slice(coupure).replace(/-/g, trait => ++vu === rang - 1 ? "%2D" : trait);
        }
        function prendre({ url, relire, taille, sha }) {
            return new Promise((rendre, rater) => {
                const courses = new Set();
                let rang = 0, vie = performance.now(), fini = false, faute = null;
                const finir = suite => {
                    if (fini) return;
                    fini = true;
                    clearInterval(garde);
                    for (const course of courses) course.abort();
                    suite();
                };
                const lancer = async () => {
                    const course = new AbortController(), essai = ++rang;
                    courses.add(course);
                    vie = performance.now();
                    try {
                        const r = await fetch(ecriture(url, essai), { cache: essai > 1 ? "no-store" : relire ? "reload" : "default", signal: course.signal });
                        if (!r.ok) throw new Error("HTTP " + r.status);
                        const lecteur = r.body.getReader(), bouts = [];
                        for (;;) {
                            const { done, value } = await lecteur.read();
                            if (done) break;
                            vie = performance.now();
                            noter(value.byteLength);
                            bouts.push(value);
                        }
                        const corps = new Blob(bouts);
                        const controle = corps.size === taille && Boolean(self.crypto?.subtle);
                        if (controle) {
                            const vu = new Uint8Array(await crypto.subtle.digest("SHA-256", await corps.arrayBuffer()));
                            if (Array.from(vu, o => o.toString(16).padStart(2, "0")).join("") !== sha) throw new Error("abîmé");
                        }
                        finir(() => rendre({ corps, controle, entetes: ["Content-Encoding", "Content-Length"].flatMap(n => r.headers.has(n) ? [[n, r.headers.get(n)]] : []) }));
                    } catch (erreur) {
                        faute = erreur;
                    } finally {
                        courses.delete(course);
                    }
                };
                const garde = setInterval(() => {
                    const muet = performance.now() - vie;
                    if (cache) vie = performance.now();
                    else if (rang < 6 ? muet > (courses.size ? patience(rang) : 500 * rang) : !courses.size || muet > 30000) {
                        if (rang < 6) lancer();
                        else finir(() => rater(faute || new Error("plus rien n'arrive")));
                    }
                }, 250);
                lancer();
            });
        }
        // Sur ordinateur, les morceaux contrôlés restent dans le navigateur : la visite suivante ne redemande que ce qui a changé.
        // Rangés par nom (il contient l'empreinte). Tout refus du navigateur ramène au chargement ordinaire.
        const BOITE = "merge1-paquets", MARGE = 1.5e9; // les sauvegardes partagent cet espace : toujours leur laisser de la place
        let boite = null, ranger = Promise.resolve(), servis = 0, ranges = 0;
        const cle = url => "https://merge1.invalid/" + url.slice(url.lastIndexOf("/") + 1);
        let poids = new Map();
        async function ouvrir(noms) {
            poids = new Map(noms.map(([nom, octets]) => [cle(nom), octets]));
            try {
                const b = await caches.open(BOITE), garde = poids;
                for (const vieux of await b.keys()) if (!garde.has(vieux.url)) await b.delete(vieux);
                return b;
            } catch { return null; }
        }
        async function relireBoite(b, { url, taille, sha }) {
            try {
                const r = await b.match(cle(url));
                if (!r) return null;
                const corps = await r.blob();
                if (corps.size === taille) {
                    const vu = new Uint8Array(await crypto.subtle.digest("SHA-256", await corps.arrayBuffer()));
                    if (Array.from(vu, o => o.toString(16).padStart(2, "0")).join("") === sha) { servis++; return corps; }
                }
                await b.delete(cle(url));
            } catch { }
            return null;
        }
        async function deposer(url, corps) {
            const b = await boite;
            if (!b) return;
            try {
                const { quota, usage } = await navigator.storage.estimate();
                if (quota - usage < corps.size + MARGE) return;
                await b.put(cle(url), new Response(corps));
                ranges++;
            } catch { boite = null; }
        }
        async function obtenir(data) {
            const b = data.garder ? await boite : null;
            const corps = b && !data.relire ? await relireBoite(b, data) : null;
            if (corps) return { corps, controle: true, entetes: [["Content-Length", String(corps.size)]] };
            const recu = await prendre(data);
            if (b && recu.controle && !recu.entetes.some(e => e[0] === "Content-Encoding"))
                ranger = ranger.then(() => deposer(data.url, recu.corps));
            return recu;
        }
        async function peser() {
            let octets = 0;
            try {
                const b = await caches.open(BOITE);
                for (const k of await b.keys()) octets += poids.get(k.url) || 0;
            } catch { }
            return octets;
        }
        onmessage = async ({ data }) => {
            if ("cache" in data) { cache = data.cache; return; }
            if (data.noms) { boite = ouvrir(data.noms); return; }
            if (data.peser) { postMessage({ id: data.id, octets: await peser(), servis, ranges }); return; }
            if (data.effacer) {
                boite = null; // rien n'est rangé de nouveau avant la prochaine visite
                await ranger;
                let fait = false;
                try { await caches.delete(BOITE); fait = !await caches.has(BOITE); } catch { }
                postMessage({ id: data.id, fait });
                return;
            }
            try { postMessage({ id: data.id, ...await obtenir(data) }); }
            catch (erreur) { postMessage({ id: data.id, erreur: String(erreur?.message || erreur) }); }
        };`;
    const demandes = new Map();
    let ouvrier = null, numero = 0;
    try {
        ouvrier = new Worker(URL.createObjectURL(new Blob([OUVRIER], { type: "text/javascript" })));
        ouvrier.onmessage = ({ data }) => {
            const demande = demandes.get(data.id);
            demandes.delete(data.id);
            if (demande.brut) demande.rendre(data);
            else if (data.erreur) demande.rater(new Error(`Le segment ${demande.part.path} est indisponible (${data.erreur}).`));
            else demande.rendre({ headers: new Headers(data.entetes), corps: data.corps, controle: data.controle });
        };
        // Un navigateur qui refuse l'ouvrier : tout repasse par la page, comme avant.
        ouvrier.onerror = () => {
            ouvrier = null;
            for (const d of demandes.values()) d.brut ? d.rendre({ octets: 0, fait: false }) : recevoirIci(d.part, d.reload).then(d.rendre, d.rater);
            demandes.clear();
        };
        const dire = () => ouvrier?.postMessage({ cache: document.hidden });
        document.addEventListener("visibilitychange", dire);
        dire();
    } catch { ouvrier = null; }
    // Garder les morceaux : ordinateur seulement. Les voix sont déjà gardées par le jeu.
    const GARDER = Boolean(ouvrier && !window.MergeLeger && window.isSecureContext && window.caches && window.crypto?.subtle && navigator.storage?.estimate);
    const aGarder = path => GARDER && !/\/(voix|voices)-/.test(path);
    if (GARDER) {
        ouvrier.postMessage({ noms: Object.values(payloads).flatMap(spec => spec.parts ?? []).filter(part => aGarder(part.path)).map(part => [part.path, part.compressedBytes]) });
        const demander = quoi => !ouvrier ? Promise.resolve({ octets: 0, fait: false }) : new Promise(rendre => {
            const id = ++numero;
            demandes.set(id, { brut: true, rendre });
            ouvrier.postMessage({ id, ...quoi });
        });
        // Le bouton « Données du jeu » des options. Les sauvegardes sont ailleurs et n'y touchent pas.
        Object.defineProperty(window, "MergePaquets", { value: Object.freeze({
            etat: () => demander({ peser: true }),
            peser: suite => { void demander({ peser: true }).then(r => suite(r.octets)); },
            effacer: suite => { void demander({ effacer: true }).then(r => suite(r.fait)); },
        }) });
    }
    async function recevoirIci(part, reload) {
        const r = await nativeFetch(new URL(part.path, base), { cache: reload ? "reload" : "default" });
        if (!r.ok) throw new Error(`Le segment ${part.path} est indisponible (HTTP ${r.status}).`);
        return { headers: r.headers, corps: await r.blob(), controle: false };
    }
    function recevoir(part, reload) {
        if (!ouvrier) return recevoirIci(part, reload);
        return new Promise((rendre, rater) => {
            const id = ++numero;
            demandes.set(id, { part, reload, rendre, rater });
            ouvrier.postMessage({ id, url: new URL(part.path, base).href, relire: Boolean(reload), garder: aGarder(part.path), taille: part.compressedBytes, sha: part.sha256 });
        });
    }
    function tirer(part, reload) {
        let p = reload ? undefined : avance.get(part.path);
        if (!p) {
            p = recevoir(part, reload).then(async r => {
                const corps = r.corps;
                if (corps.size !== part.compressedBytes || !window.crypto?.subtle) window.MergeSegmentsVerifies = false;
                else if (!r.controle) {
                    const vu = new Uint8Array(await crypto.subtle.digest("SHA-256", await corps.arrayBuffer()));
                    if (Array.from(vu, o => o.toString(16).padStart(2, "0")).join("") !== part.sha256) throw new Error(`Le segment ${part.path} est abîmé.`);
                }
                return { headers: r.headers, corps };
            });
            avance.set(part.path, p);
            enAttente += part.compressedBytes;
            p.catch(() => { if (avance.get(part.path) === p) laisser(part); });
        }
        return p;
    }
    function laisser(part) {
        if (avance.delete(part.path)) enAttente -= part.compressedBytes;
    }
    // Le film qui se charge pour être vu tout de suite garde la ligne pour lui.
    function filmAttendu() {
        const film = document.querySelector("video");
        return Boolean(film) && !film.loop && !film.error && film.readyState < 4;
    }
    async function chauffer(spec) {
        let suivant = 0;
        await new Promise(r => setTimeout(r, 1500));
        while (filmAttendu()) await new Promise(r => setTimeout(r, 300));
        for (const film of FILMS) {
            if (film.includes("intro_new_game") && film.includes("_en-") === /^fr/i.test(navigator.language || "")) continue;
            await nativeFetch(new URL(film, base)).then(r => r.blob()).catch(() => {});
        }
        const bras = async () => {
            while (suivant < spec.parts.length) {
                while (document.hidden || enAttente >= RESERVE || filmAttendu()) await new Promise(r => setTimeout(r, 500));
                const part = spec.parts[suivant++];
                if (!part) break;   // un autre bras a pris le dernier pendant l'attente
                if (part.pris) continue;
                for (let k = 0; k < 3; k++) {
                    try { await tirer(part, k > 0); break; } catch { await new Promise(r => setTimeout(r, 1500)); }
                }
            }
        };
        await Promise.all([bras(), bras(), bras(), bras()]);
    }
    let departs = Object.values(payloads).filter(spec => spec.startup).length;

    function reconstruct(spec, signal, reload) {
        const pause = mobile && spec.startup === false;
        const local = pause && !signal ? new AbortController() : null;
        if (local) signal = local.signal;
        let cancelled = false;
        let index = 0;
        let reader = null;
        let decodedLength = 0;
        let activePart = "";
        let souffle = 0;
        const reprise = new MessageChannel(); // setTimeout imposerait 4 ms de plus à chaque pause

        return new ReadableStream({
            async pull(controller) {
                try {
                    while (index < spec.parts.length) {
                        if (pause && document.hidden) await waitForPage(signal);
                        if (cancelled) return;
                        if (signal?.aborted) throw signal.reason;
                        const part = spec.parts[index];
                        activePart = part.path;
                        if (!reader) {
                            let response;
                            {
                                for (let k = index; k < Math.min(index + 4, spec.parts.length); k++) tirer(spec.parts[k], reload && k === index).catch(() => {});
                                const recu = await tirer(part, false);
                                laisser(part);
                                part.pris = true;
                                response = { ok: true, headers: recu.headers, body: recu.corps.stream() };
                            }
                            if (signal?.aborted || cancelled) {
                                void response.body?.cancel().catch(() => {});
                                if (cancelled) return;
                                throw signal.reason;
                            }
                            if (!response.ok || !response.body) {
                                throw new Error(`Le segment ${part.path} est indisponible (HTTP ${response.status}).`);
                            }
                            reader = segmentReader(response, part);
                            decodedLength = 0;
                            if (pause && document.hidden) await waitForPage(signal);
                            if (cancelled) return;
                        }

                        // Décompresser 16 Mo d'un trait fait sauter des images : laisser la page dessiner toutes les 4 ms.
                        // Onglet caché : pas de pause, le navigateur l'étirerait à une seconde.
                        if (!document.hidden && performance.now() - souffle > 4) {
                            await new Promise(r => { reprise.port1.onmessage = r; reprise.port2.postMessage(0); });
                            souffle = performance.now();
                            if (cancelled) return;
                            if (signal?.aborted) throw signal.reason;
                        }
                        const chunk = await reader.read();
                        if (pause && document.hidden) await waitForPage(signal);
                        if (cancelled) return;
                        if (signal?.aborted) throw signal.reason;
                        if (chunk.done) {
                            if (decodedLength !== part.rawBytes) {
                                throw new Error(`Le segment ${part.path} est incomplet.`);
                            }
                            reader.releaseLock();
                            reader = null;
                            index++;
                            continue;
                        }
                        decodedLength += chunk.value.byteLength;
                        if (decodedLength > part.rawBytes) {
                            throw new Error(`La taille du segment ${part.path} est invalide.`);
                        }
                        controller.enqueue(chunk.value);
                        return;
                    }
                    controller.close();
                    if (spec.startup && --departs === 0) void chauffer(payloads["chapter-content.pck"]);
                } catch (error) {
                    const failure = error instanceof Error ? error : new Error(`Erreur de lecture du segment ${activePart}.`);
                    if (reader) {
                        void reader.cancel(failure).catch(() => {});
                        reader.releaseLock();
                        reader = null;
                    }
                    if (spec.startup !== false) window.dispatchEvent(new CustomEvent("merge-payload-error", { detail: failure }));
                    controller.error(failure);
                }
            },
            cancel(reason) {
                cancelled = true;
                local?.abort(reason);
                if (reader) return reader.cancel(reason);
                return undefined;
            },
        });
    }

    window.fetch = function fetchMergePayload(input, options) {
        const request = input instanceof Request ? input : null;
        const method = String(options?.method || request?.method || "GET").toUpperCase();
        let url;
        try {
            url = new URL(request?.url || input, base);
        } catch {
            return nativeFetch(input, options);
        }
        const spec = url.origin === base.origin && method === "GET" ? byPath.get(url.pathname) : undefined;
        if (!spec) return nativeFetch(input, options);
        let reload = url.searchParams.has("merge-voice-reload");
        if (spec.videoFallback) reload = url.searchParams.get("merge-video-reload") === "1";
        if (spec.chapter) reload = url.searchParams.get("merge-chapter-reload") === "1";
        const stream = reconstruct(spec, options?.signal || request?.signal, reload);
        return Promise.resolve(new Response(stream, {
            headers: { "Content-Type": spec.type, "Content-Length": String(spec.bytes) },
        }));
    };
})(window.MergeLeger ? Object.assign({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-9a95728397de956a.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"9a95728397de956a4953e6741f6e0ec45cf7020da40edfb29d0f490cace3ea30"}]},"index.pck":{"bytes":39904532,"type":"application/octet-stream","sha256":"866fa3ce6e29c943b9607d453f9c6746e36d4d7816196260f0486fb8fdf38bb5","startup":true,"parts":[{"path":"payload/bureau-index-base-00-7b1564b2816debf9.gz","rawBytes":16777216,"compressedBytes":16366434,"sha256":"7b1564b2816debf9bac8835a90872e13d3d37cb93d7a49fd12ec4cfeace4788e"},{"path":"payload/bureau-index-base-01-46f3aa7b84d9dd51.gz","rawBytes":16777216,"compressedBytes":8309883,"sha256":"46f3aa7b84d9dd519e12489f6f8f1234039413692808aa48e0d4e13b51e3c4a1"},{"path":"payload/bureau-index-base-02-805d452a13dc7668.gz","rawBytes":6350100,"compressedBytes":4908956,"sha256":"805d452a13dc76685c648742ad20a54ffc8dfc65893aab38f164b470b9c82d9c"}]},"voices-fr.pck":{"bytes":21657912,"type":"application/octet-stream","sha256":"0fb721da53b618e566cbd4a8a9e516718ca595e51205931ceae8db1924f89eaf","startup":false,"parts":[{"path":"payload/voix-voices-fr-00-f35277897ae1553d.gz","rawBytes":4194304,"compressedBytes":3630178,"sha256":"f35277897ae1553d5891e9d3599c8d3be08a7dfdc97ba08ab716dc20c1159db8"},{"path":"payload/voix-voices-fr-01-5392274f54ff0075.gz","rawBytes":4194304,"compressedBytes":3549500,"sha256":"5392274f54ff007567d2cfa139b4ab009a860f10eba616af443942c5a020256f"},{"path":"payload/voix-voices-fr-02-ae2500a4897199b0.gz","rawBytes":4194304,"compressedBytes":3686202,"sha256":"ae2500a4897199b09bc2b9da0dbce139d45938ae08163298f9132c3c3da43f79"},{"path":"payload/voix-voices-fr-03-18b4cc70e61273f6.gz","rawBytes":4194304,"compressedBytes":3833540,"sha256":"18b4cc70e61273f649cf861eef07f3fa76adfe6411a2e4333ef27567ee6e9767"},{"path":"payload/voix-voices-fr-04-014de7a379b24b7a.gz","rawBytes":4194304,"compressedBytes":3892136,"sha256":"014de7a379b24b7a9197304e45135a71d3f4afc91175f024b6441ff90ccdf697"},{"path":"payload/voix-voices-fr-05-e3ac2e98bdb1afae.gz","rawBytes":686392,"compressedBytes":379159,"sha256":"e3ac2e98bdb1afaedce60aff3f4d96d84936fc079b076caf7d26c60f1cf5829e"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_take_1.ogg","fallback_language":""}},"voices-fr-street.pck":{"bytes":15955936,"type":"application/octet-stream","sha256":"a5675a5865d639ca600be2af2278a210418f2e353f81eb0fd0fe26b50e250cfe","startup":false,"parts":[{"path":"payload/voix-voices-fr-street-00-326c4c3831d6989a.gz","rawBytes":4194304,"compressedBytes":3711278,"sha256":"326c4c3831d6989a62026bb51f91a6761a08df5a35cbc767af5c88013697c468"},{"path":"payload/voix-voices-fr-street-01-b2ad72c8206ecbc0.gz","rawBytes":4194304,"compressedBytes":3744149,"sha256":"b2ad72c8206ecbc0b60748b277ef7c223c8b9e9d68e66bc6084ec141fd84a3dc"},{"path":"payload/voix-voices-fr-street-02-6f988807a7caf7aa.gz","rawBytes":4194304,"compressedBytes":3861316,"sha256":"6f988807a7caf7aa3e65468107e8dead6825e90008265b865c6e2180b9191090"},{"path":"payload/voix-voices-fr-street-03-e8ccf302e868d3dc.gz","rawBytes":3373024,"compressedBytes":3007290,"sha256":"e8ccf302e868d3dc7939b2543e1e3bc4f2a40c2acdc34afd8e04a829b8b9bb0a"}],"voice":{"language":"fr","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_street_atm_dialogue_no_card_1.ogg","fallback_language":""}},"voices-fr-alley.pck":{"bytes":5909072,"type":"application/octet-stream","sha256":"a8e25c6d540d9f434541eed841b9a94b053dcce10911e1798e26e28a52946629","startup":false,"parts":[{"path":"payload/voix-voices-fr-alley-00-6ca4c29d0a9d68bf.gz","rawBytes":4194304,"compressedBytes":3807600,"sha256":"6ca4c29d0a9d68bf4b6d62a8604c3a68a123d8908257e177d3dcdfca740a8190"},{"path":"payload/voix-voices-fr-alley-01-ce771fd3373a8c39.gz","rawBytes":1714768,"compressedBytes":1562083,"sha256":"ce771fd3373a8c391920c7d0525abb993a848ea97d150f84983301570a0e92e2"}],"voice":{"language":"fr","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-fr-roboshack.pck":{"bytes":8306752,"type":"application/octet-stream","sha256":"e07752c88d7a0bce9a148e15f99b76cde9f037ad77840501d1a88f4d460a1c61","startup":false,"parts":[{"path":"payload/voix-voices-fr-roboshack-00-459f027820444500.gz","rawBytes":4194304,"compressedBytes":3789649,"sha256":"459f027820444500b62b48864217289005ed34e8ca7a79b7be388748e5abcdbc"},{"path":"payload/voix-voices-fr-roboshack-01-10a2eb23b301e3db.gz","rawBytes":4112448,"compressedBytes":3721921,"sha256":"10a2eb23b301e3db9903a2f20eda6b149f88d86d0ee97967af62fd41cbf3eebf"}],"voice":{"language":"fr","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-fr-sperm_bank.pck":{"bytes":10235052,"type":"application/octet-stream","sha256":"26189072a610beec2deee0bca7e9052d313d10cc5a69c19db998ed9140ca99a1","startup":false,"parts":[{"path":"payload/voix-voices-fr-sperm_bank-00-837a7ddcb71e9121.gz","rawBytes":4194304,"compressedBytes":3725587,"sha256":"837a7ddcb71e912196eea8ca25c2f73e8909410505bdbc99f50b00ffad37b07b"},{"path":"payload/voix-voices-fr-sperm_bank-01-ff2710609378de76.gz","rawBytes":4194304,"compressedBytes":3834873,"sha256":"ff2710609378de761797996ee821aadde9349e39faa07dad5adfc39cac37cc5c"},{"path":"payload/voix-voices-fr-sperm_bank-02-9e125a35f2521ee3.gz","rawBytes":1846444,"compressedBytes":1660353,"sha256":"9e125a35f2521ee342aa680c1c4cf132e08d3574532040c777f29d7ac2029dcf"}],"voice":{"language":"fr","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_sperm_bank_counter_look_1.ogg","fallback_language":""}},"voices-fr-staff_room.pck":{"bytes":10793828,"type":"application/octet-stream","sha256":"90689535b5ddb5cd57bac4b3d49ce4dc8139dd66110613b9d3e7bccefc6a729c","startup":false,"parts":[{"path":"payload/voix-voices-fr-staff_room-00-9c8ca4436064d859.gz","rawBytes":4194304,"compressedBytes":3631332,"sha256":"9c8ca4436064d8597f806313ebcd05b4753763d05c1e9aea5e89f9de62961087"},{"path":"payload/voix-voices-fr-staff_room-01-4c94fd59349a495a.gz","rawBytes":4194304,"compressedBytes":3771746,"sha256":"4c94fd59349a495abd361c4be929224405f009bcbc70df7ff27728319f3a834e"},{"path":"payload/voix-voices-fr-staff_room-02-93bc7672357bc3e0.gz","rawBytes":2405220,"compressedBytes":2167269,"sha256":"93bc7672357bc3e00ff77560307821f07c0cfa49af167a86a42503328692af71"}],"voice":{"language":"fr","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"voices-fr-terminus.pck":{"bytes":4726916,"type":"application/octet-stream","sha256":"1a184ae4875371c661bce2ceb675173eda22042c26e4c35fedb550159c9a1f33","startup":false,"parts":[{"path":"payload/voix-voices-fr-terminus-00-f7bc7aadc8d1efd2.gz","rawBytes":4194304,"compressedBytes":3788134,"sha256":"f7bc7aadc8d1efd23d4f8e41f4729b862d68e76080c160160af1d3e1b9f96981"},{"path":"payload/voix-voices-fr-terminus-01-ead99d49528cad34.gz","rawBytes":532612,"compressedBytes":454854,"sha256":"ead99d49528cad34be77bb4f3aa7215789fed843e5da8108c9648d620f121303"}],"voice":{"language":"fr","stage":"terminus","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/vfr_terminus_barman_2618ebfaea01dd7a.ogg","fallback_language":""}},"voices-en.pck":{"bytes":18315312,"type":"application/octet-stream","sha256":"7b850f18b83b9f5b71f8ffeda83e1dbf6cdce157721c90c67705aab33e54ab04","startup":false,"parts":[{"path":"payload/voix-voices-en-00-de9b28f77afc191d.gz","rawBytes":4194304,"compressedBytes":3865364,"sha256":"de9b28f77afc191d800718fa9021c3d8341f918d32b0d8a83fa14555ae9d45d1"},{"path":"payload/voix-voices-en-01-76883bfe3a173005.gz","rawBytes":4194304,"compressedBytes":3822998,"sha256":"76883bfe3a173005f965ef60de99e85351a402e213bd3cd0213ea9bed0b8ef49"},{"path":"payload/voix-voices-en-02-f2f99cfe1a659923.gz","rawBytes":4194304,"compressedBytes":3800498,"sha256":"f2f99cfe1a6599234553011b6bf6b9d9a9e794f1ac2dea228c9ff546b719fc50"},{"path":"payload/voix-voices-en-03-ff7d2975fc79de4e.gz","rawBytes":4194304,"compressedBytes":3695697,"sha256":"ff7d2975fc79de4e56804ff80d6aee73c168003fcc4d5ae1c69165d33b66d343"},{"path":"payload/voix-voices-en-04-ab27059f40201d39.gz","rawBytes":1538096,"compressedBytes":1247753,"sha256":"ab27059f40201d39e11edf264fd7a27b2e686f2fbb9e074107093677468814bd"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_bar_prop_chair_and_table_look_1.ogg","fallback_language":""}},"voices-en-street.pck":{"bytes":13895296,"type":"application/octet-stream","sha256":"d15716496623573790d70233e539c1452ad4e2be118cc1c41275895ec07a9111","startup":false,"parts":[{"path":"payload/voix-voices-en-street-00-f6669970fa4564da.gz","rawBytes":4194304,"compressedBytes":3840890,"sha256":"f6669970fa4564da48fa704efd8fad12a19db0065b8c74cd242ee27afdc2d39f"},{"path":"payload/voix-voices-en-street-01-52293e168eeff4e9.gz","rawBytes":4194304,"compressedBytes":3887209,"sha256":"52293e168eeff4e98c92480c84eb3e0a42281f2c906077450eef6bc48d92dcdf"},{"path":"payload/voix-voices-en-street-02-b406b1b2e5549727.gz","rawBytes":4194304,"compressedBytes":3797880,"sha256":"b406b1b2e5549727f74a2efa773787d53a1ce6584a2f3dee70cf201235f17fe2"},{"path":"payload/voix-voices-en-street-03-41596da8259750a6.gz","rawBytes":1312384,"compressedBytes":1076211,"sha256":"41596da8259750a6f023a5215ad0a3183ccc5684cfed2bc2843d62e0fbd48b21"}],"voice":{"language":"en","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_street_atm_dialogue_already_charged.ogg","fallback_language":""}},"voices-en-alley.pck":{"bytes":4165388,"type":"application/octet-stream","sha256":"43b9a68fb00fe366b15dc19bc36ed405f2c8c9864ddc0cb059ec9fdf3db9e3ff","startup":false,"parts":[{"path":"payload/voix-voices-en-alley-00-75c02dd4e8c12871.gz","rawBytes":4165388,"compressedBytes":3766518,"sha256":"75c02dd4e8c128715332697f9851ef7c19cc58c27b31bddd8992c353c1eabb93"}],"voice":{"language":"en","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en-roboshack.pck":{"bytes":6108012,"type":"application/octet-stream","sha256":"bd0887cf6e26a22e811ef166efd703b2151167941d8dd8075148c5ec79688ad5","startup":false,"parts":[{"path":"payload/voix-voices-en-roboshack-00-9a89bc535a7c1c56.gz","rawBytes":4194304,"compressedBytes":3807427,"sha256":"9a89bc535a7c1c56832765e5ebf57fb0b687a60479ceaf36edacf6a5e5c0d7bb"},{"path":"payload/voix-voices-en-roboshack-01-72f57214a5e388e8.gz","rawBytes":1913708,"compressedBytes":1648868,"sha256":"72f57214a5e388e8b3977315f9f425ff3b8407fa019f5dd6f53e37f33a8e9a50"}],"voice":{"language":"en","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-en-sperm_bank.pck":{"bytes":8937908,"type":"application/octet-stream","sha256":"75d49f084b99295cc3d535faee7c1cc1c3345632fa5f3c90a71e1f2c7935d956","startup":false,"parts":[{"path":"payload/voix-voices-en-sperm_bank-00-874448bb33030bdd.gz","rawBytes":4194304,"compressedBytes":3843453,"sha256":"874448bb33030bdd5d83eb8e84766bb596d9fe79703ec979a4880a48c9a5f3b9"},{"path":"payload/voix-voices-en-sperm_bank-01-e66a586999e0bb7d.gz","rawBytes":4194304,"compressedBytes":3787629,"sha256":"e66a586999e0bb7d796b078387cc4c76eb54a58ba8fde948a26dc95e83949e77"},{"path":"payload/voix-voices-en-sperm_bank-02-a1c29562b7a9dadb.gz","rawBytes":549300,"compressedBytes":410342,"sha256":"a1c29562b7a9dadb5d223859eae7683f72f499619994de93a448bbc57603394a"}],"voice":{"language":"en","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_hero_use_with_item_alcool_bottle_full.ogg","fallback_language":""}},"voices-en-staff_room.pck":{"bytes":10143236,"type":"application/octet-stream","sha256":"c899ca5137718d3831beddf93d98a291682e01b24306c584ab167939dabfd175","startup":false,"parts":[{"path":"payload/voix-voices-en-staff_room-00-d77b86cfdafec2b7.gz","rawBytes":4194304,"compressedBytes":3780130,"sha256":"d77b86cfdafec2b7f9913e2eecb7b64aff54c81765359f83952cc70bcfe42dad"},{"path":"payload/voix-voices-en-staff_room-01-5ee7ff4698e35759.gz","rawBytes":4194304,"compressedBytes":3813127,"sha256":"5ee7ff4698e357598fe278115799febc81833b6ae02e7c0be4380a58516838ce"},{"path":"payload/voix-voices-en-staff_room-02-b350ebb89a708985.gz","rawBytes":1754628,"compressedBytes":1529417,"sha256":"b350ebb89a708985201b1d74b75467f5abc233ef54ebf0abc7b09306418fe14c"}],"voice":{"language":"en","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1262476,"type":"application/octet-stream","sha256":"215006687ce9055f0657bb7c3317f25b99cf7040a397550beb166d929efb422f","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-d10fb35a7955a029.gz","rawBytes":1262476,"compressedBytes":1252036,"sha256":"d10fb35a7955a029dfcc39a5b51b15ddbbddb56c527d60b163ba33df21c91ef0"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":26472848,"type":"application/octet-stream","sha256":"6d49fd4b2cc3e478ebd33f4a85dee36512aed800c53690f4efc4d15865b29541","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-08fd4494133a9c5a.gz","rawBytes":16777216,"compressedBytes":16692430,"sha256":"08fd4494133a9c5a221809393330747b90820a66564abeabdc0bd8712f69bb62"},{"path":"payload/video-fallback-intro_new_game.pck-01-d785fb9eb4697ffb.gz","rawBytes":9695632,"compressedBytes":9647253,"sha256":"d785fb9eb4697ffb1216a6e22658c7a13c383c9fbbc6157932d873593ff21d47"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"38cebfd1df737dfba18004656b5ebd5835f991f3fe2e6b42a664d064381e1387","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-090d3b3f4dffec61.gz","rawBytes":474144,"compressedBytes":470908,"sha256":"090d3b3f4dffec6147a310609a58683dd41111a2dd4f641c42c2dc8ae485f373"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"dd306630722933db77da3d9623f7cce135ccd48aa264e86da24a9c40c41cd003","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-cd38be4beae51986.gz","rawBytes":5174900,"compressedBytes":5143263,"sha256":"cd38be4beae519867a4fb20767d2b71a4420c8d894188512d0f356937051f331"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":454639632,"type":"application/octet-stream","sha256":"d232389f071a5e8789e1993fedb5ecd6e79587c17b587f39b145b00e2fd95a78","startup":false,"parts":[{"path":"payload/bureau-chapter-content-00-45900667068af4e2.gz","rawBytes":16777216,"compressedBytes":2647627,"sha256":"45900667068af4e2342366d6741c13517b89eab364b8396bde9153b81da02318"},{"path":"payload/bureau-chapter-content-01-af431220d96131ed.gz","rawBytes":16777216,"compressedBytes":2356981,"sha256":"af431220d96131ed5b2cee413833292bcab8ae1198a99f30e21e78aa2b98aae4"},{"path":"payload/bureau-chapter-content-02-f2df0c91fdf6a2c2.gz","rawBytes":16777216,"compressedBytes":1996223,"sha256":"f2df0c91fdf6a2c279ff4fd51e562c63098679bebdf079dec84aa40fac86a41e"},{"path":"payload/bureau-chapter-content-03-a19f486bb783b743.gz","rawBytes":16777216,"compressedBytes":1854907,"sha256":"a19f486bb783b743b0c2c3dfdf9c5ce8529e0dcbadbae6a43d03869db6f0a4ae"},{"path":"payload/bureau-chapter-content-04-f73b3f660e4b1ee4.gz","rawBytes":16777216,"compressedBytes":2027048,"sha256":"f73b3f660e4b1ee40ba7e09d37f7e091948bcb51e2ff6b1dcbadaaf0c442e0ff"},{"path":"payload/bureau-chapter-content-05-a89de1b9fb2a84d2.gz","rawBytes":16777216,"compressedBytes":1980231,"sha256":"a89de1b9fb2a84d276411c1b0de6a4a9a6ae6e048b9683f4789a75fc45b9fa88"},{"path":"payload/bureau-chapter-content-06-94e3de4a2520271d.gz","rawBytes":16777216,"compressedBytes":1952544,"sha256":"94e3de4a2520271da0d34e78856a036bdcf35296741a6b467fee3d46b9cabfe9"},{"path":"payload/bureau-chapter-content-07-99b6fbea9ecd1943.gz","rawBytes":16777216,"compressedBytes":2012833,"sha256":"99b6fbea9ecd1943d39c8371a4f45fd4b24dfd2c29a8d783fb3a072271fa4e1e"},{"path":"payload/bureau-chapter-content-08-f87c6390186ce30d.gz","rawBytes":16777216,"compressedBytes":2020626,"sha256":"f87c6390186ce30d09d605b868d03373f7036bb03073cd606a44448e98814d62"},{"path":"payload/bureau-chapter-content-09-8c43fa171b91e63e.gz","rawBytes":16777216,"compressedBytes":1887329,"sha256":"8c43fa171b91e63ea66111c07e9c71f8481c92bd9f20d6d9c95ef96a80d478ac"},{"path":"payload/bureau-chapter-content-10-f9f1c16040314782.gz","rawBytes":16777216,"compressedBytes":2027018,"sha256":"f9f1c1604031478264c2778bc9ef160a67485c53a6c67d551bdaf17a23575bb1"},{"path":"payload/bureau-chapter-content-11-860d6d01a73e32a7.gz","rawBytes":16777216,"compressedBytes":1987134,"sha256":"860d6d01a73e32a7416d4c00e8c8afa0bb071e59100aaafa1868ebfe94256f42"},{"path":"payload/bureau-chapter-content-12-85d7b131e89aa8a7.gz","rawBytes":16777216,"compressedBytes":1616690,"sha256":"85d7b131e89aa8a70f1dcaf7cbd633208c6fb640d1fbe131e4d66badf73f2bde"},{"path":"payload/bureau-chapter-content-13-2b309ff6b2e78a73.gz","rawBytes":16777216,"compressedBytes":1958966,"sha256":"2b309ff6b2e78a732ea21775d29483b8096a1abc19087e6fbf8ddafa83fcdb67"},{"path":"payload/bureau-chapter-content-14-a18f8f0af8cb05d8.gz","rawBytes":16777216,"compressedBytes":1705244,"sha256":"a18f8f0af8cb05d886b6f83792d3364ab86c2f05cfe3447dda4124dcdf18dbff"},{"path":"payload/bureau-chapter-content-15-1741836060215d00.gz","rawBytes":16777216,"compressedBytes":8217102,"sha256":"1741836060215d0099492bac5e50f30867b08f0325f27d6268fd32d17b32b0b6"},{"path":"payload/bureau-chapter-content-16-9d042347b7980a9b.gz","rawBytes":16777216,"compressedBytes":1185456,"sha256":"9d042347b7980a9b575adb6033a8606ee5b3acbfe8c80673541f102718ceb42c"},{"path":"payload/bureau-chapter-content-17-0bf32b68a71c38ad.gz","rawBytes":16777216,"compressedBytes":3481466,"sha256":"0bf32b68a71c38ad4bc6263aa78c912553ba2edcb2888cf8083f218eddd98b7c"},{"path":"payload/bureau-chapter-content-18-144de67598ce6afd.gz","rawBytes":16777216,"compressedBytes":16649363,"sha256":"144de67598ce6afdfe5bc12b7ceacd43783baa7ed99ac984555edd255d539bfa"},{"path":"payload/bureau-chapter-content-19-befadcd7eca91785.gz","rawBytes":16777216,"compressedBytes":16662124,"sha256":"befadcd7eca917856262db74c06ad8a6fc0d6b4a7d26f86102fcfd585b8df188"},{"path":"payload/bureau-chapter-content-20-df69275ab1edffc3.gz","rawBytes":16777216,"compressedBytes":16780406,"sha256":"df69275ab1edffc37fec756e280a75db4d114230ca8de66cd8f0d4cb58b78f54"},{"path":"payload/bureau-chapter-content-21-f2215e4b3ee50e8c.gz","rawBytes":16777216,"compressedBytes":16757521,"sha256":"f2215e4b3ee50e8c1b6cccc8b2e63f0fe221a0be8ac43a24d623d54eb6f26e47"},{"path":"payload/bureau-chapter-content-22-5bbff740d1b9f08c.gz","rawBytes":16777216,"compressedBytes":16708737,"sha256":"5bbff740d1b9f08c395f5913d040b4473e6bc79b190c24da5812d24df816abc3"},{"path":"payload/bureau-chapter-content-23-b883f455c22016e5.gz","rawBytes":16777216,"compressedBytes":16508170,"sha256":"b883f455c22016e5b8b9cbe46f1eee41f5b69f14c71d6fb0224a632b40eb06e4"},{"path":"payload/bureau-chapter-content-24-e66c826be35df5fb.gz","rawBytes":16777216,"compressedBytes":16713652,"sha256":"e66c826be35df5fb442118472f305d156f2771770f3b3872045c28b7a362f350"},{"path":"payload/bureau-chapter-content-25-c92c1acfd3603a50.gz","rawBytes":16777216,"compressedBytes":3565892,"sha256":"c92c1acfd3603a50778e46c7f5f669abbad47230fd088eb4b3d504edeeaddb64"},{"path":"payload/bureau-chapter-content-26-6db55d27ef2a6e99.gz","rawBytes":16777216,"compressedBytes":4802190,"sha256":"6db55d27ef2a6e9988db7228612a2c845a0338778e9ff679d9e4cf4d13df6cb0"},{"path":"payload/bureau-chapter-content-27-f8b8795822cc119b.gz","rawBytes":1654800,"compressedBytes":1408503,"sha256":"f8b8795822cc119bf06a6d1478fafa2bfd8b96e7f5377fc5ff51fb8814e1dcae"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":162944388,"type":"application/octet-stream","sha256":"2d98811bf9b2fc8725f2ace34c10f1ccb89d67decf8b8e174170ad6dafbbac2f","startup":false,"parts":[{"path":"payload/bureau-chapter-street-00-97e9a8b10712e10f.gz","rawBytes":16777216,"compressedBytes":16697537,"sha256":"97e9a8b10712e10f7c68c962a71046b5fde6df69e6db7758be4d9991ca71129b"},{"path":"payload/bureau-chapter-street-01-372fb12a14f9f8fc.gz","rawBytes":16777216,"compressedBytes":16626567,"sha256":"372fb12a14f9f8fce9cf6ee18d7fcf42eed5340668e9fa1e9936049e6c465503"},{"path":"payload/bureau-chapter-street-02-af1643008509cb09.gz","rawBytes":16777216,"compressedBytes":16646664,"sha256":"af1643008509cb0904cacdf56e4120e37d8deab90752082923c2ab3a128aa93c"},{"path":"payload/bureau-chapter-street-03-66dd4917c0b3de2a.gz","rawBytes":16777216,"compressedBytes":16705275,"sha256":"66dd4917c0b3de2a24eb56c56829d7bac6859468ca26007a625e5752f2997970"},{"path":"payload/bureau-chapter-street-04-a85d6a7b11d2d124.gz","rawBytes":16777216,"compressedBytes":16477721,"sha256":"a85d6a7b11d2d124708d025bb5926a9eed098ccfce3537e5dbac603451909617"},{"path":"payload/bureau-chapter-street-05-35285a7ca6138eb6.gz","rawBytes":16777216,"compressedBytes":10441305,"sha256":"35285a7ca6138eb694987a523db528f5eedda927b9006d10eb354e26f8812def"},{"path":"payload/bureau-chapter-street-06-2f0cca96aff20c5f.gz","rawBytes":16777216,"compressedBytes":2357328,"sha256":"2f0cca96aff20c5f27e78a8e0808fb704c76429483bfb028e5cf5e3d1e2fd275"},{"path":"payload/bureau-chapter-street-07-e0d443e6569723b1.gz","rawBytes":16777216,"compressedBytes":2079869,"sha256":"e0d443e6569723b18552f89deaaceaaa3831fb5e04ed47cfc4524e85aadd9863"},{"path":"payload/bureau-chapter-street-08-0e865e7f47f325be.gz","rawBytes":16777216,"compressedBytes":2597744,"sha256":"0e865e7f47f325be7e0395c567bcfcdddd28187ae6e4a26b2fdcf4b578556e24"},{"path":"payload/bureau-chapter-street-09-6dd2903781dc3090.gz","rawBytes":11949444,"compressedBytes":11908997,"sha256":"6dd2903781dc3090f64a8801c7883e477122092cfb988dff292c761eb40b8297"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":66963432,"type":"application/octet-stream","sha256":"b83d7951642d3fbe2322d120543a7d17ac3d4556eae0a43ae1ed9ed5dbceebe8","startup":false,"parts":[{"path":"payload/bureau-chapter-alley-00-4ab8bccd32213007.gz","rawBytes":16777216,"compressedBytes":16706797,"sha256":"4ab8bccd3221300797597f068861d10534b9412fa0b33aacc6da852123297501"},{"path":"payload/bureau-chapter-alley-01-d4a83c769ca9e385.gz","rawBytes":16777216,"compressedBytes":16771861,"sha256":"d4a83c769ca9e3851a550a4781c6d56f34da637ac0c10174512feacd6401e398"},{"path":"payload/bureau-chapter-alley-02-ba256e93302eac78.gz","rawBytes":16777216,"compressedBytes":16570121,"sha256":"ba256e93302eac787daa67e688a4694f8ff3ff1c396bd9d75532ae423b9670ff"},{"path":"payload/bureau-chapter-alley-03-fbb5df1cebe75ef0.gz","rawBytes":16631784,"compressedBytes":16608314,"sha256":"fbb5df1cebe75ef0e54a41cde988a41f9e7ecd57a842cf6bdf4600b974ab9ac4"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":53249052,"type":"application/octet-stream","sha256":"18689b5536a7386a7161a873e8b5374ee50e1e735b56fbf4b94b67fcea229509","startup":false,"parts":[{"path":"payload/bureau-chapter-roboshack-00-baa5b8ff342d188f.gz","rawBytes":16777216,"compressedBytes":16611430,"sha256":"baa5b8ff342d188fa8f21e5175eeb7f3f466ca6164639f6d3c5e94962da5f57e"},{"path":"payload/bureau-chapter-roboshack-01-ff468968ebce5e85.gz","rawBytes":16777216,"compressedBytes":16511808,"sha256":"ff468968ebce5e8534da4019a18265d549b03a025ccaf26f993e0a598405a2e7"},{"path":"payload/bureau-chapter-roboshack-02-42889f74ecb3efbc.gz","rawBytes":16777216,"compressedBytes":16722613,"sha256":"42889f74ecb3efbcaa4ea4b75db504fd1d0d7056c860e4b91e6111aeb0183467"},{"path":"payload/bureau-chapter-roboshack-03-adf61e61b9520174.gz","rawBytes":2917404,"compressedBytes":2902344,"sha256":"adf61e61b952017433f4fa62e40b89bf6b85acf456a1386c37c01ab3fe9b1f51"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-sperm_bank.pck":{"bytes":3838028,"type":"application/octet-stream","sha256":"ae04e9616fba4de3997fcda87e186f635e0d6d2c61adbec13cb61709e0c06392","startup":false,"parts":[{"path":"payload/bureau-chapter-sperm_bank-00-c98c7544c8a71d76.gz","rawBytes":3838028,"compressedBytes":3709393,"sha256":"c98c7544c8a71d764e346ae9a327eccb5ec7d6e2500c30f48a5f65b1d093bd1e"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-staff_room.pck":{"bytes":32570040,"type":"application/octet-stream","sha256":"8be4d712812fcd238299904cc137d99644f1b317e1884955239a6f921877e762","startup":false,"parts":[{"path":"payload/bureau-chapter-staff_room-00-879ee83527d4db52.gz","rawBytes":16777216,"compressedBytes":5599596,"sha256":"879ee83527d4db5274df5101d65b916234bf281157f3f746c36df38510b9f9c4"},{"path":"payload/bureau-chapter-staff_room-01-af81c75acc39b8c8.gz","rawBytes":15792824,"compressedBytes":1966038,"sha256":"af81c75acc39b8c81165f55fe858b98dc9680265105a85fae9976bc6bb2b847c"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}},"chapter-terminus.pck":{"bytes":33188924,"type":"application/octet-stream","sha256":"49bc2943bc866f3563b430f5d49a75f17400d2463e69fc232b596f313f538624","startup":false,"parts":[{"path":"payload/bureau-chapter-terminus-00-d8de48500fd32a62.gz","rawBytes":16777216,"compressedBytes":16497333,"sha256":"d8de48500fd32a62ebdff498725c55d6547c99c2709e5290c71031ffe0983e23"},{"path":"payload/bureau-chapter-terminus-01-606b66eaac8cbba7.gz","rawBytes":16411708,"compressedBytes":16121535,"sha256":"606b66eaac8cbba721117d7d802041207ddd7adee1f36721425b1ce557d96ebb"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_terminus/terminus_main_hd.webp"],"stage":"terminus"}},"chapter-comptoir.pck":{"bytes":56176040,"type":"application/octet-stream","sha256":"2583e204d3e026ece0ea6c20facbf79c9348f1155ce699513295e22ddbf088d6","startup":false,"parts":[{"path":"payload/bureau-chapter-comptoir-00-8dad57156573937e.gz","rawBytes":16777216,"compressedBytes":16495474,"sha256":"8dad57156573937e8aa180772b933bb0a55a3033be99738e794228916136c84c"},{"path":"payload/bureau-chapter-comptoir-01-260da171a8ade46c.gz","rawBytes":16777216,"compressedBytes":16367318,"sha256":"260da171a8ade46ceec7bf8c19c65576fe2ed16abf50b8b097f94797063ab1ba"},{"path":"payload/bureau-chapter-comptoir-02-c3628fc7f4f817ab.gz","rawBytes":16777216,"compressedBytes":16694556,"sha256":"c3628fc7f4f817abc4061019f928d7c1c779902a524cd617bee2bd6d0c633d7b"},{"path":"payload/bureau-chapter-comptoir-03-4427bf71dfe37451.gz","rawBytes":5844392,"compressedBytes":5610611,"sha256":"4427bf71dfe37451c96928598ab3f0a094914644cf0805d4bccea1aad3dc0523"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/bar.dat"],"stage":"comptoir"}},"chapter-attentes.pck":{"bytes":68204888,"type":"application/octet-stream","sha256":"1272ef604246da7d2f61493073d61a5e380c561a1dc31dfe374a98aff11149a4","startup":false,"parts":[{"path":"payload/bureau-chapter-attentes-00-3904a0ecdc4a2516.gz","rawBytes":16777216,"compressedBytes":16678285,"sha256":"3904a0ecdc4a2516fd29b2fd373f6a269cdff326d3f3dbbadb231ec3ad4d5886"},{"path":"payload/bureau-chapter-attentes-01-f7a5f6f61fdeaa17.gz","rawBytes":16777216,"compressedBytes":15883651,"sha256":"f7a5f6f61fdeaa17409684de20bad7868eb665aed5d3bb9da000183c448601f1"},{"path":"payload/bureau-chapter-attentes-02-53b2427a094bf319.gz","rawBytes":16777216,"compressedBytes":16548417,"sha256":"53b2427a094bf319c634313c5b738f766eeb272c0e25275335618647107cd049"},{"path":"payload/bureau-chapter-attentes-03-34e89c60761334d3.gz","rawBytes":16777216,"compressedBytes":16780562,"sha256":"34e89c60761334d3d9884103700f02708f92e31ed04f801dca1e964ac813a506"},{"path":"payload/bureau-chapter-attentes-04-334aae5f84696795.gz","rawBytes":1096024,"compressedBytes":1090346,"sha256":"334aae5f84696795eb3ef1e3c427e7117fd485e8af173d59ad0b52da161b59f4"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/attentes_jeu.dat"],"stage":"attentes"}},"chapter-lazare.pck":{"bytes":235279568,"type":"application/octet-stream","sha256":"d15becc0460a28f40529b032f0040158b7f17e68edb58a8b5de3abe635bd510b","startup":false,"parts":[{"path":"payload/bureau-chapter-lazare-00-5a45f85c296dc82e.gz","rawBytes":16777216,"compressedBytes":16782307,"sha256":"5a45f85c296dc82e32aeedfaae366704d62a6449c93533a49e964f5916c38e77"},{"path":"payload/bureau-chapter-lazare-01-44a6cd02dc42cbbf.gz","rawBytes":16777216,"compressedBytes":16782187,"sha256":"44a6cd02dc42cbbf7890ca4e7623f56c1b353d2bd9eb606b865263c4a27b091c"},{"path":"payload/bureau-chapter-lazare-02-54dd44e0d685ed23.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"54dd44e0d685ed23277c07aafc2c250292bb1b1b6dd6263f104b0636c4212d79"},{"path":"payload/bureau-chapter-lazare-03-16857f7d4978f3ff.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"16857f7d4978f3ffcde3889bef4f0078a1dde59b943c8ca96dd817d42a180622"},{"path":"payload/bureau-chapter-lazare-04-15df5f484ba2e028.gz","rawBytes":16777216,"compressedBytes":16782313,"sha256":"15df5f484ba2e0286ecd2242d97b50ab7bb78fee4ccfa37b979082677e25849e"},{"path":"payload/bureau-chapter-lazare-05-c2888d6509659a32.gz","rawBytes":16777216,"compressedBytes":16782215,"sha256":"c2888d6509659a32f4dc94d00d432f00d76f1a8696ef68692b18cf9a74e98623"},{"path":"payload/bureau-chapter-lazare-06-8fdf48dcba3e2066.gz","rawBytes":16777216,"compressedBytes":16782271,"sha256":"8fdf48dcba3e2066cbbf7250f32e6b915b2c0253eb98f517a3c75263cb6ffdaa"},{"path":"payload/bureau-chapter-lazare-07-f9365ea46d225d4b.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"f9365ea46d225d4b22559b9c13e86e030971cfff45692eb9d6d757b32e97b268"},{"path":"payload/bureau-chapter-lazare-08-babebda339f17799.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"babebda339f17799a38517c3ede501ba7e9bca5f218d150b3175de594bd488d8"},{"path":"payload/bureau-chapter-lazare-09-b8137113ed6e2d97.gz","rawBytes":16777216,"compressedBytes":16782114,"sha256":"b8137113ed6e2d979ce2ff9fd5e5f278ccfa8734d91d2ff977c06cfb60034490"},{"path":"payload/bureau-chapter-lazare-10-3f2a5b0ca1321e05.gz","rawBytes":16777216,"compressedBytes":16781370,"sha256":"3f2a5b0ca1321e0597cb0bc1681ef7f0ad8326f0061080cec17a38ba364c5afe"},{"path":"payload/bureau-chapter-lazare-11-be5ebe1fe83a338a.gz","rawBytes":16777216,"compressedBytes":16781640,"sha256":"be5ebe1fe83a338aa3a09979c5a99c911d7b612812ce939aa496bb24b7a76444"},{"path":"payload/bureau-chapter-lazare-12-dfeedead9d76bb8a.gz","rawBytes":16777216,"compressedBytes":16778471,"sha256":"dfeedead9d76bb8a4e49e9f9f49eca8b945fb0029bb22ba848461743d2dcb487"},{"path":"payload/bureau-chapter-lazare-13-e3c86442145d49dd.gz","rawBytes":16777216,"compressedBytes":16411218,"sha256":"e3c86442145d49dd2ccee7ef272c049803ee08fe2468f895fe6d2be5ed34b8df"},{"path":"payload/bureau-chapter-lazare-14-40c84b54dd55360c.gz","rawBytes":398544,"compressedBytes":394329,"sha256":"40c84b54dd55360c38841c469e2df1cfeb7247a963f901b70764bce0a7c34335"}],"chapter":{"sample_resources":["res://game/world/lazare_actions/lazare.dat"],"stage":"lazare"}}}, window.MergeLeger.paquets) : {"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-9a95728397de956a.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"9a95728397de956a4953e6741f6e0ec45cf7020da40edfb29d0f490cace3ea30"}]},"index.pck":{"bytes":39904532,"type":"application/octet-stream","sha256":"866fa3ce6e29c943b9607d453f9c6746e36d4d7816196260f0486fb8fdf38bb5","startup":true,"parts":[{"path":"payload/bureau-index-base-00-7b1564b2816debf9.gz","rawBytes":16777216,"compressedBytes":16366434,"sha256":"7b1564b2816debf9bac8835a90872e13d3d37cb93d7a49fd12ec4cfeace4788e"},{"path":"payload/bureau-index-base-01-46f3aa7b84d9dd51.gz","rawBytes":16777216,"compressedBytes":8309883,"sha256":"46f3aa7b84d9dd519e12489f6f8f1234039413692808aa48e0d4e13b51e3c4a1"},{"path":"payload/bureau-index-base-02-805d452a13dc7668.gz","rawBytes":6350100,"compressedBytes":4908956,"sha256":"805d452a13dc76685c648742ad20a54ffc8dfc65893aab38f164b470b9c82d9c"}]},"voices-fr.pck":{"bytes":21657912,"type":"application/octet-stream","sha256":"0fb721da53b618e566cbd4a8a9e516718ca595e51205931ceae8db1924f89eaf","startup":false,"parts":[{"path":"payload/voix-voices-fr-00-f35277897ae1553d.gz","rawBytes":4194304,"compressedBytes":3630178,"sha256":"f35277897ae1553d5891e9d3599c8d3be08a7dfdc97ba08ab716dc20c1159db8"},{"path":"payload/voix-voices-fr-01-5392274f54ff0075.gz","rawBytes":4194304,"compressedBytes":3549500,"sha256":"5392274f54ff007567d2cfa139b4ab009a860f10eba616af443942c5a020256f"},{"path":"payload/voix-voices-fr-02-ae2500a4897199b0.gz","rawBytes":4194304,"compressedBytes":3686202,"sha256":"ae2500a4897199b09bc2b9da0dbce139d45938ae08163298f9132c3c3da43f79"},{"path":"payload/voix-voices-fr-03-18b4cc70e61273f6.gz","rawBytes":4194304,"compressedBytes":3833540,"sha256":"18b4cc70e61273f649cf861eef07f3fa76adfe6411a2e4333ef27567ee6e9767"},{"path":"payload/voix-voices-fr-04-014de7a379b24b7a.gz","rawBytes":4194304,"compressedBytes":3892136,"sha256":"014de7a379b24b7a9197304e45135a71d3f4afc91175f024b6441ff90ccdf697"},{"path":"payload/voix-voices-fr-05-e3ac2e98bdb1afae.gz","rawBytes":686392,"compressedBytes":379159,"sha256":"e3ac2e98bdb1afaedce60aff3f4d96d84936fc079b076caf7d26c60f1cf5829e"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_take_1.ogg","fallback_language":""}},"voices-fr-street.pck":{"bytes":15955936,"type":"application/octet-stream","sha256":"a5675a5865d639ca600be2af2278a210418f2e353f81eb0fd0fe26b50e250cfe","startup":false,"parts":[{"path":"payload/voix-voices-fr-street-00-326c4c3831d6989a.gz","rawBytes":4194304,"compressedBytes":3711278,"sha256":"326c4c3831d6989a62026bb51f91a6761a08df5a35cbc767af5c88013697c468"},{"path":"payload/voix-voices-fr-street-01-b2ad72c8206ecbc0.gz","rawBytes":4194304,"compressedBytes":3744149,"sha256":"b2ad72c8206ecbc0b60748b277ef7c223c8b9e9d68e66bc6084ec141fd84a3dc"},{"path":"payload/voix-voices-fr-street-02-6f988807a7caf7aa.gz","rawBytes":4194304,"compressedBytes":3861316,"sha256":"6f988807a7caf7aa3e65468107e8dead6825e90008265b865c6e2180b9191090"},{"path":"payload/voix-voices-fr-street-03-e8ccf302e868d3dc.gz","rawBytes":3373024,"compressedBytes":3007290,"sha256":"e8ccf302e868d3dc7939b2543e1e3bc4f2a40c2acdc34afd8e04a829b8b9bb0a"}],"voice":{"language":"fr","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_street_atm_dialogue_no_card_1.ogg","fallback_language":""}},"voices-fr-alley.pck":{"bytes":5909072,"type":"application/octet-stream","sha256":"a8e25c6d540d9f434541eed841b9a94b053dcce10911e1798e26e28a52946629","startup":false,"parts":[{"path":"payload/voix-voices-fr-alley-00-6ca4c29d0a9d68bf.gz","rawBytes":4194304,"compressedBytes":3807600,"sha256":"6ca4c29d0a9d68bf4b6d62a8604c3a68a123d8908257e177d3dcdfca740a8190"},{"path":"payload/voix-voices-fr-alley-01-ce771fd3373a8c39.gz","rawBytes":1714768,"compressedBytes":1562083,"sha256":"ce771fd3373a8c391920c7d0525abb993a848ea97d150f84983301570a0e92e2"}],"voice":{"language":"fr","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-fr-roboshack.pck":{"bytes":8306752,"type":"application/octet-stream","sha256":"e07752c88d7a0bce9a148e15f99b76cde9f037ad77840501d1a88f4d460a1c61","startup":false,"parts":[{"path":"payload/voix-voices-fr-roboshack-00-459f027820444500.gz","rawBytes":4194304,"compressedBytes":3789649,"sha256":"459f027820444500b62b48864217289005ed34e8ca7a79b7be388748e5abcdbc"},{"path":"payload/voix-voices-fr-roboshack-01-10a2eb23b301e3db.gz","rawBytes":4112448,"compressedBytes":3721921,"sha256":"10a2eb23b301e3db9903a2f20eda6b149f88d86d0ee97967af62fd41cbf3eebf"}],"voice":{"language":"fr","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-fr-sperm_bank.pck":{"bytes":10235052,"type":"application/octet-stream","sha256":"26189072a610beec2deee0bca7e9052d313d10cc5a69c19db998ed9140ca99a1","startup":false,"parts":[{"path":"payload/voix-voices-fr-sperm_bank-00-837a7ddcb71e9121.gz","rawBytes":4194304,"compressedBytes":3725587,"sha256":"837a7ddcb71e912196eea8ca25c2f73e8909410505bdbc99f50b00ffad37b07b"},{"path":"payload/voix-voices-fr-sperm_bank-01-ff2710609378de76.gz","rawBytes":4194304,"compressedBytes":3834873,"sha256":"ff2710609378de761797996ee821aadde9349e39faa07dad5adfc39cac37cc5c"},{"path":"payload/voix-voices-fr-sperm_bank-02-9e125a35f2521ee3.gz","rawBytes":1846444,"compressedBytes":1660353,"sha256":"9e125a35f2521ee342aa680c1c4cf132e08d3574532040c777f29d7ac2029dcf"}],"voice":{"language":"fr","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_sperm_bank_counter_look_1.ogg","fallback_language":""}},"voices-fr-staff_room.pck":{"bytes":10793828,"type":"application/octet-stream","sha256":"90689535b5ddb5cd57bac4b3d49ce4dc8139dd66110613b9d3e7bccefc6a729c","startup":false,"parts":[{"path":"payload/voix-voices-fr-staff_room-00-9c8ca4436064d859.gz","rawBytes":4194304,"compressedBytes":3631332,"sha256":"9c8ca4436064d8597f806313ebcd05b4753763d05c1e9aea5e89f9de62961087"},{"path":"payload/voix-voices-fr-staff_room-01-4c94fd59349a495a.gz","rawBytes":4194304,"compressedBytes":3771746,"sha256":"4c94fd59349a495abd361c4be929224405f009bcbc70df7ff27728319f3a834e"},{"path":"payload/voix-voices-fr-staff_room-02-93bc7672357bc3e0.gz","rawBytes":2405220,"compressedBytes":2167269,"sha256":"93bc7672357bc3e00ff77560307821f07c0cfa49af167a86a42503328692af71"}],"voice":{"language":"fr","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"voices-fr-terminus.pck":{"bytes":4726916,"type":"application/octet-stream","sha256":"1a184ae4875371c661bce2ceb675173eda22042c26e4c35fedb550159c9a1f33","startup":false,"parts":[{"path":"payload/voix-voices-fr-terminus-00-f7bc7aadc8d1efd2.gz","rawBytes":4194304,"compressedBytes":3788134,"sha256":"f7bc7aadc8d1efd23d4f8e41f4729b862d68e76080c160160af1d3e1b9f96981"},{"path":"payload/voix-voices-fr-terminus-01-ead99d49528cad34.gz","rawBytes":532612,"compressedBytes":454854,"sha256":"ead99d49528cad34be77bb4f3aa7215789fed843e5da8108c9648d620f121303"}],"voice":{"language":"fr","stage":"terminus","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/vfr_terminus_barman_2618ebfaea01dd7a.ogg","fallback_language":""}},"voices-en.pck":{"bytes":18315312,"type":"application/octet-stream","sha256":"7b850f18b83b9f5b71f8ffeda83e1dbf6cdce157721c90c67705aab33e54ab04","startup":false,"parts":[{"path":"payload/voix-voices-en-00-de9b28f77afc191d.gz","rawBytes":4194304,"compressedBytes":3865364,"sha256":"de9b28f77afc191d800718fa9021c3d8341f918d32b0d8a83fa14555ae9d45d1"},{"path":"payload/voix-voices-en-01-76883bfe3a173005.gz","rawBytes":4194304,"compressedBytes":3822998,"sha256":"76883bfe3a173005f965ef60de99e85351a402e213bd3cd0213ea9bed0b8ef49"},{"path":"payload/voix-voices-en-02-f2f99cfe1a659923.gz","rawBytes":4194304,"compressedBytes":3800498,"sha256":"f2f99cfe1a6599234553011b6bf6b9d9a9e794f1ac2dea228c9ff546b719fc50"},{"path":"payload/voix-voices-en-03-ff7d2975fc79de4e.gz","rawBytes":4194304,"compressedBytes":3695697,"sha256":"ff7d2975fc79de4e56804ff80d6aee73c168003fcc4d5ae1c69165d33b66d343"},{"path":"payload/voix-voices-en-04-ab27059f40201d39.gz","rawBytes":1538096,"compressedBytes":1247753,"sha256":"ab27059f40201d39e11edf264fd7a27b2e686f2fbb9e074107093677468814bd"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_bar_prop_chair_and_table_look_1.ogg","fallback_language":""}},"voices-en-street.pck":{"bytes":13895296,"type":"application/octet-stream","sha256":"d15716496623573790d70233e539c1452ad4e2be118cc1c41275895ec07a9111","startup":false,"parts":[{"path":"payload/voix-voices-en-street-00-f6669970fa4564da.gz","rawBytes":4194304,"compressedBytes":3840890,"sha256":"f6669970fa4564da48fa704efd8fad12a19db0065b8c74cd242ee27afdc2d39f"},{"path":"payload/voix-voices-en-street-01-52293e168eeff4e9.gz","rawBytes":4194304,"compressedBytes":3887209,"sha256":"52293e168eeff4e98c92480c84eb3e0a42281f2c906077450eef6bc48d92dcdf"},{"path":"payload/voix-voices-en-street-02-b406b1b2e5549727.gz","rawBytes":4194304,"compressedBytes":3797880,"sha256":"b406b1b2e5549727f74a2efa773787d53a1ce6584a2f3dee70cf201235f17fe2"},{"path":"payload/voix-voices-en-street-03-41596da8259750a6.gz","rawBytes":1312384,"compressedBytes":1076211,"sha256":"41596da8259750a6f023a5215ad0a3183ccc5684cfed2bc2843d62e0fbd48b21"}],"voice":{"language":"en","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_street_atm_dialogue_already_charged.ogg","fallback_language":""}},"voices-en-alley.pck":{"bytes":4165388,"type":"application/octet-stream","sha256":"43b9a68fb00fe366b15dc19bc36ed405f2c8c9864ddc0cb059ec9fdf3db9e3ff","startup":false,"parts":[{"path":"payload/voix-voices-en-alley-00-75c02dd4e8c12871.gz","rawBytes":4165388,"compressedBytes":3766518,"sha256":"75c02dd4e8c128715332697f9851ef7c19cc58c27b31bddd8992c353c1eabb93"}],"voice":{"language":"en","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en-roboshack.pck":{"bytes":6108012,"type":"application/octet-stream","sha256":"bd0887cf6e26a22e811ef166efd703b2151167941d8dd8075148c5ec79688ad5","startup":false,"parts":[{"path":"payload/voix-voices-en-roboshack-00-9a89bc535a7c1c56.gz","rawBytes":4194304,"compressedBytes":3807427,"sha256":"9a89bc535a7c1c56832765e5ebf57fb0b687a60479ceaf36edacf6a5e5c0d7bb"},{"path":"payload/voix-voices-en-roboshack-01-72f57214a5e388e8.gz","rawBytes":1913708,"compressedBytes":1648868,"sha256":"72f57214a5e388e8b3977315f9f425ff3b8407fa019f5dd6f53e37f33a8e9a50"}],"voice":{"language":"en","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-en-sperm_bank.pck":{"bytes":8937908,"type":"application/octet-stream","sha256":"75d49f084b99295cc3d535faee7c1cc1c3345632fa5f3c90a71e1f2c7935d956","startup":false,"parts":[{"path":"payload/voix-voices-en-sperm_bank-00-874448bb33030bdd.gz","rawBytes":4194304,"compressedBytes":3843453,"sha256":"874448bb33030bdd5d83eb8e84766bb596d9fe79703ec979a4880a48c9a5f3b9"},{"path":"payload/voix-voices-en-sperm_bank-01-e66a586999e0bb7d.gz","rawBytes":4194304,"compressedBytes":3787629,"sha256":"e66a586999e0bb7d796b078387cc4c76eb54a58ba8fde948a26dc95e83949e77"},{"path":"payload/voix-voices-en-sperm_bank-02-a1c29562b7a9dadb.gz","rawBytes":549300,"compressedBytes":410342,"sha256":"a1c29562b7a9dadb5d223859eae7683f72f499619994de93a448bbc57603394a"}],"voice":{"language":"en","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_hero_use_with_item_alcool_bottle_full.ogg","fallback_language":""}},"voices-en-staff_room.pck":{"bytes":10143236,"type":"application/octet-stream","sha256":"c899ca5137718d3831beddf93d98a291682e01b24306c584ab167939dabfd175","startup":false,"parts":[{"path":"payload/voix-voices-en-staff_room-00-d77b86cfdafec2b7.gz","rawBytes":4194304,"compressedBytes":3780130,"sha256":"d77b86cfdafec2b7f9913e2eecb7b64aff54c81765359f83952cc70bcfe42dad"},{"path":"payload/voix-voices-en-staff_room-01-5ee7ff4698e35759.gz","rawBytes":4194304,"compressedBytes":3813127,"sha256":"5ee7ff4698e357598fe278115799febc81833b6ae02e7c0be4380a58516838ce"},{"path":"payload/voix-voices-en-staff_room-02-b350ebb89a708985.gz","rawBytes":1754628,"compressedBytes":1529417,"sha256":"b350ebb89a708985201b1d74b75467f5abc233ef54ebf0abc7b09306418fe14c"}],"voice":{"language":"en","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1262476,"type":"application/octet-stream","sha256":"215006687ce9055f0657bb7c3317f25b99cf7040a397550beb166d929efb422f","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-d10fb35a7955a029.gz","rawBytes":1262476,"compressedBytes":1252036,"sha256":"d10fb35a7955a029dfcc39a5b51b15ddbbddb56c527d60b163ba33df21c91ef0"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":26472848,"type":"application/octet-stream","sha256":"6d49fd4b2cc3e478ebd33f4a85dee36512aed800c53690f4efc4d15865b29541","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-08fd4494133a9c5a.gz","rawBytes":16777216,"compressedBytes":16692430,"sha256":"08fd4494133a9c5a221809393330747b90820a66564abeabdc0bd8712f69bb62"},{"path":"payload/video-fallback-intro_new_game.pck-01-d785fb9eb4697ffb.gz","rawBytes":9695632,"compressedBytes":9647253,"sha256":"d785fb9eb4697ffb1216a6e22658c7a13c383c9fbbc6157932d873593ff21d47"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"38cebfd1df737dfba18004656b5ebd5835f991f3fe2e6b42a664d064381e1387","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-090d3b3f4dffec61.gz","rawBytes":474144,"compressedBytes":470908,"sha256":"090d3b3f4dffec6147a310609a58683dd41111a2dd4f641c42c2dc8ae485f373"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"dd306630722933db77da3d9623f7cce135ccd48aa264e86da24a9c40c41cd003","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-cd38be4beae51986.gz","rawBytes":5174900,"compressedBytes":5143263,"sha256":"cd38be4beae519867a4fb20767d2b71a4420c8d894188512d0f356937051f331"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":454639632,"type":"application/octet-stream","sha256":"d232389f071a5e8789e1993fedb5ecd6e79587c17b587f39b145b00e2fd95a78","startup":false,"parts":[{"path":"payload/bureau-chapter-content-00-45900667068af4e2.gz","rawBytes":16777216,"compressedBytes":2647627,"sha256":"45900667068af4e2342366d6741c13517b89eab364b8396bde9153b81da02318"},{"path":"payload/bureau-chapter-content-01-af431220d96131ed.gz","rawBytes":16777216,"compressedBytes":2356981,"sha256":"af431220d96131ed5b2cee413833292bcab8ae1198a99f30e21e78aa2b98aae4"},{"path":"payload/bureau-chapter-content-02-f2df0c91fdf6a2c2.gz","rawBytes":16777216,"compressedBytes":1996223,"sha256":"f2df0c91fdf6a2c279ff4fd51e562c63098679bebdf079dec84aa40fac86a41e"},{"path":"payload/bureau-chapter-content-03-a19f486bb783b743.gz","rawBytes":16777216,"compressedBytes":1854907,"sha256":"a19f486bb783b743b0c2c3dfdf9c5ce8529e0dcbadbae6a43d03869db6f0a4ae"},{"path":"payload/bureau-chapter-content-04-f73b3f660e4b1ee4.gz","rawBytes":16777216,"compressedBytes":2027048,"sha256":"f73b3f660e4b1ee40ba7e09d37f7e091948bcb51e2ff6b1dcbadaaf0c442e0ff"},{"path":"payload/bureau-chapter-content-05-a89de1b9fb2a84d2.gz","rawBytes":16777216,"compressedBytes":1980231,"sha256":"a89de1b9fb2a84d276411c1b0de6a4a9a6ae6e048b9683f4789a75fc45b9fa88"},{"path":"payload/bureau-chapter-content-06-94e3de4a2520271d.gz","rawBytes":16777216,"compressedBytes":1952544,"sha256":"94e3de4a2520271da0d34e78856a036bdcf35296741a6b467fee3d46b9cabfe9"},{"path":"payload/bureau-chapter-content-07-99b6fbea9ecd1943.gz","rawBytes":16777216,"compressedBytes":2012833,"sha256":"99b6fbea9ecd1943d39c8371a4f45fd4b24dfd2c29a8d783fb3a072271fa4e1e"},{"path":"payload/bureau-chapter-content-08-f87c6390186ce30d.gz","rawBytes":16777216,"compressedBytes":2020626,"sha256":"f87c6390186ce30d09d605b868d03373f7036bb03073cd606a44448e98814d62"},{"path":"payload/bureau-chapter-content-09-8c43fa171b91e63e.gz","rawBytes":16777216,"compressedBytes":1887329,"sha256":"8c43fa171b91e63ea66111c07e9c71f8481c92bd9f20d6d9c95ef96a80d478ac"},{"path":"payload/bureau-chapter-content-10-f9f1c16040314782.gz","rawBytes":16777216,"compressedBytes":2027018,"sha256":"f9f1c1604031478264c2778bc9ef160a67485c53a6c67d551bdaf17a23575bb1"},{"path":"payload/bureau-chapter-content-11-860d6d01a73e32a7.gz","rawBytes":16777216,"compressedBytes":1987134,"sha256":"860d6d01a73e32a7416d4c00e8c8afa0bb071e59100aaafa1868ebfe94256f42"},{"path":"payload/bureau-chapter-content-12-85d7b131e89aa8a7.gz","rawBytes":16777216,"compressedBytes":1616690,"sha256":"85d7b131e89aa8a70f1dcaf7cbd633208c6fb640d1fbe131e4d66badf73f2bde"},{"path":"payload/bureau-chapter-content-13-2b309ff6b2e78a73.gz","rawBytes":16777216,"compressedBytes":1958966,"sha256":"2b309ff6b2e78a732ea21775d29483b8096a1abc19087e6fbf8ddafa83fcdb67"},{"path":"payload/bureau-chapter-content-14-a18f8f0af8cb05d8.gz","rawBytes":16777216,"compressedBytes":1705244,"sha256":"a18f8f0af8cb05d886b6f83792d3364ab86c2f05cfe3447dda4124dcdf18dbff"},{"path":"payload/bureau-chapter-content-15-1741836060215d00.gz","rawBytes":16777216,"compressedBytes":8217102,"sha256":"1741836060215d0099492bac5e50f30867b08f0325f27d6268fd32d17b32b0b6"},{"path":"payload/bureau-chapter-content-16-9d042347b7980a9b.gz","rawBytes":16777216,"compressedBytes":1185456,"sha256":"9d042347b7980a9b575adb6033a8606ee5b3acbfe8c80673541f102718ceb42c"},{"path":"payload/bureau-chapter-content-17-0bf32b68a71c38ad.gz","rawBytes":16777216,"compressedBytes":3481466,"sha256":"0bf32b68a71c38ad4bc6263aa78c912553ba2edcb2888cf8083f218eddd98b7c"},{"path":"payload/bureau-chapter-content-18-144de67598ce6afd.gz","rawBytes":16777216,"compressedBytes":16649363,"sha256":"144de67598ce6afdfe5bc12b7ceacd43783baa7ed99ac984555edd255d539bfa"},{"path":"payload/bureau-chapter-content-19-befadcd7eca91785.gz","rawBytes":16777216,"compressedBytes":16662124,"sha256":"befadcd7eca917856262db74c06ad8a6fc0d6b4a7d26f86102fcfd585b8df188"},{"path":"payload/bureau-chapter-content-20-df69275ab1edffc3.gz","rawBytes":16777216,"compressedBytes":16780406,"sha256":"df69275ab1edffc37fec756e280a75db4d114230ca8de66cd8f0d4cb58b78f54"},{"path":"payload/bureau-chapter-content-21-f2215e4b3ee50e8c.gz","rawBytes":16777216,"compressedBytes":16757521,"sha256":"f2215e4b3ee50e8c1b6cccc8b2e63f0fe221a0be8ac43a24d623d54eb6f26e47"},{"path":"payload/bureau-chapter-content-22-5bbff740d1b9f08c.gz","rawBytes":16777216,"compressedBytes":16708737,"sha256":"5bbff740d1b9f08c395f5913d040b4473e6bc79b190c24da5812d24df816abc3"},{"path":"payload/bureau-chapter-content-23-b883f455c22016e5.gz","rawBytes":16777216,"compressedBytes":16508170,"sha256":"b883f455c22016e5b8b9cbe46f1eee41f5b69f14c71d6fb0224a632b40eb06e4"},{"path":"payload/bureau-chapter-content-24-e66c826be35df5fb.gz","rawBytes":16777216,"compressedBytes":16713652,"sha256":"e66c826be35df5fb442118472f305d156f2771770f3b3872045c28b7a362f350"},{"path":"payload/bureau-chapter-content-25-c92c1acfd3603a50.gz","rawBytes":16777216,"compressedBytes":3565892,"sha256":"c92c1acfd3603a50778e46c7f5f669abbad47230fd088eb4b3d504edeeaddb64"},{"path":"payload/bureau-chapter-content-26-6db55d27ef2a6e99.gz","rawBytes":16777216,"compressedBytes":4802190,"sha256":"6db55d27ef2a6e9988db7228612a2c845a0338778e9ff679d9e4cf4d13df6cb0"},{"path":"payload/bureau-chapter-content-27-f8b8795822cc119b.gz","rawBytes":1654800,"compressedBytes":1408503,"sha256":"f8b8795822cc119bf06a6d1478fafa2bfd8b96e7f5377fc5ff51fb8814e1dcae"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":162944388,"type":"application/octet-stream","sha256":"2d98811bf9b2fc8725f2ace34c10f1ccb89d67decf8b8e174170ad6dafbbac2f","startup":false,"parts":[{"path":"payload/bureau-chapter-street-00-97e9a8b10712e10f.gz","rawBytes":16777216,"compressedBytes":16697537,"sha256":"97e9a8b10712e10f7c68c962a71046b5fde6df69e6db7758be4d9991ca71129b"},{"path":"payload/bureau-chapter-street-01-372fb12a14f9f8fc.gz","rawBytes":16777216,"compressedBytes":16626567,"sha256":"372fb12a14f9f8fce9cf6ee18d7fcf42eed5340668e9fa1e9936049e6c465503"},{"path":"payload/bureau-chapter-street-02-af1643008509cb09.gz","rawBytes":16777216,"compressedBytes":16646664,"sha256":"af1643008509cb0904cacdf56e4120e37d8deab90752082923c2ab3a128aa93c"},{"path":"payload/bureau-chapter-street-03-66dd4917c0b3de2a.gz","rawBytes":16777216,"compressedBytes":16705275,"sha256":"66dd4917c0b3de2a24eb56c56829d7bac6859468ca26007a625e5752f2997970"},{"path":"payload/bureau-chapter-street-04-a85d6a7b11d2d124.gz","rawBytes":16777216,"compressedBytes":16477721,"sha256":"a85d6a7b11d2d124708d025bb5926a9eed098ccfce3537e5dbac603451909617"},{"path":"payload/bureau-chapter-street-05-35285a7ca6138eb6.gz","rawBytes":16777216,"compressedBytes":10441305,"sha256":"35285a7ca6138eb694987a523db528f5eedda927b9006d10eb354e26f8812def"},{"path":"payload/bureau-chapter-street-06-2f0cca96aff20c5f.gz","rawBytes":16777216,"compressedBytes":2357328,"sha256":"2f0cca96aff20c5f27e78a8e0808fb704c76429483bfb028e5cf5e3d1e2fd275"},{"path":"payload/bureau-chapter-street-07-e0d443e6569723b1.gz","rawBytes":16777216,"compressedBytes":2079869,"sha256":"e0d443e6569723b18552f89deaaceaaa3831fb5e04ed47cfc4524e85aadd9863"},{"path":"payload/bureau-chapter-street-08-0e865e7f47f325be.gz","rawBytes":16777216,"compressedBytes":2597744,"sha256":"0e865e7f47f325be7e0395c567bcfcdddd28187ae6e4a26b2fdcf4b578556e24"},{"path":"payload/bureau-chapter-street-09-6dd2903781dc3090.gz","rawBytes":11949444,"compressedBytes":11908997,"sha256":"6dd2903781dc3090f64a8801c7883e477122092cfb988dff292c761eb40b8297"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":66963432,"type":"application/octet-stream","sha256":"b83d7951642d3fbe2322d120543a7d17ac3d4556eae0a43ae1ed9ed5dbceebe8","startup":false,"parts":[{"path":"payload/bureau-chapter-alley-00-4ab8bccd32213007.gz","rawBytes":16777216,"compressedBytes":16706797,"sha256":"4ab8bccd3221300797597f068861d10534b9412fa0b33aacc6da852123297501"},{"path":"payload/bureau-chapter-alley-01-d4a83c769ca9e385.gz","rawBytes":16777216,"compressedBytes":16771861,"sha256":"d4a83c769ca9e3851a550a4781c6d56f34da637ac0c10174512feacd6401e398"},{"path":"payload/bureau-chapter-alley-02-ba256e93302eac78.gz","rawBytes":16777216,"compressedBytes":16570121,"sha256":"ba256e93302eac787daa67e688a4694f8ff3ff1c396bd9d75532ae423b9670ff"},{"path":"payload/bureau-chapter-alley-03-fbb5df1cebe75ef0.gz","rawBytes":16631784,"compressedBytes":16608314,"sha256":"fbb5df1cebe75ef0e54a41cde988a41f9e7ecd57a842cf6bdf4600b974ab9ac4"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":53249052,"type":"application/octet-stream","sha256":"18689b5536a7386a7161a873e8b5374ee50e1e735b56fbf4b94b67fcea229509","startup":false,"parts":[{"path":"payload/bureau-chapter-roboshack-00-baa5b8ff342d188f.gz","rawBytes":16777216,"compressedBytes":16611430,"sha256":"baa5b8ff342d188fa8f21e5175eeb7f3f466ca6164639f6d3c5e94962da5f57e"},{"path":"payload/bureau-chapter-roboshack-01-ff468968ebce5e85.gz","rawBytes":16777216,"compressedBytes":16511808,"sha256":"ff468968ebce5e8534da4019a18265d549b03a025ccaf26f993e0a598405a2e7"},{"path":"payload/bureau-chapter-roboshack-02-42889f74ecb3efbc.gz","rawBytes":16777216,"compressedBytes":16722613,"sha256":"42889f74ecb3efbcaa4ea4b75db504fd1d0d7056c860e4b91e6111aeb0183467"},{"path":"payload/bureau-chapter-roboshack-03-adf61e61b9520174.gz","rawBytes":2917404,"compressedBytes":2902344,"sha256":"adf61e61b952017433f4fa62e40b89bf6b85acf456a1386c37c01ab3fe9b1f51"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-sperm_bank.pck":{"bytes":3838028,"type":"application/octet-stream","sha256":"ae04e9616fba4de3997fcda87e186f635e0d6d2c61adbec13cb61709e0c06392","startup":false,"parts":[{"path":"payload/bureau-chapter-sperm_bank-00-c98c7544c8a71d76.gz","rawBytes":3838028,"compressedBytes":3709393,"sha256":"c98c7544c8a71d764e346ae9a327eccb5ec7d6e2500c30f48a5f65b1d093bd1e"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-staff_room.pck":{"bytes":32570040,"type":"application/octet-stream","sha256":"8be4d712812fcd238299904cc137d99644f1b317e1884955239a6f921877e762","startup":false,"parts":[{"path":"payload/bureau-chapter-staff_room-00-879ee83527d4db52.gz","rawBytes":16777216,"compressedBytes":5599596,"sha256":"879ee83527d4db5274df5101d65b916234bf281157f3f746c36df38510b9f9c4"},{"path":"payload/bureau-chapter-staff_room-01-af81c75acc39b8c8.gz","rawBytes":15792824,"compressedBytes":1966038,"sha256":"af81c75acc39b8c81165f55fe858b98dc9680265105a85fae9976bc6bb2b847c"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}},"chapter-terminus.pck":{"bytes":33188924,"type":"application/octet-stream","sha256":"49bc2943bc866f3563b430f5d49a75f17400d2463e69fc232b596f313f538624","startup":false,"parts":[{"path":"payload/bureau-chapter-terminus-00-d8de48500fd32a62.gz","rawBytes":16777216,"compressedBytes":16497333,"sha256":"d8de48500fd32a62ebdff498725c55d6547c99c2709e5290c71031ffe0983e23"},{"path":"payload/bureau-chapter-terminus-01-606b66eaac8cbba7.gz","rawBytes":16411708,"compressedBytes":16121535,"sha256":"606b66eaac8cbba721117d7d802041207ddd7adee1f36721425b1ce557d96ebb"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_terminus/terminus_main_hd.webp"],"stage":"terminus"}},"chapter-comptoir.pck":{"bytes":56176040,"type":"application/octet-stream","sha256":"2583e204d3e026ece0ea6c20facbf79c9348f1155ce699513295e22ddbf088d6","startup":false,"parts":[{"path":"payload/bureau-chapter-comptoir-00-8dad57156573937e.gz","rawBytes":16777216,"compressedBytes":16495474,"sha256":"8dad57156573937e8aa180772b933bb0a55a3033be99738e794228916136c84c"},{"path":"payload/bureau-chapter-comptoir-01-260da171a8ade46c.gz","rawBytes":16777216,"compressedBytes":16367318,"sha256":"260da171a8ade46ceec7bf8c19c65576fe2ed16abf50b8b097f94797063ab1ba"},{"path":"payload/bureau-chapter-comptoir-02-c3628fc7f4f817ab.gz","rawBytes":16777216,"compressedBytes":16694556,"sha256":"c3628fc7f4f817abc4061019f928d7c1c779902a524cd617bee2bd6d0c633d7b"},{"path":"payload/bureau-chapter-comptoir-03-4427bf71dfe37451.gz","rawBytes":5844392,"compressedBytes":5610611,"sha256":"4427bf71dfe37451c96928598ab3f0a094914644cf0805d4bccea1aad3dc0523"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/bar.dat"],"stage":"comptoir"}},"chapter-attentes.pck":{"bytes":68204888,"type":"application/octet-stream","sha256":"1272ef604246da7d2f61493073d61a5e380c561a1dc31dfe374a98aff11149a4","startup":false,"parts":[{"path":"payload/bureau-chapter-attentes-00-3904a0ecdc4a2516.gz","rawBytes":16777216,"compressedBytes":16678285,"sha256":"3904a0ecdc4a2516fd29b2fd373f6a269cdff326d3f3dbbadb231ec3ad4d5886"},{"path":"payload/bureau-chapter-attentes-01-f7a5f6f61fdeaa17.gz","rawBytes":16777216,"compressedBytes":15883651,"sha256":"f7a5f6f61fdeaa17409684de20bad7868eb665aed5d3bb9da000183c448601f1"},{"path":"payload/bureau-chapter-attentes-02-53b2427a094bf319.gz","rawBytes":16777216,"compressedBytes":16548417,"sha256":"53b2427a094bf319c634313c5b738f766eeb272c0e25275335618647107cd049"},{"path":"payload/bureau-chapter-attentes-03-34e89c60761334d3.gz","rawBytes":16777216,"compressedBytes":16780562,"sha256":"34e89c60761334d3d9884103700f02708f92e31ed04f801dca1e964ac813a506"},{"path":"payload/bureau-chapter-attentes-04-334aae5f84696795.gz","rawBytes":1096024,"compressedBytes":1090346,"sha256":"334aae5f84696795eb3ef1e3c427e7117fd485e8af173d59ad0b52da161b59f4"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/attentes_jeu.dat"],"stage":"attentes"}},"chapter-lazare.pck":{"bytes":235279568,"type":"application/octet-stream","sha256":"d15becc0460a28f40529b032f0040158b7f17e68edb58a8b5de3abe635bd510b","startup":false,"parts":[{"path":"payload/bureau-chapter-lazare-00-5a45f85c296dc82e.gz","rawBytes":16777216,"compressedBytes":16782307,"sha256":"5a45f85c296dc82e32aeedfaae366704d62a6449c93533a49e964f5916c38e77"},{"path":"payload/bureau-chapter-lazare-01-44a6cd02dc42cbbf.gz","rawBytes":16777216,"compressedBytes":16782187,"sha256":"44a6cd02dc42cbbf7890ca4e7623f56c1b353d2bd9eb606b865263c4a27b091c"},{"path":"payload/bureau-chapter-lazare-02-54dd44e0d685ed23.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"54dd44e0d685ed23277c07aafc2c250292bb1b1b6dd6263f104b0636c4212d79"},{"path":"payload/bureau-chapter-lazare-03-16857f7d4978f3ff.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"16857f7d4978f3ffcde3889bef4f0078a1dde59b943c8ca96dd817d42a180622"},{"path":"payload/bureau-chapter-lazare-04-15df5f484ba2e028.gz","rawBytes":16777216,"compressedBytes":16782313,"sha256":"15df5f484ba2e0286ecd2242d97b50ab7bb78fee4ccfa37b979082677e25849e"},{"path":"payload/bureau-chapter-lazare-05-c2888d6509659a32.gz","rawBytes":16777216,"compressedBytes":16782215,"sha256":"c2888d6509659a32f4dc94d00d432f00d76f1a8696ef68692b18cf9a74e98623"},{"path":"payload/bureau-chapter-lazare-06-8fdf48dcba3e2066.gz","rawBytes":16777216,"compressedBytes":16782271,"sha256":"8fdf48dcba3e2066cbbf7250f32e6b915b2c0253eb98f517a3c75263cb6ffdaa"},{"path":"payload/bureau-chapter-lazare-07-f9365ea46d225d4b.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"f9365ea46d225d4b22559b9c13e86e030971cfff45692eb9d6d757b32e97b268"},{"path":"payload/bureau-chapter-lazare-08-babebda339f17799.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"babebda339f17799a38517c3ede501ba7e9bca5f218d150b3175de594bd488d8"},{"path":"payload/bureau-chapter-lazare-09-b8137113ed6e2d97.gz","rawBytes":16777216,"compressedBytes":16782114,"sha256":"b8137113ed6e2d979ce2ff9fd5e5f278ccfa8734d91d2ff977c06cfb60034490"},{"path":"payload/bureau-chapter-lazare-10-3f2a5b0ca1321e05.gz","rawBytes":16777216,"compressedBytes":16781370,"sha256":"3f2a5b0ca1321e0597cb0bc1681ef7f0ad8326f0061080cec17a38ba364c5afe"},{"path":"payload/bureau-chapter-lazare-11-be5ebe1fe83a338a.gz","rawBytes":16777216,"compressedBytes":16781640,"sha256":"be5ebe1fe83a338aa3a09979c5a99c911d7b612812ce939aa496bb24b7a76444"},{"path":"payload/bureau-chapter-lazare-12-dfeedead9d76bb8a.gz","rawBytes":16777216,"compressedBytes":16778471,"sha256":"dfeedead9d76bb8a4e49e9f9f49eca8b945fb0029bb22ba848461743d2dcb487"},{"path":"payload/bureau-chapter-lazare-13-e3c86442145d49dd.gz","rawBytes":16777216,"compressedBytes":16411218,"sha256":"e3c86442145d49dd2ccee7ef272c049803ee08fe2468f895fe6d2be5ed34b8df"},{"path":"payload/bureau-chapter-lazare-14-40c84b54dd55360c.gz","rawBytes":398544,"compressedBytes":394329,"sha256":"40c84b54dd55360c38841c469e2df1cfeb7247a963f901b70764bce0a7c34335"}],"chapter":{"sample_resources":["res://game/world/lazare_actions/lazare.dat"],"stage":"lazare"}}});

window.MergeWatchMixer = function watchGameMixer(ctx) {
    if (!window.matchMedia?.("(pointer: coarse)")?.matches) return;
    let pageHidden = false, owned = false, pending = false;
    function update() {
        if (ctx.state === "closed") {
            document.removeEventListener("visibilitychange", update);
            window.removeEventListener("pagehide", hide);
            window.removeEventListener("pageshow", show);
            ctx.removeEventListener("statechange", update);
            return;
        }
        if (pending) return;
        const hidden = pageHidden || document.hidden;
        if (hidden ? ctx.state !== "running" : !owned) return;
        if (!hidden && ctx.state === "running") { owned = false; return; }
        if (!hidden && ctx.state !== "suspended") return;
        pending = true;
        const failed = () => { pending = false; owned = false; };
        try {
            (hidden ? ctx.suspend() : ctx.resume()).then(() => {
                pending = false;
                owned = hidden;
                // A second transition may have arrived before the promise.
                if (hidden !== (pageHidden || document.hidden)) update();
            }, failed);
        } catch { failed(); }
    }
    function hide() { pageHidden = true; update(); }
    function show() { pageHidden = false; update(); }
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", show);
    ctx.addEventListener("statechange", update);
    update();
};

// Touch Web music. Reuse the compressed packets already inside the verified
// Godot pack. The browser decodes once and loops on the audio rendering thread.
(function installMergeMusic() {
    "use strict";
    if (!window.location || !window.URLSearchParams || !(window.AudioContext || window.webkitAudioContext)) return;
    const modes = new URLSearchParams(window.location.search).getAll("merge_music");
    const touch = window.matchMedia?.("(pointer: coarse)")?.matches;
    if (modes.length ? modes.length !== 1 || modes[0] !== "sample" : !touch) return;
    if (!document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"')) return;

    // Ogg pages use a non-reflected CRC-32 with an initial value of zero.
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; ++i) {
        let crc = i << 24;
        for (let bit = 0; bit < 8; ++bit)
            crc = (crc << 1) ^ (crc < 0 ? 0x04c11db7 : 0);
        table[i] = crc;
    }

    // These short Vorbis tracks have no continued packets or 64-bit granules.
    // Reject other layouts and let Godot play the original resource instead.
    function ogg(descriptors, encoded) {
        if (encoded.length > 2 * 1024 * 1024 || descriptors.length > 65536) throw new Error("track size");
        const pages = JSON.parse(descriptors);
        if (pages.length < 3 || pages.length > 1024) throw new Error("page count");
        const raw = atob(encoded);
        const data = new Uint8Array(raw.length + pages.length * (27 + 255));
        const view = new DataView(data.buffer);
        let offset = 0, read = 0, previous = 0;
        for (let page = 0; page < pages.length; ++page) {
            const [granule, lengths] = pages[page];
            if (!Number.isInteger(granule) || granule < previous || granule > 0xffffffff)
                throw new Error("granule");
            previous = granule;
            const start = offset;
            view.setUint32(start, 0x4f676753); // OggS
            data[start + 5] = page === 0 ? 2 : (page + 1 === pages.length ? 4 : 0);
            view.setUint32(start + 6, granule, true);
            view.setUint32(start + 14, 1, true);
            view.setUint32(start + 18, page, true);
            offset += 27;
            let size = 0;
            for (let length of lengths) {
                if (!Number.isInteger(length) || length < 0 || length > 65024) throw new Error("packet");
                size += length;
                while (length >= 255) { data[offset++] = 255; length -= 255; }
                data[offset++] = length;
            }
            const count = offset - start - 27;
            if (!count || count > 255 || read + size > raw.length) throw new Error("lacing");
            data[start + 26] = count;
            for (let i = 0; i < size; ++i) data[offset++] = raw.charCodeAt(read++);
            let crc = 0;
            for (let i = start; i < offset; ++i)
                crc = (crc << 8) ^ table[(crc >>> 24) ^ data[i]];
            view.setUint32(start + 22, crc >>> 0, true);
        }
        if (read !== raw.length) throw new Error("trailing bytes");
        return data.buffer.slice(0, offset);
    }

    const themes = new Map();
    let context = null, output = null, serial = 0, allocations = 0, failed = false;

    // One ceiling after both crossfading tracks. Leave room for the Godot
    // Master (-4.5 dB) and the brief, independently played wake ambience.
    function musicOutput(ctx) {
        const node = ctx.createWaveShaper();
        const curve = new Float32Array(4097);
        for (let i = 0; i < curve.length; ++i) {
            const x = i / 2048 - 1;
            const d = Math.abs(x) - 0.21;
            curve[i] = d <= 0 ? x : Math.sign(x) * (0.21 + 0.08 * Math.tanh(d / 0.08));
        }
        node.curve = curve;
        node.connect(ctx.destination);
        return node;
    }

    function stop(track) {
        if (!track.source) return;
        track.offset = (track.offset + context.currentTime - track.started) % track.duration;
        track.source.stop();
        track.source.disconnect();
        track.source = null;
    }

    function release(id) {
        const track = themes.get(id);
        if (!track) return;
        themes.delete(id);
        stop(track);
        track.gain.disconnect();
        // A cancelled decode counts against the budget until its promise settles.
        if (track.buffer) --allocations;
        track.buffer = null;
    }

    function fail() {
        failed = true;
        for (const id of themes.keys()) release(id);
        output?.disconnect();
        if (context && context.state !== "closed") context.close().catch(() => {});
    }

    function sync(track) {
        if (track.paused || document.hidden) {
            stop(track);
        } else if (track.buffer && !track.source && context.state === "running") {
            const source = context.createBufferSource();
            source.buffer = track.buffer;
            source.loop = true;
            source.loopEnd = track.duration;
            source.connect(track.gain);
            track.started = context.currentTime;
            source.start(0, track.offset);
            track.source = source;
        }
    }

    function syncAll() {
        if (context?.state === "closed") return fail();
        for (const track of themes.values()) {
            try { sync(track); }
            catch { release(track.id); }
        }
    }

    function getContext() {
        if (!context) {
            const Context = window.AudioContext || window.webkitAudioContext;
            context = new Context({ latencyHint: "playback" });
            window.MergeWatchMixer?.(context);
            output = musicOutput(context);
            context.addEventListener("statechange", syncAll);
        }
        return context;
    }

    function activate() {
        if (failed || document.hidden) return;
        try {
            // Create and unlock synchronously inside the trusted gesture on iOS.
            const ctx = getContext();
            // One gesture may be rejected while the next touchend is trusted.
            // Keep the mixer fallback available and check the actual state.
            if (ctx.state !== "running") ctx.resume().then(syncAll, syncAll);
            else syncAll();
        } catch { fail(); }
    }

    function ready() {
        return !failed && !document.hidden && allocations < 2 && context?.state === "running";
    }

    function start(descriptors, encoded, seconds, paused) {
        // A suspended context can wait forever for a gesture. Keep this
        // particular theme on the Godot mixer until the next scene change.
        if (!ready() || !Number.isFinite(seconds) || seconds <= 0) return 0;
        try {
            const ctx = getContext();
            if (seconds * ctx.sampleRate > 1572864) return 0;
            const bytes = ogg(descriptors, encoded);
            const gain = ctx.createGain();
            gain.gain.value = 0;
            gain.connect(output);
            const id = ++serial;
            const track = { id, gain, paused, offset: 0, duration: seconds, source: null, buffer: null,
                progressAt: performance.now(), clock: ctx.currentTime, blockedAt: null };
            themes.set(id, track);
            ++allocations;
            // Start decoding after returning the handle, even on a synchronous
            // failure. update() signals Godot to fall back on the next frame.
            Promise.resolve().then(() => ctx.decodeAudioData(bytes)).then(buffer => {
                if (!themes.has(id)) { --allocations; return; }
                track.buffer = buffer;
                if (buffer.numberOfChannels !== 2 || buffer.length > 1572864 ||
                    Math.abs(buffer.duration - seconds) > 0.02) return release(id);
                track.duration = Math.min(seconds, buffer.duration);
                sync(track);
            }).catch(() => {
                if (!track.buffer) --allocations;
                release(id);
            });
            return id;
        } catch { return 0; }
    }

    function update(id, volume, paused) {
        const track = themes.get(id);
        if (!track) return false;
        try {
            const now = performance.now();
            if (paused || track.paused || document.hidden) {
                track.progressAt = now;
                track.blockedAt = null;
            } else {
                if (context.state !== "running" || !track.buffer) {
                    track.blockedAt ??= now;
                    if (now - track.blockedAt >= (track.buffer ? 1000 : 3000)) return false;
                } else track.blockedAt = null;
                if (context.currentTime !== track.clock) {
                    track.clock = context.currentTime;
                    track.progressAt = now;
                } else if (now - track.progressAt >= 1000) return false;
            }
            if (track.volume !== volume) {
                track.volume = volume;
                track.gain.gain.setTargetAtTime(volume, context.currentTime, 0.004);
            }
            track.paused = paused;
            sync(track);
            return true;
        } catch {
            release(id);
            return false;
        }
    }

    for (const event of ["pointerdown", "touchend", "keydown"])
        window.addEventListener(event, activate, { capture: true, passive: true });
    function restorePage() {
        if (!context || document.hidden) return;
        for (const track of themes.values()) {
            track.progressAt = performance.now();
            track.blockedAt = null;
        }
        if (window.MergeWatchMixer && touch) syncAll();
        else activate();
    }
    document.addEventListener("visibilitychange", () => {
        if (!context) return;
        if (document.hidden) syncAll();
        else restorePage();
    });
    window.addEventListener("pageshow", restorePage);
    function position(id) {
        const track = themes.get(id);
        if (!track) return 0;
        return track.source ? (track.offset + context.currentTime - track.started) % track.duration : track.offset;
    }
    Object.defineProperty(window, "MergeMusic", { value: Object.freeze({ ready, start, update, release, position }) });
})();
