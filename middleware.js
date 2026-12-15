// Auth0 login gate. Fire and Drone each have their own session cookie, their own
// login (prompt=login, so an Auth0 session for one never silently unlocks the other)
// and their own Auth0 role. Reports and report data are only served to the session
// for the ecosystem the report belongs to.

export const config = {
  matcher: ['/', '/fire', '/fire/:path*', '/drone', '/drone/:path*', '/adhesive', '/adhesive/:path*', '/profoods', '/profoods/:path*', '/automation', '/automation/:path*', '/healthcare-pharma', '/healthcare-pharma/:path*', '/healthcare&pharma', '/healthcare&pharma/:path*', '/healthcare', '/healthcare/:path*', '/shared/:path*', '/api/:path*', '/auth/:path*', '/index.html'],
};

const IDS = {
  fire: ['e2a99a3adac424f51fb451cb','cdb24908006e191707534c7f','bd7262e62190633902e02c38','2544055fbd528df35d4fd537','7ed02b9c3154b9985d176d4b','f4accecdba832ef9e94d6f6f','5c5554e08fd56ca5e0f53fcb','4363fea5254c96601438c964','7401cc97dcaac538fceabbd8','880ff6af70d7225cb4cdefd2','2fe8bf8f72cf0896dbd27931','fbbe54c36994bdd98559b60a','838ac4df67fd28a3b0220497','8d4e25ca9f72f33ae2d34118','83085f668d9ad8def2b3ff0b','275958c68bf24c853e97526a','9b8793de7b99cfb4b0ddb754','bcb4a53a9ed56b700e042546','cee58afdbf7a274842fb92d8','8c5c4c2b50eb5478d7215fdf','f198d984ab817383192497da','dfe0dca378538c941a579b39','2c7282c554e431ba271018ab','e129c07b28ea36e763fd1a38','a180cc086a444afb48bc552e','17410ddd30de45f0a31fdab8','7410559951d9fc2cd38ec5ce','63be66c6a73530ffdf737bd6','269e327068ad045b72f3e89f','d1d54383cdbceed4f98e4655','6ab734759041a0a01bbdb311'],
  drone: ['794643a37c1b8b8941e1fe20','caa29fde63afe414f3e02797','1005dac62aa4a5908103614c','0045a0e8008d3035b54fc2d7','71f14906d069058a1b674cb2','089808417bab32e3babd59e6','5216a5d851768ebd0b6f0b49','bf67d756b95acbff667557b6','f76f5bf292564532d3d7b7bd','70794012835421e92a77d65b','0011de38a3eac1cedbf6734d','fa2ab84532d5245e3e9a35c2','161c420ca349a076f7c9818a','dfa781d2493b6f7127239915','5f49d5b5a8503699e994f8ef','f016a05eb1fc88198a547e68','39d287dbfbba2f1f876cf208','cd695bdb740a552359a401a0','15b04c703a468a93f33083bd','05e97971de692dabc534ea37','aee48e8ac7f8d723ce6000b9','3d27e979b3b291a868fad634','8240120e5ba386d44a564691','361d2434245d6d31a89c9b1b','255b49318d003f2180fb3b52','f27540157319f4b0ca368471','02d7219c369037c106e08582','aa98673701ccd68ec0f0b16a','8c3584d9c260d0c196092946','09df29b8201c5c48ac56d166','887ac2c49d03c9fc8bbc5613','85125963c67d3d424bed8c4e','8012a01314a05c377fdca506','6949ac5ae81304e76a8caeb4'],
  adhesive: ['8b4e5f59cabe714abd99d68c','ba407a365504698f156412c6','7afecb8d120e26e25fc34ead','759ad4e2bb3e5b9d7a4cee7e','43fa2b91bf5d813c94408eab','93b38e34cf66dcb632e5f220','b2e100b3cf0f5e96c6387434','5dcff82f96b1daefc935b242','c0677265b4d58257e358ab0c','6f68c23990944a044bd9b471','db2267703c8783df43d42f05','eb578e5c03c0ed97eb107db5','fa164fbf0016aca7917a001b','9ee20d87e49bc746626f4300','f48a07f4f4bfd03ff641e795','0f68cc1980d35afbc27d35ea','388ecb5a89553ff9ae334ddf','e6f143edaaeb30d0e5bf5a57','39b41ffaa81bc21cd7187684','4bc49711c2d336db20e4176a','29b95cda0f6811170c579b76','063d295864d2ad82beacca25','7c4c628204a203bb38ff8c5e','534755827c04aab72f1ece1e','d67b6c4bd265fa13e1976780','297c83878d0649382fcea690','15a6201bbbcbefb8fd8d6746','182781e84c93868e734dcdce','115c18383a50f279f0edbb05','0febe55cd8ac152e21950788','c95eb94e31e61d327cd1d652','07df906b842e5713e726baad','18e435533344a54b51f33b73','4c4ed84d333261ba68731377','c41d2b8d1e678c1d94b2e171','ac53bcdf2ea6b0d7a3118399','8eae7eaeea5303a5e1852664','cf4729f3f9def5521675724c','37107f0a7e7916734cf3eab5','0bebddec095878d894929b62','8c38d5af73fa7aea1d1e8b0f','8c103d9c69fcbf6523fb5058','e424ef9efc17e31fa0d06184','814cb825b62371f1e15c177f','27adc867927747b4a038c2db','8fbeb0d0257eb2b522fbf859','e7bf0fcf5e99a7fb38e32dff','cd664ab795136ffb167488da','586b2743b4fd4ba76d88118b','b97a3cd0cd7ed068746b0d16','b1552ce23b8c8ad3d48b3ce8','313edc6f97387015b0ea3bc0','3ed9ff8cb16f270e6995dba6','27ce5b9fc19491cc02ff59ed','b8b02ee003803f706e6a27b4','fb4a9ee0ef9245d1b6a47767','23875f8d1d0845ec97fc5d89','d9ab5fbfb9ff246bdcd4063c','784d4cf7102ef6efbef1694e','805f1e24149391c8ef03f6a7','8d0fc809398d64540f348f65','44a42ec435c44fec29152270','55443d9927cb2c39e6f02375','cd34212e8598df2fc69c39ce','c2a5f265c6b0d95b4646e783','57e1bb8ccca2e2be7d010ca3','98ae655969f6f761bf01ea9e','97a149a6ece91daa5b23f2e6','f868d58d4ca635ac49859dfd','0c635563b82966e2bd19e1b7','87b9662e956f8a14d2a20896','d93122da07aa1739e27ec1c1','3134d5c4b7a3a62bfe3e14fe','1cc6f76be9ef594a5d6aa34d','442317b96d47011cbe5edf93','571a9051aa43b5b66ff01f10','d3903fbae10f1b6d5711bde4','feadf1f7193f5a3dac038898','9979380877438956a55335ce','ef46dfaad91ec6f3ecebc2f8','81c3ab406b6bb07fafd089e6','4afe7bfe8504fc8c2600b7eb','b6ad295222c435c199dc390f','6573662eb60869589ed59fef','e9c288d00b790d1b69490220','09aef5bc8de1680689daaeef','10a0c520d44000f445209ab6','f9b2863385b111d496ea6417','3009b15a592eeaf47e0ebea0','70060a1d64856c9eb7aa461d','33a40ba7c60c2850c862a122','85ac342b280f505a94019d75','c8787023f4e4671f0e5882aa','a150eb93f457629ff29d5612','6f130be73c0d25b8e5eb073c','dca23d5642df582bc9c3e0d5','1fde57fe80b375a5ad2596c9','ded9ba6f32dd330525c711b8','0bce639855b26b5be9f21ce3','0721fabf446056e129ba25dc','fbb7b34293d40e6ea7508096','efb4796b37472df94a490ece','297ef0c875e1c64f6942f073','a1138992f48ba133dd220151','a574ef8b16158c4cb970f44f','3f440c9d2bde465630b3b73e','f0b7af6d87b0350f884a153b','0073f0dae8bd26b919368922','1d15af1bed67b2b91eb97db2','36d7ed514fdcac9ff39f26f2','e5a131b174a6c2633b883122','ca79b5846b97ccd58afd14e8','67518cf12210d7810f67bfe8','12f8652a89b17cb2c76de541','c8d702580afe27c3f8bf8b6c','e6a44ad52c5992df793cb789','8265e66fb652005aa7d8e58d','e04352501b45613b32bb144f','08ffe0f85fda0af7cac34e8e','10e6414ad27d704abfee079d'],
  profoods: ['eebf31eb6fe641aa0d98f789','13a73848dc204fa3606115fe','807deee582a31066d721b773','9122591526cf6bea3cc2a7e2','d9c6e1004e4eb89fd4806b00','dc7944384dddcf7a07d7b9b5','ad567a60b2db0fab812ed947','dc1b2d672a6e78ca01b7ea13','16e96783b255ee7be8a9c08d','642ef256615eeda0a789fcc5','77a6405d46d2c3681ba6aa47','4bbe8fdfa1a71f2727c4c4e0','586d86c472044aebbabbade3','e3db9426060153ef9eb05ae4','fe8bc9c54b12f8478d15d48e','e3fe43101c7a83793618741e','7431fd71612dc4f008667755','66da747d4f9330f77c314a32','f444becf45293b83a81eb0a6','95c6c429e2df0451ed78bb1c','1be9afa8f274405cd0768839','cec23397c184c1aed5ff72cf','ed1e796758fa682f159c2db6','6a7ae3d27576336cf8409f5a','b2922458101ca3b98610b85a','7cb382bd3e61bcddb7a20617','17a6ebcc9e2ee70cf6109be0','d950af9beeb69324eaee5c7b','c188e47a71427c1e2fdb75db','712256e62da16e8f7de4c368','65273a137c50d34fafebd594','8d225864c01c5aa460ee8491','87b01840ebcd7fe8920548e7','8371174f5a73f6bed8a1f2ee','c0c44b6d886747a44c4d0e60','94e218f6757a8f274aec2bf7','19f5ad73f336548e0afb60a6','26b18a14467fd676e95a70fb','eedea3795a93938e551696cb','187b3493a068b923d858b0fb','98da3279c3ead13eb54379c1','74b6fba34b4a743fe1444484','50c122539d9cdd54effb82dd','62364f4b895a12aa1f124972','361687a9c359c03a88b4d989','dbeb47044be4b8aaa9960569','f80999e647d84d6e5a1f5548','6905cfa849ef7693a4e51884','6ad37844a5b393bba73ad545','15b52ba428d90731217590ed','c66a2f8e1c72d6af3ac2da54','dcefe89cf219c15546333c0e','48b59ef721c9a974a83d11ed','3c8ec56784e6db10e9b9096c','828c92a58900e2a61425aece','28991f5b8255b222ce96359c','c7bddc0b11900415f2b1f474','82069639f14bdb4f18794a76','744fc55b3e7170603115592b','5049bb6be3fbc865a743741a','d0b5e6b4305ce1109d2609cc','edbd7bbd5f0a130cee8c6e3f','09d2a5db5b1fd131cfb38c24','698e2bfadeb00f15bcbf1ee0','79b1e00c4d666c85912dc536','864cb53f085350e6780d8c6d','652a717d2a5c6bca4f0f800e','39bcaa5b1d8b496dbbeb1a9d','f52522c9f970998cfb567a39','f3dd5dc52fa4d1301c3b942d','e39c0b439f049c2ddc2d15aa','8bdd4015d6a2086ca4bd1e1d','c7305220d590641f476ecd27','950a09f51d70868017784560','9554f8879d2068189aeecd7e'],
  automation: ['f33e22a5393266c39e7a3dad','cc61fbef7c4b8ecb0141c17e','170938c40ec8d79a53b4ebc1','931f9e571d7186f8585c1bcd','636ade8d5c1af307fed620fa','96695a78eb77799b42dac5e3','59dc144ec882b8b119cefca6','2317032008da953cdd949d6a','9a461c762febc5fff6ba0dcb','5538c6150f18a3e1535548d7','4eeebaf164835651fb05a211','d655ccdc9ada98c51654d240','5ab341356d1416ad11ef3410','d8037861fd13795ed389fa32','f4cea48c0f8a5d46aef318c0','786038b60fdd920503ef213d','97b72675eb2ba4b2e2e68157','7bba355d949300dcc410acc4','cf76683edf70fc95c58ab808','e2d3f32c67569d24cf80f9b7','b933ee2ded771e1683d652cc','73bc98a0a1d485a60ff706ee','e0e2cf5935a83bd7bc2e0d05','0f39e38bbb1dc858f5e706d9','56324a0cf08bb7a088a3723c','50f96d698a5bbe0a5e0657bf','461ce52d743fcc3df409c631','2ab4df34b3f814840c177296','97c241215b9686a8ee746870','05f1cf602dc26e166fbaa4ed','21829f920803434efdc60d02','cf518aff246005cafa3ae749','75e24059c45d1e2d88c280ba','132d8403090ddf62ba74c3b7','f6d0c4367d25d4d94cc8d68f','e786ced0de080320a4724d26','cd3d09ba83c9a69a2c7fe15e','dab0d87a13326ddb65820245','a89d815da8a217733e1872b0','cfa73347dec608507f9e03e8','11fb8954d9001b96b45b0e6e','58d86e77644de6553420d702','9fb3ea33f2c50bcbaadcbdbc','e85205672eb50d566cf15dfe','10c179b9072ad63e799a5a83','8b83923f1f07c014831aa136','7ad1433868131bd48580c3fb','d33f4e88b06cb81496d50d0a','954f471ef4f1d66de73ed76a','7e75a6ed2ef9a91816b15123','40200ef1180dbe95f8129fa7','3e338b74017f617d0086a1cc','68f8c885f5f266d69dba5a8f','a1b2376e28440c86b3144699','769b697fb47025c8284f7ec1','c622ec4663824fdd393f79bb','58bba893331a20319d30a01c','d719e1d9c26dcaa6f7efe8d5','769434614df9f5c616c14fba','706022447ded89102f9c8290','48cdb9687fb606477919234a','d3765bab419278a137c73abd','4ed779d841c26e81b6b80450','b618fe12841905da9a75f371','e52d4bba01a5811e9920237a','7b56b96f78ab742784ed7dba','eb430912944eb88d170c389a','5cb714e34795bc195482c383','9d4bea386bb3286388e6ee16','38da101d390b7ad4e5ffef17','9225f0234b0c85491ce99acb','5aef6e2e5fbb1b263b4351f6','f2988087f8872c1c671bf48f','9807fef0036bc352c074b74e','0233855f01db64a4f81e2cb3','69de6344b185ad2b6c1ed693','62072bb949799dca0ffcb9dc','c8f799fad9ccf01b912e5c6e','91d235ba10f3f703ab8a10bb','16de95e5624a0a12fdc46ea8','d467695c14eca14882638f20','ea09b52642d81a5ed7bd5a5b','a00eadd1ed7cb0979d77d3f2','f966d697c7ef2f8c0da6bf64','0a8f8a5a2cf2167b7105a10c','4075b5ac78a6173b57311443','1f2b4958edd53a09f2cd15dc','1a172f48e65d0374065a7f37','278ac0feaf547171de3162c7','712ad117d6f1b97eceec585f','70ee485f1810dd16a0c76112','bc262593ec3ffb1bf2f3e55c','3f6302192d654c5ecf163828','f42238372d1562f39edbf5f5','96ffa9160e58a991ba38507f','cdfb3396d0ec5d320fdad655','24b8b1240fda866d7369982f','68b2c864a2ccb44c3122efd1','a7a64a23c3bdd9649dc72a2f','8c8ed99a65c686eed8b25ae5','7417ddab3472fd7560e2febd','45711f5ff6b5597abe2ae0d2','fc5f145b0d48d2c27e6ab660','d469c9375d324fe4d2fa6e87','23426e46ca6fe16e208b307f','0415e09beddca52c9caad304','57bc4e2dec6bec311192e15e','bef1fb03fb3f683dd996c93b','1feffdbd96e588a8555586ab','672dd8e74fda1cf3773ef095','6641d0be46e28441e286f2bd','8b5a9e60ba3b7849527d606e','e839000f5b93657e2f6c91fb','36072a7cb1b84aea587bf3d2','f3e650e1e3f173a927801480','cf615398701029d57d94d0cf','8dc0b24635d157e4ffb4eb13','d6abf22684c7e3469191a7b0','ada2aa679ed4e747df7ec1c7','a395a827e96034a5a43b8e8e','e6b4347768477df4e3add368','f1c1c16fad3cae5dc6fa86bb','e8b1aa27695b47811a5b8cdd','3f3a8006b6bb3e66b936dd1c','95691640c96f6be03c2ad20a','1be743ffec3b92eff290afa1','f4f1f4bc95cf7b8dbf1c8aa3','89173f8adaa9a3905f4d6438','f6ef81a82760bd8614524262','16e410c65fcd8a5352d79c7a','1026e78bf37500dc627bff24','dab7701bbda3a636eeee4de2','0dbff08a33b6c6739dd8b753','5fe979637773b9f5735534df','9da1beeb5b546d4ade90dc13','2c93e00c28dc61ec4fe725e5','89a0a549a088952aa73f246e','44c588e18de193a17aa37245','0aa255ff0f9b9fcfb7b66bb6','c53717ac7f4cd6bee6ea73e2','bf72cfe29cd5410e7db97518','4cd2861b6d6de92b84f9004e','eb543aacf19bc2b9892865ff','0353d15b323047f72f8c9f42','70ab5afdeb1a178485145987','2f862830b916a99fc9609dc9','0aa705e3def5aaba7c854b7b','e647a7bb8582f8cae9cd51aa','b2f66b76340982d5b3fe197e','62597dc9fa2b05c52c57751e','d132d4f6af144754d6ebaa78','10541879a184e9cfb9d5587c','259959db1199a9e697862ffd','ddf51bc2f8cae941632c90dc','c10d60cc43375ee18d2c5043','ca6e1945a00199b573d7789c','3e93bc4ae8d184838f16d4e6','ebf0a7d5a7d30610a360b4cc','b8e11091d86f2d88b8ed1ed3','29b149b815faa7ad14c5c9c3','79b9ba4d5c79c9c5a9eb0a87','2e621c9e76f49029f95aae1d','d556bab06f6e572a64169fde','b0281edd1ddac532e707739e','c19e12f26a68b6d3a62c75d4','2e8b6319a4fd7a4222ffacef','09304ddb9ae1b067f8e72a2d','f4982db699f71fe338b848d7','1551df3632a9ee794d4e52af','5f52e360282967f958f8ed1c','6d1329b6b63c1b409ce930e2','9c1659522ed336903529570a','afc3bbcd26a86f085bfd3b01','fd40a2461acf056b0dd12d22','494779a5d2d062c302227604','2bbe84a850278b72820b2bc0','01195271483592bb0877ec0b','28472ed53403ddacf2ee10e5','25fdef4811ac9659407fe4c2','d9420891a80d247dcaa76019','b6575da1d3c61e8d769c8d7c','13cd0c29e5062878928fb790','a91afa1491e7110c54caed84','e65d1ca66b66a017739a28b9','910ad05e1625ff2423b4bb3f','6fc3b75ff660d30c37613e95','0a17ba771e76f8077fe37194','49ee16ee6f751b15408b934f','f3cd9c5577eabb6dfff61b1b','1169d5fa1f5f16fd56513723','62ba6472a5e66687715c73d4','d3af372a28b0c67495a51186','9ce2c2044a32113c3296ee47','14d0d54c683a12978b369670','219a350113300cb0929f5f6a','5b6c16938a6bde769135b805','7fc83ec8d6f48a0259320e55','ee79092cff66b94548e57d31','448682f667d97f63d37b4cc7','2a9635e95a2ca998c2b4a478','5c87776852299d71594b375e','1a2eddb90e24ed3d2204af18','71aaad64907283fa7122d431','5953116406c4af80cb1a9ee6','4fb808370785924a6c976994','a21137721bbddd10972bef84','0a08a452e1ddec33489e3289','05ded62d922d720a24a558c0','a533f0b4c25ab8951b2f6ea6','aab318231017dea2b20e5ade','52229b9718ffea615f1be62e','7b784f8061023c1cbe24c100','1907bd6e3f7c04c9a68f48e8','43f96ac124cb95242807ecd5','6c4d9b147e42104ac55499d4','df8e7fd04b567d6bebd35ffb','5a58757f1373aee8ddd30462','8cd9eebd2a0b6074966579a6','a0cb0f00facdbc1cf22ef904','5cfb6f688802ea806c51169e','b656014d4c7bb15a1075b6ff','3bd4d81c33cac80ed3fbfc8b','c4e8fc33ef6cd4d62340a997','99a58e48e7536f809b9da62f','a10ebed3d1f88069505976ed','edf13d4db6730d8961995992','fa9f63bdb2a9447b130daba4','d01c2dfea1e84898b80dbe49','0355ce5daba40ade8c51f567','d4c67d4fb0b4ee281742bfcd','f11497ff391cf99437a6b4b7','ec338793d70ff1ec873e7652','39e80b36c4cc6e5d07788f07','16e9e5e47d608996c9c5d82a','725e4b3405dafbe637a8370d','4bce022bfac16c1ae2b12aac','6a26b0c4ce5cec9c73e8f003','6c65aafdbb63de2162cf528a','9bce8d2f9b91056c4a85137d','76f145580142d29cf833adc3','868653f405b19558c5ec35a1','bfbd93b5e1d53995f50476a9','56c87271eba58ff70b40605d','af65290cf53c58ec6d4c938f','0d1678a22f9ba4a22d857537','ec3200270667c29819328cc5','419995a07b41652960433594','de96b6e964f916cf736c0499','b25d0e7a72d96863620539b0','d7eaa6c171402d92b8068837','9418c0306f78706dc02ddab6','5928a63fe04c78502650af15','ef82d7509556e510c89493c7','863a898d0d11bd859f0b33b9','9e07729469f630ece214b7b1','f431b445316a7ed10a2846e2','bf0ba893933f5634d6d8d98d','e75bd29bea3bcf155ad624f2','ab11283eb5516fe58e84aa41','7e03e1afb0b6f108ff668dac','2a7a523b0edb2bec9fd21458','c75dc365f5b7f9f61b69bb5b','e90f8e360ff678cbd89514bc','149a82c7ce3a4b2f2d2d0dee','a96a6337d650f02d97984ad1','5178c7903ccda955fa91ea00','f6aa38eb506205d6a06c5eb6','2c7965cc3c797c5eb4be637a','e0f49dbe4430f417aa7baf98','51ec56a18f487b8aee969705','6c4821fb8fd85373e998500a','d7a30f11af7604ce7b14e517','657541eca9c52c2ed37855e1','7a001d4d0b18cd6b97f9b13b','1ad974c4f0a9203bfff3b9ee','b169c02c835495706281360b','feb294d781a27b0a37898798','4f0f6fb79d01ebaf96b3d6d4','adfacb061df544c484955c0d','def1ccca07fdfd4b124dbcea','0eff2900997f0bb5bdf28937','a1b1a80402f451786fe4cb6f','b593588b01ac66839532c512','f8a094e52458879322c591bf','a7ba49677130cee9c5dfecfc','b4477141a0c8aa1b2e8f5ff3','751572f699dafc9a096cc72d','f85d023986acb85afd3104bc','5f4cde3846e5dcfbaf1afcb8','e27833733786e51a243f0b90','656d096f673692dee0d423a7','d7ed5ad7189de7567582fbf7','913741b0de9fee7638ef6da7','69e3113a4d087ecd254e3b7c','596754ca7a09c0e4caefc78c','0d5fb3b040447ee236304c7e','a219ca24aa9f0f540471bc0b','cdfe9e0f6a23b89020892cb4','74a45eee44e71aa276d196c8','6b8bb36655215fa2080fefa0'],
  'healthcare-pharma': ['f4183597065de2cfc3ffbb27','87c76824a84890965c62f6cc','fb32da2f138343a0f83e78a0','4dd25db603ff7823d3af267a','937bfd3b2876b96ab31fa317','76a1fe4d5e1bb54a2ac9b6aa','8961b4b6c52df61767601c36','11e1d51a684cae578f9703d3','eaef586af3b10a5b11f8fc08','c4fc8b7b377a85863cfd7281','74ef395687e428def8671983','d4658055b64abd10350c8f02','b7378769f604d15f8955e306','e3cf0c239897cc7bcfa98a30','070547f419349099e85df15f','6fc5697f42b891bd861777ed','89ef29234d231f4b5a60c19d','01ac4f7bb0ba2b08620e71f3','1ab61b54802a644bccbc2c64','52ae48e7ecd1e6f56b42921e','8543b8f1218948cd42601588','2a623a2ad6df3dfe1beffb91','b43ff99c10b7109b8d427253','685e55cc85fb9e62f7f01f57','5b6f82a6ecfadc6316a253dd','b1eb913eddb859aa9e90f3f0','f7a3a6d5bb16502f582bdc5f','a4946205d42d265061a94f49','ec67f79a5377c5d16bccd132','1c097f64c8c3f7352a164fc3','43f0c597324fe08c22271b3d','44c8434326efa5e5e228e4da','73b0af550b938f214fe3d0ea','364f6158fb5235458276faab','289e349d9d0eaf59d182f7a2','42e36f0e403a4a62aebc203f','01a961a7bcd7bdeef7afcf04','33da74c91ea14101ec54dd79','6ff25281507e8b7b0551c117','e3acf9d947624ebc86e5c4b6','b0a1d8abae29df55127b6374','86b43bd2042088286b0dd06e','f818a4986044cf2c776c14f3','2121393e3b28e176e1ca7165','d73e5afa1fa597efc45bf372','d81851ea723f7e797683165c','f25bdff207e807152ac1cf13','ea6a73832c5e1e40670b5062','6d9a8a9f5a912ee1bfc32da2','ebbadb91f7f6f30054ec6a02','b6118aca4a04b13f343b4969','dc61d70579de65dd5e5fe6b1','d780f28b044626a878f0dcd1','a71fe8c4d2a955725a9f6489','61d777ac8ccb4d79b94baa0b','1a5b98ab5bc2518f6d0bb0f1','63a51dec991bacba938da0bb','c827667d51c2d0c04b3a8e73','1306686c3e801eb2c76f9b2b','0b9de52849d3570846bd27ac','9976e93eb73241b85a02149a','3599b23d9e04f03e7238b75a','89fcc8d207f3543eea5dde85','d35d9678b6bcac72ef5fcf06','ad63296894cfef33b5328383','14e304d5e6767e5047df2b50','3618c40db5e792fbe8eecbc5','3cba29cc3f96f8b8cce317a3','be3f5ac9e3db4e55cebd9d2d','d0a6bfbd0936433066996ebc','056e43886ad640063be3dd09','74557bd6fb2e5a295991903f','ff918327f30b7c3427f00ed5','fe34dbef2f593a873e4c68d8','bcec8f229af1c120f2b5ef5f','b1d648534b3cb295d287dbbf','eefc0e063d0ca7811e7025a0','463bee658305c49706caa4b1','3e0b0c2cfb3706c1f5b39508','0f22103d2161153dc9770b11','d99cc5166baadcbe6f9953eb','8cd46746a972100250d6b140','a2659693d8f35ca56a12012b','859461e87ae9e0b1a11304c1','88bcae0b0a117aeac160d042','5398324cc9f4432b6a229c7d','f750bdef81e41612fe542223','062bb1c0d4ed5f047dc73e7d','29c3b2f8026bd629a608e1ca','1a83a1dc0042bb391f762794','f211eb535bd78f915039d114','80b6fcab1bb6b7f5d0770032','c0f5800b7c83fa113eac1a46','2140c72ce9c7a46b13b5f440','1d11d3c96914faa9271e7c10','509181576fd155ac5003e864','e097aee571bdcc62bbaed3d6','4eb775ff05adadb583fef1c0','e19a56df01cd572d938268d4','47998ca6489d06aa9569c45a','3f3cc2f4901be28c3f9abc7e','64019dc185a9fbfdda8dc699','c6ce7e44104ca6339a2689a8','28964f3bfd5779d1fb82c7be','5d5f351051eab97717927089','af65b80b811fbd107838406b','4004a0e187f7feb823019db1','12898f9800476db169e126a0','1ced652a0215d572e0cd668a','49d57b8f9d5b39b6cb2c0278','f5f68c52ca10d6e00337860f','ad4d0f76c27b4f0c8b18f5de','8ea8279ed3ce6dbc31225187','aabd306adb7f6db5c6ef5a49','de6dab32e0d2749455ac0a30','f574f8850eab4c55227bfdd5','c55580a631c2da7db475c453','3bf08cd160ff1f9f7098425f','7216eb975fdcab87fc3c66f1','aa21d6aaf0750f17d6fd93b7','88e893838ef8bb8301e3e942','21a372d8a92a08a124ab3694','03f7a7499aa29965a4dc10e5','ecebd8148728270bb7b6ae3e','58e6d1af7f08baa33f22c35c','89ad72a44e21ccedd96a033f','9a7d17f38825ea403d8df7a1','6186d1353ef2489681ec6224','7e4a51f1874509913c53f267','2bd2e5f50be6f96220175da3','5c9f1a379769751d8bf6b021','113c0e904ad388b8245ff8a5','c4e2661a366f47276324e4ee','865002cec351fee7efb043af','edebf3cb7cca801513308af9','5d98572a3700a71139395588','c5ca2b7e5d71b09944550167','8d11e08e7190dbefb9276e8a','f1206a73720d1d26f3038e10','04a6f2eda76ee4c888f3b224','3f7e13853ca046f4545564d6','032d4d379a1f50df0a5e359f','c9481c9e290fc79628a4e1e7','d4057975e1e5f115cec2e9d6','735856660e799fbbbb1fc843','65c0c21c1f280fce026b1507','f4d74282b22c07fc6f04d8e8','8438fe0423ad744cb244d372','01db72074a45e7ea1666af8f','6681522988a3f71d0b7da8db','7c3a3910a67ac2a3ceb24357','da44d2fdcd8588fcecb3dd59','58dd841083f4da5e5670ed1c','70d6ce59a5ec7242fa2034a2','d14f136e5bea9bae4caf3a0a','cb4e1c2ed2a46535a9902400','31f30ce672b544547b9b89f7','6c5dd15da08a2978463954b5','23c30be5baaae78b26e24ec7','5c154a3469d5af19bbf60cf8','0dbb78deb0b07a69878c6630','4bdccf22e51bd3fd15c31e6f','6d6e0546195914d99e32a1b3','062ef208ab1844894bce44f1','3248e57266660671c99d39b9','c89a4314de6cf8f54b46dc36','549a4d9f52aaf98ca158781a','e4e2fd500b7bd5dbb11af779','40bfcdddde7431abcaf42a5f','90f4fe9f26d0b7ea95e816d3','0fae77e25f9a80cc81c2ea55','789eb1cf737d5d1b2b985248','85226b23aec6858673c92744','a3ab6c0e8afa61d8049be16e','811a64d588a0e239c69e36bc','d0d5e45f420a93f349f9cf8b','09170d7f5cd2ce81e20ee802','edf2647c5cbff327c4d181b0','81c959afc2d8b3a390a187d3','9961c8e5fe7c0997451f6c14','89c0fa9b5ea9c0ef0fa8c720','941a4ecfd8746f2df568dfda','b88a72614715cbd7e56ba358','2cdc836aaa6fc6d3badaef5d','b7c092c2a5c8dec57e293d93','60f080855daea4b5f0e8d4dc','b9eeb8c1aade7e99aa7b3511','a45c4e6d7b99afe8bc956e98','e816bba1e2fae2205065087b','c34180bd2a73974d2a2f1c1c','c1ed29a50eb86dec525bbcdd','6836c0be3cdfd77dcb1a0ead','5cb2c33d3ca682ca576c7b15','8a53f22e1c30569a5fd98e61','70e3a4f638ba2da3bc67472e','fa793a3b5123bafe64e55c2e','c7f5bd4bd586f8930bd9b1bc','5b97daef96cbe9af86fea5c3','dd9d73eb7c9bdd0a827b7c1b','a9f6101669f1ffb8d62d26c3','ff89ad5c84f76a05b3610d15','1002dc22b85418cc934812b3','f35a77a03f131a46677fb2e5','abe05ee5f29fe2ed2b188d5d','baa43e9f1361f89367664d1e','081cb984a5f7cd983e7e2bda','4b1eb938f4fb2a1e8874e3dd','cbd74aaccaac7ff8a3d17001','231e521a70e8177c179857d1','c2e5ad7981fdae32c8cc249a','4321744c0c2e2528c6d84bca','417e8b7592106efff360e9a1','ee8e2572478beefefe811728','45179958c3f44178e842c734','c097fe3e0ab43cd1540881ab','02485f164187896ee9920fde','b065fbc3159aa40668e290da','fd4132763e51dd3df2bf3d5f','1d03749af1172bdc3158405b','f30b0d16ceed84fba73ffd5e','3644685dce42a49727524d5a','f916296884414e0f4ee2220e','9ad6d89d5bb59bcab3426475','d5dcf210f17f733c4a13fbfe','efa1c1bfc8cbbc34298011e7','21996761f077a7d772e3a9a6','fa8a8af6ecf618dc3e75e835','40d0ae496976de326a201a97','00314dc4cdbd9dde5ce42f4c','970a558205b75c5bf90491d0','411e296bc7b32717296bf6ba','93ef3169b8f84860f63224c4','99bb1ccfd25a6612bae24f8a','1ebd9cc8dba59a05c4d6c79c','ba69bd26067ca569d6cac6a9','5324a2cda37003ef3dbda223','a98d5a06ddfde828396065f7','6dbc442d3dedfa1dd24d2e04','be76abb55c868771bafaee62','9ed54fa0932de4699c0865b9','45a19a2856bbabd57436f857','3c4723db4bd6054f93695c74','a19e1b37cd828e4d1121d008','bc88e3346de0026cc2f7b2c2','470cf0595f9d80dbf747da21','ef780b6480a2c94af790d1be','87e586b87e7b546e966e86dc','1d1c4d7ec0eaefbd167f0809','94bbc55cdf0ef8fe9f418caf','3fdc7ad08b635831d05f53e0','145de3464d7ced0bbabaacb7','4522a513b6aa17491957a26b','fdf92a2458b605f36739dfb3','5474db23467c65af4d023042','7d1d9a5a7365793cd1a31917','af84254092fe857aa55d9523','a90c3c29a6de8fcb207406a2','a56ef5b6073d3d5d0693d6a6','4c9c72fb2023170c62bc85f2','931a6fd14be1112eb98f8b70','caf8130f5b04c3963df18c1a','d16f6cba35f5193fb4c339b6','22a80708322b3148704a4a17','1f82c65e0d9a706f90df00c5','e165c10ca26a3771f1bd5314','6dbae1625ec81e6b17e98d21','ff233913af50dbdb11e8a9c7','f9dbe42551be1fac72dbe5df','65784a27131d92f13feec240','e051523a02bc0a7a2982e51f','2817b57ca18cf312a5766a90','42d4f24cba6f564182fd3439','cc7aff3204e314bce584a371','08b807a1221d8f8248de1453','23051139ab54241ce8c198d3','73150b37a88c65257d91c7cf','9fdc583cb162226f13dacd68','52658b127738828c3a39372a','c53c00860a09b3189e47fa48','5eca734a2808364f0c450b98','8f52810955916022779b7553','99ab23e543c02e777c857ee2','bd23f27ce31592dde5b2252d','1010bb2be0fa5968b74850fe','53971f3ff67d4389baa6dc88','775eec580365c60ab7c566b6','6a056bb95229adf9e9157bd3','8864e1082da755336ba22400','1eb0c9a9bcf2dfae60f9f22b','7754c50a308d1982b378c4b9','dba25db9874a4cf114469667','8f975847358d69a9a0a66ebb','94ee2a85230012101d1584db','5bbb2998ad698c04457d8552','faab2ca6e52c5fbf7a60fabc','4589442e953322697516f1bb','213d57fb62199c7b15022f9b','937a49e9d58885c8da791f19','cf6b5acbee20249ce95ae987','4ac888d3157f548be6f41950','fa97ad88ff6ae83ebcb81b55','fb31f33050db4a6c3fa560de','fe912a3e64ad2e40f9ef2fe6','ce00992d7c59b4d14c7fa8d5','125fb6432cc7e60d721be9fa','887419c873f2e01750c099fc','7a56d0b9cb184dc6389555d2','7d154d581b7f2693eafb1c41','d82ab5769db829eadfaa0157','44968a15f6a8f02bcd3a27a0','0bc8677d8495b165bc567c00','af98e10d39306c0d3c7d4c43','5e429bfff8d8a7b25e96a92b','d109042059c90f448194ad3e','acfeb97471006dfef805cc62','5870b504508dac3b26104778','5c90157662e718dc2591e24e','7197ce2c05e33a945addb741','ddc2cba07558edf6db3cde06','71ede8ff3fca0b5d7b063cda','1fd2e5c8ed58ffdcdec7d5db','1c67fb19a69e8d6d11a1ac35','30b3f7bf19a3d5663e50a177','401bbba1bd7e9abe7ab72935','9197423247b20f6e0bfa4d35','62ad22da0571c4c3686cec4d','549452bb8edb0af24240fb1b','ab224c234a26d9d795936db8','0db2558e01bc14c82f8eba07','1d87423225242bc4eab45388','46e20503ac7525828d5b6f39','e47a191f45c450fae7cc0368','00ddcb15c8d0a5ea4dcf4936','fe2b2303050f111e09f22e4e','8fdf47ead7d5d9aed0494802','119b363a9907fa1ee77c7a93','9eca17c5ce1399e86b56640f','164c7ebc8ce01ad3fd238a09','b9a29750cc242defcb464b11','b32f0ea6f26426296454bd56','e28fb60f8b091f7d0121ba5e','7fe3494d966a47fd510e9f34','31ce69f723b865519d8c4be1','90c02c227ed57d5db0796f44','aa7b0a2f40e11c23d92c43d5','70f5c8fab109b23dcf81667e','d4e23a0e4a82281fc089e8ba','6a1d34c2d8b03d86992f72bd','7a921b52e0bd10972f85ddaa','5e0fb337827236218e74087d','061e3747fb212376af7b9296','6ef91ddbb8a4b8a7c1510a8e','f61ad2fca58ed9a83de20881','37aace3f73adc75fc723fef1','e7698d106d7002908a8aabbf','c2f3252dc12bb2822991c69e','ac38da4155128f125d235a32','a786e84e0c7ca4ff95b089f7','0b01ccab25509f85c36f3952','f1b295eebc619e9f090ba709','6e49bf1db28a76e718fac41d','844f1be9000da9542b6b87c3','d37924548a3e473c924525be','eba0395dcb8f96069dd4b835','9f6eeb02810303404bc99a1a','06232b20ca7f3f13b5e6ecd4','d9ad948b9913a58d37df37b6','664b8bcb50ac0888d8928a1b','523d48063ff12df0ade94566','ddfc8e25a8a3eae7fa748466','2f7f20092c0b0d7a697c8181','c817f475f9a3b6969f4622fd','edb9c93a8b4ffe783c40064c','5ccc101f57294bcedc6bb340','8b90aac2cc2a867ac0d17e91','e75bc96b9d5c02617ae45e6d','209df51be69d75a5cbb41cc5','00e6ed2c6b7e4f08b72e3114','7c999df6827a64e0ce6bc9ce','ba6c97e93473370ce5c02286','2aad2dab2a4f3964a19c0fac','ff1fecabb140f51e2832b75d','024a219ae0a88dde504d942b','0bce15f6a760f4b94ab41efd','97544691a6b7db48fe73497d','c524bf2313512ef628be7c66','05ab1130b0f42646c45d333e','8a42e87f1313fc0e18e5a3dd','e291e097b4075a00d0b6b8c8','43ee3159a58af858d6609ff6','2958f1a621f64fa1d3f16dc6','b8a2f977d169727311020bf2','732d5391430e0798ccc24b80','59503fd910f7af8233cf5602','1f6a6722caafaaed34ba1235','544eb648a8e3aedb790a556d','352c7b53892d6699f707ca29','5aeeb43000e391440ddabf30','e0988e512c81d4465152706d','d7c190d30dd504bd44e34fd6','c83cd0c89ee172f9560e42bc','87838e590fbd02174b6d718e','7d34d2e62d52af46948d4c46','81a52abe991fc8bfeb6594c2','a42a825190a0db4a5de41d39','d62e0e5cbf1dff9080faf7d4','f8af7b8f790de79d346227ce','6e9f050006495b086641e58b','284b66092c69a016fbd58593','ab03f2811712e9639647eba5','ee9bb219bedc6e3f8195acd1','9cf19f9abfad985cbc6c0309','67e3986e99bd03c04ff7a2b4','8c3ef0ff671e392d7ebe8672','eddbd702e62092d3bcbf07d3','ca0449a4ca81907e47b87999','2fe655dce0cf86a20b960ac6','12abd8cc348b0a768af5a5e0','1f59b25e3617bdd15ae1c8e1','dd98ef2aa56a4246ba3e4d04','26b7d82390428a3e3348cec4','61640c17dad1c7a4b1150082','b3eecf5ee320bbec1d32350f','4f71e3ec6775829e27ec9ce3','2ff6a183542b2deb59485418','9cd1328cc8833ddbe32894fd','1cb444cd3cd4aebb140f4c1e','7781f0b5dc28de0f143b4ba3','146acb207265ecc7b3fb4cf4','0275ec34e4f5c5a4b38f6cfd','8983c9060135362544c72b89','f9dcd3e5c6d8914ec9c4ac91','695012c14c46e36f27b4ee22','b09f7083e9837bc19c167dc1','3e495b9e0407afd017c79991','a2faa44949b8bcdbf5a4bc62','1143b70af54f9753341978c5','6edfeba6c499bfde7ee4cef5','135558dfb2013ad7d3f633ed','523feafa9088ff738dee307f','1009616e37d168dcb7172f26','32061ad453f78cf5215b84cd','df958be2bf19e4288c043cd2','4edd2ffa2fcd738827d69b34','45201e51fd0d1c14ac6da963','a0d37add5d924eaef968ce95','21c9148b02d6b997d9432482','1efea26c8ea04e71fd65da83','7d0113dd9b5623ba7cde9965','2b25f9a72b4162a8e2dd7cb8','2c7c90c9e048ef10f7090d91','e8c543f9558e4449d6f6dc06','bc8319aa041a7c4cbbcc4f8f','7956c9078cd732dfbe36bf38','7609e60bb71cef5ce399e9e8','c54f60fb6dfe6724294527f4','c029dc1e7fdb6a77e9d3504d','9a92a2d54eeef1aee281c091','f8a13b7bfb0228d71701e9b3','c660426682cc41f1b5c64ffe','35ac1381b0195b46990b4720','8043f6dcf753fe11dfd67ad2','8a5f6bbe3e7e03522dc150b0','c08d5c9a811186774e9be732','b858e81b614e27c2fe5b9e20','1f5a782299b1a5f28ffa1e90','b1291e5ee5c83bb6cddff35f','4c235774beebbbb31a60cccf','20916052493374b44e180c52','cd5eec85110789a69e6f76ee','22a0586507acb5f197a1cff2','699c9270071b4c8da3563b81','4a69cd54995c8426fd536913','025b6c196f52a6996eafc5b8','fa8c17340410a97c80edf621','fd3fe9a66c74ee0964cc73fc'],
};
const ECOS = ['fire', 'drone', 'adhesive', 'profoods', 'healthcare-pharma', 'automation'];
// The healthcare path was asked for with an ampersand; that spelling redirects
// to the canonical one rather than living alongside it.
const ALIAS = { 'healthcare&pharma': 'healthcare-pharma', 'healthcare': 'healthcare-pharma' };
// Any one of an ecosystem's role names grants access, so a role can be renamed
// in Auth0 without locking everyone out mid-flight.
const ROLE = {
  fire: ['fire-access'],
  drone: ['drone-access'],
  adhesive: ['adhesive-access'],
  profoods: ['pro_food', 'profoods-access'],
  'healthcare-pharma': ['healthcare_pharma', 'healthcare-access', 'pharma_healthcare'],
  automation: ['automation-access', 'industrial_automation'],
};
const ROLES_CLAIM = 'https://coherentinsightvault.com/roles';
const SESSION_HOURS = 8;

