(() => {
    // Téléphone, tablette et ordinateur à petite mémoire : les mêmes dessins, bien plus légers. ?leger=1 ou ?leger=0 pour comparer.
    const force = new URLSearchParams(location.search).get("leger");
    if (force === "0" || (force !== "1" && window.matchMedia?.("(pointer: coarse)")?.matches !== true && !(navigator.deviceMemory < 8))) return;
    const paquets = {"index.pck":{"bytes":29275396,"type":"application/octet-stream","sha256":"07976572d98816cdb3d6b9555ac0e12d618ad9eb2ba3cb944c71bddb7bdfc247","startup":true,"parts":[{"path":"payload/leger-index-base-00-fb9ff950c7674503.gz","rawBytes":4194304,"compressedBytes":4040687,"sha256":"fb9ff950c7674503a9bcbec5a25806c0f946da3d96783fe6ded14a649c407e45"},{"path":"payload/leger-index-base-01-615394b460b1af80.gz","rawBytes":4194304,"compressedBytes":4070849,"sha256":"615394b460b1af807f922d27bcd0a4027f728fe3efdbf3deb61d9b1b7d54ccf9"},{"path":"payload/leger-index-base-02-308cee8e7392a891.gz","rawBytes":4194304,"compressedBytes":2307468,"sha256":"308cee8e7392a8918709679bc8309a9c27b30da3ed90621402ea647f82adf031"},{"path":"payload/leger-index-base-03-8ff8d0a7bd077e73.gz","rawBytes":4194304,"compressedBytes":666777,"sha256":"8ff8d0a7bd077e7314eac72b4d8914f384020496669ba38f5dba72d90b67b8a4"},{"path":"payload/leger-index-base-04-57035f1ad940918c.gz","rawBytes":4194304,"compressedBytes":1220753,"sha256":"57035f1ad940918c65173e6eca613894f0050600bf1fccd0818a576cec53d2a1"},{"path":"payload/leger-index-base-05-44559d270adc5b64.gz","rawBytes":4194304,"compressedBytes":2107877,"sha256":"44559d270adc5b64d83eaac7f9473e474cd8d15d81f3c18cc376860087f000eb"},{"path":"payload/leger-index-base-06-108042263c8adbbc.gz","rawBytes":4109572,"compressedBytes":3650407,"sha256":"108042263c8adbbc791a688cba70e1a4a0f8952e206c684e60563cadacd9b276"}]},"chapter-content.pck":{"bytes":65284492,"type":"application/octet-stream","sha256":"f1700a79e5103ed8aff40ea17203b8415f097efcb323739c605aa72b1b19538c","startup":false,"parts":[{"path":"payload/leger-chapter-content-00-c388e20ad346617c.gz","rawBytes":4194304,"compressedBytes":4133856,"sha256":"c388e20ad346617c8363ccbf615b83c584c387953129e2f94e3062b683095b87"},{"path":"payload/leger-chapter-content-01-f650771356381dda.gz","rawBytes":4194304,"compressedBytes":4069380,"sha256":"f650771356381ddad1327137983347a4cc50e03de60537dd97fa3d2de5a05aa9"},{"path":"payload/leger-chapter-content-02-60e9ce4117d1c63e.gz","rawBytes":4194304,"compressedBytes":4027361,"sha256":"60e9ce4117d1c63eba8f02470ae5bdb17fdbc0c185a3f290ce36454f1623ecf3"},{"path":"payload/leger-chapter-content-03-1ce404d349e02a47.gz","rawBytes":4194304,"compressedBytes":4103331,"sha256":"1ce404d349e02a47addfbd7e8cdc88bda39f79778528556383b0851d9c0e35c5"},{"path":"payload/leger-chapter-content-04-8066ae4a967626c0.gz","rawBytes":4194304,"compressedBytes":4172712,"sha256":"8066ae4a967626c0a3d051f9496e40864f5a08980660d208ff34da5571d789e7"},{"path":"payload/leger-chapter-content-05-f1fa06f554808b67.gz","rawBytes":4194304,"compressedBytes":4194536,"sha256":"f1fa06f554808b67619cd6fe042b6c32ff2667ad51b03bfa623b5eca51897120"},{"path":"payload/leger-chapter-content-06-35fefe80d0af66f2.gz","rawBytes":4194304,"compressedBytes":4194009,"sha256":"35fefe80d0af66f29ad8afe602f745757d62773b23cf3f8845b6d49c3ac181c3"},{"path":"payload/leger-chapter-content-07-e65d380b2ba9fbcc.gz","rawBytes":4194304,"compressedBytes":4193067,"sha256":"e65d380b2ba9fbcc43a2b7995dce026af02dd7e01808d2f655a18a66f7361094"},{"path":"payload/leger-chapter-content-08-b67804835cbff477.gz","rawBytes":4194304,"compressedBytes":4143247,"sha256":"b67804835cbff47757c5e794abb04aead4c8172a05fcd21f06d851e04a8d6c26"},{"path":"payload/leger-chapter-content-09-316d0f2754e4442e.gz","rawBytes":4194304,"compressedBytes":4124384,"sha256":"316d0f2754e4442e1df567df490291ceee089d63473b7b2166dc23a13d771e15"},{"path":"payload/leger-chapter-content-10-8b990434601f35f1.gz","rawBytes":4194304,"compressedBytes":4129496,"sha256":"8b990434601f35f1854c121c6ba4db5b8e69a3b31b8e414cfbba28b1eb160d3f"},{"path":"payload/leger-chapter-content-11-df45b402e8011c14.gz","rawBytes":4194304,"compressedBytes":4123751,"sha256":"df45b402e8011c14acb1f682578c66c2f1e295230d9d3c6602f8e286a8ab9932"},{"path":"payload/leger-chapter-content-12-a50e5adf578c2874.gz","rawBytes":4194304,"compressedBytes":4121365,"sha256":"a50e5adf578c28747124d78280870c6081a4d477f529e0937a4d7f2902410981"},{"path":"payload/leger-chapter-content-13-862998d2bf0a73f1.gz","rawBytes":4194304,"compressedBytes":4046588,"sha256":"862998d2bf0a73f1d3a4c464b9022405f9f99ea91a1ae1197cdf3bc36b98d59a"},{"path":"payload/leger-chapter-content-14-566494e25c52f503.gz","rawBytes":4194304,"compressedBytes":3975619,"sha256":"566494e25c52f503aef28533f6a0a11d7ddc2de2972e7d19875b2eb8b880272a"},{"path":"payload/leger-chapter-content-15-93d4d37202663fd2.gz","rawBytes":2369932,"compressedBytes":2068784,"sha256":"93d4d37202663fd27fe9c26fd41301f1906b211fdc2694671c1703fb13b6df74"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":28812968,"type":"application/octet-stream","sha256":"4a38edcb24b84612ce8e00c9989599d0a61f07461fed95b5fc50568b709b3526","startup":false,"parts":[{"path":"payload/leger-chapter-street-00-229fd8704e9146b4.gz","rawBytes":4194304,"compressedBytes":4103258,"sha256":"229fd8704e9146b43516a82f1d0dc268a6129db301d0b7e963e8325b84855060"},{"path":"payload/leger-chapter-street-01-e8d8010ffd4053b5.gz","rawBytes":4194304,"compressedBytes":4091486,"sha256":"e8d8010ffd4053b537eccb3f7c227aaa7b8396dc09ec28cd7ebd1fc0d9c34613"},{"path":"payload/leger-chapter-street-02-2251e4b274310b5a.gz","rawBytes":4194304,"compressedBytes":4095725,"sha256":"2251e4b274310b5ad1fb0224975a2b71e5cfd52a5dcaf00b5ac5933483a2de02"},{"path":"payload/leger-chapter-street-03-1adafa9ac08c782a.gz","rawBytes":4194304,"compressedBytes":4100184,"sha256":"1adafa9ac08c782a89eede7bd53e18bede0a4d39f8d18905b11541c2ff76347b"},{"path":"payload/leger-chapter-street-04-000ba2699e1ea932.gz","rawBytes":4194304,"compressedBytes":4136253,"sha256":"000ba2699e1ea932dd92e0c0e67722ea520f6909d032031daa49e0c2c6de4793"},{"path":"payload/leger-chapter-street-05-b962015f7da2e08d.gz","rawBytes":4194304,"compressedBytes":4163797,"sha256":"b962015f7da2e08d416704094288404c622714377115d19ce96980026b35b454"},{"path":"payload/leger-chapter-street-06-124b5289fcd10610.gz","rawBytes":3647144,"compressedBytes":3601954,"sha256":"124b5289fcd10610c21f5842bc5ffbfe4cb27a7490b1865b5c103814e05392ca"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":23321384,"type":"application/octet-stream","sha256":"b604faedc944024f2c8e3489123a427827d8d68b95a4bb5ececc717cab1fea19","startup":false,"parts":[{"path":"payload/leger-chapter-alley-00-a62b360d1251e17a.gz","rawBytes":4194304,"compressedBytes":4149957,"sha256":"a62b360d1251e17a5d36a7a4479ab755059241bea587b09cd3d3af27638421f1"},{"path":"payload/leger-chapter-alley-01-3d4a7eae2653d02a.gz","rawBytes":4194304,"compressedBytes":4184854,"sha256":"3d4a7eae2653d02aaacbd80927be7e5b9a63da2414f7a77adf5edb94c8e4fb52"},{"path":"payload/leger-chapter-alley-02-6486969bdb68d7d4.gz","rawBytes":4194304,"compressedBytes":4173207,"sha256":"6486969bdb68d7d4ef0f54a3ad5b410293eb1b495996cfb5e12c1873e6eea0c4"},{"path":"payload/leger-chapter-alley-03-baa63d699d224d42.gz","rawBytes":4194304,"compressedBytes":4048798,"sha256":"baa63d699d224d425244dc5a46e9144533d2f9e8ad40eeaca74634b52c4b4632"},{"path":"payload/leger-chapter-alley-04-3006d06d1307882c.gz","rawBytes":4194304,"compressedBytes":4188421,"sha256":"3006d06d1307882c47c977094a82fb46ea8c907a4d0e1177d79087f2ce4c0469"},{"path":"payload/leger-chapter-alley-05-f933997694f350af.gz","rawBytes":2349864,"compressedBytes":2332382,"sha256":"f933997694f350af93f95ffe55f234b0883dcb748145bfb0079e19d0aef2b3a2"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":19524860,"type":"application/octet-stream","sha256":"5129a1ec35cdb7f5bb51a1e52c2d9465b92f6eb7a8376371632f28175934b68e","startup":false,"parts":[{"path":"payload/leger-chapter-roboshack-00-b95e9c3da914b126.gz","rawBytes":4194304,"compressedBytes":4134625,"sha256":"b95e9c3da914b126f8b9fdd74434cf0b4094283c8ffb9d3d524651180a2e8f0b"},{"path":"payload/leger-chapter-roboshack-01-89d27987d09d5cb4.gz","rawBytes":4194304,"compressedBytes":4107602,"sha256":"89d27987d09d5cb4d53d5290a745ded72b76ccaf17c0205ec3bb5085a6962ee1"},{"path":"payload/leger-chapter-roboshack-02-f375b34fc5cb0754.gz","rawBytes":4194304,"compressedBytes":4011733,"sha256":"f375b34fc5cb07542f0234e04612ec87c6cf704047d213285b29ebb96a548806"},{"path":"payload/leger-chapter-roboshack-03-5764e2a9c3802803.gz","rawBytes":4194304,"compressedBytes":4097541,"sha256":"5764e2a9c3802803d3f2a32135fcfdbb7b1e7da373153d01ff2c4a91b5e5bb28"},{"path":"payload/leger-chapter-roboshack-04-ac18c2bd5efd20ea.gz","rawBytes":2747644,"compressedBytes":2720880,"sha256":"ac18c2bd5efd20eae23cb69591bdeb049f347c0ac7026d6b920f3a3b9252919e"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-staff_room.pck":{"bytes":4155768,"type":"application/octet-stream","sha256":"110ae65c09625ea5d6e56c007c0810b34eb7e2d7d054de3dbc37805d06420c19","startup":false,"parts":[{"path":"payload/leger-chapter-staff_room-00-9a920dbf621cee85.gz","rawBytes":4155768,"compressedBytes":3955132,"sha256":"9a920dbf621cee85676f08b9142cbd99f0f408b54ea0bc51528261ba1a41550b"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}},"chapter-sperm_bank.pck":{"bytes":3394700,"type":"application/octet-stream","sha256":"3d9016ae65dc1271fd44dbc04ebc20aed634441f5bd664899086661c8314797d","startup":false,"parts":[{"path":"payload/leger-chapter-sperm_bank-00-aa162f43f195b948.gz","rawBytes":3394700,"compressedBytes":3259081,"sha256":"aa162f43f195b94871011c9d0a9b89cf9a7175c79e86aabb141122a9a39c1703"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-comptoir.pck":{"bytes":39206144,"type":"application/octet-stream","sha256":"0d80adb85c779ac87ebfe53a8d8df83160f0afd2baf9ff3e83ac1d78f948ad22","startup":false,"parts":[{"path":"payload/leger-chapter-comptoir-00-5962581c5fef102f.gz","rawBytes":4194304,"compressedBytes":4027119,"sha256":"5962581c5fef102f823598a5fc8381a7d6211b91deee5bc024f18686aa81b33d"},{"path":"payload/leger-chapter-comptoir-01-9fb77c4c5fc78807.gz","rawBytes":4194304,"compressedBytes":4127890,"sha256":"9fb77c4c5fc7880713186b308d59240c044a3075d2d3a85f0ced8165bce21d77"},{"path":"payload/leger-chapter-comptoir-02-ca0fc52ab45aa585.gz","rawBytes":4194304,"compressedBytes":4173005,"sha256":"ca0fc52ab45aa58546b1ebf57047000d58788d68c7265a1f35d0381844c67ebd"},{"path":"payload/leger-chapter-comptoir-03-de8cacdc5b952d5c.gz","rawBytes":4194304,"compressedBytes":4173480,"sha256":"de8cacdc5b952d5c8a3345ef60d0ed69b4e6a9b384005641ee576ff64b874aac"},{"path":"payload/leger-chapter-comptoir-04-7f04d20c9c839bd5.gz","rawBytes":4194304,"compressedBytes":3800528,"sha256":"7f04d20c9c839bd5e0ef741e522715bd8130318730a447f3e069ab159c650126"},{"path":"payload/leger-chapter-comptoir-05-c4ac909bdb2c74eb.gz","rawBytes":4194304,"compressedBytes":4106375,"sha256":"c4ac909bdb2c74ebffb795ea9010760ead316b202d4e36f0a83defa47f49db11"},{"path":"payload/leger-chapter-comptoir-06-43a6be5bc0b71fd9.gz","rawBytes":4194304,"compressedBytes":4154007,"sha256":"43a6be5bc0b71fd97fd1aedee936a146f6fbe5d059b5e9244ce559e49c0394b7"},{"path":"payload/leger-chapter-comptoir-07-262d2c59496bb02f.gz","rawBytes":4194304,"compressedBytes":4097371,"sha256":"262d2c59496bb02f4c2416f104e5e18a8528776ecdd6710a2775007cabde6d2b"},{"path":"payload/leger-chapter-comptoir-08-043d54713bafc9d8.gz","rawBytes":4194304,"compressedBytes":4097859,"sha256":"043d54713bafc9d85335615d02553559fa126e996210defa8e45af717037646d"},{"path":"payload/leger-chapter-comptoir-09-a7aafae078d31f7d.gz","rawBytes":1457408,"compressedBytes":1256051,"sha256":"a7aafae078d31f7dc13d884ca4e330a7c5dd7adf109318653a96606d65cfa624"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/bar.dat"],"stage":"comptoir"}},"chapter-attentes.pck":{"bytes":41115032,"type":"application/octet-stream","sha256":"77437ea22f7211199298156bb0a7211a9a67317d7dcbf93fc485dd230b60730c","startup":false,"parts":[{"path":"payload/leger-chapter-attentes-00-c9a968945d79dbde.gz","rawBytes":4194304,"compressedBytes":4033394,"sha256":"c9a968945d79dbde237e54e6808c258b862165cc9d44501de52d548fa26e7bf1"},{"path":"payload/leger-chapter-attentes-01-f82fd84613d269ba.gz","rawBytes":4194304,"compressedBytes":3905901,"sha256":"f82fd84613d269ba21dd8508834a92dbbb2a219ee237b08d4899534f0e986c4d"},{"path":"payload/leger-chapter-attentes-02-872978bca8298fbf.gz","rawBytes":4194304,"compressedBytes":3973393,"sha256":"872978bca8298fbf11ee87ec0b778ee4d2ed7b504852370b658b33c479e76c36"},{"path":"payload/leger-chapter-attentes-03-116dc69f4acad640.gz","rawBytes":4194304,"compressedBytes":3973882,"sha256":"116dc69f4acad64015c94dad3ab0974abe5dfe90f592db73d0b3a65545ab0025"},{"path":"payload/leger-chapter-attentes-04-96d5b9c5223650ef.gz","rawBytes":4194304,"compressedBytes":3901882,"sha256":"96d5b9c5223650efe830fc8f24189bd39783737772969be164dcbda99e5348e9"},{"path":"payload/leger-chapter-attentes-05-c820b1a0abba19cd.gz","rawBytes":4194304,"compressedBytes":4113622,"sha256":"c820b1a0abba19cd84b94ddce070d8804841d457514a1ba89d2e68aff1af568d"},{"path":"payload/leger-chapter-attentes-06-c7a1ac26630c9eb7.gz","rawBytes":4194304,"compressedBytes":4130018,"sha256":"c7a1ac26630c9eb76286f8e5fade48630dfa07a362ba854e077fcc89a2fe7240"},{"path":"payload/leger-chapter-attentes-07-81859bad5dc4ed21.gz","rawBytes":4194304,"compressedBytes":4190667,"sha256":"81859bad5dc4ed21c1b5e4277cd27b63e949861f5c4f9b28f479b1eaed5dd7b5"},{"path":"payload/leger-chapter-attentes-08-56dffc1304441aa7.gz","rawBytes":4194304,"compressedBytes":4193665,"sha256":"56dffc1304441aa75178c1ef2b364adef51648df101de0f5f445e4ffe09642c5"},{"path":"payload/leger-chapter-attentes-09-023f75b4a1b734db.gz","rawBytes":3366296,"compressedBytes":3347096,"sha256":"023f75b4a1b734db2107101baaa0be1afc79684e6104713b7e276fb29197c8ea"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/attentes_jeu.dat"],"stage":"attentes"}},"chapter-lazare.pck":{"bytes":82469456,"type":"application/octet-stream","sha256":"5a990c696c58c40d7a330892a2c6d3d5d4e58029faf6fd41670333516f076403","startup":false,"parts":[{"path":"payload/leger-chapter-lazare-00-0a3431fa1f8b29d6.gz","rawBytes":4194304,"compressedBytes":4194395,"sha256":"0a3431fa1f8b29d6dd3fc27530ca14c39fa8aff706dccc6169985459036d7b7e"},{"path":"payload/leger-chapter-lazare-01-6eb0b13e6be53a11.gz","rawBytes":4194304,"compressedBytes":4194036,"sha256":"6eb0b13e6be53a11b0dda16bfcb7d8438aa042a2c4eda3bb2e1063f084dd408f"},{"path":"payload/leger-chapter-lazare-02-fc32338126a0c87b.gz","rawBytes":4194304,"compressedBytes":4192282,"sha256":"fc32338126a0c87b5ccd6422ff7a82084a3507c2526fb487f5f8d5d0735cef76"},{"path":"payload/leger-chapter-lazare-03-ef463f7126bf82bb.gz","rawBytes":4194304,"compressedBytes":4192427,"sha256":"ef463f7126bf82bb8c47dcc1dd17af5196fefaa737f94dfa87ba2956517d2410"},{"path":"payload/leger-chapter-lazare-04-b9e96959c32a0206.gz","rawBytes":4194304,"compressedBytes":4192910,"sha256":"b9e96959c32a0206dd5e0eeb06e6b4d76c95b85f34f44c3f5f0e7057d7c6f1f5"},{"path":"payload/leger-chapter-lazare-05-42547191a67b9bea.gz","rawBytes":4194304,"compressedBytes":4192739,"sha256":"42547191a67b9bea18a4412848b25b56a99a44777d071112853afb21d00d3d44"},{"path":"payload/leger-chapter-lazare-06-b8d597dee002824a.gz","rawBytes":4194304,"compressedBytes":4192222,"sha256":"b8d597dee002824a774ccf16142f3bfc5dfdb40c0bdfe22274376f5307555157"},{"path":"payload/leger-chapter-lazare-07-95c9e3e05568ddc0.gz","rawBytes":4194304,"compressedBytes":4192737,"sha256":"95c9e3e05568ddc00cb0605ba29e2b8b7566c1c17fb164b4caa92000e10f44f3"},{"path":"payload/leger-chapter-lazare-08-37cfecd033d713db.gz","rawBytes":4194304,"compressedBytes":4193948,"sha256":"37cfecd033d713db2f8a642807407308e87181d74ed907085b39d6df88ae7a88"},{"path":"payload/leger-chapter-lazare-09-bdf663958247616c.gz","rawBytes":4194304,"compressedBytes":4189275,"sha256":"bdf663958247616ca07ce18e38b2c4a25ce2f0889d16cc4aadde51d56b53efaf"},{"path":"payload/leger-chapter-lazare-10-a9a11b5c49919971.gz","rawBytes":4194304,"compressedBytes":4190681,"sha256":"a9a11b5c499199719817c0e18f24c509bc6a422d424231c192bfc1979edece33"},{"path":"payload/leger-chapter-lazare-11-ecbf46c154007d9b.gz","rawBytes":4194304,"compressedBytes":4187781,"sha256":"ecbf46c154007d9bfefdd6f0d355965a9998201a17a5ccd825de260896a4062d"},{"path":"payload/leger-chapter-lazare-12-91ebbb78677761b9.gz","rawBytes":4194304,"compressedBytes":4190526,"sha256":"91ebbb78677761b9664bf1278d706625a9798a1ca7ddd065e11d8d328484c17b"},{"path":"payload/leger-chapter-lazare-13-f59a12ee274edf72.gz","rawBytes":4194304,"compressedBytes":4185784,"sha256":"f59a12ee274edf727361703c7b38e607212bb1b9d16d6266837c39c9873b63d9"},{"path":"payload/leger-chapter-lazare-14-39851638541318f9.gz","rawBytes":4194304,"compressedBytes":4188097,"sha256":"39851638541318f9657412af034b4b034fa74542b217949409da4b87ee3d9387"},{"path":"payload/leger-chapter-lazare-15-04eb32dffa115e86.gz","rawBytes":4194304,"compressedBytes":4188236,"sha256":"04eb32dffa115e866dbc74600d834ea6cced745c8f3e6b85e295490d62096c64"},{"path":"payload/leger-chapter-lazare-16-704d2189b1327bd1.gz","rawBytes":4194304,"compressedBytes":4184713,"sha256":"704d2189b1327bd13f353b350023332b20bb9b1bb8619f70b1fe58bb949b557b"},{"path":"payload/leger-chapter-lazare-17-7d4ef96893d4696c.gz","rawBytes":4194304,"compressedBytes":4186361,"sha256":"7d4ef96893d4696cb6a81379bec2b3d20088be2b1ce244fcbb1c3fd5dab7d0d2"},{"path":"payload/leger-chapter-lazare-18-95c90526295f60d0.gz","rawBytes":4194304,"compressedBytes":4034186,"sha256":"95c90526295f60d0aab8d3f7548d9b8905888b3680412fe90fc20f15c0ba8ec0"},{"path":"payload/leger-chapter-lazare-19-1b497c1a1faaf000.gz","rawBytes":2777680,"compressedBytes":2467972,"sha256":"1b497c1a1faaf000c303711fbaa905efe98e72ea2b01626fc17d320d199410ee"}],"chapter":{"sample_resources":["res://game/world/lazare_actions/lazare.dat"],"stage":"lazare"}}};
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
    const locations = ["street", "alley", "roboshack", "sperm_bank", "staff_room"];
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
        if (!voices[lang] || !locations.every(room => voices[lang + "-" + room] && payloads["chapter-" + room + ".pck"]))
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
    const FILMS = ["clips/premium_main_background_loop-db6ce31378b397cb.mp4", "clips/intro_new_game_en-f10bb776e5009b9b.mp4", "clips/intro_new_game-b358fcdd5483af47.mp4"];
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
        onmessage = async ({ data }) => {
            if ("cache" in data) { cache = data.cache; return; }
            try { postMessage({ id: data.id, ...await prendre(data) }); }
            catch (erreur) { postMessage({ id: data.id, erreur: String(erreur?.message || erreur) }); }
        };`;
    const demandes = new Map();
    let ouvrier = null, numero = 0;
    try {
        ouvrier = new Worker(URL.createObjectURL(new Blob([OUVRIER], { type: "text/javascript" })));
        ouvrier.onmessage = ({ data }) => {
            const demande = demandes.get(data.id);
            demandes.delete(data.id);
            if (data.erreur) demande.rater(new Error(`Le segment ${demande.part.path} est indisponible (${data.erreur}).`));
            else demande.rendre({ headers: new Headers(data.entetes), corps: data.corps, controle: data.controle });
        };
        // Un navigateur qui refuse l'ouvrier : tout repasse par la page, comme avant.
        ouvrier.onerror = () => {
            ouvrier = null;
            for (const d of demandes.values()) recevoirIci(d.part, d.reload).then(d.rendre, d.rater);
            demandes.clear();
        };
        const dire = () => ouvrier?.postMessage({ cache: document.hidden });
        document.addEventListener("visibilitychange", dire);
        dire();
    } catch { ouvrier = null; }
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
            ouvrier.postMessage({ id, url: new URL(part.path, base).href, relire: Boolean(reload), taille: part.compressedBytes, sha: part.sha256 });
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
})(window.MergeLeger ? Object.assign({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-9a95728397de956a.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"9a95728397de956a4953e6741f6e0ec45cf7020da40edfb29d0f490cace3ea30"}]},"index.pck":{"bytes":45071364,"type":"application/octet-stream","sha256":"e78dd2d5187a593789435456e3516741da13ffc3302e914fdcdf49e76288f3dc","startup":true,"parts":[{"path":"payload/index.pck-00-9a58a1fa3ed41027.gz","rawBytes":16777216,"compressedBytes":16242458,"sha256":"9a58a1fa3ed41027b75e36dbe9cef489f816db964b05be865ae0bcb6b97fe14a"},{"path":"payload/index.pck-01-1e41604b8e6101f2.gz","rawBytes":16777216,"compressedBytes":10521866,"sha256":"1e41604b8e6101f29d80867b32b8961ca96fa38b941a722b2935a5e6816f8fe2"},{"path":"payload/index.pck-02-245fe2137b7f98d8.gz","rawBytes":11516932,"compressedBytes":6631308,"sha256":"245fe2137b7f98d869548675d9973aaeedb02d233ed29dd2725dcbd98f02844d"}]},"voices-fr.pck":{"bytes":21635448,"type":"application/octet-stream","sha256":"0517db0cc1273a145e7c396c0150f7954713d7b24bf2d740d54ce3c55cb4f7c2","startup":false,"parts":[{"path":"payload/voix-voices-fr-00-23152a22caee1ba8.gz","rawBytes":4194304,"compressedBytes":3630182,"sha256":"23152a22caee1ba8b59cca94b941c0abadc4fe6dc21ef9755d61d12d3bb2df0d"},{"path":"payload/voix-voices-fr-01-5392274f54ff0075.gz","rawBytes":4194304,"compressedBytes":3549500,"sha256":"5392274f54ff007567d2cfa139b4ab009a860f10eba616af443942c5a020256f"},{"path":"payload/voix-voices-fr-02-ae2500a4897199b0.gz","rawBytes":4194304,"compressedBytes":3686202,"sha256":"ae2500a4897199b09bc2b9da0dbce139d45938ae08163298f9132c3c3da43f79"},{"path":"payload/voix-voices-fr-03-18b4cc70e61273f6.gz","rawBytes":4194304,"compressedBytes":3833540,"sha256":"18b4cc70e61273f649cf861eef07f3fa76adfe6411a2e4333ef27567ee6e9767"},{"path":"payload/voix-voices-fr-04-014de7a379b24b7a.gz","rawBytes":4194304,"compressedBytes":3892136,"sha256":"014de7a379b24b7a9197304e45135a71d3f4afc91175f024b6441ff90ccdf697"},{"path":"payload/voix-voices-fr-05-4502363b4d7f75f0.gz","rawBytes":663928,"compressedBytes":368911,"sha256":"4502363b4d7f75f0f4612b6e489f9693cce14537768b68d9cd78ec2525adfcd9"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_take_1.ogg","fallback_language":""}},"voices-fr-street.pck":{"bytes":15955936,"type":"application/octet-stream","sha256":"a5675a5865d639ca600be2af2278a210418f2e353f81eb0fd0fe26b50e250cfe","startup":false,"parts":[{"path":"payload/voix-voices-fr-street-00-326c4c3831d6989a.gz","rawBytes":4194304,"compressedBytes":3711278,"sha256":"326c4c3831d6989a62026bb51f91a6761a08df5a35cbc767af5c88013697c468"},{"path":"payload/voix-voices-fr-street-01-b2ad72c8206ecbc0.gz","rawBytes":4194304,"compressedBytes":3744149,"sha256":"b2ad72c8206ecbc0b60748b277ef7c223c8b9e9d68e66bc6084ec141fd84a3dc"},{"path":"payload/voix-voices-fr-street-02-6f988807a7caf7aa.gz","rawBytes":4194304,"compressedBytes":3861316,"sha256":"6f988807a7caf7aa3e65468107e8dead6825e90008265b865c6e2180b9191090"},{"path":"payload/voix-voices-fr-street-03-e8ccf302e868d3dc.gz","rawBytes":3373024,"compressedBytes":3007290,"sha256":"e8ccf302e868d3dc7939b2543e1e3bc4f2a40c2acdc34afd8e04a829b8b9bb0a"}],"voice":{"language":"fr","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_street_atm_dialogue_no_card_1.ogg","fallback_language":""}},"voices-fr-alley.pck":{"bytes":5909072,"type":"application/octet-stream","sha256":"a8e25c6d540d9f434541eed841b9a94b053dcce10911e1798e26e28a52946629","startup":false,"parts":[{"path":"payload/voix-voices-fr-alley-00-6ca4c29d0a9d68bf.gz","rawBytes":4194304,"compressedBytes":3807600,"sha256":"6ca4c29d0a9d68bf4b6d62a8604c3a68a123d8908257e177d3dcdfca740a8190"},{"path":"payload/voix-voices-fr-alley-01-ce771fd3373a8c39.gz","rawBytes":1714768,"compressedBytes":1562083,"sha256":"ce771fd3373a8c391920c7d0525abb993a848ea97d150f84983301570a0e92e2"}],"voice":{"language":"fr","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-fr-roboshack.pck":{"bytes":8306752,"type":"application/octet-stream","sha256":"e07752c88d7a0bce9a148e15f99b76cde9f037ad77840501d1a88f4d460a1c61","startup":false,"parts":[{"path":"payload/voix-voices-fr-roboshack-00-459f027820444500.gz","rawBytes":4194304,"compressedBytes":3789649,"sha256":"459f027820444500b62b48864217289005ed34e8ca7a79b7be388748e5abcdbc"},{"path":"payload/voix-voices-fr-roboshack-01-10a2eb23b301e3db.gz","rawBytes":4112448,"compressedBytes":3721921,"sha256":"10a2eb23b301e3db9903a2f20eda6b149f88d86d0ee97967af62fd41cbf3eebf"}],"voice":{"language":"fr","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-fr-sperm_bank.pck":{"bytes":10235052,"type":"application/octet-stream","sha256":"26189072a610beec2deee0bca7e9052d313d10cc5a69c19db998ed9140ca99a1","startup":false,"parts":[{"path":"payload/voix-voices-fr-sperm_bank-00-837a7ddcb71e9121.gz","rawBytes":4194304,"compressedBytes":3725587,"sha256":"837a7ddcb71e912196eea8ca25c2f73e8909410505bdbc99f50b00ffad37b07b"},{"path":"payload/voix-voices-fr-sperm_bank-01-ff2710609378de76.gz","rawBytes":4194304,"compressedBytes":3834873,"sha256":"ff2710609378de761797996ee821aadde9349e39faa07dad5adfc39cac37cc5c"},{"path":"payload/voix-voices-fr-sperm_bank-02-9e125a35f2521ee3.gz","rawBytes":1846444,"compressedBytes":1660353,"sha256":"9e125a35f2521ee342aa680c1c4cf132e08d3574532040c777f29d7ac2029dcf"}],"voice":{"language":"fr","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_sperm_bank_counter_look_1.ogg","fallback_language":""}},"voices-fr-staff_room.pck":{"bytes":10793828,"type":"application/octet-stream","sha256":"90689535b5ddb5cd57bac4b3d49ce4dc8139dd66110613b9d3e7bccefc6a729c","startup":false,"parts":[{"path":"payload/voix-voices-fr-staff_room-00-9c8ca4436064d859.gz","rawBytes":4194304,"compressedBytes":3631332,"sha256":"9c8ca4436064d8597f806313ebcd05b4753763d05c1e9aea5e89f9de62961087"},{"path":"payload/voix-voices-fr-staff_room-01-4c94fd59349a495a.gz","rawBytes":4194304,"compressedBytes":3771746,"sha256":"4c94fd59349a495abd361c4be929224405f009bcbc70df7ff27728319f3a834e"},{"path":"payload/voix-voices-fr-staff_room-02-93bc7672357bc3e0.gz","rawBytes":2405220,"compressedBytes":2167269,"sha256":"93bc7672357bc3e00ff77560307821f07c0cfa49af167a86a42503328692af71"}],"voice":{"language":"fr","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"voices-en.pck":{"bytes":18315312,"type":"application/octet-stream","sha256":"7b850f18b83b9f5b71f8ffeda83e1dbf6cdce157721c90c67705aab33e54ab04","startup":false,"parts":[{"path":"payload/voix-voices-en-00-de9b28f77afc191d.gz","rawBytes":4194304,"compressedBytes":3865364,"sha256":"de9b28f77afc191d800718fa9021c3d8341f918d32b0d8a83fa14555ae9d45d1"},{"path":"payload/voix-voices-en-01-76883bfe3a173005.gz","rawBytes":4194304,"compressedBytes":3822998,"sha256":"76883bfe3a173005f965ef60de99e85351a402e213bd3cd0213ea9bed0b8ef49"},{"path":"payload/voix-voices-en-02-f2f99cfe1a659923.gz","rawBytes":4194304,"compressedBytes":3800498,"sha256":"f2f99cfe1a6599234553011b6bf6b9d9a9e794f1ac2dea228c9ff546b719fc50"},{"path":"payload/voix-voices-en-03-ff7d2975fc79de4e.gz","rawBytes":4194304,"compressedBytes":3695697,"sha256":"ff7d2975fc79de4e56804ff80d6aee73c168003fcc4d5ae1c69165d33b66d343"},{"path":"payload/voix-voices-en-04-ab27059f40201d39.gz","rawBytes":1538096,"compressedBytes":1247753,"sha256":"ab27059f40201d39e11edf264fd7a27b2e686f2fbb9e074107093677468814bd"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_bar_prop_chair_and_table_look_1.ogg","fallback_language":""}},"voices-en-street.pck":{"bytes":13895296,"type":"application/octet-stream","sha256":"d15716496623573790d70233e539c1452ad4e2be118cc1c41275895ec07a9111","startup":false,"parts":[{"path":"payload/voix-voices-en-street-00-f6669970fa4564da.gz","rawBytes":4194304,"compressedBytes":3840890,"sha256":"f6669970fa4564da48fa704efd8fad12a19db0065b8c74cd242ee27afdc2d39f"},{"path":"payload/voix-voices-en-street-01-52293e168eeff4e9.gz","rawBytes":4194304,"compressedBytes":3887209,"sha256":"52293e168eeff4e98c92480c84eb3e0a42281f2c906077450eef6bc48d92dcdf"},{"path":"payload/voix-voices-en-street-02-b406b1b2e5549727.gz","rawBytes":4194304,"compressedBytes":3797880,"sha256":"b406b1b2e5549727f74a2efa773787d53a1ce6584a2f3dee70cf201235f17fe2"},{"path":"payload/voix-voices-en-street-03-41596da8259750a6.gz","rawBytes":1312384,"compressedBytes":1076211,"sha256":"41596da8259750a6f023a5215ad0a3183ccc5684cfed2bc2843d62e0fbd48b21"}],"voice":{"language":"en","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_street_atm_dialogue_already_charged.ogg","fallback_language":""}},"voices-en-alley.pck":{"bytes":4165388,"type":"application/octet-stream","sha256":"43b9a68fb00fe366b15dc19bc36ed405f2c8c9864ddc0cb059ec9fdf3db9e3ff","startup":false,"parts":[{"path":"payload/voix-voices-en-alley-00-75c02dd4e8c12871.gz","rawBytes":4165388,"compressedBytes":3766518,"sha256":"75c02dd4e8c128715332697f9851ef7c19cc58c27b31bddd8992c353c1eabb93"}],"voice":{"language":"en","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en-roboshack.pck":{"bytes":6108012,"type":"application/octet-stream","sha256":"bd0887cf6e26a22e811ef166efd703b2151167941d8dd8075148c5ec79688ad5","startup":false,"parts":[{"path":"payload/voix-voices-en-roboshack-00-9a89bc535a7c1c56.gz","rawBytes":4194304,"compressedBytes":3807427,"sha256":"9a89bc535a7c1c56832765e5ebf57fb0b687a60479ceaf36edacf6a5e5c0d7bb"},{"path":"payload/voix-voices-en-roboshack-01-72f57214a5e388e8.gz","rawBytes":1913708,"compressedBytes":1648868,"sha256":"72f57214a5e388e8b3977315f9f425ff3b8407fa019f5dd6f53e37f33a8e9a50"}],"voice":{"language":"en","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-en-sperm_bank.pck":{"bytes":8937908,"type":"application/octet-stream","sha256":"75d49f084b99295cc3d535faee7c1cc1c3345632fa5f3c90a71e1f2c7935d956","startup":false,"parts":[{"path":"payload/voix-voices-en-sperm_bank-00-874448bb33030bdd.gz","rawBytes":4194304,"compressedBytes":3843453,"sha256":"874448bb33030bdd5d83eb8e84766bb596d9fe79703ec979a4880a48c9a5f3b9"},{"path":"payload/voix-voices-en-sperm_bank-01-e66a586999e0bb7d.gz","rawBytes":4194304,"compressedBytes":3787629,"sha256":"e66a586999e0bb7d796b078387cc4c76eb54a58ba8fde948a26dc95e83949e77"},{"path":"payload/voix-voices-en-sperm_bank-02-a1c29562b7a9dadb.gz","rawBytes":549300,"compressedBytes":410342,"sha256":"a1c29562b7a9dadb5d223859eae7683f72f499619994de93a448bbc57603394a"}],"voice":{"language":"en","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_hero_use_with_item_alcool_bottle_full.ogg","fallback_language":""}},"voices-en-staff_room.pck":{"bytes":10143236,"type":"application/octet-stream","sha256":"c899ca5137718d3831beddf93d98a291682e01b24306c584ab167939dabfd175","startup":false,"parts":[{"path":"payload/voix-voices-en-staff_room-00-d77b86cfdafec2b7.gz","rawBytes":4194304,"compressedBytes":3780130,"sha256":"d77b86cfdafec2b7f9913e2eecb7b64aff54c81765359f83952cc70bcfe42dad"},{"path":"payload/voix-voices-en-staff_room-01-5ee7ff4698e35759.gz","rawBytes":4194304,"compressedBytes":3813127,"sha256":"5ee7ff4698e357598fe278115799febc81833b6ae02e7c0be4380a58516838ce"},{"path":"payload/voix-voices-en-staff_room-02-b350ebb89a708985.gz","rawBytes":1754628,"compressedBytes":1529417,"sha256":"b350ebb89a708985201b1d74b75467f5abc233ef54ebf0abc7b09306418fe14c"}],"voice":{"language":"en","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"844581fa5aadd104967fceba2dcfc952f15af2ceb98b082605b0c356edfd3ad7","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-f7a06900df8b7573.gz","rawBytes":1239500,"compressedBytes":1228291,"sha256":"f7a06900df8b7573310a87b064f1672e9e5f67d28dd6250b6b9d3ef5806dba46"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"4203f9ecb68595cdd29a81e24d036a87ef1af0514d57d9bc5d5fd193bc9133a6","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-fa23b5eabb47a428.gz","rawBytes":5236816,"compressedBytes":5204577,"sha256":"fa23b5eabb47a428263dd570a2198d596329ee762003e5eb4dac08e5991f9773"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"38cebfd1df737dfba18004656b5ebd5835f991f3fe2e6b42a664d064381e1387","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-090d3b3f4dffec61.gz","rawBytes":474144,"compressedBytes":470908,"sha256":"090d3b3f4dffec6147a310609a58683dd41111a2dd4f641c42c2dc8ae485f373"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"dd306630722933db77da3d9623f7cce135ccd48aa264e86da24a9c40c41cd003","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-cd38be4beae51986.gz","rawBytes":5174900,"compressedBytes":5143263,"sha256":"cd38be4beae519867a4fb20767d2b71a4420c8d894188512d0f356937051f331"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":578334316,"type":"application/octet-stream","sha256":"cc05c04bda8b5085e043e3bccd66d7f2664d139a9ef4818f557f289e5906e134","startup":false,"parts":[{"path":"payload/bureau-chapter-content-00-20b569ae671f56fe.gz","rawBytes":16777216,"compressedBytes":2647627,"sha256":"20b569ae671f56fe30258218c0064e64ed04727f3064fc4f6549c4c469d3a241"},{"path":"payload/bureau-chapter-content-01-af431220d96131ed.gz","rawBytes":16777216,"compressedBytes":2356981,"sha256":"af431220d96131ed5b2cee413833292bcab8ae1198a99f30e21e78aa2b98aae4"},{"path":"payload/bureau-chapter-content-02-f2df0c91fdf6a2c2.gz","rawBytes":16777216,"compressedBytes":1996223,"sha256":"f2df0c91fdf6a2c279ff4fd51e562c63098679bebdf079dec84aa40fac86a41e"},{"path":"payload/bureau-chapter-content-03-a19f486bb783b743.gz","rawBytes":16777216,"compressedBytes":1854907,"sha256":"a19f486bb783b743b0c2c3dfdf9c5ce8529e0dcbadbae6a43d03869db6f0a4ae"},{"path":"payload/bureau-chapter-content-04-f73b3f660e4b1ee4.gz","rawBytes":16777216,"compressedBytes":2027048,"sha256":"f73b3f660e4b1ee40ba7e09d37f7e091948bcb51e2ff6b1dcbadaaf0c442e0ff"},{"path":"payload/bureau-chapter-content-05-a89de1b9fb2a84d2.gz","rawBytes":16777216,"compressedBytes":1980231,"sha256":"a89de1b9fb2a84d276411c1b0de6a4a9a6ae6e048b9683f4789a75fc45b9fa88"},{"path":"payload/bureau-chapter-content-06-94e3de4a2520271d.gz","rawBytes":16777216,"compressedBytes":1952544,"sha256":"94e3de4a2520271da0d34e78856a036bdcf35296741a6b467fee3d46b9cabfe9"},{"path":"payload/bureau-chapter-content-07-99b6fbea9ecd1943.gz","rawBytes":16777216,"compressedBytes":2012833,"sha256":"99b6fbea9ecd1943d39c8371a4f45fd4b24dfd2c29a8d783fb3a072271fa4e1e"},{"path":"payload/bureau-chapter-content-08-f87c6390186ce30d.gz","rawBytes":16777216,"compressedBytes":2020626,"sha256":"f87c6390186ce30d09d605b868d03373f7036bb03073cd606a44448e98814d62"},{"path":"payload/bureau-chapter-content-09-8c43fa171b91e63e.gz","rawBytes":16777216,"compressedBytes":1887329,"sha256":"8c43fa171b91e63ea66111c07e9c71f8481c92bd9f20d6d9c95ef96a80d478ac"},{"path":"payload/bureau-chapter-content-10-f9f1c16040314782.gz","rawBytes":16777216,"compressedBytes":2027018,"sha256":"f9f1c1604031478264c2778bc9ef160a67485c53a6c67d551bdaf17a23575bb1"},{"path":"payload/bureau-chapter-content-11-860d6d01a73e32a7.gz","rawBytes":16777216,"compressedBytes":1987134,"sha256":"860d6d01a73e32a7416d4c00e8c8afa0bb071e59100aaafa1868ebfe94256f42"},{"path":"payload/bureau-chapter-content-12-85d7b131e89aa8a7.gz","rawBytes":16777216,"compressedBytes":1616690,"sha256":"85d7b131e89aa8a70f1dcaf7cbd633208c6fb640d1fbe131e4d66badf73f2bde"},{"path":"payload/bureau-chapter-content-13-2b309ff6b2e78a73.gz","rawBytes":16777216,"compressedBytes":1958966,"sha256":"2b309ff6b2e78a732ea21775d29483b8096a1abc19087e6fbf8ddafa83fcdb67"},{"path":"payload/bureau-chapter-content-14-a18f8f0af8cb05d8.gz","rawBytes":16777216,"compressedBytes":1705244,"sha256":"a18f8f0af8cb05d886b6f83792d3364ab86c2f05cfe3447dda4124dcdf18dbff"},{"path":"payload/bureau-chapter-content-15-b1208b6a988c6526.gz","rawBytes":16777216,"compressedBytes":10671111,"sha256":"b1208b6a988c6526069a6774e64257fb8bccd7bb677c7720566c99e97b3b6398"},{"path":"payload/bureau-chapter-content-16-58421488f36b8012.gz","rawBytes":16777216,"compressedBytes":1565853,"sha256":"58421488f36b8012845bde12cf4627bf028d263f3278c4f31af169f00e1bb884"},{"path":"payload/bureau-chapter-content-17-6e1f091da28d5bb7.gz","rawBytes":16777216,"compressedBytes":946883,"sha256":"6e1f091da28d5bb741a159bc5b479a88cda147793b55fd3122356b2efdf4c848"},{"path":"payload/bureau-chapter-content-18-cff9da3b524e0289.gz","rawBytes":16777216,"compressedBytes":16412260,"sha256":"cff9da3b524e0289ff826d5dd9aa0b3fe8387ac7e669b236c6ed28cc0523befc"},{"path":"payload/bureau-chapter-content-19-2a31c5ecffe47411.gz","rawBytes":16777216,"compressedBytes":16759662,"sha256":"2a31c5ecffe47411274dacbae6ad9288afc2590c073c6401d20eb0631ddd9ab2"},{"path":"payload/bureau-chapter-content-20-98f71d04c360c98f.gz","rawBytes":16777216,"compressedBytes":16781708,"sha256":"98f71d04c360c98fe67ebbc8da3d0059223ac784d544c230ba47aa12ef263415"},{"path":"payload/bureau-chapter-content-21-cef3ffc467c08b0b.gz","rawBytes":16777216,"compressedBytes":16782256,"sha256":"cef3ffc467c08b0b02ea7bf953bff5dca44a511287fd34bd0a50fe6c5493a444"},{"path":"payload/bureau-chapter-content-22-2f18a97f02f9761c.gz","rawBytes":16777216,"compressedBytes":16782320,"sha256":"2f18a97f02f9761cf4c31a40184150c6fbeb3c03f551d9021dfe08e9a44c6e9d"},{"path":"payload/bureau-chapter-content-23-ca7fd0a2ecf818c0.gz","rawBytes":16777216,"compressedBytes":16782183,"sha256":"ca7fd0a2ecf818c0714f2fc8f45ab36a963a5f2201996146239124f29815b474"},{"path":"payload/bureau-chapter-content-24-774ca59b2bcfad58.gz","rawBytes":16777216,"compressedBytes":16782338,"sha256":"774ca59b2bcfad5841503204dbadf86201897fac51a9226e4de85da003b83bb4"},{"path":"payload/bureau-chapter-content-25-2077448748c91997.gz","rawBytes":16777216,"compressedBytes":16782346,"sha256":"2077448748c919978ac18b36a74eb26d4ae27e872165877f1b1cf836cb22e8e1"},{"path":"payload/bureau-chapter-content-26-402162b0bde437bf.gz","rawBytes":16777216,"compressedBytes":16782319,"sha256":"402162b0bde437bfca7e4350659abe37db84cbcbe4ce3342ea37a4f9000c57a2"},{"path":"payload/bureau-chapter-content-27-0c13b33a282fbe85.gz","rawBytes":16777216,"compressedBytes":16782297,"sha256":"0c13b33a282fbe85fdd62530a74c7f98de4a0be07e4c16d5ae3ddf6cbac77a2c"},{"path":"payload/bureau-chapter-content-28-c9627918264399eb.gz","rawBytes":16777216,"compressedBytes":16782331,"sha256":"c9627918264399ebf6128e046fdb5e273d9da10865a497a5557a76b1da79ba2c"},{"path":"payload/bureau-chapter-content-29-594a9f0619b96432.gz","rawBytes":16777216,"compressedBytes":16779064,"sha256":"594a9f0619b96432d2d5b418b9768f9c8cc91424a688926bbe70cbecebb8315d"},{"path":"payload/bureau-chapter-content-30-355dc7cdcf0a075a.gz","rawBytes":16777216,"compressedBytes":16582016,"sha256":"355dc7cdcf0a075a6d026873d439c2c9135a2961acf53105134a3a3d44fdd0fc"},{"path":"payload/bureau-chapter-content-31-be0f0cf5835e8844.gz","rawBytes":16777216,"compressedBytes":16721687,"sha256":"be0f0cf5835e884437c5b272f2ffea23fbd68490b2a1ea1e2ab8cfa0e02dca3f"},{"path":"payload/bureau-chapter-content-32-58649b467f7d69f5.gz","rawBytes":16777216,"compressedBytes":2115843,"sha256":"58649b467f7d69f5f26b7aa1aff05750d2bbe89aee509448aa59f9bc12616647"},{"path":"payload/bureau-chapter-content-33-a830493100a7f404.gz","rawBytes":16777216,"compressedBytes":6303040,"sha256":"a830493100a7f404455f5bf7eca7422648475981aa33d77a48fb113b24b019a2"},{"path":"payload/bureau-chapter-content-34-80a3b2710a09eb0f.gz","rawBytes":7908972,"compressedBytes":7663780,"sha256":"80a3b2710a09eb0f10af5a58682ac358549039ade6074cb99026721cae613579"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":277187784,"type":"application/octet-stream","sha256":"0a71cc3bcf9d67599166a0ad635c820623b9e5b371faf6215b28a8b8a81d97eb","startup":false,"parts":[{"path":"payload/bureau-chapter-street-00-11275bbde1d1667c.gz","rawBytes":16777216,"compressedBytes":16704067,"sha256":"11275bbde1d1667c7e9da3a6ae6a4f329ab0959512d91cefb48f2c85e9d79ecd"},{"path":"payload/bureau-chapter-street-01-eabdb30dc2bfaeaa.gz","rawBytes":16777216,"compressedBytes":16670591,"sha256":"eabdb30dc2bfaeaa4d87075affbf68147d6eca05728fd4b86ff7a2a23cf74a9d"},{"path":"payload/bureau-chapter-street-02-b05e49763d520a10.gz","rawBytes":16777216,"compressedBytes":16477443,"sha256":"b05e49763d520a10252867f58d86c4cf512fd2872b6b6f1ffff79600cebc008e"},{"path":"payload/bureau-chapter-street-03-cb2ce03f81a3cfb9.gz","rawBytes":16777216,"compressedBytes":16743043,"sha256":"cb2ce03f81a3cfb914bbe8f53f79523af407c1db8975dae09bb9c714d9e7e8c7"},{"path":"payload/bureau-chapter-street-04-95b8df577456e558.gz","rawBytes":16777216,"compressedBytes":16691179,"sha256":"95b8df577456e558010285f9cf6da7656f8eab7a0fe779dc7003a70546bd0fdf"},{"path":"payload/bureau-chapter-street-05-453f644bbbd81215.gz","rawBytes":16777216,"compressedBytes":16725099,"sha256":"453f644bbbd812153cc88a2c14776d147a4a0826669af39faa7d0288a9baadae"},{"path":"payload/bureau-chapter-street-06-95c26e4276fa1771.gz","rawBytes":16777216,"compressedBytes":16758496,"sha256":"95c26e4276fa17713a24eb131f71bdacdc11ae389aa71ea5f39c3354c5a0cd38"},{"path":"payload/bureau-chapter-street-07-ecaa01f81562fe15.gz","rawBytes":16777216,"compressedBytes":16747851,"sha256":"ecaa01f81562fe157dea9fe2e14624035766d128c2f09a3ecc5233cbe60717c6"},{"path":"payload/bureau-chapter-street-08-8d0d6f619c43484d.gz","rawBytes":16777216,"compressedBytes":16748710,"sha256":"8d0d6f619c43484d1ce450b7f050ad19c7d07e00648680b70027668e7d0ab57d"},{"path":"payload/bureau-chapter-street-09-b62adaf0f1501cf2.gz","rawBytes":16777216,"compressedBytes":14445295,"sha256":"b62adaf0f1501cf274d87d05a09cbb83b15ad9c0ee9cf04aec8b6bb5905c8045"},{"path":"payload/bureau-chapter-street-10-4b4901defa069bde.gz","rawBytes":16777216,"compressedBytes":2147242,"sha256":"4b4901defa069bdee0e33fd268be6c90c8f2cfbefcd5c14bfe1ffa03f60d6dfa"},{"path":"payload/bureau-chapter-street-11-46074f45ee5ba056.gz","rawBytes":16777216,"compressedBytes":2269731,"sha256":"46074f45ee5ba05634c10d937d209853cdd096a0f1f3d690fc3b36bbb834d395"},{"path":"payload/bureau-chapter-street-12-28bb40376d9e3b12.gz","rawBytes":16777216,"compressedBytes":1952192,"sha256":"28bb40376d9e3b125d6febc79a2619d4a212b4a52a00f7f0f2985b3a2e6aa1bb"},{"path":"payload/bureau-chapter-street-13-a6b5d21d70091133.gz","rawBytes":16777216,"compressedBytes":13642080,"sha256":"a6b5d21d70091133e23116409eca9c15587349012138124e2be2cc54964c2ad5"},{"path":"payload/bureau-chapter-street-14-0744604bde6e201e.gz","rawBytes":16777216,"compressedBytes":16750904,"sha256":"0744604bde6e201e2afac6dcace08cfd45f977eae64fac2d862a77eaa2a94b42"},{"path":"payload/bureau-chapter-street-15-00201d3ed12da088.gz","rawBytes":16777216,"compressedBytes":16744032,"sha256":"00201d3ed12da08866cbc2e31f05290377f30db4948e1dab682c12ff24f37a6b"},{"path":"payload/bureau-chapter-street-16-fc102affedc63ff8.gz","rawBytes":8752328,"compressedBytes":8700682,"sha256":"fc102affedc63ff8ce74b1f45adb73fdcf17728f8a463d104fc1190268fbe039"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":318412616,"type":"application/octet-stream","sha256":"fbd34e42c31b531301f91dbbbc04ba1ad8bee98783b4ed7f7e82d753b7ef02d6","startup":false,"parts":[{"path":"payload/chapter-alley.pck-00-40d730ac7f370513.gz","rawBytes":16777216,"compressedBytes":16707470,"sha256":"40d730ac7f370513afb361e261be09967433c511c0eb1186c0148511bd7aaf0f"},{"path":"payload/chapter-alley.pck-01-cbe932509437ebc5.gz","rawBytes":16777216,"compressedBytes":16727186,"sha256":"cbe932509437ebc50b2e9bdf740232d2092f78bb9972ee197055ac3c3974142f"},{"path":"payload/chapter-alley.pck-02-5576dfe0dd2c3ab0.gz","rawBytes":16777216,"compressedBytes":16702286,"sha256":"5576dfe0dd2c3ab0a8dc272357aafd0508ef6859d72ad7efe13f0828d8e47f67"},{"path":"payload/chapter-alley.pck-03-d43a5a878bf01f85.gz","rawBytes":16777216,"compressedBytes":16729429,"sha256":"d43a5a878bf01f85cdaa88fae19d515f9c5f112edd961b3ee0214c70b256cd9d"},{"path":"payload/chapter-alley.pck-04-42b8cdd1ac979771.gz","rawBytes":16777216,"compressedBytes":16730344,"sha256":"42b8cdd1ac97977179a5a45a0a925cc2bb47cb434a01cf962c92597b69a24838"},{"path":"payload/chapter-alley.pck-05-3547f0e169060df3.gz","rawBytes":16777216,"compressedBytes":16717938,"sha256":"3547f0e169060df3ce6329d11aaba3b2cec80a1d7938ad81f91dd0d0d4788b34"},{"path":"payload/chapter-alley.pck-06-c5d3f101a7200396.gz","rawBytes":16777216,"compressedBytes":16727596,"sha256":"c5d3f101a720039616a7f3a9ef53ac14ebdd2287457d02d23aa6d83f627671a0"},{"path":"payload/chapter-alley.pck-07-11a3df30313700d0.gz","rawBytes":16777216,"compressedBytes":16720669,"sha256":"11a3df30313700d0ef2e8df1a2b8ecf00090d5f790881a5b2dfcf6ced41bd615"},{"path":"payload/chapter-alley.pck-08-6b0ccc5961ccbb87.gz","rawBytes":16777216,"compressedBytes":16717285,"sha256":"6b0ccc5961ccbb872bf9871b4db7028727d30f7fa190fa62e38cb5c0211777fd"},{"path":"payload/chapter-alley.pck-09-4f4bf776f879b5a3.gz","rawBytes":16777216,"compressedBytes":16699440,"sha256":"4f4bf776f879b5a353c814aec1ca917893c920eec693fb915ff5ed5ef9c24185"},{"path":"payload/chapter-alley.pck-10-2baa8feb6c3e2134.gz","rawBytes":16777216,"compressedBytes":16587359,"sha256":"2baa8feb6c3e213476c88cb5b1592b09f0cd948e526b901e35fb24ab72996c11"},{"path":"payload/chapter-alley.pck-11-e7ac8f0f8a65113c.gz","rawBytes":16777216,"compressedBytes":16731199,"sha256":"e7ac8f0f8a65113c304a210b5934f17438253ff99c47fc6c344ced9fb17e7c01"},{"path":"payload/chapter-alley.pck-12-903720bbbb573b32.gz","rawBytes":16777216,"compressedBytes":16708928,"sha256":"903720bbbb573b32b8d3d70071353ee9dcbdc1a2d28da78157f2a8a59aca82ea"},{"path":"payload/chapter-alley.pck-13-a0057e7a8dc832ec.gz","rawBytes":16777216,"compressedBytes":16716033,"sha256":"a0057e7a8dc832ec547f9e00dccc43d8e646982970ca6291ca7d262728cae0fd"},{"path":"payload/chapter-alley.pck-14-515cf8d299ec14d9.gz","rawBytes":16777216,"compressedBytes":16721155,"sha256":"515cf8d299ec14d948e9310dbf97cdd295450498375a87f97df43a184f78a344"},{"path":"payload/chapter-alley.pck-15-33347c2392b55c96.gz","rawBytes":16777216,"compressedBytes":16718363,"sha256":"33347c2392b55c96d4fd49820ca0d718b3fa0fe14df6dea2ffc1b9f98451a160"},{"path":"payload/chapter-alley.pck-16-c07bd0e1c85f8572.gz","rawBytes":16777216,"compressedBytes":16729260,"sha256":"c07bd0e1c85f8572ec995d88e5d09216a0e435a7f736607554f4b8f348ed4a99"},{"path":"payload/chapter-alley.pck-17-16559761c653318c.gz","rawBytes":16777216,"compressedBytes":16715261,"sha256":"16559761c653318cff05029ef42560664b4640a859d2d4ce25ed736399d9f1a3"},{"path":"payload/chapter-alley.pck-18-d0580bd759d6ba8b.gz","rawBytes":16422728,"compressedBytes":16367736,"sha256":"d0580bd759d6ba8b294d158eebf0c3f2f8561e289c886fe949d9b8190fdaf1c7"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":166992988,"type":"application/octet-stream","sha256":"430ea8277ebaa37d33d5698a387dcc969e8e6b93ab610a0f1d4f54fead306858","startup":false,"parts":[{"path":"payload/chapter-roboshack.pck-00-ef104837bf7bed0c.gz","rawBytes":16777216,"compressedBytes":16695471,"sha256":"ef104837bf7bed0c04872e6322f23948695460593acb9feb5242e21f1840d18b"},{"path":"payload/chapter-roboshack.pck-01-906ff132b53556cf.gz","rawBytes":16777216,"compressedBytes":16717913,"sha256":"906ff132b53556cff9c89c22934d671bc46df20cd6ab89ce9b8eccfb6597bef3"},{"path":"payload/chapter-roboshack.pck-02-1dcb0e5af553dfe6.gz","rawBytes":16777216,"compressedBytes":16730880,"sha256":"1dcb0e5af553dfe664159fb8a4b92233fd82240f6578e452eda5daf2bc77171d"},{"path":"payload/chapter-roboshack.pck-03-d803d92227429d09.gz","rawBytes":16777216,"compressedBytes":16718714,"sha256":"d803d92227429d094d08688926287091d5dbf91641624a59166aa1c94c700bb4"},{"path":"payload/chapter-roboshack.pck-04-1698da54e936d162.gz","rawBytes":16777216,"compressedBytes":16645629,"sha256":"1698da54e936d162ff88d50f51748cf516b50ee6c35a62c31dbe9188cd8586f3"},{"path":"payload/chapter-roboshack.pck-05-f00b0e894eea0c3d.gz","rawBytes":16777216,"compressedBytes":16680348,"sha256":"f00b0e894eea0c3d542fec857136f4f691da312eddeedc7bd27600660a3ddd2b"},{"path":"payload/chapter-roboshack.pck-06-5cc0d0d864802e0c.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"5cc0d0d864802e0c2bfb367f7d45f22b0c7a860bd9743329846c4d482be770ab"},{"path":"payload/chapter-roboshack.pck-07-4a4be124b4552635.gz","rawBytes":16777216,"compressedBytes":16725911,"sha256":"4a4be124b45526350ca1a8b54472cd2c29eb9e8f8d25bef40565635da3e91973"},{"path":"payload/chapter-roboshack.pck-08-e9cccd99d7d2b430.gz","rawBytes":16777216,"compressedBytes":16693037,"sha256":"e9cccd99d7d2b4305360c00e17de729445b3db96753ef8ad2f1cf43d6e14fbc2"},{"path":"payload/chapter-roboshack.pck-09-471ff4547948a89d.gz","rawBytes":15998044,"compressedBytes":15924664,"sha256":"471ff4547948a89d10fac65a3aa19bbeaaa6b794734296921543feb342cf9579"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-sperm_bank.pck":{"bytes":6391980,"type":"application/octet-stream","sha256":"0b64df41e1921e8d76cb925fe272386ed1923db924f12d41c21f8cd5c970c2a5","startup":false,"parts":[{"path":"payload/chapter-sperm_bank.pck-00-c1bc525449be6e28.gz","rawBytes":6391980,"compressedBytes":6251206,"sha256":"c1bc525449be6e283929b029648ff63485ff3c81eb724548a5e6c05dc3181da8"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-staff_room.pck":{"bytes":33401240,"type":"application/octet-stream","sha256":"5cded2cdc10be32f83b8fe507b6099429d192f3724ddf350af73ec6c035ad560","startup":false,"parts":[{"path":"payload/chapter-staff_room.pck-00-b77bfe5068bb301d.gz","rawBytes":16777216,"compressedBytes":6224166,"sha256":"b77bfe5068bb301d6e45ca198dc621b8723c3be87a6303ef758313e52384a7dc"},{"path":"payload/chapter-staff_room.pck-01-e6db9e02c95947a2.gz","rawBytes":16624024,"compressedBytes":2197822,"sha256":"e6db9e02c95947a2d5c0786d32ae60c43633001379ab5b93f5d17f1963a8a167"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}},"chapter-comptoir.pck":{"bytes":261127104,"type":"application/octet-stream","sha256":"389b360e3c0aeea7d693b12d0581645e6cd5a10f4003eed2d4c79d64ad6c62b1","startup":false,"parts":[{"path":"payload/bureau-chapter-comptoir-00-5508d2917e154b7e.gz","rawBytes":16777216,"compressedBytes":16777498,"sha256":"5508d2917e154b7ed35bd0e7219c6552de268ef66da588d53c9239856823fd8c"},{"path":"payload/bureau-chapter-comptoir-01-1fb5f26c1f51029e.gz","rawBytes":16777216,"compressedBytes":16776303,"sha256":"1fb5f26c1f51029e55189c1ae92bbbc22f1345525895138eaa7ef28a6047c715"},{"path":"payload/bureau-chapter-comptoir-02-c6b8db5189feb9f7.gz","rawBytes":16777216,"compressedBytes":16778627,"sha256":"c6b8db5189feb9f7d48f3e03f2455b1eb68a10ca0430a8a256a0c4063cd8edc2"},{"path":"payload/bureau-chapter-comptoir-03-d208fa3b987adab5.gz","rawBytes":16777216,"compressedBytes":16773925,"sha256":"d208fa3b987adab5fb28cb1a9ae0648a23aaedacc2c976448067800ec09e7ddc"},{"path":"payload/bureau-chapter-comptoir-04-7fbad9e4a42d53fc.gz","rawBytes":16777216,"compressedBytes":16774010,"sha256":"7fbad9e4a42d53fc16e5e9e29c1e68aca38d1ee93e86121b75fb2ff42d38f8af"},{"path":"payload/bureau-chapter-comptoir-05-57365c1506846a59.gz","rawBytes":16777216,"compressedBytes":16440330,"sha256":"57365c1506846a592d485796e569efea73ce1f2c709650eb687a43643673b8c7"},{"path":"payload/bureau-chapter-comptoir-06-84696e7f5b2b4bd3.gz","rawBytes":16777216,"compressedBytes":16782317,"sha256":"84696e7f5b2b4bd35df9774f680a33673148ccc2c92f971fde0c31d58ced15bc"},{"path":"payload/bureau-chapter-comptoir-07-4255cc0fcc87212a.gz","rawBytes":16777216,"compressedBytes":16781167,"sha256":"4255cc0fcc87212a91905b0efbf68ac69c1020d584cee8b3b35c5bb746dc6572"},{"path":"payload/bureau-chapter-comptoir-08-63b374d6a724f638.gz","rawBytes":16777216,"compressedBytes":16781904,"sha256":"63b374d6a724f6381290bd9b6cdf4dca03c443a7009bb2aba2520518f2c64cb3"},{"path":"payload/bureau-chapter-comptoir-09-b616de1439eb151d.gz","rawBytes":16777216,"compressedBytes":16677397,"sha256":"b616de1439eb151d5899c81c62c6e198e35f96bc0d3922ceeee6d33c307fa5b5"},{"path":"payload/bureau-chapter-comptoir-10-aa85dc14ae30df20.gz","rawBytes":16777216,"compressedBytes":16733472,"sha256":"aa85dc14ae30df2011c5e17a6f6d219578f0b669cba5327d7a33f618add6befb"},{"path":"payload/bureau-chapter-comptoir-11-984a32ee7b8cfcda.gz","rawBytes":16777216,"compressedBytes":16782344,"sha256":"984a32ee7b8cfcda3488994bad5d20cd6037aaada6d80e5f50c0754c828bb4ca"},{"path":"payload/bureau-chapter-comptoir-12-9c5319c8b60a10a4.gz","rawBytes":16777216,"compressedBytes":16782334,"sha256":"9c5319c8b60a10a463b485d09b6ec3179b5d99bc4b5b4e71f3a18eadb9c6964d"},{"path":"payload/bureau-chapter-comptoir-13-91a64bcb40d4391d.gz","rawBytes":16777216,"compressedBytes":16782339,"sha256":"91a64bcb40d4391d9ab52e89671b464dbb89e4ab83da524f8a4bcef154ec9bdd"},{"path":"payload/bureau-chapter-comptoir-14-c4d4780325120bce.gz","rawBytes":16777216,"compressedBytes":16782344,"sha256":"c4d4780325120bcec8af3363f7e0c9a6b34c86f5e63052bffb4c343077559c3f"},{"path":"payload/bureau-chapter-comptoir-15-746e05e3c74c8732.gz","rawBytes":9468864,"compressedBytes":9303514,"sha256":"746e05e3c74c873289f22e05ceb98bd0942f3f921a69067ce46a9ea8b45435cf"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/bar.dat"],"stage":"comptoir"}},"chapter-attentes.pck":{"bytes":103041272,"type":"application/octet-stream","sha256":"edf84fefa65b265633e83d4ac7115a217e585a8f52b5af0c1f90d9054f76dce0","startup":false,"parts":[{"path":"payload/bureau-chapter-attentes-00-2de188ae908fed08.gz","rawBytes":16777216,"compressedBytes":16782299,"sha256":"2de188ae908fed08ecd4439d91abff01ed1ab1727db95e5ff138a696b7c39d4d"},{"path":"payload/bureau-chapter-attentes-01-3f6cd202fabe29c2.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"3f6cd202fabe29c2636cdd36bf2e16a2d63180f6d0d54976a3db0e8c9606a912"},{"path":"payload/bureau-chapter-attentes-02-ca74d7a242bbd6d0.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"ca74d7a242bbd6d06fa9afbf2eaa3d6ca86c46aeea8684c5691ec395aecc0055"},{"path":"payload/bureau-chapter-attentes-03-ae65aaf0acb9f7ba.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"ae65aaf0acb9f7bad8593b5c61dc1c1314957dbbb3c05d5d296f04d1f360ab7e"},{"path":"payload/bureau-chapter-attentes-04-c0a4df90edb94afc.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"c0a4df90edb94afc80fce206c692c7d3a9273eb67e7b54e79b01f2d152b05d1a"},{"path":"payload/bureau-chapter-attentes-05-26dca2ed7550ee4d.gz","rawBytes":16777216,"compressedBytes":16780732,"sha256":"26dca2ed7550ee4d4e0f9fc784d5e3505fd4d6c769a406fd5eec33a3a9db2367"},{"path":"payload/bureau-chapter-attentes-06-ea6269a5004432a6.gz","rawBytes":2377976,"compressedBytes":2366888,"sha256":"ea6269a5004432a63c9e1cea6278b6c75dc6f84c90df940295991f525ae65e10"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/attentes_jeu.dat"],"stage":"attentes"}},"chapter-lazare.pck":{"bytes":233707440,"type":"application/octet-stream","sha256":"940504d74de3fb8911563c97fbeb1936aa8b86cd321ba5d8100f87f0b2c266df","startup":false,"parts":[{"path":"payload/bureau-chapter-lazare-00-bb58638da7171068.gz","rawBytes":16777216,"compressedBytes":16782307,"sha256":"bb58638da71710688f223c8da6202772b149e645e62a059bf54d64b6de893162"},{"path":"payload/bureau-chapter-lazare-01-44a6cd02dc42cbbf.gz","rawBytes":16777216,"compressedBytes":16782187,"sha256":"44a6cd02dc42cbbf7890ca4e7623f56c1b353d2bd9eb606b865263c4a27b091c"},{"path":"payload/bureau-chapter-lazare-02-54dd44e0d685ed23.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"54dd44e0d685ed23277c07aafc2c250292bb1b1b6dd6263f104b0636c4212d79"},{"path":"payload/bureau-chapter-lazare-03-16857f7d4978f3ff.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"16857f7d4978f3ffcde3889bef4f0078a1dde59b943c8ca96dd817d42a180622"},{"path":"payload/bureau-chapter-lazare-04-15df5f484ba2e028.gz","rawBytes":16777216,"compressedBytes":16782313,"sha256":"15df5f484ba2e0286ecd2242d97b50ab7bb78fee4ccfa37b979082677e25849e"},{"path":"payload/bureau-chapter-lazare-05-c2888d6509659a32.gz","rawBytes":16777216,"compressedBytes":16782215,"sha256":"c2888d6509659a32f4dc94d00d432f00d76f1a8696ef68692b18cf9a74e98623"},{"path":"payload/bureau-chapter-lazare-06-8fdf48dcba3e2066.gz","rawBytes":16777216,"compressedBytes":16782271,"sha256":"8fdf48dcba3e2066cbbf7250f32e6b915b2c0253eb98f517a3c75263cb6ffdaa"},{"path":"payload/bureau-chapter-lazare-07-f9365ea46d225d4b.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"f9365ea46d225d4b22559b9c13e86e030971cfff45692eb9d6d757b32e97b268"},{"path":"payload/bureau-chapter-lazare-08-babebda339f17799.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"babebda339f17799a38517c3ede501ba7e9bca5f218d150b3175de594bd488d8"},{"path":"payload/bureau-chapter-lazare-09-b8137113ed6e2d97.gz","rawBytes":16777216,"compressedBytes":16782114,"sha256":"b8137113ed6e2d979ce2ff9fd5e5f278ccfa8734d91d2ff977c06cfb60034490"},{"path":"payload/bureau-chapter-lazare-10-3f2a5b0ca1321e05.gz","rawBytes":16777216,"compressedBytes":16781370,"sha256":"3f2a5b0ca1321e0597cb0bc1681ef7f0ad8326f0061080cec17a38ba364c5afe"},{"path":"payload/bureau-chapter-lazare-11-be5ebe1fe83a338a.gz","rawBytes":16777216,"compressedBytes":16781640,"sha256":"be5ebe1fe83a338aa3a09979c5a99c911d7b612812ce939aa496bb24b7a76444"},{"path":"payload/bureau-chapter-lazare-12-dfeedead9d76bb8a.gz","rawBytes":16777216,"compressedBytes":16778471,"sha256":"dfeedead9d76bb8a4e49e9f9f49eca8b945fb0029bb22ba848461743d2dcb487"},{"path":"payload/bureau-chapter-lazare-13-636dd6e1d7083ceb.gz","rawBytes":15603632,"compressedBytes":15237302,"sha256":"636dd6e1d7083ceb33b7b879e1316199526248b5e54fca9679f5b87052f2e683"}],"chapter":{"sample_resources":["res://game/world/lazare_actions/lazare.dat"],"stage":"lazare"}}}, window.MergeLeger.paquets) : {"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-9a95728397de956a.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"9a95728397de956a4953e6741f6e0ec45cf7020da40edfb29d0f490cace3ea30"}]},"index.pck":{"bytes":45071364,"type":"application/octet-stream","sha256":"e78dd2d5187a593789435456e3516741da13ffc3302e914fdcdf49e76288f3dc","startup":true,"parts":[{"path":"payload/index.pck-00-9a58a1fa3ed41027.gz","rawBytes":16777216,"compressedBytes":16242458,"sha256":"9a58a1fa3ed41027b75e36dbe9cef489f816db964b05be865ae0bcb6b97fe14a"},{"path":"payload/index.pck-01-1e41604b8e6101f2.gz","rawBytes":16777216,"compressedBytes":10521866,"sha256":"1e41604b8e6101f29d80867b32b8961ca96fa38b941a722b2935a5e6816f8fe2"},{"path":"payload/index.pck-02-245fe2137b7f98d8.gz","rawBytes":11516932,"compressedBytes":6631308,"sha256":"245fe2137b7f98d869548675d9973aaeedb02d233ed29dd2725dcbd98f02844d"}]},"voices-fr.pck":{"bytes":21635448,"type":"application/octet-stream","sha256":"0517db0cc1273a145e7c396c0150f7954713d7b24bf2d740d54ce3c55cb4f7c2","startup":false,"parts":[{"path":"payload/voix-voices-fr-00-23152a22caee1ba8.gz","rawBytes":4194304,"compressedBytes":3630182,"sha256":"23152a22caee1ba8b59cca94b941c0abadc4fe6dc21ef9755d61d12d3bb2df0d"},{"path":"payload/voix-voices-fr-01-5392274f54ff0075.gz","rawBytes":4194304,"compressedBytes":3549500,"sha256":"5392274f54ff007567d2cfa139b4ab009a860f10eba616af443942c5a020256f"},{"path":"payload/voix-voices-fr-02-ae2500a4897199b0.gz","rawBytes":4194304,"compressedBytes":3686202,"sha256":"ae2500a4897199b09bc2b9da0dbce139d45938ae08163298f9132c3c3da43f79"},{"path":"payload/voix-voices-fr-03-18b4cc70e61273f6.gz","rawBytes":4194304,"compressedBytes":3833540,"sha256":"18b4cc70e61273f649cf861eef07f3fa76adfe6411a2e4333ef27567ee6e9767"},{"path":"payload/voix-voices-fr-04-014de7a379b24b7a.gz","rawBytes":4194304,"compressedBytes":3892136,"sha256":"014de7a379b24b7a9197304e45135a71d3f4afc91175f024b6441ff90ccdf697"},{"path":"payload/voix-voices-fr-05-4502363b4d7f75f0.gz","rawBytes":663928,"compressedBytes":368911,"sha256":"4502363b4d7f75f0f4612b6e489f9693cce14537768b68d9cd78ec2525adfcd9"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_take_1.ogg","fallback_language":""}},"voices-fr-street.pck":{"bytes":15955936,"type":"application/octet-stream","sha256":"a5675a5865d639ca600be2af2278a210418f2e353f81eb0fd0fe26b50e250cfe","startup":false,"parts":[{"path":"payload/voix-voices-fr-street-00-326c4c3831d6989a.gz","rawBytes":4194304,"compressedBytes":3711278,"sha256":"326c4c3831d6989a62026bb51f91a6761a08df5a35cbc767af5c88013697c468"},{"path":"payload/voix-voices-fr-street-01-b2ad72c8206ecbc0.gz","rawBytes":4194304,"compressedBytes":3744149,"sha256":"b2ad72c8206ecbc0b60748b277ef7c223c8b9e9d68e66bc6084ec141fd84a3dc"},{"path":"payload/voix-voices-fr-street-02-6f988807a7caf7aa.gz","rawBytes":4194304,"compressedBytes":3861316,"sha256":"6f988807a7caf7aa3e65468107e8dead6825e90008265b865c6e2180b9191090"},{"path":"payload/voix-voices-fr-street-03-e8ccf302e868d3dc.gz","rawBytes":3373024,"compressedBytes":3007290,"sha256":"e8ccf302e868d3dc7939b2543e1e3bc4f2a40c2acdc34afd8e04a829b8b9bb0a"}],"voice":{"language":"fr","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_street_atm_dialogue_no_card_1.ogg","fallback_language":""}},"voices-fr-alley.pck":{"bytes":5909072,"type":"application/octet-stream","sha256":"a8e25c6d540d9f434541eed841b9a94b053dcce10911e1798e26e28a52946629","startup":false,"parts":[{"path":"payload/voix-voices-fr-alley-00-6ca4c29d0a9d68bf.gz","rawBytes":4194304,"compressedBytes":3807600,"sha256":"6ca4c29d0a9d68bf4b6d62a8604c3a68a123d8908257e177d3dcdfca740a8190"},{"path":"payload/voix-voices-fr-alley-01-ce771fd3373a8c39.gz","rawBytes":1714768,"compressedBytes":1562083,"sha256":"ce771fd3373a8c391920c7d0525abb993a848ea97d150f84983301570a0e92e2"}],"voice":{"language":"fr","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-fr-roboshack.pck":{"bytes":8306752,"type":"application/octet-stream","sha256":"e07752c88d7a0bce9a148e15f99b76cde9f037ad77840501d1a88f4d460a1c61","startup":false,"parts":[{"path":"payload/voix-voices-fr-roboshack-00-459f027820444500.gz","rawBytes":4194304,"compressedBytes":3789649,"sha256":"459f027820444500b62b48864217289005ed34e8ca7a79b7be388748e5abcdbc"},{"path":"payload/voix-voices-fr-roboshack-01-10a2eb23b301e3db.gz","rawBytes":4112448,"compressedBytes":3721921,"sha256":"10a2eb23b301e3db9903a2f20eda6b149f88d86d0ee97967af62fd41cbf3eebf"}],"voice":{"language":"fr","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-fr-sperm_bank.pck":{"bytes":10235052,"type":"application/octet-stream","sha256":"26189072a610beec2deee0bca7e9052d313d10cc5a69c19db998ed9140ca99a1","startup":false,"parts":[{"path":"payload/voix-voices-fr-sperm_bank-00-837a7ddcb71e9121.gz","rawBytes":4194304,"compressedBytes":3725587,"sha256":"837a7ddcb71e912196eea8ca25c2f73e8909410505bdbc99f50b00ffad37b07b"},{"path":"payload/voix-voices-fr-sperm_bank-01-ff2710609378de76.gz","rawBytes":4194304,"compressedBytes":3834873,"sha256":"ff2710609378de761797996ee821aadde9349e39faa07dad5adfc39cac37cc5c"},{"path":"payload/voix-voices-fr-sperm_bank-02-9e125a35f2521ee3.gz","rawBytes":1846444,"compressedBytes":1660353,"sha256":"9e125a35f2521ee342aa680c1c4cf132e08d3574532040c777f29d7ac2029dcf"}],"voice":{"language":"fr","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_sperm_bank_counter_look_1.ogg","fallback_language":""}},"voices-fr-staff_room.pck":{"bytes":10793828,"type":"application/octet-stream","sha256":"90689535b5ddb5cd57bac4b3d49ce4dc8139dd66110613b9d3e7bccefc6a729c","startup":false,"parts":[{"path":"payload/voix-voices-fr-staff_room-00-9c8ca4436064d859.gz","rawBytes":4194304,"compressedBytes":3631332,"sha256":"9c8ca4436064d8597f806313ebcd05b4753763d05c1e9aea5e89f9de62961087"},{"path":"payload/voix-voices-fr-staff_room-01-4c94fd59349a495a.gz","rawBytes":4194304,"compressedBytes":3771746,"sha256":"4c94fd59349a495abd361c4be929224405f009bcbc70df7ff27728319f3a834e"},{"path":"payload/voix-voices-fr-staff_room-02-93bc7672357bc3e0.gz","rawBytes":2405220,"compressedBytes":2167269,"sha256":"93bc7672357bc3e00ff77560307821f07c0cfa49af167a86a42503328692af71"}],"voice":{"language":"fr","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"voices-en.pck":{"bytes":18315312,"type":"application/octet-stream","sha256":"7b850f18b83b9f5b71f8ffeda83e1dbf6cdce157721c90c67705aab33e54ab04","startup":false,"parts":[{"path":"payload/voix-voices-en-00-de9b28f77afc191d.gz","rawBytes":4194304,"compressedBytes":3865364,"sha256":"de9b28f77afc191d800718fa9021c3d8341f918d32b0d8a83fa14555ae9d45d1"},{"path":"payload/voix-voices-en-01-76883bfe3a173005.gz","rawBytes":4194304,"compressedBytes":3822998,"sha256":"76883bfe3a173005f965ef60de99e85351a402e213bd3cd0213ea9bed0b8ef49"},{"path":"payload/voix-voices-en-02-f2f99cfe1a659923.gz","rawBytes":4194304,"compressedBytes":3800498,"sha256":"f2f99cfe1a6599234553011b6bf6b9d9a9e794f1ac2dea228c9ff546b719fc50"},{"path":"payload/voix-voices-en-03-ff7d2975fc79de4e.gz","rawBytes":4194304,"compressedBytes":3695697,"sha256":"ff7d2975fc79de4e56804ff80d6aee73c168003fcc4d5ae1c69165d33b66d343"},{"path":"payload/voix-voices-en-04-ab27059f40201d39.gz","rawBytes":1538096,"compressedBytes":1247753,"sha256":"ab27059f40201d39e11edf264fd7a27b2e686f2fbb9e074107093677468814bd"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_bar_prop_chair_and_table_look_1.ogg","fallback_language":""}},"voices-en-street.pck":{"bytes":13895296,"type":"application/octet-stream","sha256":"d15716496623573790d70233e539c1452ad4e2be118cc1c41275895ec07a9111","startup":false,"parts":[{"path":"payload/voix-voices-en-street-00-f6669970fa4564da.gz","rawBytes":4194304,"compressedBytes":3840890,"sha256":"f6669970fa4564da48fa704efd8fad12a19db0065b8c74cd242ee27afdc2d39f"},{"path":"payload/voix-voices-en-street-01-52293e168eeff4e9.gz","rawBytes":4194304,"compressedBytes":3887209,"sha256":"52293e168eeff4e98c92480c84eb3e0a42281f2c906077450eef6bc48d92dcdf"},{"path":"payload/voix-voices-en-street-02-b406b1b2e5549727.gz","rawBytes":4194304,"compressedBytes":3797880,"sha256":"b406b1b2e5549727f74a2efa773787d53a1ce6584a2f3dee70cf201235f17fe2"},{"path":"payload/voix-voices-en-street-03-41596da8259750a6.gz","rawBytes":1312384,"compressedBytes":1076211,"sha256":"41596da8259750a6f023a5215ad0a3183ccc5684cfed2bc2843d62e0fbd48b21"}],"voice":{"language":"en","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_street_atm_dialogue_already_charged.ogg","fallback_language":""}},"voices-en-alley.pck":{"bytes":4165388,"type":"application/octet-stream","sha256":"43b9a68fb00fe366b15dc19bc36ed405f2c8c9864ddc0cb059ec9fdf3db9e3ff","startup":false,"parts":[{"path":"payload/voix-voices-en-alley-00-75c02dd4e8c12871.gz","rawBytes":4165388,"compressedBytes":3766518,"sha256":"75c02dd4e8c128715332697f9851ef7c19cc58c27b31bddd8992c353c1eabb93"}],"voice":{"language":"en","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en-roboshack.pck":{"bytes":6108012,"type":"application/octet-stream","sha256":"bd0887cf6e26a22e811ef166efd703b2151167941d8dd8075148c5ec79688ad5","startup":false,"parts":[{"path":"payload/voix-voices-en-roboshack-00-9a89bc535a7c1c56.gz","rawBytes":4194304,"compressedBytes":3807427,"sha256":"9a89bc535a7c1c56832765e5ebf57fb0b687a60479ceaf36edacf6a5e5c0d7bb"},{"path":"payload/voix-voices-en-roboshack-01-72f57214a5e388e8.gz","rawBytes":1913708,"compressedBytes":1648868,"sha256":"72f57214a5e388e8b3977315f9f425ff3b8407fa019f5dd6f53e37f33a8e9a50"}],"voice":{"language":"en","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-en-sperm_bank.pck":{"bytes":8937908,"type":"application/octet-stream","sha256":"75d49f084b99295cc3d535faee7c1cc1c3345632fa5f3c90a71e1f2c7935d956","startup":false,"parts":[{"path":"payload/voix-voices-en-sperm_bank-00-874448bb33030bdd.gz","rawBytes":4194304,"compressedBytes":3843453,"sha256":"874448bb33030bdd5d83eb8e84766bb596d9fe79703ec979a4880a48c9a5f3b9"},{"path":"payload/voix-voices-en-sperm_bank-01-e66a586999e0bb7d.gz","rawBytes":4194304,"compressedBytes":3787629,"sha256":"e66a586999e0bb7d796b078387cc4c76eb54a58ba8fde948a26dc95e83949e77"},{"path":"payload/voix-voices-en-sperm_bank-02-a1c29562b7a9dadb.gz","rawBytes":549300,"compressedBytes":410342,"sha256":"a1c29562b7a9dadb5d223859eae7683f72f499619994de93a448bbc57603394a"}],"voice":{"language":"en","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_hero_use_with_item_alcool_bottle_full.ogg","fallback_language":""}},"voices-en-staff_room.pck":{"bytes":10143236,"type":"application/octet-stream","sha256":"c899ca5137718d3831beddf93d98a291682e01b24306c584ab167939dabfd175","startup":false,"parts":[{"path":"payload/voix-voices-en-staff_room-00-d77b86cfdafec2b7.gz","rawBytes":4194304,"compressedBytes":3780130,"sha256":"d77b86cfdafec2b7f9913e2eecb7b64aff54c81765359f83952cc70bcfe42dad"},{"path":"payload/voix-voices-en-staff_room-01-5ee7ff4698e35759.gz","rawBytes":4194304,"compressedBytes":3813127,"sha256":"5ee7ff4698e357598fe278115799febc81833b6ae02e7c0be4380a58516838ce"},{"path":"payload/voix-voices-en-staff_room-02-b350ebb89a708985.gz","rawBytes":1754628,"compressedBytes":1529417,"sha256":"b350ebb89a708985201b1d74b75467f5abc233ef54ebf0abc7b09306418fe14c"}],"voice":{"language":"en","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"844581fa5aadd104967fceba2dcfc952f15af2ceb98b082605b0c356edfd3ad7","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-f7a06900df8b7573.gz","rawBytes":1239500,"compressedBytes":1228291,"sha256":"f7a06900df8b7573310a87b064f1672e9e5f67d28dd6250b6b9d3ef5806dba46"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"4203f9ecb68595cdd29a81e24d036a87ef1af0514d57d9bc5d5fd193bc9133a6","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-fa23b5eabb47a428.gz","rawBytes":5236816,"compressedBytes":5204577,"sha256":"fa23b5eabb47a428263dd570a2198d596329ee762003e5eb4dac08e5991f9773"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"38cebfd1df737dfba18004656b5ebd5835f991f3fe2e6b42a664d064381e1387","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-090d3b3f4dffec61.gz","rawBytes":474144,"compressedBytes":470908,"sha256":"090d3b3f4dffec6147a310609a58683dd41111a2dd4f641c42c2dc8ae485f373"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"dd306630722933db77da3d9623f7cce135ccd48aa264e86da24a9c40c41cd003","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-cd38be4beae51986.gz","rawBytes":5174900,"compressedBytes":5143263,"sha256":"cd38be4beae519867a4fb20767d2b71a4420c8d894188512d0f356937051f331"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":578334316,"type":"application/octet-stream","sha256":"cc05c04bda8b5085e043e3bccd66d7f2664d139a9ef4818f557f289e5906e134","startup":false,"parts":[{"path":"payload/bureau-chapter-content-00-20b569ae671f56fe.gz","rawBytes":16777216,"compressedBytes":2647627,"sha256":"20b569ae671f56fe30258218c0064e64ed04727f3064fc4f6549c4c469d3a241"},{"path":"payload/bureau-chapter-content-01-af431220d96131ed.gz","rawBytes":16777216,"compressedBytes":2356981,"sha256":"af431220d96131ed5b2cee413833292bcab8ae1198a99f30e21e78aa2b98aae4"},{"path":"payload/bureau-chapter-content-02-f2df0c91fdf6a2c2.gz","rawBytes":16777216,"compressedBytes":1996223,"sha256":"f2df0c91fdf6a2c279ff4fd51e562c63098679bebdf079dec84aa40fac86a41e"},{"path":"payload/bureau-chapter-content-03-a19f486bb783b743.gz","rawBytes":16777216,"compressedBytes":1854907,"sha256":"a19f486bb783b743b0c2c3dfdf9c5ce8529e0dcbadbae6a43d03869db6f0a4ae"},{"path":"payload/bureau-chapter-content-04-f73b3f660e4b1ee4.gz","rawBytes":16777216,"compressedBytes":2027048,"sha256":"f73b3f660e4b1ee40ba7e09d37f7e091948bcb51e2ff6b1dcbadaaf0c442e0ff"},{"path":"payload/bureau-chapter-content-05-a89de1b9fb2a84d2.gz","rawBytes":16777216,"compressedBytes":1980231,"sha256":"a89de1b9fb2a84d276411c1b0de6a4a9a6ae6e048b9683f4789a75fc45b9fa88"},{"path":"payload/bureau-chapter-content-06-94e3de4a2520271d.gz","rawBytes":16777216,"compressedBytes":1952544,"sha256":"94e3de4a2520271da0d34e78856a036bdcf35296741a6b467fee3d46b9cabfe9"},{"path":"payload/bureau-chapter-content-07-99b6fbea9ecd1943.gz","rawBytes":16777216,"compressedBytes":2012833,"sha256":"99b6fbea9ecd1943d39c8371a4f45fd4b24dfd2c29a8d783fb3a072271fa4e1e"},{"path":"payload/bureau-chapter-content-08-f87c6390186ce30d.gz","rawBytes":16777216,"compressedBytes":2020626,"sha256":"f87c6390186ce30d09d605b868d03373f7036bb03073cd606a44448e98814d62"},{"path":"payload/bureau-chapter-content-09-8c43fa171b91e63e.gz","rawBytes":16777216,"compressedBytes":1887329,"sha256":"8c43fa171b91e63ea66111c07e9c71f8481c92bd9f20d6d9c95ef96a80d478ac"},{"path":"payload/bureau-chapter-content-10-f9f1c16040314782.gz","rawBytes":16777216,"compressedBytes":2027018,"sha256":"f9f1c1604031478264c2778bc9ef160a67485c53a6c67d551bdaf17a23575bb1"},{"path":"payload/bureau-chapter-content-11-860d6d01a73e32a7.gz","rawBytes":16777216,"compressedBytes":1987134,"sha256":"860d6d01a73e32a7416d4c00e8c8afa0bb071e59100aaafa1868ebfe94256f42"},{"path":"payload/bureau-chapter-content-12-85d7b131e89aa8a7.gz","rawBytes":16777216,"compressedBytes":1616690,"sha256":"85d7b131e89aa8a70f1dcaf7cbd633208c6fb640d1fbe131e4d66badf73f2bde"},{"path":"payload/bureau-chapter-content-13-2b309ff6b2e78a73.gz","rawBytes":16777216,"compressedBytes":1958966,"sha256":"2b309ff6b2e78a732ea21775d29483b8096a1abc19087e6fbf8ddafa83fcdb67"},{"path":"payload/bureau-chapter-content-14-a18f8f0af8cb05d8.gz","rawBytes":16777216,"compressedBytes":1705244,"sha256":"a18f8f0af8cb05d886b6f83792d3364ab86c2f05cfe3447dda4124dcdf18dbff"},{"path":"payload/bureau-chapter-content-15-b1208b6a988c6526.gz","rawBytes":16777216,"compressedBytes":10671111,"sha256":"b1208b6a988c6526069a6774e64257fb8bccd7bb677c7720566c99e97b3b6398"},{"path":"payload/bureau-chapter-content-16-58421488f36b8012.gz","rawBytes":16777216,"compressedBytes":1565853,"sha256":"58421488f36b8012845bde12cf4627bf028d263f3278c4f31af169f00e1bb884"},{"path":"payload/bureau-chapter-content-17-6e1f091da28d5bb7.gz","rawBytes":16777216,"compressedBytes":946883,"sha256":"6e1f091da28d5bb741a159bc5b479a88cda147793b55fd3122356b2efdf4c848"},{"path":"payload/bureau-chapter-content-18-cff9da3b524e0289.gz","rawBytes":16777216,"compressedBytes":16412260,"sha256":"cff9da3b524e0289ff826d5dd9aa0b3fe8387ac7e669b236c6ed28cc0523befc"},{"path":"payload/bureau-chapter-content-19-2a31c5ecffe47411.gz","rawBytes":16777216,"compressedBytes":16759662,"sha256":"2a31c5ecffe47411274dacbae6ad9288afc2590c073c6401d20eb0631ddd9ab2"},{"path":"payload/bureau-chapter-content-20-98f71d04c360c98f.gz","rawBytes":16777216,"compressedBytes":16781708,"sha256":"98f71d04c360c98fe67ebbc8da3d0059223ac784d544c230ba47aa12ef263415"},{"path":"payload/bureau-chapter-content-21-cef3ffc467c08b0b.gz","rawBytes":16777216,"compressedBytes":16782256,"sha256":"cef3ffc467c08b0b02ea7bf953bff5dca44a511287fd34bd0a50fe6c5493a444"},{"path":"payload/bureau-chapter-content-22-2f18a97f02f9761c.gz","rawBytes":16777216,"compressedBytes":16782320,"sha256":"2f18a97f02f9761cf4c31a40184150c6fbeb3c03f551d9021dfe08e9a44c6e9d"},{"path":"payload/bureau-chapter-content-23-ca7fd0a2ecf818c0.gz","rawBytes":16777216,"compressedBytes":16782183,"sha256":"ca7fd0a2ecf818c0714f2fc8f45ab36a963a5f2201996146239124f29815b474"},{"path":"payload/bureau-chapter-content-24-774ca59b2bcfad58.gz","rawBytes":16777216,"compressedBytes":16782338,"sha256":"774ca59b2bcfad5841503204dbadf86201897fac51a9226e4de85da003b83bb4"},{"path":"payload/bureau-chapter-content-25-2077448748c91997.gz","rawBytes":16777216,"compressedBytes":16782346,"sha256":"2077448748c919978ac18b36a74eb26d4ae27e872165877f1b1cf836cb22e8e1"},{"path":"payload/bureau-chapter-content-26-402162b0bde437bf.gz","rawBytes":16777216,"compressedBytes":16782319,"sha256":"402162b0bde437bfca7e4350659abe37db84cbcbe4ce3342ea37a4f9000c57a2"},{"path":"payload/bureau-chapter-content-27-0c13b33a282fbe85.gz","rawBytes":16777216,"compressedBytes":16782297,"sha256":"0c13b33a282fbe85fdd62530a74c7f98de4a0be07e4c16d5ae3ddf6cbac77a2c"},{"path":"payload/bureau-chapter-content-28-c9627918264399eb.gz","rawBytes":16777216,"compressedBytes":16782331,"sha256":"c9627918264399ebf6128e046fdb5e273d9da10865a497a5557a76b1da79ba2c"},{"path":"payload/bureau-chapter-content-29-594a9f0619b96432.gz","rawBytes":16777216,"compressedBytes":16779064,"sha256":"594a9f0619b96432d2d5b418b9768f9c8cc91424a688926bbe70cbecebb8315d"},{"path":"payload/bureau-chapter-content-30-355dc7cdcf0a075a.gz","rawBytes":16777216,"compressedBytes":16582016,"sha256":"355dc7cdcf0a075a6d026873d439c2c9135a2961acf53105134a3a3d44fdd0fc"},{"path":"payload/bureau-chapter-content-31-be0f0cf5835e8844.gz","rawBytes":16777216,"compressedBytes":16721687,"sha256":"be0f0cf5835e884437c5b272f2ffea23fbd68490b2a1ea1e2ab8cfa0e02dca3f"},{"path":"payload/bureau-chapter-content-32-58649b467f7d69f5.gz","rawBytes":16777216,"compressedBytes":2115843,"sha256":"58649b467f7d69f5f26b7aa1aff05750d2bbe89aee509448aa59f9bc12616647"},{"path":"payload/bureau-chapter-content-33-a830493100a7f404.gz","rawBytes":16777216,"compressedBytes":6303040,"sha256":"a830493100a7f404455f5bf7eca7422648475981aa33d77a48fb113b24b019a2"},{"path":"payload/bureau-chapter-content-34-80a3b2710a09eb0f.gz","rawBytes":7908972,"compressedBytes":7663780,"sha256":"80a3b2710a09eb0f10af5a58682ac358549039ade6074cb99026721cae613579"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":277187784,"type":"application/octet-stream","sha256":"0a71cc3bcf9d67599166a0ad635c820623b9e5b371faf6215b28a8b8a81d97eb","startup":false,"parts":[{"path":"payload/bureau-chapter-street-00-11275bbde1d1667c.gz","rawBytes":16777216,"compressedBytes":16704067,"sha256":"11275bbde1d1667c7e9da3a6ae6a4f329ab0959512d91cefb48f2c85e9d79ecd"},{"path":"payload/bureau-chapter-street-01-eabdb30dc2bfaeaa.gz","rawBytes":16777216,"compressedBytes":16670591,"sha256":"eabdb30dc2bfaeaa4d87075affbf68147d6eca05728fd4b86ff7a2a23cf74a9d"},{"path":"payload/bureau-chapter-street-02-b05e49763d520a10.gz","rawBytes":16777216,"compressedBytes":16477443,"sha256":"b05e49763d520a10252867f58d86c4cf512fd2872b6b6f1ffff79600cebc008e"},{"path":"payload/bureau-chapter-street-03-cb2ce03f81a3cfb9.gz","rawBytes":16777216,"compressedBytes":16743043,"sha256":"cb2ce03f81a3cfb914bbe8f53f79523af407c1db8975dae09bb9c714d9e7e8c7"},{"path":"payload/bureau-chapter-street-04-95b8df577456e558.gz","rawBytes":16777216,"compressedBytes":16691179,"sha256":"95b8df577456e558010285f9cf6da7656f8eab7a0fe779dc7003a70546bd0fdf"},{"path":"payload/bureau-chapter-street-05-453f644bbbd81215.gz","rawBytes":16777216,"compressedBytes":16725099,"sha256":"453f644bbbd812153cc88a2c14776d147a4a0826669af39faa7d0288a9baadae"},{"path":"payload/bureau-chapter-street-06-95c26e4276fa1771.gz","rawBytes":16777216,"compressedBytes":16758496,"sha256":"95c26e4276fa17713a24eb131f71bdacdc11ae389aa71ea5f39c3354c5a0cd38"},{"path":"payload/bureau-chapter-street-07-ecaa01f81562fe15.gz","rawBytes":16777216,"compressedBytes":16747851,"sha256":"ecaa01f81562fe157dea9fe2e14624035766d128c2f09a3ecc5233cbe60717c6"},{"path":"payload/bureau-chapter-street-08-8d0d6f619c43484d.gz","rawBytes":16777216,"compressedBytes":16748710,"sha256":"8d0d6f619c43484d1ce450b7f050ad19c7d07e00648680b70027668e7d0ab57d"},{"path":"payload/bureau-chapter-street-09-b62adaf0f1501cf2.gz","rawBytes":16777216,"compressedBytes":14445295,"sha256":"b62adaf0f1501cf274d87d05a09cbb83b15ad9c0ee9cf04aec8b6bb5905c8045"},{"path":"payload/bureau-chapter-street-10-4b4901defa069bde.gz","rawBytes":16777216,"compressedBytes":2147242,"sha256":"4b4901defa069bdee0e33fd268be6c90c8f2cfbefcd5c14bfe1ffa03f60d6dfa"},{"path":"payload/bureau-chapter-street-11-46074f45ee5ba056.gz","rawBytes":16777216,"compressedBytes":2269731,"sha256":"46074f45ee5ba05634c10d937d209853cdd096a0f1f3d690fc3b36bbb834d395"},{"path":"payload/bureau-chapter-street-12-28bb40376d9e3b12.gz","rawBytes":16777216,"compressedBytes":1952192,"sha256":"28bb40376d9e3b125d6febc79a2619d4a212b4a52a00f7f0f2985b3a2e6aa1bb"},{"path":"payload/bureau-chapter-street-13-a6b5d21d70091133.gz","rawBytes":16777216,"compressedBytes":13642080,"sha256":"a6b5d21d70091133e23116409eca9c15587349012138124e2be2cc54964c2ad5"},{"path":"payload/bureau-chapter-street-14-0744604bde6e201e.gz","rawBytes":16777216,"compressedBytes":16750904,"sha256":"0744604bde6e201e2afac6dcace08cfd45f977eae64fac2d862a77eaa2a94b42"},{"path":"payload/bureau-chapter-street-15-00201d3ed12da088.gz","rawBytes":16777216,"compressedBytes":16744032,"sha256":"00201d3ed12da08866cbc2e31f05290377f30db4948e1dab682c12ff24f37a6b"},{"path":"payload/bureau-chapter-street-16-fc102affedc63ff8.gz","rawBytes":8752328,"compressedBytes":8700682,"sha256":"fc102affedc63ff8ce74b1f45adb73fdcf17728f8a463d104fc1190268fbe039"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":318412616,"type":"application/octet-stream","sha256":"fbd34e42c31b531301f91dbbbc04ba1ad8bee98783b4ed7f7e82d753b7ef02d6","startup":false,"parts":[{"path":"payload/chapter-alley.pck-00-40d730ac7f370513.gz","rawBytes":16777216,"compressedBytes":16707470,"sha256":"40d730ac7f370513afb361e261be09967433c511c0eb1186c0148511bd7aaf0f"},{"path":"payload/chapter-alley.pck-01-cbe932509437ebc5.gz","rawBytes":16777216,"compressedBytes":16727186,"sha256":"cbe932509437ebc50b2e9bdf740232d2092f78bb9972ee197055ac3c3974142f"},{"path":"payload/chapter-alley.pck-02-5576dfe0dd2c3ab0.gz","rawBytes":16777216,"compressedBytes":16702286,"sha256":"5576dfe0dd2c3ab0a8dc272357aafd0508ef6859d72ad7efe13f0828d8e47f67"},{"path":"payload/chapter-alley.pck-03-d43a5a878bf01f85.gz","rawBytes":16777216,"compressedBytes":16729429,"sha256":"d43a5a878bf01f85cdaa88fae19d515f9c5f112edd961b3ee0214c70b256cd9d"},{"path":"payload/chapter-alley.pck-04-42b8cdd1ac979771.gz","rawBytes":16777216,"compressedBytes":16730344,"sha256":"42b8cdd1ac97977179a5a45a0a925cc2bb47cb434a01cf962c92597b69a24838"},{"path":"payload/chapter-alley.pck-05-3547f0e169060df3.gz","rawBytes":16777216,"compressedBytes":16717938,"sha256":"3547f0e169060df3ce6329d11aaba3b2cec80a1d7938ad81f91dd0d0d4788b34"},{"path":"payload/chapter-alley.pck-06-c5d3f101a7200396.gz","rawBytes":16777216,"compressedBytes":16727596,"sha256":"c5d3f101a720039616a7f3a9ef53ac14ebdd2287457d02d23aa6d83f627671a0"},{"path":"payload/chapter-alley.pck-07-11a3df30313700d0.gz","rawBytes":16777216,"compressedBytes":16720669,"sha256":"11a3df30313700d0ef2e8df1a2b8ecf00090d5f790881a5b2dfcf6ced41bd615"},{"path":"payload/chapter-alley.pck-08-6b0ccc5961ccbb87.gz","rawBytes":16777216,"compressedBytes":16717285,"sha256":"6b0ccc5961ccbb872bf9871b4db7028727d30f7fa190fa62e38cb5c0211777fd"},{"path":"payload/chapter-alley.pck-09-4f4bf776f879b5a3.gz","rawBytes":16777216,"compressedBytes":16699440,"sha256":"4f4bf776f879b5a353c814aec1ca917893c920eec693fb915ff5ed5ef9c24185"},{"path":"payload/chapter-alley.pck-10-2baa8feb6c3e2134.gz","rawBytes":16777216,"compressedBytes":16587359,"sha256":"2baa8feb6c3e213476c88cb5b1592b09f0cd948e526b901e35fb24ab72996c11"},{"path":"payload/chapter-alley.pck-11-e7ac8f0f8a65113c.gz","rawBytes":16777216,"compressedBytes":16731199,"sha256":"e7ac8f0f8a65113c304a210b5934f17438253ff99c47fc6c344ced9fb17e7c01"},{"path":"payload/chapter-alley.pck-12-903720bbbb573b32.gz","rawBytes":16777216,"compressedBytes":16708928,"sha256":"903720bbbb573b32b8d3d70071353ee9dcbdc1a2d28da78157f2a8a59aca82ea"},{"path":"payload/chapter-alley.pck-13-a0057e7a8dc832ec.gz","rawBytes":16777216,"compressedBytes":16716033,"sha256":"a0057e7a8dc832ec547f9e00dccc43d8e646982970ca6291ca7d262728cae0fd"},{"path":"payload/chapter-alley.pck-14-515cf8d299ec14d9.gz","rawBytes":16777216,"compressedBytes":16721155,"sha256":"515cf8d299ec14d948e9310dbf97cdd295450498375a87f97df43a184f78a344"},{"path":"payload/chapter-alley.pck-15-33347c2392b55c96.gz","rawBytes":16777216,"compressedBytes":16718363,"sha256":"33347c2392b55c96d4fd49820ca0d718b3fa0fe14df6dea2ffc1b9f98451a160"},{"path":"payload/chapter-alley.pck-16-c07bd0e1c85f8572.gz","rawBytes":16777216,"compressedBytes":16729260,"sha256":"c07bd0e1c85f8572ec995d88e5d09216a0e435a7f736607554f4b8f348ed4a99"},{"path":"payload/chapter-alley.pck-17-16559761c653318c.gz","rawBytes":16777216,"compressedBytes":16715261,"sha256":"16559761c653318cff05029ef42560664b4640a859d2d4ce25ed736399d9f1a3"},{"path":"payload/chapter-alley.pck-18-d0580bd759d6ba8b.gz","rawBytes":16422728,"compressedBytes":16367736,"sha256":"d0580bd759d6ba8b294d158eebf0c3f2f8561e289c886fe949d9b8190fdaf1c7"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":166992988,"type":"application/octet-stream","sha256":"430ea8277ebaa37d33d5698a387dcc969e8e6b93ab610a0f1d4f54fead306858","startup":false,"parts":[{"path":"payload/chapter-roboshack.pck-00-ef104837bf7bed0c.gz","rawBytes":16777216,"compressedBytes":16695471,"sha256":"ef104837bf7bed0c04872e6322f23948695460593acb9feb5242e21f1840d18b"},{"path":"payload/chapter-roboshack.pck-01-906ff132b53556cf.gz","rawBytes":16777216,"compressedBytes":16717913,"sha256":"906ff132b53556cff9c89c22934d671bc46df20cd6ab89ce9b8eccfb6597bef3"},{"path":"payload/chapter-roboshack.pck-02-1dcb0e5af553dfe6.gz","rawBytes":16777216,"compressedBytes":16730880,"sha256":"1dcb0e5af553dfe664159fb8a4b92233fd82240f6578e452eda5daf2bc77171d"},{"path":"payload/chapter-roboshack.pck-03-d803d92227429d09.gz","rawBytes":16777216,"compressedBytes":16718714,"sha256":"d803d92227429d094d08688926287091d5dbf91641624a59166aa1c94c700bb4"},{"path":"payload/chapter-roboshack.pck-04-1698da54e936d162.gz","rawBytes":16777216,"compressedBytes":16645629,"sha256":"1698da54e936d162ff88d50f51748cf516b50ee6c35a62c31dbe9188cd8586f3"},{"path":"payload/chapter-roboshack.pck-05-f00b0e894eea0c3d.gz","rawBytes":16777216,"compressedBytes":16680348,"sha256":"f00b0e894eea0c3d542fec857136f4f691da312eddeedc7bd27600660a3ddd2b"},{"path":"payload/chapter-roboshack.pck-06-5cc0d0d864802e0c.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"5cc0d0d864802e0c2bfb367f7d45f22b0c7a860bd9743329846c4d482be770ab"},{"path":"payload/chapter-roboshack.pck-07-4a4be124b4552635.gz","rawBytes":16777216,"compressedBytes":16725911,"sha256":"4a4be124b45526350ca1a8b54472cd2c29eb9e8f8d25bef40565635da3e91973"},{"path":"payload/chapter-roboshack.pck-08-e9cccd99d7d2b430.gz","rawBytes":16777216,"compressedBytes":16693037,"sha256":"e9cccd99d7d2b4305360c00e17de729445b3db96753ef8ad2f1cf43d6e14fbc2"},{"path":"payload/chapter-roboshack.pck-09-471ff4547948a89d.gz","rawBytes":15998044,"compressedBytes":15924664,"sha256":"471ff4547948a89d10fac65a3aa19bbeaaa6b794734296921543feb342cf9579"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-sperm_bank.pck":{"bytes":6391980,"type":"application/octet-stream","sha256":"0b64df41e1921e8d76cb925fe272386ed1923db924f12d41c21f8cd5c970c2a5","startup":false,"parts":[{"path":"payload/chapter-sperm_bank.pck-00-c1bc525449be6e28.gz","rawBytes":6391980,"compressedBytes":6251206,"sha256":"c1bc525449be6e283929b029648ff63485ff3c81eb724548a5e6c05dc3181da8"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-staff_room.pck":{"bytes":33401240,"type":"application/octet-stream","sha256":"5cded2cdc10be32f83b8fe507b6099429d192f3724ddf350af73ec6c035ad560","startup":false,"parts":[{"path":"payload/chapter-staff_room.pck-00-b77bfe5068bb301d.gz","rawBytes":16777216,"compressedBytes":6224166,"sha256":"b77bfe5068bb301d6e45ca198dc621b8723c3be87a6303ef758313e52384a7dc"},{"path":"payload/chapter-staff_room.pck-01-e6db9e02c95947a2.gz","rawBytes":16624024,"compressedBytes":2197822,"sha256":"e6db9e02c95947a2d5c0786d32ae60c43633001379ab5b93f5d17f1963a8a167"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}},"chapter-comptoir.pck":{"bytes":261127104,"type":"application/octet-stream","sha256":"389b360e3c0aeea7d693b12d0581645e6cd5a10f4003eed2d4c79d64ad6c62b1","startup":false,"parts":[{"path":"payload/bureau-chapter-comptoir-00-5508d2917e154b7e.gz","rawBytes":16777216,"compressedBytes":16777498,"sha256":"5508d2917e154b7ed35bd0e7219c6552de268ef66da588d53c9239856823fd8c"},{"path":"payload/bureau-chapter-comptoir-01-1fb5f26c1f51029e.gz","rawBytes":16777216,"compressedBytes":16776303,"sha256":"1fb5f26c1f51029e55189c1ae92bbbc22f1345525895138eaa7ef28a6047c715"},{"path":"payload/bureau-chapter-comptoir-02-c6b8db5189feb9f7.gz","rawBytes":16777216,"compressedBytes":16778627,"sha256":"c6b8db5189feb9f7d48f3e03f2455b1eb68a10ca0430a8a256a0c4063cd8edc2"},{"path":"payload/bureau-chapter-comptoir-03-d208fa3b987adab5.gz","rawBytes":16777216,"compressedBytes":16773925,"sha256":"d208fa3b987adab5fb28cb1a9ae0648a23aaedacc2c976448067800ec09e7ddc"},{"path":"payload/bureau-chapter-comptoir-04-7fbad9e4a42d53fc.gz","rawBytes":16777216,"compressedBytes":16774010,"sha256":"7fbad9e4a42d53fc16e5e9e29c1e68aca38d1ee93e86121b75fb2ff42d38f8af"},{"path":"payload/bureau-chapter-comptoir-05-57365c1506846a59.gz","rawBytes":16777216,"compressedBytes":16440330,"sha256":"57365c1506846a592d485796e569efea73ce1f2c709650eb687a43643673b8c7"},{"path":"payload/bureau-chapter-comptoir-06-84696e7f5b2b4bd3.gz","rawBytes":16777216,"compressedBytes":16782317,"sha256":"84696e7f5b2b4bd35df9774f680a33673148ccc2c92f971fde0c31d58ced15bc"},{"path":"payload/bureau-chapter-comptoir-07-4255cc0fcc87212a.gz","rawBytes":16777216,"compressedBytes":16781167,"sha256":"4255cc0fcc87212a91905b0efbf68ac69c1020d584cee8b3b35c5bb746dc6572"},{"path":"payload/bureau-chapter-comptoir-08-63b374d6a724f638.gz","rawBytes":16777216,"compressedBytes":16781904,"sha256":"63b374d6a724f6381290bd9b6cdf4dca03c443a7009bb2aba2520518f2c64cb3"},{"path":"payload/bureau-chapter-comptoir-09-b616de1439eb151d.gz","rawBytes":16777216,"compressedBytes":16677397,"sha256":"b616de1439eb151d5899c81c62c6e198e35f96bc0d3922ceeee6d33c307fa5b5"},{"path":"payload/bureau-chapter-comptoir-10-aa85dc14ae30df20.gz","rawBytes":16777216,"compressedBytes":16733472,"sha256":"aa85dc14ae30df2011c5e17a6f6d219578f0b669cba5327d7a33f618add6befb"},{"path":"payload/bureau-chapter-comptoir-11-984a32ee7b8cfcda.gz","rawBytes":16777216,"compressedBytes":16782344,"sha256":"984a32ee7b8cfcda3488994bad5d20cd6037aaada6d80e5f50c0754c828bb4ca"},{"path":"payload/bureau-chapter-comptoir-12-9c5319c8b60a10a4.gz","rawBytes":16777216,"compressedBytes":16782334,"sha256":"9c5319c8b60a10a463b485d09b6ec3179b5d99bc4b5b4e71f3a18eadb9c6964d"},{"path":"payload/bureau-chapter-comptoir-13-91a64bcb40d4391d.gz","rawBytes":16777216,"compressedBytes":16782339,"sha256":"91a64bcb40d4391d9ab52e89671b464dbb89e4ab83da524f8a4bcef154ec9bdd"},{"path":"payload/bureau-chapter-comptoir-14-c4d4780325120bce.gz","rawBytes":16777216,"compressedBytes":16782344,"sha256":"c4d4780325120bcec8af3363f7e0c9a6b34c86f5e63052bffb4c343077559c3f"},{"path":"payload/bureau-chapter-comptoir-15-746e05e3c74c8732.gz","rawBytes":9468864,"compressedBytes":9303514,"sha256":"746e05e3c74c873289f22e05ceb98bd0942f3f921a69067ce46a9ea8b45435cf"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/bar.dat"],"stage":"comptoir"}},"chapter-attentes.pck":{"bytes":103041272,"type":"application/octet-stream","sha256":"edf84fefa65b265633e83d4ac7115a217e585a8f52b5af0c1f90d9054f76dce0","startup":false,"parts":[{"path":"payload/bureau-chapter-attentes-00-2de188ae908fed08.gz","rawBytes":16777216,"compressedBytes":16782299,"sha256":"2de188ae908fed08ecd4439d91abff01ed1ab1727db95e5ff138a696b7c39d4d"},{"path":"payload/bureau-chapter-attentes-01-3f6cd202fabe29c2.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"3f6cd202fabe29c2636cdd36bf2e16a2d63180f6d0d54976a3db0e8c9606a912"},{"path":"payload/bureau-chapter-attentes-02-ca74d7a242bbd6d0.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"ca74d7a242bbd6d06fa9afbf2eaa3d6ca86c46aeea8684c5691ec395aecc0055"},{"path":"payload/bureau-chapter-attentes-03-ae65aaf0acb9f7ba.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"ae65aaf0acb9f7bad8593b5c61dc1c1314957dbbb3c05d5d296f04d1f360ab7e"},{"path":"payload/bureau-chapter-attentes-04-c0a4df90edb94afc.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"c0a4df90edb94afc80fce206c692c7d3a9273eb67e7b54e79b01f2d152b05d1a"},{"path":"payload/bureau-chapter-attentes-05-26dca2ed7550ee4d.gz","rawBytes":16777216,"compressedBytes":16780732,"sha256":"26dca2ed7550ee4d4e0f9fc784d5e3505fd4d6c769a406fd5eec33a3a9db2367"},{"path":"payload/bureau-chapter-attentes-06-ea6269a5004432a6.gz","rawBytes":2377976,"compressedBytes":2366888,"sha256":"ea6269a5004432a63c9e1cea6278b6c75dc6f84c90df940295991f525ae65e10"}],"chapter":{"sample_resources":["res://game/world/lilith_actions/attentes_jeu.dat"],"stage":"attentes"}},"chapter-lazare.pck":{"bytes":233707440,"type":"application/octet-stream","sha256":"940504d74de3fb8911563c97fbeb1936aa8b86cd321ba5d8100f87f0b2c266df","startup":false,"parts":[{"path":"payload/bureau-chapter-lazare-00-bb58638da7171068.gz","rawBytes":16777216,"compressedBytes":16782307,"sha256":"bb58638da71710688f223c8da6202772b149e645e62a059bf54d64b6de893162"},{"path":"payload/bureau-chapter-lazare-01-44a6cd02dc42cbbf.gz","rawBytes":16777216,"compressedBytes":16782187,"sha256":"44a6cd02dc42cbbf7890ca4e7623f56c1b353d2bd9eb606b865263c4a27b091c"},{"path":"payload/bureau-chapter-lazare-02-54dd44e0d685ed23.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"54dd44e0d685ed23277c07aafc2c250292bb1b1b6dd6263f104b0636c4212d79"},{"path":"payload/bureau-chapter-lazare-03-16857f7d4978f3ff.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"16857f7d4978f3ffcde3889bef4f0078a1dde59b943c8ca96dd817d42a180622"},{"path":"payload/bureau-chapter-lazare-04-15df5f484ba2e028.gz","rawBytes":16777216,"compressedBytes":16782313,"sha256":"15df5f484ba2e0286ecd2242d97b50ab7bb78fee4ccfa37b979082677e25849e"},{"path":"payload/bureau-chapter-lazare-05-c2888d6509659a32.gz","rawBytes":16777216,"compressedBytes":16782215,"sha256":"c2888d6509659a32f4dc94d00d432f00d76f1a8696ef68692b18cf9a74e98623"},{"path":"payload/bureau-chapter-lazare-06-8fdf48dcba3e2066.gz","rawBytes":16777216,"compressedBytes":16782271,"sha256":"8fdf48dcba3e2066cbbf7250f32e6b915b2c0253eb98f517a3c75263cb6ffdaa"},{"path":"payload/bureau-chapter-lazare-07-f9365ea46d225d4b.gz","rawBytes":16777216,"compressedBytes":16782349,"sha256":"f9365ea46d225d4b22559b9c13e86e030971cfff45692eb9d6d757b32e97b268"},{"path":"payload/bureau-chapter-lazare-08-babebda339f17799.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"babebda339f17799a38517c3ede501ba7e9bca5f218d150b3175de594bd488d8"},{"path":"payload/bureau-chapter-lazare-09-b8137113ed6e2d97.gz","rawBytes":16777216,"compressedBytes":16782114,"sha256":"b8137113ed6e2d979ce2ff9fd5e5f278ccfa8734d91d2ff977c06cfb60034490"},{"path":"payload/bureau-chapter-lazare-10-3f2a5b0ca1321e05.gz","rawBytes":16777216,"compressedBytes":16781370,"sha256":"3f2a5b0ca1321e0597cb0bc1681ef7f0ad8326f0061080cec17a38ba364c5afe"},{"path":"payload/bureau-chapter-lazare-11-be5ebe1fe83a338a.gz","rawBytes":16777216,"compressedBytes":16781640,"sha256":"be5ebe1fe83a338aa3a09979c5a99c911d7b612812ce939aa496bb24b7a76444"},{"path":"payload/bureau-chapter-lazare-12-dfeedead9d76bb8a.gz","rawBytes":16777216,"compressedBytes":16778471,"sha256":"dfeedead9d76bb8a4e49e9f9f49eca8b945fb0029bb22ba848461743d2dcb487"},{"path":"payload/bureau-chapter-lazare-13-636dd6e1d7083ceb.gz","rawBytes":15603632,"compressedBytes":15237302,"sha256":"636dd6e1d7083ceb33b7b879e1316199526248b5e54fca9679f5b87052f2e683"}],"chapter":{"sample_resources":["res://game/world/lazare_actions/lazare.dat"],"stage":"lazare"}}});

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
