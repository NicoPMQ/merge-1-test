(() => {
    // Téléphone, tablette et ordinateur à petite mémoire : les mêmes dessins, bien plus légers. ?leger=1 ou ?leger=0 pour comparer.
    const force = new URLSearchParams(location.search).get("leger");
    if (force === "0" || (force !== "1" && window.matchMedia?.("(pointer: coarse)")?.matches !== true && !(navigator.deviceMemory < 8))) return;
    const paquets = {"index.pck":{"bytes":28477880,"type":"application/octet-stream","sha256":"698c4328dc4ec375f675c52e939f0a5e784ed21b03656836f65f4cfc03d79490","startup":true,"parts":[{"path":"payload/leger-index-base-00-91c68bede3eedbf2.gz","rawBytes":4194304,"compressedBytes":4079141,"sha256":"91c68bede3eedbf269bfb73c81ede83bbb7a6fd029e4a0b310b32c6b20813094"},{"path":"payload/leger-index-base-01-fbf6d30f315a42d8.gz","rawBytes":4194304,"compressedBytes":4068331,"sha256":"fbf6d30f315a42d88e5644d9a2fa7d5644140f313cd4adc0d3ada988796dd376"},{"path":"payload/leger-index-base-02-910107ce0cec5512.gz","rawBytes":4194304,"compressedBytes":1709174,"sha256":"910107ce0cec5512a323e778d496b3fcf82bc79ff0d098905c059d6c2a734f21"},{"path":"payload/leger-index-base-03-67a38713a170e7b8.gz","rawBytes":4194304,"compressedBytes":792930,"sha256":"67a38713a170e7b813cab04ffb1485b336d265167c00d51ebb25923bd1d96686"},{"path":"payload/leger-index-base-04-8cb12a0ebeae1802.gz","rawBytes":4194304,"compressedBytes":1203443,"sha256":"8cb12a0ebeae18022d455988abf1aa5cdafb5e3906d105cce4118b1ba2dbe2c3"},{"path":"payload/leger-index-base-05-8b402ca27d1e36c3.gz","rawBytes":4194304,"compressedBytes":2664313,"sha256":"8b402ca27d1e36c3d31cdd68535c1b1d296a41df7599054e338bb429b1d97b07"},{"path":"payload/leger-index-base-06-c71f5e76c2312943.gz","rawBytes":3312056,"compressedBytes":2855456,"sha256":"c71f5e76c23129437caf5d4076a52e2c2ec8cea322f9a8b9a6ade663ed8e094f"}]},"chapter-content.pck":{"bytes":145084380,"type":"application/octet-stream","sha256":"59d27e93350d8944c1912a7a59cfd479b28a3ee1409fc5ba38fdc38561c2ebd7","startup":false,"parts":[{"path":"payload/leger-chapter-content-00-934894ac535510b0.gz","rawBytes":4194304,"compressedBytes":4133872,"sha256":"934894ac535510b06695c894cf9a74e8c64bbda77e11a16e9137b0a1b3e057fe"},{"path":"payload/leger-chapter-content-01-a10dd42b6d2a8b42.gz","rawBytes":4194304,"compressedBytes":4071795,"sha256":"a10dd42b6d2a8b428cdf82b88831758129e809d5af71e7e59851aa918fd3e1b4"},{"path":"payload/leger-chapter-content-02-e79af7798cf1e05f.gz","rawBytes":4194304,"compressedBytes":4076363,"sha256":"e79af7798cf1e05fc342a2c46d396b7157d7143aff0319beec854b5e26da4086"},{"path":"payload/leger-chapter-content-03-bfdb3ad525f58433.gz","rawBytes":4194304,"compressedBytes":4143146,"sha256":"bfdb3ad525f584333481cf2022ff12bcb448c3586566d126a8a225e42d54ed7c"},{"path":"payload/leger-chapter-content-04-9c139db97144701a.gz","rawBytes":4194304,"compressedBytes":4172843,"sha256":"9c139db97144701a3e31ef92afa0c198f6e67a1464f4d67982a31218ea3d0f65"},{"path":"payload/leger-chapter-content-05-0bc5161ee64a051c.gz","rawBytes":4194304,"compressedBytes":4119039,"sha256":"0bc5161ee64a051c425da4b9d4a15920f7a757ca50133042c299209fd497a00c"},{"path":"payload/leger-chapter-content-06-df62c9fc99e0e1f5.gz","rawBytes":4194304,"compressedBytes":3704799,"sha256":"df62c9fc99e0e1f5ea10da0b83457b47d5563c0c2f9c2191311315ee34605f38"},{"path":"payload/leger-chapter-content-07-7f09e9e3538086fb.gz","rawBytes":4194304,"compressedBytes":4097782,"sha256":"7f09e9e3538086fbd15f0a5847133697bc3d5fddd617f8c5e288c23e0191a332"},{"path":"payload/leger-chapter-content-08-8ded678c4813169d.gz","rawBytes":4194304,"compressedBytes":4022131,"sha256":"8ded678c4813169d7a19c969937b3f1480b65fe8138acb3d046673d5f971d243"},{"path":"payload/leger-chapter-content-09-cce6f5e96fe57aed.gz","rawBytes":4194304,"compressedBytes":3987705,"sha256":"cce6f5e96fe57aed8ede3d1c38358624c422728886b9c867e6e49f38ccb34b80"},{"path":"payload/leger-chapter-content-10-dc4cb5f1add84c0c.gz","rawBytes":4194304,"compressedBytes":3957089,"sha256":"dc4cb5f1add84c0c7ea9766d36ccc4ae14c7aeb09bef7f4c55de35007a6f6f3c"},{"path":"payload/leger-chapter-content-11-21580ea7aaa1ead9.gz","rawBytes":4194304,"compressedBytes":3929451,"sha256":"21580ea7aaa1ead9805e5e556180fad74a1eb3005283d330e757290b4a9047a9"},{"path":"payload/leger-chapter-content-12-47c9c0f440323225.gz","rawBytes":4194304,"compressedBytes":3902278,"sha256":"47c9c0f440323225463da5889229ee5a50e337a555af5753c8403bbfe2dc158e"},{"path":"payload/leger-chapter-content-13-13dbd8dc3bc0a1bb.gz","rawBytes":4194304,"compressedBytes":4131366,"sha256":"13dbd8dc3bc0a1bb6fc68b04a92a15a3934afbe17b90e2efeb6b1891d8cc7807"},{"path":"payload/leger-chapter-content-14-0dc59ceab5abf705.gz","rawBytes":4194304,"compressedBytes":4096787,"sha256":"0dc59ceab5abf70508e7930af30f915a099d590a3202009ef4c5b5cc63cb433f"},{"path":"payload/leger-chapter-content-15-fafc3b158bde3c51.gz","rawBytes":4194304,"compressedBytes":4191360,"sha256":"fafc3b158bde3c5135e187b9a232677e3bdbdfc8c599b9a8c9ca82df94ae1693"},{"path":"payload/leger-chapter-content-16-664a86b7c0bdcfa6.gz","rawBytes":4194304,"compressedBytes":4192981,"sha256":"664a86b7c0bdcfa65312f9ee99c696216c1f8b425293f023fa60cfac30c0f3ee"},{"path":"payload/leger-chapter-content-17-78d6053df2dcad9f.gz","rawBytes":4194304,"compressedBytes":4171018,"sha256":"78d6053df2dcad9f5543a7639501c606d7a8e8b196bc1f748b7f8d28f31a7c7e"},{"path":"payload/leger-chapter-content-18-f5cf8c77fd1314db.gz","rawBytes":4194304,"compressedBytes":4117841,"sha256":"f5cf8c77fd1314dbc60938c95ea0ca2aa28e9f48130936be9be6ec7cb86f5c3d"},{"path":"payload/leger-chapter-content-19-49f675c7a044dfbc.gz","rawBytes":4194304,"compressedBytes":4120563,"sha256":"49f675c7a044dfbceb4df5f263ae6c6c12d5ce938d20334193cd6b9d766ad17b"},{"path":"payload/leger-chapter-content-20-316e639232a91b20.gz","rawBytes":4194304,"compressedBytes":4140381,"sha256":"316e639232a91b20a0b63f2ac9f78be80833154143c586c72dc81d2c6f06e4f8"},{"path":"payload/leger-chapter-content-21-cf3ffe9438ec576e.gz","rawBytes":4194304,"compressedBytes":4090002,"sha256":"cf3ffe9438ec576e3ae1b88227dd9560d974e04040a423e4b42d438a7df51c1f"},{"path":"payload/leger-chapter-content-22-dd86e2ebd614a1ff.gz","rawBytes":4194304,"compressedBytes":4097021,"sha256":"dd86e2ebd614a1ffc00bfdf5843342f52f9a9b63b9d42f1e607918ea9a1bd317"},{"path":"payload/leger-chapter-content-23-0579925ae3509b95.gz","rawBytes":4194304,"compressedBytes":4163658,"sha256":"0579925ae3509b953bd8dc7b86cde462bf273330b98203d31d0882dca78febe1"},{"path":"payload/leger-chapter-content-24-372aeb8351c00454.gz","rawBytes":4194304,"compressedBytes":4194407,"sha256":"372aeb8351c004542b7f3b8f0d2e89524e70403895c3f88b553d1a937e7fe080"},{"path":"payload/leger-chapter-content-25-47a9091d0e9086fe.gz","rawBytes":4194304,"compressedBytes":4194069,"sha256":"47a9091d0e9086fedc7b5408f75cb835021872e613d9879187aa455c4c724d98"},{"path":"payload/leger-chapter-content-26-c8148f9af7d8b0ef.gz","rawBytes":4194304,"compressedBytes":4193339,"sha256":"c8148f9af7d8b0ef09812ff4e1e97cc1402e014da2f1707be3d819751b8e0f84"},{"path":"payload/leger-chapter-content-27-429d7ed43acb8591.gz","rawBytes":4194304,"compressedBytes":4145897,"sha256":"429d7ed43acb8591d2568846a2b0dac0f15057db928add94b47d8f00a40123fa"},{"path":"payload/leger-chapter-content-28-7156539a8e3cef16.gz","rawBytes":4194304,"compressedBytes":4125436,"sha256":"7156539a8e3cef16d5e3b2ea915f8da22496bf0ac34d0219c573f3f70e7f9f8b"},{"path":"payload/leger-chapter-content-29-b9d3cdba492a826a.gz","rawBytes":4194304,"compressedBytes":4128534,"sha256":"b9d3cdba492a826abb51c124f1f674295a94c28e241eda0b05a512573574644c"},{"path":"payload/leger-chapter-content-30-0b96c87a78294b54.gz","rawBytes":4194304,"compressedBytes":4123859,"sha256":"0b96c87a78294b54711e23b550f11b3458318acfb4d7a98c57e3a576ed6bd615"},{"path":"payload/leger-chapter-content-31-1357bbad12bc5d42.gz","rawBytes":4194304,"compressedBytes":4121142,"sha256":"1357bbad12bc5d42392c6653aa2df8ec0aa23c7df0e1c6f5a9d94e392f871292"},{"path":"payload/leger-chapter-content-32-8f151616dd96c736.gz","rawBytes":4194304,"compressedBytes":4038255,"sha256":"8f151616dd96c736dd6a229e05cc5243d4375ba458b6f66c64ef57edbe6c64f4"},{"path":"payload/leger-chapter-content-33-952cb1aca8222ce7.gz","rawBytes":4194304,"compressedBytes":3969300,"sha256":"952cb1aca8222ce71eb3e65b361fad2b9d31b8622887e362b58f9503461b7926"},{"path":"payload/leger-chapter-content-34-fcbad7aad510e1ca.gz","rawBytes":2478044,"compressedBytes":2023831,"sha256":"fcbad7aad510e1ca279db26f144aada75764b4d6e9b45f4da88278cbb3ddd2af"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":113550292,"type":"application/octet-stream","sha256":"255aaf5809634a775c3c47a5a0975336e79c703c6f052644dd9f830cd4f3f4ee","startup":false,"parts":[{"path":"payload/leger-chapter-street-00-b6d0778f20611c59.gz","rawBytes":4194304,"compressedBytes":4103258,"sha256":"b6d0778f20611c59f988d5b702cfeb70b02c5cddcd5dacfee8eedf9bffb54063"},{"path":"payload/leger-chapter-street-01-e8d8010ffd4053b5.gz","rawBytes":4194304,"compressedBytes":4091486,"sha256":"e8d8010ffd4053b537eccb3f7c227aaa7b8396dc09ec28cd7ebd1fc0d9c34613"},{"path":"payload/leger-chapter-street-02-2251e4b274310b5a.gz","rawBytes":4194304,"compressedBytes":4095725,"sha256":"2251e4b274310b5ad1fb0224975a2b71e5cfd52a5dcaf00b5ac5933483a2de02"},{"path":"payload/leger-chapter-street-03-ee7c6237a7324421.gz","rawBytes":4194304,"compressedBytes":4147828,"sha256":"ee7c6237a7324421b10fed83b79472472c3a581e60fb89252ab8d643f588dbe0"},{"path":"payload/leger-chapter-street-04-e5d6fed6f47c4c0c.gz","rawBytes":4194304,"compressedBytes":4194466,"sha256":"e5d6fed6f47c4c0cccd661443444acbbb255b443327791aed9e520283b80f23d"},{"path":"payload/leger-chapter-street-05-d9c6bb85dd40d7ab.gz","rawBytes":4194304,"compressedBytes":4193389,"sha256":"d9c6bb85dd40d7ab8d5e2823beb116e53ac64bc919e6afff24a816c44eec4e05"},{"path":"payload/leger-chapter-street-06-b78654e2d35aa4ce.gz","rawBytes":4194304,"compressedBytes":4192993,"sha256":"b78654e2d35aa4cef07f07a686475c30bc19a017fe2937b475ad00fc6e5d0c79"},{"path":"payload/leger-chapter-street-07-93b63fdf514ae847.gz","rawBytes":4194304,"compressedBytes":4193477,"sha256":"93b63fdf514ae84768da4237e59bf1c8f69916edff72d498b26681c0bfced4d1"},{"path":"payload/leger-chapter-street-08-e62ff1cff2065a9f.gz","rawBytes":4194304,"compressedBytes":4193380,"sha256":"e62ff1cff2065a9f36a1be8c781bcbc27800c9109f25b04ad1671f374bb7f791"},{"path":"payload/leger-chapter-street-09-1ffa6b49cb96cc92.gz","rawBytes":4194304,"compressedBytes":4193187,"sha256":"1ffa6b49cb96cc92a886b1bff74e8c38e30f843afb6c997e1f10264bce741181"},{"path":"payload/leger-chapter-street-10-673d06c18cf3cb61.gz","rawBytes":4194304,"compressedBytes":4192689,"sha256":"673d06c18cf3cb61b7b0fd7045970e5df9cb4c841e8e7bb84a5431acfab8d334"},{"path":"payload/leger-chapter-street-11-2583f47693370966.gz","rawBytes":4194304,"compressedBytes":4194270,"sha256":"2583f47693370966f0b05c45300d38ac696adc80a3751c690c4aa146f5c61496"},{"path":"payload/leger-chapter-street-12-76c856a11bf34926.gz","rawBytes":4194304,"compressedBytes":4191475,"sha256":"76c856a11bf349269583814eabda7d4cea2cc3283b9b1403d95c166bee5809a7"},{"path":"payload/leger-chapter-street-13-46f5d6ce883860ad.gz","rawBytes":4194304,"compressedBytes":4187633,"sha256":"46f5d6ce883860addb0073d485d10cb958088af0ae3f1047a9bcb543173e7173"},{"path":"payload/leger-chapter-street-14-9f007013c30e61f3.gz","rawBytes":4194304,"compressedBytes":4183532,"sha256":"9f007013c30e61f3eaa443ee5344a9cc826b09a835ea130ca674878d4447fd38"},{"path":"payload/leger-chapter-street-15-20a316fb9e07eed4.gz","rawBytes":4194304,"compressedBytes":4186479,"sha256":"20a316fb9e07eed45e2473c722e01d215c4bbf6650d849ab9199bcc4d0d0f7bb"},{"path":"payload/leger-chapter-street-16-c562d52e666502a8.gz","rawBytes":4194304,"compressedBytes":4185981,"sha256":"c562d52e666502a8c0d2cc4d0d7900ba9946ad6b8bc673c256f2934382477c86"},{"path":"payload/leger-chapter-street-17-32b81bba1fca49d2.gz","rawBytes":4194304,"compressedBytes":4182260,"sha256":"32b81bba1fca49d23d6f9e9d1227f4c831c0ba3dd5cbea55ec70b6c2ee279fc9"},{"path":"payload/leger-chapter-street-18-3eaa09829001c219.gz","rawBytes":4194304,"compressedBytes":4186571,"sha256":"3eaa09829001c219aa0e83d82b95a9595f4dd51b0cb5fda30f7d71e7262fd6ea"},{"path":"payload/leger-chapter-street-19-16e155655dc0ba71.gz","rawBytes":4194304,"compressedBytes":4186513,"sha256":"16e155655dc0ba71fd053dc02f24f3eccb96aa7e57161c897146c19fd27ab274"},{"path":"payload/leger-chapter-street-20-047c3db5d4445c46.gz","rawBytes":4194304,"compressedBytes":4186174,"sha256":"047c3db5d4445c461be52ffdb8c1bbcd2142150c587cb70b39c2a8bbeed94b87"},{"path":"payload/leger-chapter-street-21-9770cc7cf2cb3aac.gz","rawBytes":4194304,"compressedBytes":4185794,"sha256":"9770cc7cf2cb3aac73956b80da7be220e32e0ad6cf54b7e2fe7344b33f5fdd40"},{"path":"payload/leger-chapter-street-22-aaddcb7d64d7adf5.gz","rawBytes":4194304,"compressedBytes":3937819,"sha256":"aaddcb7d64d7adf5f734aaf4b28e8fe7c20b5467e22da5c62d148d8596a80721"},{"path":"payload/leger-chapter-street-23-d4e8b884a7b04208.gz","rawBytes":4194304,"compressedBytes":3948580,"sha256":"d4e8b884a7b042080a10dc3d0c0fee71050b6e445d99a147dfc1b5175de4b93b"},{"path":"payload/leger-chapter-street-24-ed15efacb8ece0de.gz","rawBytes":4194304,"compressedBytes":4130326,"sha256":"ed15efacb8ece0de1d69eb46c8b36a5526b7b97c451864bb25ff898a4aee18a2"},{"path":"payload/leger-chapter-street-25-3296cd7d1988a3c1.gz","rawBytes":4194304,"compressedBytes":4154705,"sha256":"3296cd7d1988a3c1dafc46a49d0b1cf566beece910f989e15859fcde9f49316b"},{"path":"payload/leger-chapter-street-26-cd11972b95818584.gz","rawBytes":4194304,"compressedBytes":4191257,"sha256":"cd11972b9581858480cca36b3a674687c2ae7675f2426c2392dcecf426d939db"},{"path":"payload/leger-chapter-street-27-c331882d4b92a7fb.gz","rawBytes":304084,"compressedBytes":261725,"sha256":"c331882d4b92a7fb5733f3af44f6c8fb66eeacd287f7148376cbac5c8f9b22b8"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":23321384,"type":"application/octet-stream","sha256":"b604faedc944024f2c8e3489123a427827d8d68b95a4bb5ececc717cab1fea19","startup":false,"parts":[{"path":"payload/leger-chapter-alley-00-a62b360d1251e17a.gz","rawBytes":4194304,"compressedBytes":4149957,"sha256":"a62b360d1251e17a5d36a7a4479ab755059241bea587b09cd3d3af27638421f1"},{"path":"payload/leger-chapter-alley-01-3d4a7eae2653d02a.gz","rawBytes":4194304,"compressedBytes":4184854,"sha256":"3d4a7eae2653d02aaacbd80927be7e5b9a63da2414f7a77adf5edb94c8e4fb52"},{"path":"payload/leger-chapter-alley-02-6486969bdb68d7d4.gz","rawBytes":4194304,"compressedBytes":4173207,"sha256":"6486969bdb68d7d4ef0f54a3ad5b410293eb1b495996cfb5e12c1873e6eea0c4"},{"path":"payload/leger-chapter-alley-03-baa63d699d224d42.gz","rawBytes":4194304,"compressedBytes":4048798,"sha256":"baa63d699d224d425244dc5a46e9144533d2f9e8ad40eeaca74634b52c4b4632"},{"path":"payload/leger-chapter-alley-04-3006d06d1307882c.gz","rawBytes":4194304,"compressedBytes":4188421,"sha256":"3006d06d1307882c47c977094a82fb46ea8c907a4d0e1177d79087f2ce4c0469"},{"path":"payload/leger-chapter-alley-05-f933997694f350af.gz","rawBytes":2349864,"compressedBytes":2332382,"sha256":"f933997694f350af93f95ffe55f234b0883dcb748145bfb0079e19d0aef2b3a2"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":19524860,"type":"application/octet-stream","sha256":"5129a1ec35cdb7f5bb51a1e52c2d9465b92f6eb7a8376371632f28175934b68e","startup":false,"parts":[{"path":"payload/leger-chapter-roboshack-00-b95e9c3da914b126.gz","rawBytes":4194304,"compressedBytes":4134625,"sha256":"b95e9c3da914b126f8b9fdd74434cf0b4094283c8ffb9d3d524651180a2e8f0b"},{"path":"payload/leger-chapter-roboshack-01-89d27987d09d5cb4.gz","rawBytes":4194304,"compressedBytes":4107602,"sha256":"89d27987d09d5cb4d53d5290a745ded72b76ccaf17c0205ec3bb5085a6962ee1"},{"path":"payload/leger-chapter-roboshack-02-f375b34fc5cb0754.gz","rawBytes":4194304,"compressedBytes":4011733,"sha256":"f375b34fc5cb07542f0234e04612ec87c6cf704047d213285b29ebb96a548806"},{"path":"payload/leger-chapter-roboshack-03-5764e2a9c3802803.gz","rawBytes":4194304,"compressedBytes":4097541,"sha256":"5764e2a9c3802803d3f2a32135fcfdbb7b1e7da373153d01ff2c4a91b5e5bb28"},{"path":"payload/leger-chapter-roboshack-04-ac18c2bd5efd20ea.gz","rawBytes":2747644,"compressedBytes":2720880,"sha256":"ac18c2bd5efd20eae23cb69591bdeb049f347c0ac7026d6b920f3a3b9252919e"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-staff_room.pck":{"bytes":4155768,"type":"application/octet-stream","sha256":"110ae65c09625ea5d6e56c007c0810b34eb7e2d7d054de3dbc37805d06420c19","startup":false,"parts":[{"path":"payload/leger-chapter-staff_room-00-9a920dbf621cee85.gz","rawBytes":4155768,"compressedBytes":3955132,"sha256":"9a920dbf621cee85676f08b9142cbd99f0f408b54ea0bc51528261ba1a41550b"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}},"chapter-sperm_bank.pck":{"bytes":3394700,"type":"application/octet-stream","sha256":"3d9016ae65dc1271fd44dbc04ebc20aed634441f5bd664899086661c8314797d","startup":false,"parts":[{"path":"payload/leger-chapter-sperm_bank-00-aa162f43f195b948.gz","rawBytes":3394700,"compressedBytes":3259081,"sha256":"aa162f43f195b94871011c9d0a9b89cf9a7175c79e86aabb141122a9a39c1703"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}}};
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
    // Une demande sans réponse après 6 secondes, ou arrêtée en route 12 secondes, est coupée et refaite, avec un délai doublé jusqu'à 30 : sans cela, l'écran de chargement attendait sans fin.
    const OUVRIER = `
        let cache = false;
        const attendre = ms => new Promise(r => setTimeout(r, ms));
        async function prendre({ url, relire, taille, sha }) {
            for (let essai = 1; ; essai++) {
                const coupe = new AbortController();
                let minuterie, definitif = false;
                let recu = false;
                const veiller = () => {
                    clearTimeout(minuterie);
                    minuterie = setTimeout(() => cache ? veiller() : coupe.abort(new Error("plus rien n'arrive")), Math.min((recu ? 12000 : 6000) * 2 ** (essai - 1), 30000));
                };
                try {
                    veiller();
                    // Relance : hors du cache, et sans témoins de connexion pour que le navigateur ouvre une autre liaison.
                    const r = await fetch(url, { cache: essai > 1 ? "no-store" : relire ? "reload" : "default", credentials: essai % 2 ? "same-origin" : "omit", signal: coupe.signal });
                    if (!r.ok) {
                        definitif = r.status >= 400 && r.status < 500 && r.status !== 408 && r.status !== 429;
                        throw new Error("HTTP " + r.status);
                    }
                    const lecteur = r.body.getReader(), bouts = [];
                    for (;;) {
                        veiller();
                        const { done, value } = await lecteur.read();
                        if (done) break;
                        recu = true;
                        bouts.push(value);
                    }
                    const corps = new Blob(bouts);
                    const controle = corps.size === taille && Boolean(self.crypto?.subtle);
                    if (controle) {
                        clearTimeout(minuterie);
                        const vu = new Uint8Array(await crypto.subtle.digest("SHA-256", await corps.arrayBuffer()));
                        if (Array.from(vu, o => o.toString(16).padStart(2, "0")).join("") !== sha) throw new Error("abîmé");
                    }
                    return { corps, controle, entetes: ["Content-Encoding", "Content-Length"].flatMap(n => r.headers.has(n) ? [[n, r.headers.get(n)]] : []) };
                } catch (erreur) {
                    if (definitif || essai >= 6) throw erreur;
                    await attendre(500 * essai);
                } finally {
                    clearTimeout(minuterie);
                }
            }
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
})(window.MergeLeger ? Object.assign({"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-9a95728397de956a.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"9a95728397de956a4953e6741f6e0ec45cf7020da40edfb29d0f490cace3ea30"}]},"index.pck":{"bytes":44273560,"type":"application/octet-stream","sha256":"24807e25cd5d0b8c435af11c92c22b86caaa72eaf770a59ac6adc8e6ff155f3f","startup":true,"parts":[{"path":"payload/index.pck-00-ec6cb4ba167296c0.gz","rawBytes":16777216,"compressedBytes":16231816,"sha256":"ec6cb4ba167296c00a589c96e2a7308439f4d8934785c160303522178bdcf150"},{"path":"payload/index.pck-01-e7d81cbcbb643f8b.gz","rawBytes":16777216,"compressedBytes":9903913,"sha256":"e7d81cbcbb643f8b8fc4848764cd4a409890aba9921d6c4e9436db4154dc64fa"},{"path":"payload/index.pck-02-83a7e8c47f7e6526.gz","rawBytes":10719128,"compressedBytes":6563404,"sha256":"83a7e8c47f7e6526cb1c67be59f84b02e4225d4d47f641dda78777eda5ea285c"}]},"voices-fr.pck":{"bytes":21635448,"type":"application/octet-stream","sha256":"0517db0cc1273a145e7c396c0150f7954713d7b24bf2d740d54ce3c55cb4f7c2","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-dd58cc9b56aaf3fb.gz","rawBytes":16777216,"compressedBytes":14683127,"sha256":"dd58cc9b56aaf3fbf67e00194265708f5de94d61be05d1b5b4a1cf71bec4b8f4"},{"path":"payload/voices-fr.pck-01-3c4be10d6994a786.gz","rawBytes":4858232,"compressedBytes":4255961,"sha256":"3c4be10d6994a7862f97e435f46a71828ccd0fdae905aac9b31cbb5310838733"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_take_1.ogg","fallback_language":""}},"voices-fr-street.pck":{"bytes":15955936,"type":"application/octet-stream","sha256":"a5675a5865d639ca600be2af2278a210418f2e353f81eb0fd0fe26b50e250cfe","startup":false,"parts":[{"path":"payload/voices-fr-street.pck-00-2e1ea0190fad0f2e.gz","rawBytes":15955936,"compressedBytes":14306789,"sha256":"2e1ea0190fad0f2e9219976ddd9efca34632b197e74dbce3f18f13182a32d354"}],"voice":{"language":"fr","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_street_atm_dialogue_no_card_1.ogg","fallback_language":""}},"voices-fr-alley.pck":{"bytes":5909072,"type":"application/octet-stream","sha256":"a8e25c6d540d9f434541eed841b9a94b053dcce10911e1798e26e28a52946629","startup":false,"parts":[{"path":"payload/voices-fr-alley.pck-00-3a6a2bce6591091b.gz","rawBytes":5909072,"compressedBytes":5364325,"sha256":"3a6a2bce6591091bbf342c270ec0b0497b2aca2a814a169e1e44d94f5d8864f5"}],"voice":{"language":"fr","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-fr-roboshack.pck":{"bytes":8306752,"type":"application/octet-stream","sha256":"e07752c88d7a0bce9a148e15f99b76cde9f037ad77840501d1a88f4d460a1c61","startup":false,"parts":[{"path":"payload/voices-fr-roboshack.pck-00-c9f2f928cb0ff4a5.gz","rawBytes":8306752,"compressedBytes":7501071,"sha256":"c9f2f928cb0ff4a5b3d55e2e60232049c8103a780645904c5c274a157a7350d3"}],"voice":{"language":"fr","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-fr-sperm_bank.pck":{"bytes":10235052,"type":"application/octet-stream","sha256":"26189072a610beec2deee0bca7e9052d313d10cc5a69c19db998ed9140ca99a1","startup":false,"parts":[{"path":"payload/voices-fr-sperm_bank.pck-00-fe1b71e185c1f242.gz","rawBytes":10235052,"compressedBytes":9211612,"sha256":"fe1b71e185c1f2420111a09d43aa739cc20b716f4a96fdc0ed6aca6344c12f6d"}],"voice":{"language":"fr","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_sperm_bank_counter_look_1.ogg","fallback_language":""}},"voices-fr-staff_room.pck":{"bytes":10793828,"type":"application/octet-stream","sha256":"90689535b5ddb5cd57bac4b3d49ce4dc8139dd66110613b9d3e7bccefc6a729c","startup":false,"parts":[{"path":"payload/voices-fr-staff_room.pck-00-289fec9d37002cbd.gz","rawBytes":10793828,"compressedBytes":9559527,"sha256":"289fec9d37002cbde3d8b680223242dd876cb3e60594ab7e8bf2fc5dcab28ad2"}],"voice":{"language":"fr","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"voices-en.pck":{"bytes":18315312,"type":"application/octet-stream","sha256":"7b850f18b83b9f5b71f8ffeda83e1dbf6cdce157721c90c67705aab33e54ab04","startup":false,"parts":[{"path":"payload/voices-en.pck-00-e2c8f7bf3a45daac.gz","rawBytes":16777216,"compressedBytes":15172761,"sha256":"e2c8f7bf3a45daac0a6f21e3ad1bcd3db9f652e91eab96577ff6357869c86cfa"},{"path":"payload/voices-en.pck-01-075ec954a2c97489.gz","rawBytes":1538096,"compressedBytes":1244582,"sha256":"075ec954a2c97489f4ed8c7f9e3a33b9bc039a163878704e5e9a1c8cdbd98cc4"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_bar_prop_chair_and_table_look_1.ogg","fallback_language":""}},"voices-en-street.pck":{"bytes":13895296,"type":"application/octet-stream","sha256":"d15716496623573790d70233e539c1452ad4e2be118cc1c41275895ec07a9111","startup":false,"parts":[{"path":"payload/voices-en-street.pck-00-e275ded1017b95d6.gz","rawBytes":13895296,"compressedBytes":12592434,"sha256":"e275ded1017b95d6a4f21e9bfcdd739ae13d1feae803a62a3380b9805e0df1c9"}],"voice":{"language":"en","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_street_atm_dialogue_already_charged.ogg","fallback_language":""}},"voices-en-alley.pck":{"bytes":4165388,"type":"application/octet-stream","sha256":"43b9a68fb00fe366b15dc19bc36ed405f2c8c9864ddc0cb059ec9fdf3db9e3ff","startup":false,"parts":[{"path":"payload/voices-en-alley.pck-00-59b3d6c22f6c41d9.gz","rawBytes":4165388,"compressedBytes":3764213,"sha256":"59b3d6c22f6c41d94f2f39e5e3e84ae0b689ca0018a96ddfc8cc500817106ea0"}],"voice":{"language":"en","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en-roboshack.pck":{"bytes":6108012,"type":"application/octet-stream","sha256":"bd0887cf6e26a22e811ef166efd703b2151167941d8dd8075148c5ec79688ad5","startup":false,"parts":[{"path":"payload/voices-en-roboshack.pck-00-577aea98263613a4.gz","rawBytes":6108012,"compressedBytes":5452188,"sha256":"577aea98263613a40eb21dbb8370f277da8358db53de12b994c9617d95d75535"}],"voice":{"language":"en","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-en-sperm_bank.pck":{"bytes":8937908,"type":"application/octet-stream","sha256":"75d49f084b99295cc3d535faee7c1cc1c3345632fa5f3c90a71e1f2c7935d956","startup":false,"parts":[{"path":"payload/voices-en-sperm_bank.pck-00-60995b719e1c2077.gz","rawBytes":8937908,"compressedBytes":8034767,"sha256":"60995b719e1c2077d362a5d3a3f367d73418aaa1cde3efd0749c6ef0d8368f62"}],"voice":{"language":"en","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_hero_use_with_item_alcool_bottle_full.ogg","fallback_language":""}},"voices-en-staff_room.pck":{"bytes":10143236,"type":"application/octet-stream","sha256":"c899ca5137718d3831beddf93d98a291682e01b24306c584ab167939dabfd175","startup":false,"parts":[{"path":"payload/voices-en-staff_room.pck-00-71b2dafb733bd859.gz","rawBytes":10143236,"compressedBytes":9111745,"sha256":"71b2dafb733bd8598430775d56757f436e863dbb66693e6da4288475f5b8d950"}],"voice":{"language":"en","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"844581fa5aadd104967fceba2dcfc952f15af2ceb98b082605b0c356edfd3ad7","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-f7a06900df8b7573.gz","rawBytes":1239500,"compressedBytes":1228291,"sha256":"f7a06900df8b7573310a87b064f1672e9e5f67d28dd6250b6b9d3ef5806dba46"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"4203f9ecb68595cdd29a81e24d036a87ef1af0514d57d9bc5d5fd193bc9133a6","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-fa23b5eabb47a428.gz","rawBytes":5236816,"compressedBytes":5204577,"sha256":"fa23b5eabb47a428263dd570a2198d596329ee762003e5eb4dac08e5991f9773"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"38cebfd1df737dfba18004656b5ebd5835f991f3fe2e6b42a664d064381e1387","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-090d3b3f4dffec61.gz","rawBytes":474144,"compressedBytes":470908,"sha256":"090d3b3f4dffec6147a310609a58683dd41111a2dd4f641c42c2dc8ae485f373"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"dd306630722933db77da3d9623f7cce135ccd48aa264e86da24a9c40c41cd003","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-cd38be4beae51986.gz","rawBytes":5174900,"compressedBytes":5143263,"sha256":"cd38be4beae519867a4fb20767d2b71a4420c8d894188512d0f356937051f331"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":939812092,"type":"application/octet-stream","sha256":"ae3b07b5a595ddc7797f0f9160d63b7e3103ae0e97188ac20696c3c179c33e1f","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-92fd97eb2134de64.gz","rawBytes":16777216,"compressedBytes":2671436,"sha256":"92fd97eb2134de64dc3122435e86f8e4a925c7e4bef44439e8b12d07c269e6f0"},{"path":"payload/chapter-content.pck-01-886a00e4aa12c291.gz","rawBytes":16777216,"compressedBytes":2380397,"sha256":"886a00e4aa12c2910032c9421d7dab804fa36848091491df483550730acea182"},{"path":"payload/chapter-content.pck-02-b46ce557da591211.gz","rawBytes":16777216,"compressedBytes":1989477,"sha256":"b46ce557da591211f3af498ad453e3d20a095ea04bf158913d80acbaac340312"},{"path":"payload/chapter-content.pck-03-f55b0ddff23eacda.gz","rawBytes":16777216,"compressedBytes":1867506,"sha256":"f55b0ddff23eacda5e0e3ebc05c5a2337f5f403530f9f1f3b7185aafc795ffd5"},{"path":"payload/chapter-content.pck-04-e19d80889da6ea2a.gz","rawBytes":16777216,"compressedBytes":2044009,"sha256":"e19d80889da6ea2a26092b1278de7e550417fba02b1478f96a0d987f8daaa912"},{"path":"payload/chapter-content.pck-05-4df7f7fcb0ae7528.gz","rawBytes":16777216,"compressedBytes":1995417,"sha256":"4df7f7fcb0ae7528c24b5dc673e9fc89dc893ad350a75452779e5145bfc55e3a"},{"path":"payload/chapter-content.pck-06-c69a95ac799ae428.gz","rawBytes":16777216,"compressedBytes":1970149,"sha256":"c69a95ac799ae4288593549b435e87624d3aabae1fcdb57a4382fdd3b92efc82"},{"path":"payload/chapter-content.pck-07-259e853aa8bf15b0.gz","rawBytes":16777216,"compressedBytes":2029104,"sha256":"259e853aa8bf15b0da3ebd9b79b4ace8accfaf5fd82601d312df4f504ee6e57c"},{"path":"payload/chapter-content.pck-08-1099a44b9d43680d.gz","rawBytes":16777216,"compressedBytes":2036241,"sha256":"1099a44b9d43680da41b76e350ee05dc7b5fa78d13d7543ccc748d732e0b40a2"},{"path":"payload/chapter-content.pck-09-a449bb095ba99b1d.gz","rawBytes":16777216,"compressedBytes":1900465,"sha256":"a449bb095ba99b1deceef32ac9bf5d7553bedff0ca5d99f77ca805148d50435b"},{"path":"payload/chapter-content.pck-10-966e89002ddb2ae3.gz","rawBytes":16777216,"compressedBytes":2044684,"sha256":"966e89002ddb2ae3973cf396bb68cc0b1dce661a835a5074ae2bd253147b64f7"},{"path":"payload/chapter-content.pck-11-e74a65e83c752a39.gz","rawBytes":16777216,"compressedBytes":2003218,"sha256":"e74a65e83c752a39738c54dddcf6faba9f69bbcb876ea811abc2b17207130f1d"},{"path":"payload/chapter-content.pck-12-cc816b91e891f8c6.gz","rawBytes":16777216,"compressedBytes":1630471,"sha256":"cc816b91e891f8c615d19f16729de98c50d6bc1e2321236d23bf8206a841fa9f"},{"path":"payload/chapter-content.pck-13-0c1364fcb4d55c62.gz","rawBytes":16777216,"compressedBytes":1978017,"sha256":"0c1364fcb4d55c6289684a626c9b0a6f3fb7349daad4e08b1e481dc0fde0f901"},{"path":"payload/chapter-content.pck-14-a2893daf7f58c47e.gz","rawBytes":16777216,"compressedBytes":1722046,"sha256":"a2893daf7f58c47ed7cc2c996a4a348d69ddb3e37c5febe57486d718b076a9bc"},{"path":"payload/chapter-content.pck-15-826c5970dc67d1b7.gz","rawBytes":16777216,"compressedBytes":13926163,"sha256":"826c5970dc67d1b7f3a0358675ff2bedb9519e60cbe1867a16fdcee30bcd75d2"},{"path":"payload/chapter-content.pck-16-2a8995dfcfb0fca1.gz","rawBytes":16777216,"compressedBytes":16775789,"sha256":"2a8995dfcfb0fca1f9ba3dc064f1b6b6c8d4e40e147d7b7ef25933bcf3de6034"},{"path":"payload/chapter-content.pck-17-f248618416266c1c.gz","rawBytes":16777216,"compressedBytes":16777739,"sha256":"f248618416266c1c2954f5f04569ec0a54db88dce6f01baf84b64c8710bb47d5"},{"path":"payload/chapter-content.pck-18-7997e2eead9d778a.gz","rawBytes":16777216,"compressedBytes":16776202,"sha256":"7997e2eead9d778a93a5b42bbac118c471e0511e12ff4897483cd1c1c0400339"},{"path":"payload/chapter-content.pck-19-6abcafe5b8c9b08e.gz","rawBytes":16777216,"compressedBytes":16769446,"sha256":"6abcafe5b8c9b08e0a03a850cdcdac40ff4dd564bd46722931935407d5f0b54f"},{"path":"payload/chapter-content.pck-20-c3bcf13f37075958.gz","rawBytes":16777216,"compressedBytes":16775920,"sha256":"c3bcf13f370759586be8f22fe21614a2db4267c1708b974d015381221d5e947d"},{"path":"payload/chapter-content.pck-21-e8315223872d7e4f.gz","rawBytes":16777216,"compressedBytes":8031656,"sha256":"e8315223872d7e4f9caaebbb7799c5f98440f454addb2161fe0ed81a1bcc8205"},{"path":"payload/chapter-content.pck-22-f1199151c38b5f19.gz","rawBytes":16777216,"compressedBytes":967582,"sha256":"f1199151c38b5f1949c04da38f0b674f7fba7f00db1e61b0b670dc2ee168e331"},{"path":"payload/chapter-content.pck-23-bcc0537d7d89e951.gz","rawBytes":16777216,"compressedBytes":6413120,"sha256":"bcc0537d7d89e951225c0881001cdae4bbf42f5d865b67979e768498a829cb65"},{"path":"payload/chapter-content.pck-24-4bb2cccea12b0697.gz","rawBytes":16777216,"compressedBytes":16729878,"sha256":"4bb2cccea12b0697d81914a0a7cbcd47bf5784e258737ff64aff6ee9d4b0a696"},{"path":"payload/chapter-content.pck-25-9b9ba373fefd0b0f.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"9b9ba373fefd0b0f33d51fbff53b1dd801fc2f1cbf80c08db3d0501b547997e6"},{"path":"payload/chapter-content.pck-26-7d2c9a9f17177566.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"7d2c9a9f1717756675e6deaa21d8d605f1acaee320b91138547e64ad72aff90e"},{"path":"payload/chapter-content.pck-27-fcf61465652fcabc.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"fcf61465652fcabcb1acc7d380c60ba9ba525b67bacd6c204b539443d1f4798c"},{"path":"payload/chapter-content.pck-28-bca66592ae7f7517.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"bca66592ae7f751758452e32678fafb2d7751fe1d01366889b64dd57d20b27e9"},{"path":"payload/chapter-content.pck-29-b9d5fe692b3f1f89.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"b9d5fe692b3f1f895a434b1c0e34160a4a2830e541a9381ee1af924e6a3a39da"},{"path":"payload/chapter-content.pck-30-56282660d71807bb.gz","rawBytes":16777216,"compressedBytes":16769084,"sha256":"56282660d71807bb461a7266b7deac38b587cf5f07638787d2e4be13bc5da85b"},{"path":"payload/chapter-content.pck-31-18a04f100c318bf8.gz","rawBytes":16777216,"compressedBytes":16782306,"sha256":"18a04f100c318bf8ae50956f1479bedf5288c37d7e4b087d5b1a25a4118fde84"},{"path":"payload/chapter-content.pck-32-ad6233e2f4acf928.gz","rawBytes":16777216,"compressedBytes":16781671,"sha256":"ad6233e2f4acf928174ffc25a3c5d459b0970f2f3685e5993669f79a75a80f2c"},{"path":"payload/chapter-content.pck-33-f7256a50f8de2ff7.gz","rawBytes":16777216,"compressedBytes":16781250,"sha256":"f7256a50f8de2ff7a66b4f7c47152a7c717f451532936baae53a5b1415cf13b7"},{"path":"payload/chapter-content.pck-34-5c1361db85a175c4.gz","rawBytes":16777216,"compressedBytes":16704930,"sha256":"5c1361db85a175c46ae99a915d4f0d5944ecdc84db880466b0ece2d90b91db0f"},{"path":"payload/chapter-content.pck-35-eab57a5461062c6f.gz","rawBytes":16777216,"compressedBytes":16691790,"sha256":"eab57a5461062c6ff2106e8280e890c824c9c562d35053f37e929a40ba59e083"},{"path":"payload/chapter-content.pck-36-a636711041e5ee02.gz","rawBytes":16777216,"compressedBytes":16782345,"sha256":"a636711041e5ee02edadadb454c6c0b1b64fba237bd2d39a346df3616630b0c5"},{"path":"payload/chapter-content.pck-37-20e777e9222e7d9b.gz","rawBytes":16777216,"compressedBytes":16782337,"sha256":"20e777e9222e7d9b0b82476b1faa1a6aa3e35ad37251281f56183d81ca85e888"},{"path":"payload/chapter-content.pck-38-d4bee2b74f1d1468.gz","rawBytes":16777216,"compressedBytes":16782343,"sha256":"d4bee2b74f1d1468563d4842d886d80902d56db5f60917234499d8692f7c2ef2"},{"path":"payload/chapter-content.pck-39-eb41b4d7000636e1.gz","rawBytes":16777216,"compressedBytes":16782351,"sha256":"eb41b4d7000636e1ce473eedfb0ba16e1cc258be94fefb02c0dd85d4c36b1d54"},{"path":"payload/chapter-content.pck-40-07225464dd54ea0a.gz","rawBytes":16777216,"compressedBytes":16760842,"sha256":"07225464dd54ea0ad23576ff1936b0a0bed2154a15a6a8f5943f02bd449695f4"},{"path":"payload/chapter-content.pck-41-51e7db611d1cb422.gz","rawBytes":16777216,"compressedBytes":16781459,"sha256":"51e7db611d1cb422074fd45658ce23946821fdb39f60e2615d159e6934dc0680"},{"path":"payload/chapter-content.pck-42-bd4c047bde7ed12f.gz","rawBytes":16777216,"compressedBytes":16781953,"sha256":"bd4c047bde7ed12fed48d6a916b368bf5eb2e4c1c618442f9243f5396436d6bc"},{"path":"payload/chapter-content.pck-43-a8514d3e9a438de5.gz","rawBytes":16777216,"compressedBytes":16782189,"sha256":"a8514d3e9a438de5e736b81a59053e6a3d53b3508a20a77cf152036a35720032"},{"path":"payload/chapter-content.pck-44-a6c046576b2b14f4.gz","rawBytes":16777216,"compressedBytes":16782145,"sha256":"a6c046576b2b14f43e2e496fbd703a4742467014df8ca15ccec2b197655b7d13"},{"path":"payload/chapter-content.pck-45-6f0538a0dec629d6.gz","rawBytes":16777216,"compressedBytes":16782337,"sha256":"6f0538a0dec629d6c71892a607ff29752f70d007ce23b7b7527ab2ec3bb2c4b7"},{"path":"payload/chapter-content.pck-46-c84a7050be4f7dfc.gz","rawBytes":16777216,"compressedBytes":16782291,"sha256":"c84a7050be4f7dfc92161f8e2e8b6d9b3c28f536435be2cdda40042ef4d78b6b"},{"path":"payload/chapter-content.pck-47-b748fde5ed47a648.gz","rawBytes":16777216,"compressedBytes":16782320,"sha256":"b748fde5ed47a64804f98a740c580a1b65ebdd02e345acf3e601aba2c0269536"},{"path":"payload/chapter-content.pck-48-8aed21bb9c3c8208.gz","rawBytes":16777216,"compressedBytes":16782289,"sha256":"8aed21bb9c3c82080d0f29b7c8805f9b9049f94902a6041fa55c64aabe9790f2"},{"path":"payload/chapter-content.pck-49-a192ac949d2df85e.gz","rawBytes":16777216,"compressedBytes":16782310,"sha256":"a192ac949d2df85e604b9c2c82254bbd74e70527ea5ecbb169ab8beac0fc7198"},{"path":"payload/chapter-content.pck-50-dfc6fcc328c876a3.gz","rawBytes":16777216,"compressedBytes":16782287,"sha256":"dfc6fcc328c876a37ba16ce0a36751325f2a35d7ed399d32b9d0d53d43d1514c"},{"path":"payload/chapter-content.pck-51-39249ebdd56c4754.gz","rawBytes":16777216,"compressedBytes":16754432,"sha256":"39249ebdd56c47547bbbcf53cb8746fb2d2f89071d3b410ac4fc0bdfe97929eb"},{"path":"payload/chapter-content.pck-52-417542109fbaab4e.gz","rawBytes":16777216,"compressedBytes":16563492,"sha256":"417542109fbaab4e97f3b933c9e1b9bf093b44a49cfc6a57c7f01fe5084337df"},{"path":"payload/chapter-content.pck-53-644405149392cb91.gz","rawBytes":16777216,"compressedBytes":10079542,"sha256":"644405149392cb912719debca69367b2a5abef1ee3189ba71b2b17f0e94cd4c0"},{"path":"payload/chapter-content.pck-54-08881f06b6b33d8e.gz","rawBytes":16777216,"compressedBytes":1905829,"sha256":"08881f06b6b33d8e6cd09deeb5bc729159e49b600d026b79a3ae90d1c1078db3"},{"path":"payload/chapter-content.pck-55-4694de8b449e4e6d.gz","rawBytes":16777216,"compressedBytes":12987202,"sha256":"4694de8b449e4e6dd6b161527bb89892958cccb7f8d0335a982eed8a11c36d2f"},{"path":"payload/chapter-content.pck-56-f64fc8c249adde98.gz","rawBytes":287996,"compressedBytes":94274,"sha256":"f64fc8c249adde984fe43854a0b813abd7feda9149f07c86c231f86b36df003a"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":509920788,"type":"application/octet-stream","sha256":"7f63607088d05dccddc01867b126c7c0df30164c664a5503638015091db5ca2b","startup":false,"parts":[{"path":"payload/chapter-street.pck-00-d8c7192a4216771f.gz","rawBytes":16777216,"compressedBytes":16695781,"sha256":"d8c7192a4216771f86b98a5cb635dfccef87ec79dd50dd7e6c817e1801c8a3ed"},{"path":"payload/chapter-street.pck-01-8f9991e78fb756cd.gz","rawBytes":16777216,"compressedBytes":16663129,"sha256":"8f9991e78fb756cd15c282525585c5b970fee95780638393ea169b2842ebe59c"},{"path":"payload/chapter-street.pck-02-86eeb6471691ab73.gz","rawBytes":16777216,"compressedBytes":16470489,"sha256":"86eeb6471691ab731e6004918768e79110f588ea6276ca1bea3c3a8eb0707858"},{"path":"payload/chapter-street.pck-03-09e66b0c7b345f7f.gz","rawBytes":16777216,"compressedBytes":16734466,"sha256":"09e66b0c7b345f7fbf8afb11adb3387a00a256f4a92786ebfeae74ad015f52ad"},{"path":"payload/chapter-street.pck-04-7675f1af495d744f.gz","rawBytes":16777216,"compressedBytes":16688484,"sha256":"7675f1af495d744fc7abd2e771184727cc065a3a3127ed42f5cd875e077b6550"},{"path":"payload/chapter-street.pck-05-49e1e514ce7afc84.gz","rawBytes":16777216,"compressedBytes":16737899,"sha256":"49e1e514ce7afc84e6cec4b08b58c2146ff830e88a7d90cb0a78549b2509d320"},{"path":"payload/chapter-street.pck-06-70be71af6e4d0ce6.gz","rawBytes":16777216,"compressedBytes":16782238,"sha256":"70be71af6e4d0ce6047949a76e613bad494c3e91fe73c6fa414e3ed570c63f89"},{"path":"payload/chapter-street.pck-07-99f8735abc7ffc83.gz","rawBytes":16777216,"compressedBytes":16782225,"sha256":"99f8735abc7ffc83c894f2f827d65948e55538adad9a61a1b1e8e967b981ddc2"},{"path":"payload/chapter-street.pck-08-e1c3f1c3c19a4b90.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"e1c3f1c3c19a4b904f53fc011610fc747517b3cc43ba9df6fbd26e3083383820"},{"path":"payload/chapter-street.pck-09-b0f0e471014ea991.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"b0f0e471014ea99176832ab6da2af5a4b63e73988b8c15d09ac8d29078cdf9e6"},{"path":"payload/chapter-street.pck-10-c4f5b0eff1bc9a95.gz","rawBytes":16777216,"compressedBytes":16782220,"sha256":"c4f5b0eff1bc9a956e1e05fe797e03d63c16542d9a7da93cd09cbbddf26fe45b"},{"path":"payload/chapter-street.pck-11-d0cb240afa685c34.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"d0cb240afa685c341d30193da26363cee62e6e7f772570482d045bacef2a5569"},{"path":"payload/chapter-street.pck-12-4ee2c4ab94eedc0c.gz","rawBytes":16777216,"compressedBytes":16782333,"sha256":"4ee2c4ab94eedc0c846ede28ab81edbea7381ffd04a2e0d612ad45649e475279"},{"path":"payload/chapter-street.pck-13-0387bb5d4111e50c.gz","rawBytes":16777216,"compressedBytes":16782240,"sha256":"0387bb5d4111e50c8db4ea85674c038a39e3511c8c6c9e365f6c8beedbbb85a9"},{"path":"payload/chapter-street.pck-14-c5f1a80c68c100c4.gz","rawBytes":16777216,"compressedBytes":16782263,"sha256":"c5f1a80c68c100c40b5a893de6b41ecd739f4e38f92dc707075fced50eb51c65"},{"path":"payload/chapter-street.pck-15-a77bfc401cbc79a2.gz","rawBytes":16777216,"compressedBytes":16781254,"sha256":"a77bfc401cbc79a2d004539ccb93de4fc2a7c814da1eae902158a178c2e6b872"},{"path":"payload/chapter-street.pck-16-d7b83ac4ea491afc.gz","rawBytes":16777216,"compressedBytes":16781896,"sha256":"d7b83ac4ea491afc77af216668b3403b0ee937d711633d4a64dafe5bb5a3375d"},{"path":"payload/chapter-street.pck-17-3cfbb9b9c4e58a3f.gz","rawBytes":16777216,"compressedBytes":16781761,"sha256":"3cfbb9b9c4e58a3f51c1a91a04bbd72e9c23bdb5b117aa95de85f8632e52495e"},{"path":"payload/chapter-street.pck-18-c65018aa85e856c1.gz","rawBytes":16777216,"compressedBytes":16481218,"sha256":"c65018aa85e856c14926e4e3d6a6c401642745a7df236a7019bcc45bf1b0d4bd"},{"path":"payload/chapter-street.pck-19-79091fe47aebab11.gz","rawBytes":16777216,"compressedBytes":16692687,"sha256":"79091fe47aebab113687df83e79b0ab8dad191c7fd2e7b37221eb98ac0794afc"},{"path":"payload/chapter-street.pck-20-cdcd8305c7a9f9dd.gz","rawBytes":16777216,"compressedBytes":16755475,"sha256":"cdcd8305c7a9f9dd8e688d36c27b6d9858188f5c092ed50e6732a5e516a5369c"},{"path":"payload/chapter-street.pck-21-d0459d5a4ac8f216.gz","rawBytes":16777216,"compressedBytes":16737063,"sha256":"d0459d5a4ac8f2168458174bdc08dc64cee1344d971ccabd5672db1f751178dc"},{"path":"payload/chapter-street.pck-22-ad78cd610343250c.gz","rawBytes":16777216,"compressedBytes":16746192,"sha256":"ad78cd610343250c6743d89a5cb9d9ce8cbf419b14e79d1a1b67845472007f24"},{"path":"payload/chapter-street.pck-23-42478126ed20264d.gz","rawBytes":16777216,"compressedBytes":12523497,"sha256":"42478126ed20264d47df881f692a686045c3fac6a3951790161d732290c927ee"},{"path":"payload/chapter-street.pck-24-53601c93f53f32c5.gz","rawBytes":16777216,"compressedBytes":2345700,"sha256":"53601c93f53f32c559376193adfe9ac25683621288b1393f65f43292d9445f4b"},{"path":"payload/chapter-street.pck-25-4ff3482e86110f57.gz","rawBytes":16777216,"compressedBytes":1999180,"sha256":"4ff3482e86110f57e558d6d157bf3d1854999a4356251541ceaca318c8babc1c"},{"path":"payload/chapter-street.pck-26-fa49c3330c4e3174.gz","rawBytes":16777216,"compressedBytes":2279248,"sha256":"fa49c3330c4e3174672b7a9b9a2766432b74086248aa0c11370bd1ebf3e68892"},{"path":"payload/chapter-street.pck-27-fd83b7740f9a616f.gz","rawBytes":16777216,"compressedBytes":15353992,"sha256":"fd83b7740f9a616fa998309ba72dd8cb23f540c9c300ede5d06bdbbef169ae92"},{"path":"payload/chapter-street.pck-28-7238ea6910cff314.gz","rawBytes":16777216,"compressedBytes":16738269,"sha256":"7238ea6910cff314c2f9e26726ddd7e5fa26d39210bde7d9e377d5d2337825de"},{"path":"payload/chapter-street.pck-29-f39f5f29a14cd812.gz","rawBytes":16777216,"compressedBytes":16742452,"sha256":"f39f5f29a14cd812021748c2454f58f4f9b67990b87ea1d8b276fdff7ed5a5b0"},{"path":"payload/chapter-street.pck-30-388aea39169315fa.gz","rawBytes":6604308,"compressedBytes":6551861,"sha256":"388aea39169315fabf9024f5c937eb2240a88b4845ea36c1014a5d155ab2674f"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":318412616,"type":"application/octet-stream","sha256":"fbd34e42c31b531301f91dbbbc04ba1ad8bee98783b4ed7f7e82d753b7ef02d6","startup":false,"parts":[{"path":"payload/chapter-alley.pck-00-40d730ac7f370513.gz","rawBytes":16777216,"compressedBytes":16707470,"sha256":"40d730ac7f370513afb361e261be09967433c511c0eb1186c0148511bd7aaf0f"},{"path":"payload/chapter-alley.pck-01-cbe932509437ebc5.gz","rawBytes":16777216,"compressedBytes":16727186,"sha256":"cbe932509437ebc50b2e9bdf740232d2092f78bb9972ee197055ac3c3974142f"},{"path":"payload/chapter-alley.pck-02-5576dfe0dd2c3ab0.gz","rawBytes":16777216,"compressedBytes":16702286,"sha256":"5576dfe0dd2c3ab0a8dc272357aafd0508ef6859d72ad7efe13f0828d8e47f67"},{"path":"payload/chapter-alley.pck-03-d43a5a878bf01f85.gz","rawBytes":16777216,"compressedBytes":16729429,"sha256":"d43a5a878bf01f85cdaa88fae19d515f9c5f112edd961b3ee0214c70b256cd9d"},{"path":"payload/chapter-alley.pck-04-42b8cdd1ac979771.gz","rawBytes":16777216,"compressedBytes":16730344,"sha256":"42b8cdd1ac97977179a5a45a0a925cc2bb47cb434a01cf962c92597b69a24838"},{"path":"payload/chapter-alley.pck-05-3547f0e169060df3.gz","rawBytes":16777216,"compressedBytes":16717938,"sha256":"3547f0e169060df3ce6329d11aaba3b2cec80a1d7938ad81f91dd0d0d4788b34"},{"path":"payload/chapter-alley.pck-06-c5d3f101a7200396.gz","rawBytes":16777216,"compressedBytes":16727596,"sha256":"c5d3f101a720039616a7f3a9ef53ac14ebdd2287457d02d23aa6d83f627671a0"},{"path":"payload/chapter-alley.pck-07-11a3df30313700d0.gz","rawBytes":16777216,"compressedBytes":16720669,"sha256":"11a3df30313700d0ef2e8df1a2b8ecf00090d5f790881a5b2dfcf6ced41bd615"},{"path":"payload/chapter-alley.pck-08-6b0ccc5961ccbb87.gz","rawBytes":16777216,"compressedBytes":16717285,"sha256":"6b0ccc5961ccbb872bf9871b4db7028727d30f7fa190fa62e38cb5c0211777fd"},{"path":"payload/chapter-alley.pck-09-4f4bf776f879b5a3.gz","rawBytes":16777216,"compressedBytes":16699440,"sha256":"4f4bf776f879b5a353c814aec1ca917893c920eec693fb915ff5ed5ef9c24185"},{"path":"payload/chapter-alley.pck-10-2baa8feb6c3e2134.gz","rawBytes":16777216,"compressedBytes":16587359,"sha256":"2baa8feb6c3e213476c88cb5b1592b09f0cd948e526b901e35fb24ab72996c11"},{"path":"payload/chapter-alley.pck-11-e7ac8f0f8a65113c.gz","rawBytes":16777216,"compressedBytes":16731199,"sha256":"e7ac8f0f8a65113c304a210b5934f17438253ff99c47fc6c344ced9fb17e7c01"},{"path":"payload/chapter-alley.pck-12-903720bbbb573b32.gz","rawBytes":16777216,"compressedBytes":16708928,"sha256":"903720bbbb573b32b8d3d70071353ee9dcbdc1a2d28da78157f2a8a59aca82ea"},{"path":"payload/chapter-alley.pck-13-a0057e7a8dc832ec.gz","rawBytes":16777216,"compressedBytes":16716033,"sha256":"a0057e7a8dc832ec547f9e00dccc43d8e646982970ca6291ca7d262728cae0fd"},{"path":"payload/chapter-alley.pck-14-515cf8d299ec14d9.gz","rawBytes":16777216,"compressedBytes":16721155,"sha256":"515cf8d299ec14d948e9310dbf97cdd295450498375a87f97df43a184f78a344"},{"path":"payload/chapter-alley.pck-15-33347c2392b55c96.gz","rawBytes":16777216,"compressedBytes":16718363,"sha256":"33347c2392b55c96d4fd49820ca0d718b3fa0fe14df6dea2ffc1b9f98451a160"},{"path":"payload/chapter-alley.pck-16-c07bd0e1c85f8572.gz","rawBytes":16777216,"compressedBytes":16729260,"sha256":"c07bd0e1c85f8572ec995d88e5d09216a0e435a7f736607554f4b8f348ed4a99"},{"path":"payload/chapter-alley.pck-17-16559761c653318c.gz","rawBytes":16777216,"compressedBytes":16715261,"sha256":"16559761c653318cff05029ef42560664b4640a859d2d4ce25ed736399d9f1a3"},{"path":"payload/chapter-alley.pck-18-d0580bd759d6ba8b.gz","rawBytes":16422728,"compressedBytes":16367736,"sha256":"d0580bd759d6ba8b294d158eebf0c3f2f8561e289c886fe949d9b8190fdaf1c7"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":166992988,"type":"application/octet-stream","sha256":"430ea8277ebaa37d33d5698a387dcc969e8e6b93ab610a0f1d4f54fead306858","startup":false,"parts":[{"path":"payload/chapter-roboshack.pck-00-ef104837bf7bed0c.gz","rawBytes":16777216,"compressedBytes":16695471,"sha256":"ef104837bf7bed0c04872e6322f23948695460593acb9feb5242e21f1840d18b"},{"path":"payload/chapter-roboshack.pck-01-906ff132b53556cf.gz","rawBytes":16777216,"compressedBytes":16717913,"sha256":"906ff132b53556cff9c89c22934d671bc46df20cd6ab89ce9b8eccfb6597bef3"},{"path":"payload/chapter-roboshack.pck-02-1dcb0e5af553dfe6.gz","rawBytes":16777216,"compressedBytes":16730880,"sha256":"1dcb0e5af553dfe664159fb8a4b92233fd82240f6578e452eda5daf2bc77171d"},{"path":"payload/chapter-roboshack.pck-03-d803d92227429d09.gz","rawBytes":16777216,"compressedBytes":16718714,"sha256":"d803d92227429d094d08688926287091d5dbf91641624a59166aa1c94c700bb4"},{"path":"payload/chapter-roboshack.pck-04-1698da54e936d162.gz","rawBytes":16777216,"compressedBytes":16645629,"sha256":"1698da54e936d162ff88d50f51748cf516b50ee6c35a62c31dbe9188cd8586f3"},{"path":"payload/chapter-roboshack.pck-05-f00b0e894eea0c3d.gz","rawBytes":16777216,"compressedBytes":16680348,"sha256":"f00b0e894eea0c3d542fec857136f4f691da312eddeedc7bd27600660a3ddd2b"},{"path":"payload/chapter-roboshack.pck-06-5cc0d0d864802e0c.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"5cc0d0d864802e0c2bfb367f7d45f22b0c7a860bd9743329846c4d482be770ab"},{"path":"payload/chapter-roboshack.pck-07-4a4be124b4552635.gz","rawBytes":16777216,"compressedBytes":16725911,"sha256":"4a4be124b45526350ca1a8b54472cd2c29eb9e8f8d25bef40565635da3e91973"},{"path":"payload/chapter-roboshack.pck-08-e9cccd99d7d2b430.gz","rawBytes":16777216,"compressedBytes":16693037,"sha256":"e9cccd99d7d2b4305360c00e17de729445b3db96753ef8ad2f1cf43d6e14fbc2"},{"path":"payload/chapter-roboshack.pck-09-471ff4547948a89d.gz","rawBytes":15998044,"compressedBytes":15924664,"sha256":"471ff4547948a89d10fac65a3aa19bbeaaa6b794734296921543feb342cf9579"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-sperm_bank.pck":{"bytes":6391980,"type":"application/octet-stream","sha256":"0b64df41e1921e8d76cb925fe272386ed1923db924f12d41c21f8cd5c970c2a5","startup":false,"parts":[{"path":"payload/chapter-sperm_bank.pck-00-c1bc525449be6e28.gz","rawBytes":6391980,"compressedBytes":6251206,"sha256":"c1bc525449be6e283929b029648ff63485ff3c81eb724548a5e6c05dc3181da8"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-staff_room.pck":{"bytes":33401240,"type":"application/octet-stream","sha256":"5cded2cdc10be32f83b8fe507b6099429d192f3724ddf350af73ec6c035ad560","startup":false,"parts":[{"path":"payload/chapter-staff_room.pck-00-b77bfe5068bb301d.gz","rawBytes":16777216,"compressedBytes":6224166,"sha256":"b77bfe5068bb301d6e45ca198dc621b8723c3be87a6303ef758313e52384a7dc"},{"path":"payload/chapter-staff_room.pck-01-e6db9e02c95947a2.gz","rawBytes":16624024,"compressedBytes":2197822,"sha256":"e6db9e02c95947a2d5c0786d32ae60c43633001379ab5b93f5d17f1963a8a167"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}}}, window.MergeLeger.paquets) : {"index.wasm":{"bytes":39514754,"type":"application/wasm","sha256":"fc74679e3b97f76878947fcd4fbe1268cbfa6188182a2e33bbc3f5dc9bfa57d0","startup":true,"parts":[{"path":"payload/index.wasm-00-9a95728397de956a.gz","rawBytes":39514754,"compressedBytes":10170592,"sha256":"9a95728397de956a4953e6741f6e0ec45cf7020da40edfb29d0f490cace3ea30"}]},"index.pck":{"bytes":44273560,"type":"application/octet-stream","sha256":"24807e25cd5d0b8c435af11c92c22b86caaa72eaf770a59ac6adc8e6ff155f3f","startup":true,"parts":[{"path":"payload/index.pck-00-ec6cb4ba167296c0.gz","rawBytes":16777216,"compressedBytes":16231816,"sha256":"ec6cb4ba167296c00a589c96e2a7308439f4d8934785c160303522178bdcf150"},{"path":"payload/index.pck-01-e7d81cbcbb643f8b.gz","rawBytes":16777216,"compressedBytes":9903913,"sha256":"e7d81cbcbb643f8b8fc4848764cd4a409890aba9921d6c4e9436db4154dc64fa"},{"path":"payload/index.pck-02-83a7e8c47f7e6526.gz","rawBytes":10719128,"compressedBytes":6563404,"sha256":"83a7e8c47f7e6526cb1c67be59f84b02e4225d4d47f641dda78777eda5ea285c"}]},"voices-fr.pck":{"bytes":21635448,"type":"application/octet-stream","sha256":"0517db0cc1273a145e7c396c0150f7954713d7b24bf2d740d54ce3c55cb4f7c2","startup":false,"parts":[{"path":"payload/voices-fr.pck-00-dd58cc9b56aaf3fb.gz","rawBytes":16777216,"compressedBytes":14683127,"sha256":"dd58cc9b56aaf3fbf67e00194265708f5de94d61be05d1b5b4a1cf71bec4b8f4"},{"path":"payload/voices-fr.pck-01-3c4be10d6994a786.gz","rawBytes":4858232,"compressedBytes":4255961,"sha256":"3c4be10d6994a7862f97e435f46a71828ccd0fdae905aac9b31cbb5310838733"}],"voice":{"language":"fr","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_take_1.ogg","fallback_language":""}},"voices-fr-street.pck":{"bytes":15955936,"type":"application/octet-stream","sha256":"a5675a5865d639ca600be2af2278a210418f2e353f81eb0fd0fe26b50e250cfe","startup":false,"parts":[{"path":"payload/voices-fr-street.pck-00-2e1ea0190fad0f2e.gz","rawBytes":15955936,"compressedBytes":14306789,"sha256":"2e1ea0190fad0f2e9219976ddd9efca34632b197e74dbce3f18f13182a32d354"}],"voice":{"language":"fr","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_street_atm_dialogue_no_card_1.ogg","fallback_language":""}},"voices-fr-alley.pck":{"bytes":5909072,"type":"application/octet-stream","sha256":"a8e25c6d540d9f434541eed841b9a94b053dcce10911e1798e26e28a52946629","startup":false,"parts":[{"path":"payload/voices-fr-alley.pck-00-3a6a2bce6591091b.gz","rawBytes":5909072,"compressedBytes":5364325,"sha256":"3a6a2bce6591091bbf342c270ec0b0497b2aca2a814a169e1e44d94f5d8864f5"}],"voice":{"language":"fr","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-fr-roboshack.pck":{"bytes":8306752,"type":"application/octet-stream","sha256":"e07752c88d7a0bce9a148e15f99b76cde9f037ad77840501d1a88f4d460a1c61","startup":false,"parts":[{"path":"payload/voices-fr-roboshack.pck-00-c9f2f928cb0ff4a5.gz","rawBytes":8306752,"compressedBytes":7501071,"sha256":"c9f2f928cb0ff4a5b3d55e2e60232049c8103a780645904c5c274a157a7350d3"}],"voice":{"language":"fr","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-fr-sperm_bank.pck":{"bytes":10235052,"type":"application/octet-stream","sha256":"26189072a610beec2deee0bca7e9052d313d10cc5a69c19db998ed9140ca99a1","startup":false,"parts":[{"path":"payload/voices-fr-sperm_bank.pck-00-fe1b71e185c1f242.gz","rawBytes":10235052,"compressedBytes":9211612,"sha256":"fe1b71e185c1f2420111a09d43aa739cc20b716f4a96fdc0ed6aca6344c12f6d"}],"voice":{"language":"fr","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_sperm_bank_counter_look_1.ogg","fallback_language":""}},"voices-fr-staff_room.pck":{"bytes":10793828,"type":"application/octet-stream","sha256":"90689535b5ddb5cd57bac4b3d49ce4dc8139dd66110613b9d3e7bccefc6a729c","startup":false,"parts":[{"path":"payload/voices-fr-staff_room.pck-00-289fec9d37002cbd.gz","rawBytes":10793828,"compressedBytes":9559527,"sha256":"289fec9d37002cbde3d8b680223242dd876cb3e60594ab7e8bf2fc5dcab28ad2"}],"voice":{"language":"fr","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/fr/fr_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"voices-en.pck":{"bytes":18315312,"type":"application/octet-stream","sha256":"7b850f18b83b9f5b71f8ffeda83e1dbf6cdce157721c90c67705aab33e54ab04","startup":false,"parts":[{"path":"payload/voices-en.pck-00-e2c8f7bf3a45daac.gz","rawBytes":16777216,"compressedBytes":15172761,"sha256":"e2c8f7bf3a45daac0a6f21e3ad1bcd3db9f652e91eab96577ff6357869c86cfa"},{"path":"payload/voices-en.pck-01-075ec954a2c97489.gz","rawBytes":1538096,"compressedBytes":1244582,"sha256":"075ec954a2c97489f4ed8c7f9e3a33b9bc039a163878704e5e9a1c8cdbd98cc4"}],"voice":{"language":"en","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_bar_prop_chair_and_table_look_1.ogg","fallback_language":""}},"voices-en-street.pck":{"bytes":13895296,"type":"application/octet-stream","sha256":"d15716496623573790d70233e539c1452ad4e2be118cc1c41275895ec07a9111","startup":false,"parts":[{"path":"payload/voices-en-street.pck-00-e275ded1017b95d6.gz","rawBytes":13895296,"compressedBytes":12592434,"sha256":"e275ded1017b95d6a4f21e9bfcdd739ae13d1feae803a62a3380b9805e0df1c9"}],"voice":{"language":"en","stage":"street","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_street_atm_dialogue_already_charged.ogg","fallback_language":""}},"voices-en-alley.pck":{"bytes":4165388,"type":"application/octet-stream","sha256":"43b9a68fb00fe366b15dc19bc36ed405f2c8c9864ddc0cb059ec9fdf3db9e3ff","startup":false,"parts":[{"path":"payload/voices-en-alley.pck-00-59b3d6c22f6c41d9.gz","rawBytes":4165388,"compressedBytes":3764213,"sha256":"59b3d6c22f6c41d94f2f39e5e3e84ae0b689ca0018a96ddfc8cc500817106ea0"}],"voice":{"language":"en","stage":"alley","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_alley_alley_gum_look.ogg","fallback_language":""}},"voices-en-roboshack.pck":{"bytes":6108012,"type":"application/octet-stream","sha256":"bd0887cf6e26a22e811ef166efd703b2151167941d8dd8075148c5ec79688ad5","startup":false,"parts":[{"path":"payload/voices-en-roboshack.pck-00-577aea98263613a4.gz","rawBytes":6108012,"compressedBytes":5452188,"sha256":"577aea98263613a40eb21dbb8370f277da8358db53de12b994c9617d95d75535"}],"voice":{"language":"en","stage":"roboshack","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_roboshack_exit_street_look.ogg","fallback_language":""}},"voices-en-sperm_bank.pck":{"bytes":8937908,"type":"application/octet-stream","sha256":"75d49f084b99295cc3d535faee7c1cc1c3345632fa5f3c90a71e1f2c7935d956","startup":false,"parts":[{"path":"payload/voices-en-sperm_bank.pck-00-60995b719e1c2077.gz","rawBytes":8937908,"compressedBytes":8034767,"sha256":"60995b719e1c2077d362a5d3a3f367d73418aaa1cde3efd0749c6ef0d8368f62"}],"voice":{"language":"en","stage":"sperm_bank","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_hero_use_with_item_alcool_bottle_full.ogg","fallback_language":""}},"voices-en-staff_room.pck":{"bytes":10143236,"type":"application/octet-stream","sha256":"c899ca5137718d3831beddf93d98a291682e01b24306c584ab167939dabfd175","startup":false,"parts":[{"path":"payload/voices-en-staff_room.pck-00-71b2dafb733bd859.gz","rawBytes":10143236,"compressedBytes":9111745,"sha256":"71b2dafb733bd8598430775d56757f436e863dbb66693e6da4288475f5b8d950"}],"voice":{"language":"en","stage":"staff_room","sample_resource":"res://game/media/audio/voice/mature_dialogue/en/en_ch01_bar_barman_dialogue_steak.ogg","fallback_language":""}},"video-fallback-logo_intro.pck":{"bytes":1239500,"type":"application/octet-stream","sha256":"844581fa5aadd104967fceba2dcfc952f15af2ceb98b082605b0c356edfd3ad7","startup":false,"parts":[{"path":"payload/video-fallback-logo_intro.pck-00-f7a06900df8b7573.gz","rawBytes":1239500,"compressedBytes":1228291,"sha256":"f7a06900df8b7573310a87b064f1672e9e5f67d28dd6250b6b9d3ef5806dba46"}],"videoFallback":{"id":"logo_intro","sample_resource":"res://game/media/video/logo_intro.ogv"}},"video-fallback-intro_new_game.pck":{"bytes":5236816,"type":"application/octet-stream","sha256":"4203f9ecb68595cdd29a81e24d036a87ef1af0514d57d9bc5d5fd193bc9133a6","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game.pck-00-fa23b5eabb47a428.gz","rawBytes":5236816,"compressedBytes":5204577,"sha256":"fa23b5eabb47a428263dd570a2198d596329ee762003e5eb4dac08e5991f9773"}],"videoFallback":{"id":"intro_new_game","sample_resource":"res://game/media/video/intro_new_game.ogv"}},"video-fallback-premium_main_background_loop.pck":{"bytes":474144,"type":"application/octet-stream","sha256":"38cebfd1df737dfba18004656b5ebd5835f991f3fe2e6b42a664d064381e1387","startup":false,"parts":[{"path":"payload/video-fallback-premium_main_background_loop.pck-00-090d3b3f4dffec61.gz","rawBytes":474144,"compressedBytes":470908,"sha256":"090d3b3f4dffec6147a310609a58683dd41111a2dd4f641c42c2dc8ae485f373"}],"videoFallback":{"id":"premium_main_background_loop","sample_resource":"res://game/media/video/premium_main_background_loop.ogv"}},"video-fallback-intro_new_game_en.pck":{"bytes":5174900,"type":"application/octet-stream","sha256":"dd306630722933db77da3d9623f7cce135ccd48aa264e86da24a9c40c41cd003","startup":false,"parts":[{"path":"payload/video-fallback-intro_new_game_en.pck-00-cd38be4beae51986.gz","rawBytes":5174900,"compressedBytes":5143263,"sha256":"cd38be4beae519867a4fb20767d2b71a4420c8d894188512d0f356937051f331"}],"videoFallback":{"id":"intro_new_game_en","sample_resource":"res://game/media/video/intro_new_game_en.ogv"}},"chapter-content.pck":{"bytes":939812092,"type":"application/octet-stream","sha256":"ae3b07b5a595ddc7797f0f9160d63b7e3103ae0e97188ac20696c3c179c33e1f","startup":false,"parts":[{"path":"payload/chapter-content.pck-00-92fd97eb2134de64.gz","rawBytes":16777216,"compressedBytes":2671436,"sha256":"92fd97eb2134de64dc3122435e86f8e4a925c7e4bef44439e8b12d07c269e6f0"},{"path":"payload/chapter-content.pck-01-886a00e4aa12c291.gz","rawBytes":16777216,"compressedBytes":2380397,"sha256":"886a00e4aa12c2910032c9421d7dab804fa36848091491df483550730acea182"},{"path":"payload/chapter-content.pck-02-b46ce557da591211.gz","rawBytes":16777216,"compressedBytes":1989477,"sha256":"b46ce557da591211f3af498ad453e3d20a095ea04bf158913d80acbaac340312"},{"path":"payload/chapter-content.pck-03-f55b0ddff23eacda.gz","rawBytes":16777216,"compressedBytes":1867506,"sha256":"f55b0ddff23eacda5e0e3ebc05c5a2337f5f403530f9f1f3b7185aafc795ffd5"},{"path":"payload/chapter-content.pck-04-e19d80889da6ea2a.gz","rawBytes":16777216,"compressedBytes":2044009,"sha256":"e19d80889da6ea2a26092b1278de7e550417fba02b1478f96a0d987f8daaa912"},{"path":"payload/chapter-content.pck-05-4df7f7fcb0ae7528.gz","rawBytes":16777216,"compressedBytes":1995417,"sha256":"4df7f7fcb0ae7528c24b5dc673e9fc89dc893ad350a75452779e5145bfc55e3a"},{"path":"payload/chapter-content.pck-06-c69a95ac799ae428.gz","rawBytes":16777216,"compressedBytes":1970149,"sha256":"c69a95ac799ae4288593549b435e87624d3aabae1fcdb57a4382fdd3b92efc82"},{"path":"payload/chapter-content.pck-07-259e853aa8bf15b0.gz","rawBytes":16777216,"compressedBytes":2029104,"sha256":"259e853aa8bf15b0da3ebd9b79b4ace8accfaf5fd82601d312df4f504ee6e57c"},{"path":"payload/chapter-content.pck-08-1099a44b9d43680d.gz","rawBytes":16777216,"compressedBytes":2036241,"sha256":"1099a44b9d43680da41b76e350ee05dc7b5fa78d13d7543ccc748d732e0b40a2"},{"path":"payload/chapter-content.pck-09-a449bb095ba99b1d.gz","rawBytes":16777216,"compressedBytes":1900465,"sha256":"a449bb095ba99b1deceef32ac9bf5d7553bedff0ca5d99f77ca805148d50435b"},{"path":"payload/chapter-content.pck-10-966e89002ddb2ae3.gz","rawBytes":16777216,"compressedBytes":2044684,"sha256":"966e89002ddb2ae3973cf396bb68cc0b1dce661a835a5074ae2bd253147b64f7"},{"path":"payload/chapter-content.pck-11-e74a65e83c752a39.gz","rawBytes":16777216,"compressedBytes":2003218,"sha256":"e74a65e83c752a39738c54dddcf6faba9f69bbcb876ea811abc2b17207130f1d"},{"path":"payload/chapter-content.pck-12-cc816b91e891f8c6.gz","rawBytes":16777216,"compressedBytes":1630471,"sha256":"cc816b91e891f8c615d19f16729de98c50d6bc1e2321236d23bf8206a841fa9f"},{"path":"payload/chapter-content.pck-13-0c1364fcb4d55c62.gz","rawBytes":16777216,"compressedBytes":1978017,"sha256":"0c1364fcb4d55c6289684a626c9b0a6f3fb7349daad4e08b1e481dc0fde0f901"},{"path":"payload/chapter-content.pck-14-a2893daf7f58c47e.gz","rawBytes":16777216,"compressedBytes":1722046,"sha256":"a2893daf7f58c47ed7cc2c996a4a348d69ddb3e37c5febe57486d718b076a9bc"},{"path":"payload/chapter-content.pck-15-826c5970dc67d1b7.gz","rawBytes":16777216,"compressedBytes":13926163,"sha256":"826c5970dc67d1b7f3a0358675ff2bedb9519e60cbe1867a16fdcee30bcd75d2"},{"path":"payload/chapter-content.pck-16-2a8995dfcfb0fca1.gz","rawBytes":16777216,"compressedBytes":16775789,"sha256":"2a8995dfcfb0fca1f9ba3dc064f1b6b6c8d4e40e147d7b7ef25933bcf3de6034"},{"path":"payload/chapter-content.pck-17-f248618416266c1c.gz","rawBytes":16777216,"compressedBytes":16777739,"sha256":"f248618416266c1c2954f5f04569ec0a54db88dce6f01baf84b64c8710bb47d5"},{"path":"payload/chapter-content.pck-18-7997e2eead9d778a.gz","rawBytes":16777216,"compressedBytes":16776202,"sha256":"7997e2eead9d778a93a5b42bbac118c471e0511e12ff4897483cd1c1c0400339"},{"path":"payload/chapter-content.pck-19-6abcafe5b8c9b08e.gz","rawBytes":16777216,"compressedBytes":16769446,"sha256":"6abcafe5b8c9b08e0a03a850cdcdac40ff4dd564bd46722931935407d5f0b54f"},{"path":"payload/chapter-content.pck-20-c3bcf13f37075958.gz","rawBytes":16777216,"compressedBytes":16775920,"sha256":"c3bcf13f370759586be8f22fe21614a2db4267c1708b974d015381221d5e947d"},{"path":"payload/chapter-content.pck-21-e8315223872d7e4f.gz","rawBytes":16777216,"compressedBytes":8031656,"sha256":"e8315223872d7e4f9caaebbb7799c5f98440f454addb2161fe0ed81a1bcc8205"},{"path":"payload/chapter-content.pck-22-f1199151c38b5f19.gz","rawBytes":16777216,"compressedBytes":967582,"sha256":"f1199151c38b5f1949c04da38f0b674f7fba7f00db1e61b0b670dc2ee168e331"},{"path":"payload/chapter-content.pck-23-bcc0537d7d89e951.gz","rawBytes":16777216,"compressedBytes":6413120,"sha256":"bcc0537d7d89e951225c0881001cdae4bbf42f5d865b67979e768498a829cb65"},{"path":"payload/chapter-content.pck-24-4bb2cccea12b0697.gz","rawBytes":16777216,"compressedBytes":16729878,"sha256":"4bb2cccea12b0697d81914a0a7cbcd47bf5784e258737ff64aff6ee9d4b0a696"},{"path":"payload/chapter-content.pck-25-9b9ba373fefd0b0f.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"9b9ba373fefd0b0f33d51fbff53b1dd801fc2f1cbf80c08db3d0501b547997e6"},{"path":"payload/chapter-content.pck-26-7d2c9a9f17177566.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"7d2c9a9f1717756675e6deaa21d8d605f1acaee320b91138547e64ad72aff90e"},{"path":"payload/chapter-content.pck-27-fcf61465652fcabc.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"fcf61465652fcabcb1acc7d380c60ba9ba525b67bacd6c204b539443d1f4798c"},{"path":"payload/chapter-content.pck-28-bca66592ae7f7517.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"bca66592ae7f751758452e32678fafb2d7751fe1d01366889b64dd57d20b27e9"},{"path":"payload/chapter-content.pck-29-b9d5fe692b3f1f89.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"b9d5fe692b3f1f895a434b1c0e34160a4a2830e541a9381ee1af924e6a3a39da"},{"path":"payload/chapter-content.pck-30-56282660d71807bb.gz","rawBytes":16777216,"compressedBytes":16769084,"sha256":"56282660d71807bb461a7266b7deac38b587cf5f07638787d2e4be13bc5da85b"},{"path":"payload/chapter-content.pck-31-18a04f100c318bf8.gz","rawBytes":16777216,"compressedBytes":16782306,"sha256":"18a04f100c318bf8ae50956f1479bedf5288c37d7e4b087d5b1a25a4118fde84"},{"path":"payload/chapter-content.pck-32-ad6233e2f4acf928.gz","rawBytes":16777216,"compressedBytes":16781671,"sha256":"ad6233e2f4acf928174ffc25a3c5d459b0970f2f3685e5993669f79a75a80f2c"},{"path":"payload/chapter-content.pck-33-f7256a50f8de2ff7.gz","rawBytes":16777216,"compressedBytes":16781250,"sha256":"f7256a50f8de2ff7a66b4f7c47152a7c717f451532936baae53a5b1415cf13b7"},{"path":"payload/chapter-content.pck-34-5c1361db85a175c4.gz","rawBytes":16777216,"compressedBytes":16704930,"sha256":"5c1361db85a175c46ae99a915d4f0d5944ecdc84db880466b0ece2d90b91db0f"},{"path":"payload/chapter-content.pck-35-eab57a5461062c6f.gz","rawBytes":16777216,"compressedBytes":16691790,"sha256":"eab57a5461062c6ff2106e8280e890c824c9c562d35053f37e929a40ba59e083"},{"path":"payload/chapter-content.pck-36-a636711041e5ee02.gz","rawBytes":16777216,"compressedBytes":16782345,"sha256":"a636711041e5ee02edadadb454c6c0b1b64fba237bd2d39a346df3616630b0c5"},{"path":"payload/chapter-content.pck-37-20e777e9222e7d9b.gz","rawBytes":16777216,"compressedBytes":16782337,"sha256":"20e777e9222e7d9b0b82476b1faa1a6aa3e35ad37251281f56183d81ca85e888"},{"path":"payload/chapter-content.pck-38-d4bee2b74f1d1468.gz","rawBytes":16777216,"compressedBytes":16782343,"sha256":"d4bee2b74f1d1468563d4842d886d80902d56db5f60917234499d8692f7c2ef2"},{"path":"payload/chapter-content.pck-39-eb41b4d7000636e1.gz","rawBytes":16777216,"compressedBytes":16782351,"sha256":"eb41b4d7000636e1ce473eedfb0ba16e1cc258be94fefb02c0dd85d4c36b1d54"},{"path":"payload/chapter-content.pck-40-07225464dd54ea0a.gz","rawBytes":16777216,"compressedBytes":16760842,"sha256":"07225464dd54ea0ad23576ff1936b0a0bed2154a15a6a8f5943f02bd449695f4"},{"path":"payload/chapter-content.pck-41-51e7db611d1cb422.gz","rawBytes":16777216,"compressedBytes":16781459,"sha256":"51e7db611d1cb422074fd45658ce23946821fdb39f60e2615d159e6934dc0680"},{"path":"payload/chapter-content.pck-42-bd4c047bde7ed12f.gz","rawBytes":16777216,"compressedBytes":16781953,"sha256":"bd4c047bde7ed12fed48d6a916b368bf5eb2e4c1c618442f9243f5396436d6bc"},{"path":"payload/chapter-content.pck-43-a8514d3e9a438de5.gz","rawBytes":16777216,"compressedBytes":16782189,"sha256":"a8514d3e9a438de5e736b81a59053e6a3d53b3508a20a77cf152036a35720032"},{"path":"payload/chapter-content.pck-44-a6c046576b2b14f4.gz","rawBytes":16777216,"compressedBytes":16782145,"sha256":"a6c046576b2b14f43e2e496fbd703a4742467014df8ca15ccec2b197655b7d13"},{"path":"payload/chapter-content.pck-45-6f0538a0dec629d6.gz","rawBytes":16777216,"compressedBytes":16782337,"sha256":"6f0538a0dec629d6c71892a607ff29752f70d007ce23b7b7527ab2ec3bb2c4b7"},{"path":"payload/chapter-content.pck-46-c84a7050be4f7dfc.gz","rawBytes":16777216,"compressedBytes":16782291,"sha256":"c84a7050be4f7dfc92161f8e2e8b6d9b3c28f536435be2cdda40042ef4d78b6b"},{"path":"payload/chapter-content.pck-47-b748fde5ed47a648.gz","rawBytes":16777216,"compressedBytes":16782320,"sha256":"b748fde5ed47a64804f98a740c580a1b65ebdd02e345acf3e601aba2c0269536"},{"path":"payload/chapter-content.pck-48-8aed21bb9c3c8208.gz","rawBytes":16777216,"compressedBytes":16782289,"sha256":"8aed21bb9c3c82080d0f29b7c8805f9b9049f94902a6041fa55c64aabe9790f2"},{"path":"payload/chapter-content.pck-49-a192ac949d2df85e.gz","rawBytes":16777216,"compressedBytes":16782310,"sha256":"a192ac949d2df85e604b9c2c82254bbd74e70527ea5ecbb169ab8beac0fc7198"},{"path":"payload/chapter-content.pck-50-dfc6fcc328c876a3.gz","rawBytes":16777216,"compressedBytes":16782287,"sha256":"dfc6fcc328c876a37ba16ce0a36751325f2a35d7ed399d32b9d0d53d43d1514c"},{"path":"payload/chapter-content.pck-51-39249ebdd56c4754.gz","rawBytes":16777216,"compressedBytes":16754432,"sha256":"39249ebdd56c47547bbbcf53cb8746fb2d2f89071d3b410ac4fc0bdfe97929eb"},{"path":"payload/chapter-content.pck-52-417542109fbaab4e.gz","rawBytes":16777216,"compressedBytes":16563492,"sha256":"417542109fbaab4e97f3b933c9e1b9bf093b44a49cfc6a57c7f01fe5084337df"},{"path":"payload/chapter-content.pck-53-644405149392cb91.gz","rawBytes":16777216,"compressedBytes":10079542,"sha256":"644405149392cb912719debca69367b2a5abef1ee3189ba71b2b17f0e94cd4c0"},{"path":"payload/chapter-content.pck-54-08881f06b6b33d8e.gz","rawBytes":16777216,"compressedBytes":1905829,"sha256":"08881f06b6b33d8e6cd09deeb5bc729159e49b600d026b79a3ae90d1c1078db3"},{"path":"payload/chapter-content.pck-55-4694de8b449e4e6d.gz","rawBytes":16777216,"compressedBytes":12987202,"sha256":"4694de8b449e4e6dd6b161527bb89892958cccb7f8d0335a982eed8a11c36d2f"},{"path":"payload/chapter-content.pck-56-f64fc8c249adde98.gz","rawBytes":287996,"compressedBytes":94274,"sha256":"f64fc8c249adde984fe43854a0b813abd7feda9149f07c86c231f86b36df003a"}],"chapter":{"sample_resources":["res://game/art/variants/refonte/neon_dragon/neon-dragon.png"],"stage":"bar"}},"chapter-street.pck":{"bytes":509920788,"type":"application/octet-stream","sha256":"7f63607088d05dccddc01867b126c7c0df30164c664a5503638015091db5ca2b","startup":false,"parts":[{"path":"payload/chapter-street.pck-00-d8c7192a4216771f.gz","rawBytes":16777216,"compressedBytes":16695781,"sha256":"d8c7192a4216771f86b98a5cb635dfccef87ec79dd50dd7e6c817e1801c8a3ed"},{"path":"payload/chapter-street.pck-01-8f9991e78fb756cd.gz","rawBytes":16777216,"compressedBytes":16663129,"sha256":"8f9991e78fb756cd15c282525585c5b970fee95780638393ea169b2842ebe59c"},{"path":"payload/chapter-street.pck-02-86eeb6471691ab73.gz","rawBytes":16777216,"compressedBytes":16470489,"sha256":"86eeb6471691ab731e6004918768e79110f588ea6276ca1bea3c3a8eb0707858"},{"path":"payload/chapter-street.pck-03-09e66b0c7b345f7f.gz","rawBytes":16777216,"compressedBytes":16734466,"sha256":"09e66b0c7b345f7fbf8afb11adb3387a00a256f4a92786ebfeae74ad015f52ad"},{"path":"payload/chapter-street.pck-04-7675f1af495d744f.gz","rawBytes":16777216,"compressedBytes":16688484,"sha256":"7675f1af495d744fc7abd2e771184727cc065a3a3127ed42f5cd875e077b6550"},{"path":"payload/chapter-street.pck-05-49e1e514ce7afc84.gz","rawBytes":16777216,"compressedBytes":16737899,"sha256":"49e1e514ce7afc84e6cec4b08b58c2146ff830e88a7d90cb0a78549b2509d320"},{"path":"payload/chapter-street.pck-06-70be71af6e4d0ce6.gz","rawBytes":16777216,"compressedBytes":16782238,"sha256":"70be71af6e4d0ce6047949a76e613bad494c3e91fe73c6fa414e3ed570c63f89"},{"path":"payload/chapter-street.pck-07-99f8735abc7ffc83.gz","rawBytes":16777216,"compressedBytes":16782225,"sha256":"99f8735abc7ffc83c894f2f827d65948e55538adad9a61a1b1e8e967b981ddc2"},{"path":"payload/chapter-street.pck-08-e1c3f1c3c19a4b90.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"e1c3f1c3c19a4b904f53fc011610fc747517b3cc43ba9df6fbd26e3083383820"},{"path":"payload/chapter-street.pck-09-b0f0e471014ea991.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"b0f0e471014ea99176832ab6da2af5a4b63e73988b8c15d09ac8d29078cdf9e6"},{"path":"payload/chapter-street.pck-10-c4f5b0eff1bc9a95.gz","rawBytes":16777216,"compressedBytes":16782220,"sha256":"c4f5b0eff1bc9a956e1e05fe797e03d63c16542d9a7da93cd09cbbddf26fe45b"},{"path":"payload/chapter-street.pck-11-d0cb240afa685c34.gz","rawBytes":16777216,"compressedBytes":16782253,"sha256":"d0cb240afa685c341d30193da26363cee62e6e7f772570482d045bacef2a5569"},{"path":"payload/chapter-street.pck-12-4ee2c4ab94eedc0c.gz","rawBytes":16777216,"compressedBytes":16782333,"sha256":"4ee2c4ab94eedc0c846ede28ab81edbea7381ffd04a2e0d612ad45649e475279"},{"path":"payload/chapter-street.pck-13-0387bb5d4111e50c.gz","rawBytes":16777216,"compressedBytes":16782240,"sha256":"0387bb5d4111e50c8db4ea85674c038a39e3511c8c6c9e365f6c8beedbbb85a9"},{"path":"payload/chapter-street.pck-14-c5f1a80c68c100c4.gz","rawBytes":16777216,"compressedBytes":16782263,"sha256":"c5f1a80c68c100c40b5a893de6b41ecd739f4e38f92dc707075fced50eb51c65"},{"path":"payload/chapter-street.pck-15-a77bfc401cbc79a2.gz","rawBytes":16777216,"compressedBytes":16781254,"sha256":"a77bfc401cbc79a2d004539ccb93de4fc2a7c814da1eae902158a178c2e6b872"},{"path":"payload/chapter-street.pck-16-d7b83ac4ea491afc.gz","rawBytes":16777216,"compressedBytes":16781896,"sha256":"d7b83ac4ea491afc77af216668b3403b0ee937d711633d4a64dafe5bb5a3375d"},{"path":"payload/chapter-street.pck-17-3cfbb9b9c4e58a3f.gz","rawBytes":16777216,"compressedBytes":16781761,"sha256":"3cfbb9b9c4e58a3f51c1a91a04bbd72e9c23bdb5b117aa95de85f8632e52495e"},{"path":"payload/chapter-street.pck-18-c65018aa85e856c1.gz","rawBytes":16777216,"compressedBytes":16481218,"sha256":"c65018aa85e856c14926e4e3d6a6c401642745a7df236a7019bcc45bf1b0d4bd"},{"path":"payload/chapter-street.pck-19-79091fe47aebab11.gz","rawBytes":16777216,"compressedBytes":16692687,"sha256":"79091fe47aebab113687df83e79b0ab8dad191c7fd2e7b37221eb98ac0794afc"},{"path":"payload/chapter-street.pck-20-cdcd8305c7a9f9dd.gz","rawBytes":16777216,"compressedBytes":16755475,"sha256":"cdcd8305c7a9f9dd8e688d36c27b6d9858188f5c092ed50e6732a5e516a5369c"},{"path":"payload/chapter-street.pck-21-d0459d5a4ac8f216.gz","rawBytes":16777216,"compressedBytes":16737063,"sha256":"d0459d5a4ac8f2168458174bdc08dc64cee1344d971ccabd5672db1f751178dc"},{"path":"payload/chapter-street.pck-22-ad78cd610343250c.gz","rawBytes":16777216,"compressedBytes":16746192,"sha256":"ad78cd610343250c6743d89a5cb9d9ce8cbf419b14e79d1a1b67845472007f24"},{"path":"payload/chapter-street.pck-23-42478126ed20264d.gz","rawBytes":16777216,"compressedBytes":12523497,"sha256":"42478126ed20264d47df881f692a686045c3fac6a3951790161d732290c927ee"},{"path":"payload/chapter-street.pck-24-53601c93f53f32c5.gz","rawBytes":16777216,"compressedBytes":2345700,"sha256":"53601c93f53f32c559376193adfe9ac25683621288b1393f65f43292d9445f4b"},{"path":"payload/chapter-street.pck-25-4ff3482e86110f57.gz","rawBytes":16777216,"compressedBytes":1999180,"sha256":"4ff3482e86110f57e558d6d157bf3d1854999a4356251541ceaca318c8babc1c"},{"path":"payload/chapter-street.pck-26-fa49c3330c4e3174.gz","rawBytes":16777216,"compressedBytes":2279248,"sha256":"fa49c3330c4e3174672b7a9b9a2766432b74086248aa0c11370bd1ebf3e68892"},{"path":"payload/chapter-street.pck-27-fd83b7740f9a616f.gz","rawBytes":16777216,"compressedBytes":15353992,"sha256":"fd83b7740f9a616fa998309ba72dd8cb23f540c9c300ede5d06bdbbef169ae92"},{"path":"payload/chapter-street.pck-28-7238ea6910cff314.gz","rawBytes":16777216,"compressedBytes":16738269,"sha256":"7238ea6910cff314c2f9e26726ddd7e5fa26d39210bde7d9e377d5d2337825de"},{"path":"payload/chapter-street.pck-29-f39f5f29a14cd812.gz","rawBytes":16777216,"compressedBytes":16742452,"sha256":"f39f5f29a14cd812021748c2454f58f4f9b67990b87ea1d8b276fdff7ed5a5b0"},{"path":"payload/chapter-street.pck-30-388aea39169315fa.gz","rawBytes":6604308,"compressedBytes":6551861,"sha256":"388aea39169315fabf9024f5c937eb2240a88b4845ea36c1014a5d155ab2674f"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_street/main_street_main_1_hd.webp"],"stage":"street"}},"chapter-alley.pck":{"bytes":318412616,"type":"application/octet-stream","sha256":"fbd34e42c31b531301f91dbbbc04ba1ad8bee98783b4ed7f7e82d753b7ef02d6","startup":false,"parts":[{"path":"payload/chapter-alley.pck-00-40d730ac7f370513.gz","rawBytes":16777216,"compressedBytes":16707470,"sha256":"40d730ac7f370513afb361e261be09967433c511c0eb1186c0148511bd7aaf0f"},{"path":"payload/chapter-alley.pck-01-cbe932509437ebc5.gz","rawBytes":16777216,"compressedBytes":16727186,"sha256":"cbe932509437ebc50b2e9bdf740232d2092f78bb9972ee197055ac3c3974142f"},{"path":"payload/chapter-alley.pck-02-5576dfe0dd2c3ab0.gz","rawBytes":16777216,"compressedBytes":16702286,"sha256":"5576dfe0dd2c3ab0a8dc272357aafd0508ef6859d72ad7efe13f0828d8e47f67"},{"path":"payload/chapter-alley.pck-03-d43a5a878bf01f85.gz","rawBytes":16777216,"compressedBytes":16729429,"sha256":"d43a5a878bf01f85cdaa88fae19d515f9c5f112edd961b3ee0214c70b256cd9d"},{"path":"payload/chapter-alley.pck-04-42b8cdd1ac979771.gz","rawBytes":16777216,"compressedBytes":16730344,"sha256":"42b8cdd1ac97977179a5a45a0a925cc2bb47cb434a01cf962c92597b69a24838"},{"path":"payload/chapter-alley.pck-05-3547f0e169060df3.gz","rawBytes":16777216,"compressedBytes":16717938,"sha256":"3547f0e169060df3ce6329d11aaba3b2cec80a1d7938ad81f91dd0d0d4788b34"},{"path":"payload/chapter-alley.pck-06-c5d3f101a7200396.gz","rawBytes":16777216,"compressedBytes":16727596,"sha256":"c5d3f101a720039616a7f3a9ef53ac14ebdd2287457d02d23aa6d83f627671a0"},{"path":"payload/chapter-alley.pck-07-11a3df30313700d0.gz","rawBytes":16777216,"compressedBytes":16720669,"sha256":"11a3df30313700d0ef2e8df1a2b8ecf00090d5f790881a5b2dfcf6ced41bd615"},{"path":"payload/chapter-alley.pck-08-6b0ccc5961ccbb87.gz","rawBytes":16777216,"compressedBytes":16717285,"sha256":"6b0ccc5961ccbb872bf9871b4db7028727d30f7fa190fa62e38cb5c0211777fd"},{"path":"payload/chapter-alley.pck-09-4f4bf776f879b5a3.gz","rawBytes":16777216,"compressedBytes":16699440,"sha256":"4f4bf776f879b5a353c814aec1ca917893c920eec693fb915ff5ed5ef9c24185"},{"path":"payload/chapter-alley.pck-10-2baa8feb6c3e2134.gz","rawBytes":16777216,"compressedBytes":16587359,"sha256":"2baa8feb6c3e213476c88cb5b1592b09f0cd948e526b901e35fb24ab72996c11"},{"path":"payload/chapter-alley.pck-11-e7ac8f0f8a65113c.gz","rawBytes":16777216,"compressedBytes":16731199,"sha256":"e7ac8f0f8a65113c304a210b5934f17438253ff99c47fc6c344ced9fb17e7c01"},{"path":"payload/chapter-alley.pck-12-903720bbbb573b32.gz","rawBytes":16777216,"compressedBytes":16708928,"sha256":"903720bbbb573b32b8d3d70071353ee9dcbdc1a2d28da78157f2a8a59aca82ea"},{"path":"payload/chapter-alley.pck-13-a0057e7a8dc832ec.gz","rawBytes":16777216,"compressedBytes":16716033,"sha256":"a0057e7a8dc832ec547f9e00dccc43d8e646982970ca6291ca7d262728cae0fd"},{"path":"payload/chapter-alley.pck-14-515cf8d299ec14d9.gz","rawBytes":16777216,"compressedBytes":16721155,"sha256":"515cf8d299ec14d948e9310dbf97cdd295450498375a87f97df43a184f78a344"},{"path":"payload/chapter-alley.pck-15-33347c2392b55c96.gz","rawBytes":16777216,"compressedBytes":16718363,"sha256":"33347c2392b55c96d4fd49820ca0d718b3fa0fe14df6dea2ffc1b9f98451a160"},{"path":"payload/chapter-alley.pck-16-c07bd0e1c85f8572.gz","rawBytes":16777216,"compressedBytes":16729260,"sha256":"c07bd0e1c85f8572ec995d88e5d09216a0e435a7f736607554f4b8f348ed4a99"},{"path":"payload/chapter-alley.pck-17-16559761c653318c.gz","rawBytes":16777216,"compressedBytes":16715261,"sha256":"16559761c653318cff05029ef42560664b4640a859d2d4ce25ed736399d9f1a3"},{"path":"payload/chapter-alley.pck-18-d0580bd759d6ba8b.gz","rawBytes":16422728,"compressedBytes":16367736,"sha256":"d0580bd759d6ba8b294d158eebf0c3f2f8561e289c886fe949d9b8190fdaf1c7"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_alley/alley.main_hd.webp"],"stage":"alley"}},"chapter-roboshack.pck":{"bytes":166992988,"type":"application/octet-stream","sha256":"430ea8277ebaa37d33d5698a387dcc969e8e6b93ab610a0f1d4f54fead306858","startup":false,"parts":[{"path":"payload/chapter-roboshack.pck-00-ef104837bf7bed0c.gz","rawBytes":16777216,"compressedBytes":16695471,"sha256":"ef104837bf7bed0c04872e6322f23948695460593acb9feb5242e21f1840d18b"},{"path":"payload/chapter-roboshack.pck-01-906ff132b53556cf.gz","rawBytes":16777216,"compressedBytes":16717913,"sha256":"906ff132b53556cff9c89c22934d671bc46df20cd6ab89ce9b8eccfb6597bef3"},{"path":"payload/chapter-roboshack.pck-02-1dcb0e5af553dfe6.gz","rawBytes":16777216,"compressedBytes":16730880,"sha256":"1dcb0e5af553dfe664159fb8a4b92233fd82240f6578e452eda5daf2bc77171d"},{"path":"payload/chapter-roboshack.pck-03-d803d92227429d09.gz","rawBytes":16777216,"compressedBytes":16718714,"sha256":"d803d92227429d094d08688926287091d5dbf91641624a59166aa1c94c700bb4"},{"path":"payload/chapter-roboshack.pck-04-1698da54e936d162.gz","rawBytes":16777216,"compressedBytes":16645629,"sha256":"1698da54e936d162ff88d50f51748cf516b50ee6c35a62c31dbe9188cd8586f3"},{"path":"payload/chapter-roboshack.pck-05-f00b0e894eea0c3d.gz","rawBytes":16777216,"compressedBytes":16680348,"sha256":"f00b0e894eea0c3d542fec857136f4f691da312eddeedc7bd27600660a3ddd2b"},{"path":"payload/chapter-roboshack.pck-06-5cc0d0d864802e0c.gz","rawBytes":16777216,"compressedBytes":16782354,"sha256":"5cc0d0d864802e0c2bfb367f7d45f22b0c7a860bd9743329846c4d482be770ab"},{"path":"payload/chapter-roboshack.pck-07-4a4be124b4552635.gz","rawBytes":16777216,"compressedBytes":16725911,"sha256":"4a4be124b45526350ca1a8b54472cd2c29eb9e8f8d25bef40565635da3e91973"},{"path":"payload/chapter-roboshack.pck-08-e9cccd99d7d2b430.gz","rawBytes":16777216,"compressedBytes":16693037,"sha256":"e9cccd99d7d2b4305360c00e17de729445b3db96753ef8ad2f1cf43d6e14fbc2"},{"path":"payload/chapter-roboshack.pck-09-471ff4547948a89d.gz","rawBytes":15998044,"compressedBytes":15924664,"sha256":"471ff4547948a89d10fac65a3aa19bbeaaa6b794734296921543feb342cf9579"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_roboshack/roboshack_main_hd.webp"],"stage":"roboshack"}},"chapter-sperm_bank.pck":{"bytes":6391980,"type":"application/octet-stream","sha256":"0b64df41e1921e8d76cb925fe272386ed1923db924f12d41c21f8cd5c970c2a5","startup":false,"parts":[{"path":"payload/chapter-sperm_bank.pck-00-c1bc525449be6e28.gz","rawBytes":6391980,"compressedBytes":6251206,"sha256":"c1bc525449be6e283929b029648ff63485ff3c81eb724548a5e6c05dc3181da8"}],"chapter":{"sample_resources":["res://game/art/variants/scenes/main_sperm_bank/sperm_bank_main_hd.webp"],"stage":"sperm_bank"}},"chapter-staff_room.pck":{"bytes":33401240,"type":"application/octet-stream","sha256":"5cded2cdc10be32f83b8fe507b6099429d192f3724ddf350af73ec6c035ad560","startup":false,"parts":[{"path":"payload/chapter-staff_room.pck-00-b77bfe5068bb301d.gz","rawBytes":16777216,"compressedBytes":6224166,"sha256":"b77bfe5068bb301d6e45ca198dc621b8723c3be87a6303ef758313e52384a7dc"},{"path":"payload/chapter-staff_room.pck-01-e6db9e02c95947a2.gz","rawBytes":16624024,"compressedBytes":2197822,"sha256":"e6db9e02c95947a2d5c0786d32ae60c43633001379ab5b93f5d17f1963a8a167"}],"chapter":{"sample_resources":["res://game/art/sprites/props/ch01/staff_room/conveyor.png"],"stage":"staff_room"}}});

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