const ecoOfId = id => ECOS.find(e => IDS[e].includes(id));
const idOfSlug = slug => (slug.match(/--([0-9a-f]{24})$/) || [])[1];

// ---------- helpers ----------
const next = () => new Response(null, { headers: { 'x-middleware-next': '1' } });
const redirect = (url, cookies = []) => {
  const h = new Headers({ Location: url, 'Cache-Control': 'no-store' });
  cookies.forEach(c => h.append('Set-Cookie', c));
  return new Response(null, { status: 302, headers: h });
};
const page = (status, title, msg, cookies = []) => {
  const h = new Headers({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  cookies.forEach(c => h.append('Set-Cookie', c));
  return new Response(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<body style="font-family:Inter,system-ui,sans-serif;background:#f4f7fb;display:grid;place-items:center;min-height:100vh;margin:0">
<div style="background:#fff;border:1px solid #e3e9f1;border-radius:16px;padding:40px;max-width:440px;text-align:center">
<img src="/logo.png" alt="Coherent Market Insights" style="height:40px;margin-bottom:24px"><h2 style="margin:0 0 10px;color:#0f1f33">${title}</h2>
<p style="color:#5b6b7f;line-height:1.6">${msg}</p><a href="/" style="color:#1f6fb2;font-weight:600">Back to home</a></div></body>`, { status, headers: h });
};
const cookie = (name, value, maxAge) =>
  `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
const getCookie = (req, name) => {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
};

const enc = new TextEncoder();
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64urlJson = obj => b64url(enc.encode(JSON.stringify(obj)));
const fromB64url = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));

async function hmac(data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(process.env.SESSION_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}
async function seal(obj) {
  const body = b64urlJson(obj);
  return `${body}.${await hmac(body)}`;
}
async function unseal(token) {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig || sig !== await hmac(body)) return null;
  try {
    const data = fromB64url(body);
    return data.exp > Date.now() ? data : null;
  } catch { return null; }
}
const session = (req, eco) => unseal(getCookie(req, `cv_${eco}`));

const loginUrl = (eco, returnTo) => `/auth/login?eco=${eco}&returnTo=${encodeURIComponent(returnTo)}`;

// ---------- auth routes ----------
async function handleAuth(req, url) {
  const { AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET } = process.env;
  const callback = `${url.origin}/auth/callback`;

  if (url.pathname === '/auth/login') {
    const eco = url.searchParams.get('eco');
    if (!ECOS.includes(eco)) return redirect('/');
    let returnTo = url.searchParams.get('returnTo') || `/${eco}`;
    if (!returnTo.startsWith(`/${eco}`)) returnTo = `/${eco}`;
    const state = b64url(crypto.getRandomValues(new Uint8Array(24)));
    const auth = new URL(`https://${AUTH0_DOMAIN}/authorize`);
    auth.search = new URLSearchParams({
      response_type: 'code', client_id: AUTH0_CLIENT_ID, redirect_uri: callback,
      scope: 'openid profile email', state, prompt: 'login',
    });
    const tx = await seal({ state, eco, returnTo, exp: Date.now() + 10 * 60e3 });
    return redirect(auth.toString(), [cookie('cv_tx', tx, 600)]);
  }

  if (url.pathname === '/auth/callback') {
    const tx = await unseal(getCookie(req, 'cv_tx'));
    const clearTx = cookie('cv_tx', '', 0);
    if (url.searchParams.get('error')) {
      return page(401, 'Login failed', url.searchParams.get('error_description') || 'Please try again.', [clearTx]);
    }
    if (!tx || tx.state !== url.searchParams.get('state')) {
      return page(400, 'Login expired', 'Your login session expired. Please open the report again to sign in.', [clearTx]);
    }
    const res = await fetch(`https://${AUTH0_DOMAIN}/oauth/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code', client_id: AUTH0_CLIENT_ID, client_secret: AUTH0_CLIENT_SECRET,
        code: url.searchParams.get('code') || '', redirect_uri: callback,
      }),
    });
    if (!res.ok) return page(401, 'Login failed', 'Could not complete sign in. Please try again.', [clearTx]);
    // The ID token comes straight from Auth0 over TLS in exchange for our client secret, so its claims are trusted.
    const { id_token } = await res.json();
    const claims = fromB64url(id_token.split('.')[1]);
    const roles = claims[ROLES_CLAIM] || [];
    if (!ROLE[tx.eco].some(r => roles.includes(r))) {
      const name = { fire: 'Security & Safety', drone: 'Drone', adhesive: 'Advanced Materials, Adhesives, Bonding, Thermal Management, and Industrial Solutions', profoods: 'Food & Beverage', 'healthcare-pharma': 'Healthcare & Pharma', automation: 'Industrial Automation' }[tx.eco];
      return page(403, 'No access', `Your account (${claims.email || claims.sub}) does not have access to the ${name} Ecosystem reports. Please contact Coherent Market Insights for access.`, [clearTx]);
    }
    const sess = await seal({ sub: claims.sub, email: claims.email, eco: tx.eco, exp: Date.now() + SESSION_HOURS * 3600e3 });
    // Only one Set-Cookie here: some edge proxies merge several into one header and the
    // browser would then keep just the first. The login cookie expires on its own (10 min).
    return redirect(tx.returnTo, [cookie(`cv_${tx.eco}`, sess, SESSION_HOURS * 3600)]);
  }

  if (url.pathname === '/auth/logout') {
    const eco = url.searchParams.get('eco');
    const clear = ECOS.includes(eco) ? [cookie(`cv_${eco}`, '', 0)] : ECOS.map(e => cookie(`cv_${e}`, '', 0));
    const out = new URL(`https://${AUTH0_DOMAIN}/v2/logout`);
    out.search = new URLSearchParams({ client_id: AUTH0_CLIENT_ID, returnTo: url.origin });
    return redirect(out.toString(), clear);
  }

  return redirect('/');
}

// ---------- contact lookup (SalesQL) ----------
// The report tables call this for cells that are gated in the preview. The API key
// stays server-side and only logged-in users can spend credits.
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const domainOf = v => {
  if (!v) return '';
  const s = String(v).trim().toLowerCase();
  if (s.includes('@')) return s.split('@').pop();
  return s.replace(/^https?:\/\//, '').replace(/^www\./, '').split(/[/?#\s]/)[0];
};

async function handleEnrich(req) {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const person = String(body.person || '').trim();
  const company = String(body.company || '').trim();
  const domain = domainOf(body.domain);
  const linkedin = String(body.linkedin || '').trim();

  const q = new URLSearchParams();
  if (/linkedin\.com\/(in|sales)\//i.test(linkedin)) q.set('linkedin_url', linkedin);
  else if (person && domain) { q.set('full_name', person); q.set('organization_domain', domain); }
  else if (person && company) { q.set('full_name', person); q.set('organization_name', company); }
  // SalesQL can only look up a named person; without one there is nobody to find.
  else return json({ found: false });

  const res = await fetch(`https://api-public.salesql.com/v1/persons/enrich?${q}`, {
    headers: { Authorization: `Bearer ${process.env.SALESQL_API_KEY}` },
  });
  if (res.status === 404) return json({ found: false });
  if (!res.ok) return json({ error: 'Lookup unavailable' }, 502);

  const p = await res.json();
  const emails = (p.emails || []).filter(e => e.email && !/invalid/i.test(e.status || ''));
  const email = (emails.find(e => /work/i.test(e.type || '')) || emails[0] || {}).email || '';
  const phone = ((p.phones || []).find(x => x.phone) || {}).phone || '';
  return json({
    found: !!(email || phone || p.linkedin_url),
    name: p.full_name || '',
    title: p.title || '',
    email,
    phone,
    linkedin: p.linkedin_url || '',
  });
}

// ---------- gate ----------
export default async function middleware(req) {
  const url = new URL(req.url);
  const parts = url.pathname.split('/').filter(Boolean);

  if (parts[0] === 'auth') return handleAuth(req, url);

  // Old public links: send them to their ecosystem path so they go through the gate.
  if (parts[0] === 'shared') {
    const eco = ecoOfId(idOfSlug(parts[1] || ''));
    return eco ? redirect(`/${eco}/${parts[1]}`) : page(404, 'Not found', 'This report does not exist.');
  }

  // /healthcare&pharma and /healthcare both land on the canonical path. The
  // ampersand reaches us raw from a browser but encoded from some clients.
  const alias = ALIAS[decodeURIComponent(parts[0] || '')];
  if (alias) return redirect('/' + [alias, ...parts.slice(1)].join('/'));
  if (ECOS.includes(parts[0])) {
    const eco = parts[0];
    // A report path must belong to this ecosystem (no opening drone reports under /fire/...).
    if (parts[1] && ecoOfId(idOfSlug(parts[1])) !== eco) return page(404, 'Not found', 'This report does not exist.');
    // Every market list is browsable without a login; opening a report still needs one.
    if (!parts[1]) return next();
    return (await session(req, eco)) ? next() : redirect(loginUrl(eco, url.pathname));
  }

  if (parts[0] === 'api') {
    if (parts[1] === 'enrich') {
      for (const e of ECOS) if (await session(req, e)) return handleEnrich(req);
      return json({ error: 'Unauthorized' }, 401);
    }
    // Report data: only for the session of the report's own ecosystem.
    if (parts[1] === 'dashboards') {
      const eco = ecoOfId(parts[2]);
      if (eco && await session(req, eco)) return next();
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }
    for (const e of ECOS) if (await session(req, e)) return next();
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  return next();
}
