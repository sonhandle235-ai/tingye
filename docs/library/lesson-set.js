/* Original short scenes. Each has five practice lines and one reading question. */
(function(root){
const text=`
#01 兔子的野餐篮|先看是谁、在哪里，再用 be 动词描述。最后找找兔子的食物。|1,4
I [am/is/are] at the park with my sister.|我和姐姐在公园里。
Our picnic basket [is/are/am] under a tree.|我们的野餐篮在一棵树下。
Two pears [are/is/am] in the basket.|篮子里有两个梨。
[Is/Are/Am] that a rabbit by the bag?|包旁边是只兔子吗？
Yes! It has a [carrot/camera/cap] in its mouth.|是的！它嘴里叼着一根胡萝卜。
?What is the rabbit carrying? [A carrot./A pear./A basket.]|兔子正叼着什么？|最后一句说兔子嘴里叼着 a carrot。两个梨还在篮子里。
#02 小船找港口|跟着纸船观察近处和远处。想一想最终引导小船靠岸的是什么。|2,5
[This/These/Those] little boat in my hand has a blue sail.|我手里这只小船有一面蓝帆。
I put [it/they/he] on the pond.|我把它放到池塘里。
[Those/That/This] stones on the far bank look like a harbour.|对岸那些石头像个港口。
My friends wave. [They/He/It] want the boat to turn.|朋友们挥手。他们希望船转弯。
A [breeze/blanket/bridge] pushes the boat towards the stones.|一阵微风把小船推向石头。
?What helps the boat reach the stones? [The wind./A bird./A rope.]|什么帮小船到达了石头边？|breeze 是微风，故事里正是它把小船推向石头。
#03 帐篷外的眼睛|用 a 或 an 引出新事物，留意猫头鹰出现之前的声音。|6,3
We put up [a/an/two] tent in the woods.|我们在树林里搭了一顶帐篷。
I hear [a/an/three] soft sound outside.|我听到外面有轻微的声音。
Two round eyes shine in [an/a/two] old tree.|一棵老树上有两只圆眼睛在发亮。
It [isn't/aren't/am not] our cat. She's at home.|那不是我们的小猫。她在家呢。
It's [an/a/two] owl with white wings.|那是一只长着白翅膀的猫头鹰。
?Where is the cat? [At home./In the tree./In the tent.]|猫在哪里？|小猫在家，树上那双眼睛属于猫头鹰。
#04 彩笔小店|数数文具，留意名词复数。根据对话算算最后还剩多少支画笔。|7,8
We open a tiny [shop/ship/shoe] in class.|我们在班里开了一家小店。
There are six [brushes/brushs/brush] on my desk.|我桌上有六支画笔。
Jin brings two empty [boxes/boxs/box].|小金带来两个空盒子。
I put four brushes in [his/he/him] boxes.|我把四支画笔放进他的盒子。
The rest stay on [my/mine/me] desk.|剩下的留在我的桌上。
?How many brushes stay on the desk? [Two./Four./Six.]|桌上还剩几支画笔？|桌上原有六支，装进盒子四支，6 − 4 = 2。
#05 轮滑场的手套|用名字加撇号标明主人，已经提到的物品可用 mine 等词代替。|9,10
Three pairs of gloves lie on the [bench/beach/bell].|长椅上放着三副手套。
The red gloves are [mine/my/me].|红手套是我的。
The blue pair is [Ruby's/Rubys/Rubys'].|蓝色那副是露比的。
Ned points to the green gloves. Are those [yours/your/you]?|内德指着绿手套。那是你的吗？
No, they're [his/he/him]. I can see Ned's name.|不，是他的。我看得到内德的名字。
?Which gloves belong to Ruby? [The blue ones./The green ones./The red ones.]|哪副手套是露比的？|蓝色那副属于 Ruby。绿色手套上写的是 Ned 的名字。
#06 寄给奶奶的明信片|看清动作由谁发出、又指向谁。留意奶奶的回信里有什么。|11,2
My brother and I draw a [whale/wheel/wall] on a card.|我和哥哥在卡片上画了一头鲸。
We send [it/them/us] to Grandma.|我们把它寄给奶奶。
[She/Her/Hers] lives near the sea.|她住在海边。
Grandma sends [us/we/ours] a photo of a real whale.|奶奶寄给我们一张真鲸的照片。
I show the photo to [him/he/his] after school.|放学后我把照片拿给哥哥看。
?What does Grandma send back? [A photo./A toy whale./A drawing.]|奶奶寄回了什么？|寄出去的是画，奶奶回寄的是一张真鲸的照片。
#07 图书馆的暗号|按照位置线索找东西。区别在里面和在表面。|12,13
A yellow note is [on/through/to] the front cover of my book.|我的书封面上贴着一张黄色便条。
It says, “Look [under/over/inside] the big clock.”|上面写着“看看大钟下面”。
A small box sits [between/under/behind] two bookends.|两个书挡之间放着一只小盒子。
There is a silver key [in/on/above] the box.|盒子里面有一把银钥匙。
The key opens a drawer [behind/over/between] the desk.|钥匙能打开书桌后面的一个抽屉。
?Where is the silver key at first? [In a box./On a clock./Inside a book.]|银钥匙最初放在哪里？|先在书挡之间找到盒子，再在盒子里面找到钥匙。
#08 课桌里的小博物馆|用 there be 介绍展品，用 have 或 has 说明谁拥有它。|14,15
Our class [has/have/having] a tiny museum.|我们班有一座小小的博物馆。
There [are/is/has] five shells in the first drawer.|第一个抽屉里有五个贝壳。
Each shell [has/have/having] a label.|每个贝壳都有一张标签。
[Is/Are/Does] there a stone in the next drawer?|下一个抽屉里有石头吗？
No, there [is/are/have] a little glass star.|没有，那里有一颗小玻璃星。
?Which objects have labels? [The shells./The stones./The glass stars.]|哪些东西有标签？|Each shell 表明每个贝壳都有标签，另一格里才是玻璃星。
#09 纸飞机挑战|读懂指令，按顺序折出机翼。注意 Don't 后的动词形式。|16,17
[Take/Takes/Taking] a square of paper.|拿一张正方形纸。
[Fold/Folds/Folding] it in half first.|先把它对折。
Don't [cut/cuts/cutting] the corners off.|别把角剪掉。
Let's [draw/draws/drawing] two stars on the wings.|我们在机翼上画两颗星吧。
My plane can [fly/flies/flying] past the door!|我的飞机能飞过门口了！
?What should you do right after taking the paper? [Fold it in half./Cut the corners./Draw two stars.]|拿到纸之后马上要做什么？|拿纸后第一步是 fold it in half，先对折再画星星。
#10 失物招领台|读一段校园对话，分辨问物品、颜色和地点时的提问方式。|18,5
[What/Who/Why] did you lose? My water bottle.|你丢了什么？我的水壶。
[Which/Who/How] bottle is yours, the blue one or the green one?|哪个水壶是你的，蓝的还是绿的？
The [green/glass/gold] one with a star.|有一颗星星的绿色水壶。
[Where/When/Who] was it? Near the swings.|它原来在哪儿？在秋千附近。
Here you are. [This/These/Those] is your bottle.|给你。这就是你的水壶。
?Where did someone find the bottle? [Near the swings./In the library./On the bus.]|有人在哪里找到了水壶？|回答 Where 时说 near the swings，说明在秋千附近。
#11 清晨看日出|用 it 表示时间、天气和距离。把路程和出发时间区分开。|19,52
[It/There/They] is five in the morning.|现在是早上五点。
It's still [dark/late/noisy] outside.|外面还是黑的。
It [is/are/am] only one kilometre to the hill.|离小山只有一公里。
We reach the top [at/in/on] five thirty.|我们五点半到达山顶。
The sky turns [pink/cold/round] at six.|六点时天空变成粉色。
?When do we reach the top? [At five thirty./At five./At six.]|我们几点登顶？|五点时天还黑。五点半到山顶，六点天空变成粉色。
#12 午间广播室|从广播室里正在做的事，判断谁负责哪项任务。|20,21
I am [holding/hold/held] a microphone.|我正拿着麦克风。
Rui [is choosing/are choosing/is choose] a song.|小瑞正在选一首歌。
What [are/is/do] the twins doing?|双胞胎正在做什么？
They are [reading/read/reads] the lunch menu.|他们正在读午餐菜单。
[Is/Are/Does] the red light flashing? We're on air!|红灯在闪吗？我们正在播出！
?Who is picking the music? [Rui./The twins./The lunch cook.]|谁在挑音乐？|Rui 负责选歌，双胞胎负责读午餐菜单。
#13 校园气象员|找出每天重复发生的事，注意一个人和多个人做动作时动词的不同。|22,23
Our class [keeps/keep/keeping] a weather diary.|我们班记天气日记。
The twins [check/checks/checking] the sky every morning.|双胞胎每天早晨观察天空。
Tara [writes/write/writing] down the temperature.|塔拉记下气温。
She doesn't [draw/draws/drew] the clouds.|她不画云。
I [draw/draws/drawing] them in a little square.|我把云画在一个小方格里。
?Who records the temperature? [Tara./The twins./The art teacher.]|谁记录气温？|双胞胎负责观察天空，记录气温的是 Tara。
#14 周末小球场|用 do 或 does 打听习惯，留意问题中询问的是时间还是频率。|24,25
[Do/Does/Are] you play basketball here?|你在这里打篮球吗？
Yes, I come [twice/two/second] a week.|是的，我每周来两次。
When [does/do/is] the court open on Saturday?|球场周六几点开放？
It [opens/open/opening] at half past eight.|八点半开放。
Our coach is [always/every/all] here before us.|我们的教练总是比我们早到。
?How often does the player come? [Twice a week./Every day./Once a month.]|这位球员多久来一次？|twice a week 表示每周两次。八点半说的是开门时间。
#15 今天换条路|分清平日习惯和现在的临时变化，找出绕路原因。|26,27
I usually [ride/rides/riding] to school along the river.|我平时沿河骑车上学。
Today I [am walking/is walking/am walk] through the park.|今天我正步行穿过公园。
The bridge [has got/have got/is got] a big hole in it.|桥上有个大洞。
Two workers [are fixing/is fixing/fixes] it now.|两名工人现在正在修桥。
I've got a [map/mat/mug] of the park.|我有一张公园地图。
?Why is the child taking another route? [The bridge is damaged./The bike is missing./The river is dry.]|孩子为什么改道？|桥上有个大洞，工人正在维修，所以今天步行穿过公园。
#16 热汤小厨房|给食材配量词，读准数字，了解最后是怎么分汤的。|28,29
We need [some/many/an] water for our soup.|我们煮汤需要一些水。
Are there [any/much/an] onions in the bag?|袋子里有洋葱吗？
No, but there are two [carrots/carrot/a carrot].|没有，不过有两根胡萝卜。
I cut three [slices/slice/breads] of bread.|我切了三片面包。
We fill three [bowls/bowl/loaves] with soup.|我们盛了三碗汤。
?Which ingredient is missing? [Onions./Carrots./Water.]|缺了哪种食材？|对有没有洋葱的回答是 No。袋子里还有两根胡萝卜。
#17 给菜地浇水|区分能数的水桶和不能直接数的水。想想今天为什么用水少。|30,31
How [many/much/often] buckets are in the shed?|小棚里有多少个桶？
We have four, but only [a few/a little/much] plants need water.|有四个，但只有几株植物需要浇水。
How [much/many/long] water shall I bring?|我要拿多少水来？
Just [a little/a few/many]. It rained last night.|只要一点。昨晚下雨了。
Most of the soil is still [wet/dry/empty].|大部分土壤还是湿的。
?Why do the plants need little water? [It rained last night./There are no buckets./It is snowing.]|为什么植物只需要少量水？|昨夜下过雨，大部分土还很湿，只需要一点水。
#18 消失的饼干|从否定表达中找线索，再推断饼干去哪儿了。|32,34
There are [no/none/never] biscuits on the tray.|托盘上没有饼干。
[None/No/Nothing] of the children took one.|孩子们谁也没拿。
I see [nothing/no one/nowhere] in the empty tin.|空盒子里我什么也看不见。
Then I spot a [trail/tower/ticket] of crumbs.|接着我发现了一串饼干屑。
Our puppy is licking the last [crumb/flag/shoe] off its nose.|我们的小狗正在舔掉鼻子上的最后一点饼干屑。
?Who probably ate the biscuits? [The puppy./The children./The baker.]|谁最可能吃了饼干？|孩子们没拿饼干，小狗鼻子上还有饼干屑，所以最有可能是小狗。
#19 校园寻宝日|分清指人、指物和指地点的词，留意最后找到宝藏的地方。|33,35
[Every/All/Many] team gets a blue envelope.|每队得到一个蓝色信封。
[Someone/Somewhere/Anything] has drawn a map inside.|有人在里面画了一张地图。
It leads us [somewhere/someone/something] near the fountain.|它带我们来到喷泉附近的某处。
We find [something/someone/somewhere] shiny under a stone.|我们在石头下面找到一个闪亮的东西。
[All/Every/Each] the teams win a silver badge.|所有队伍都赢得了一枚银徽章。
?What is inside each envelope? [A map./A badge./A stone.]|每个信封里有什么？|信封里画着地图。徽章是最后的奖品。
#20 两条小路|先看清两条路各通往哪里，再判断两者、任选其一和部分的区别。|36,37
[Both/Neither/Either] paths start at our camp.|两条路都从营地出发。
One [of/for/to] them goes past a farm.|其中一条经过农场。
The other follows the [stream/stamp/stove].|另一条沿着小溪走。
[Neither/Both/Either] path is steep. Both are easy.|两条都不陡，都很好走。
We can take either path [or/and/nor] stay here.|我们可以任选一条路走，也可以留在这里。
?How many paths pass the farm? [One./Two./None.]|几条路经过农场？|one of them 指其中一条，另一条沿溪走。
#21 新旧滑板|用 one 代替已经说过的名词。看清是在说旧滑板还是新滑板。|38,39
I have a skateboard. [The/An/Some] skateboard is ten years old.|我有块滑板。它已经用了十年。
I'd like a new [one/ones/them].|我想要一块新的。
Dad shows me two [boards/board/a board] at the shop.|爸爸在店里拿了两块板给我看。
I choose the shorter [one/ones/them] with yellow wheels.|我选了装着黄色轮子的短板。
We give [the/an/some] old board to my cousin.|我们把那块旧滑板送给了表弟。
?What colour are the wheels on the chosen board? [Yellow./Blue./Black.]|选中的滑板轮子是什么颜色？|新滑板是较短的那块，有黄色的轮子。旧滑板送给了表弟。
#22 博物馆第一站|看展览顺序，区分特指的地点和日常活动。|40,41
Our class leaves [school/an school/schools] at nine.|我们班九点离开学校。
We all take [the/an/a] same bus.|我们全班坐同一辆公交车。
[The/A/An] first stop is the clock museum.|第一站是钟表博物馆。
We see [the/a/an] oldest clock in town.|我们看到了镇上最古老的钟。
Then we [have/has/having] lunch by the river.|然后我们在河边吃午饭。
?What do we do before lunch? [Visit a museum./Take a swim./Go home.]|午餐前我们做了什么？|大家先参观钟表博物馆，然后才去河边吃午饭。
#23 地图拼拼看|找出河流、城市和海洋的名称，注意冠词的选择。|42,43
My friends love [maps/an map/map].|我的朋友们喜欢地图。
Our first piece shows [London/the London/an London].|我们的第一块拼图上画着伦敦。
I find [the Thames/Thames/a Thames] on the next piece.|我在下一块上找到泰晤士河。
The blue edge is [the North Sea/North Sea/a North Sea].|蓝色边缘是北海。
We put [the pieces/a pieces/piece] together at last.|我们终于把这些拼图拼好了。
?Which city is on the first piece? [London./Paris./Rome.]|第一块拼图上是哪座城市？|第一块拼图上的 London 是城市，后两块分别是河流和海洋。
#24 闭眼猜水果|用形容词说说摸起来、闻起来和尝起来的感觉，用副词描述动作。|44,45
I close my eyes and wait [quietly/quiet/quietness].|我闭上眼睛安静地等待。
Dad places a fruit [gently/gentle/gentleness] in my hand.|爸爸把一个水果轻轻放到我手里。
Its skin feels [rough/roughly/roughness].|它的表皮摸起来很粗糙。
It smells [sweet/sweetly/sweetness] and has a leafy top.|它闻起来很甜，顶上还有叶子。
Dad cuts it [carefully/careful/care] for us.|爸爸小心地为我们切开它。
?Which fruit fits the clues best? [A pineapple./A grape./A cherry.]|哪种水果最符合这些线索？|关键信息是表皮粗糙、气味甜、顶上长叶子。三种水果中菠萝符合全部特征。
#25 两条围巾|比较围巾的长度、厚度和重量，根据需要选出适合的那条。|46,47
The red scarf is [longer/longest/long] than the blue one.|红围巾比蓝围巾长。
The blue one is [thicker/thickest/thick] than the red one.|蓝围巾比红围巾厚。
It is also [heavier/heavyer/heaviest] than the red one.|它也比红围巾重。
I need a [light/loud/wet] scarf for spring.|我春天需要一条轻便的围巾。
The red one is a [better/best/gooder] choice for me.|红色那条更适合我。
?Which scarf weighs less? [The red one./The blue one./They weigh the same.]|哪条围巾更轻？|代词 it 在这里指蓝色围巾。蓝色更重，所以红色更轻。
#26 校运会跳远|对比三人的跳远成绩。先找相同的成绩，再找最高纪录。|48,49
Three friends enter the long [jump/job/jam].|三个朋友参加了跳远比赛。
Jay jumps as far [as/than/like] Finn.|杰伊和芬恩跳得一样远。
Both boys jump two [metres/metre/a metre].|两个男孩都跳了两米。
Grace jumps twenty centimetres [farther/farthest/far] than Jay.|格蕾丝比杰伊多跳了二十厘米。
She makes the [longest/longer/long] jump of the three.|她是三个人里跳得最远的。
?How far does Grace jump? [220 centimetres./200 centimetres./180 centimetres.]|格蕾丝跳了多远？|杰伊跳了 2 米，也就是 200 厘米。格蕾丝多跳了 20 厘米，合计 220 厘米。
#27 给小狗做门|用 too 和 enough 判断尺寸是否合适，留意调整门的原因。|50,51
We make a door for our [puppy/pocket/plate].|我们给小狗做了一扇门。
The door is [too/enough/many] narrow at first.|一开始门太窄了。
Our dog is too big [to pass/passing/pass] through it.|我们的狗太大了，钻不过去。
We have [enough wood/enough woods/wood enough of] for a wider door.|我们有足够的木料做一扇宽些的门。
Now the door is [wide enough/enough wide/widely enough].|现在门够宽了。
?What was wrong with the first door? [It was too narrow./It was too high./It was too heavy.]|第一扇门出了什么问题？|too narrow 表示太窄。把门做得更宽以后，小狗就能过去了。
#28 天文社开放日|根据通知确认开放日期和时间，算一算参观可以持续多久。|52,53
The space club opens its doors [on/at/in] Saturday.|天文社周六对外开放。
The first talk starts [at/on/in] two o'clock.|第一场讲座两点开始。
The model room is open from two [to/for/at] five.|模型室两点到五点开放。
Children can stay [until/since/during] closing time.|孩子们可以待到关门时。
Please return your badge [by/since/during] five at the latest.|请最迟五点前归还徽章。
?How long is the model room open? [Three hours./Two hours./Five hours.]|模型室开放多久？|模型室从下午两点开放到五点，共 3 小时。
#29 剧场后台|根据 before、while 和 after 还原演出的先后顺序。|54,55
Our costumes are [in/on/to] a little room upstairs.|我们的演出服在楼上一个小房间里。
We practise [before/while/for] the show begins.|演出开始前我们先排练。
[While/During/For] I dance, Ana plays the piano.|我跳舞时安娜弹钢琴。
The audience stays quiet [during/while/since] the song.|歌曲演唱期间观众保持安静。
We bow [after/since/for] the final note.|最后一个音符落下后，我们鞠躬。
?What does Ana do during the dance? [Play the piano./Open the doors./Change her shoes.]|跳舞时安娜在做什么？|While 连接同时发生的两个动作。我跳舞的时候，安娜弹钢琴。
#30 海岛骑行|跟着路线读出交通方式、方向和目的地，最后判断怎样抵达海岛。|56,57,58
We arrive [at/to/on] the harbour at nine.|我们九点到达港口。
We travel to the island [by/with/on] boat.|我们坐船上岛。
Then we ride our bikes [through/over/above] a tunnel.|然后我们骑自行车穿过隧道。
We walk [across/inside/into] a narrow bridge.|我们步行横过一座窄桥。
At last we get [to/at/on] a white tower.|我们终于到达一座白塔。
?How do we cross the water to the island? [By boat./By bike./On foot.]|我们怎样渡水上岛？|上岛时坐船，骑车和步行都是上岛后的活动。
#31 昨晚的停电|回想停电时家里是什么样，区别 was 和 were。|59,60
It [was/were/is] very windy last night.|昨夜风很大。
All the lights [were/was/are] off at eight.|八点时所有灯都灭了。
Dad [opened/opens/open] the kitchen drawer.|爸爸打开了厨房抽屉。
He [picked/pick/picking] up two torches.|他拿起了两支手电筒。
We [played/plaied/play] a shadow game until the lights came back.|我们玩手影游戏，直到电灯重新亮起。
?Where did Dad get the torches? [From a drawer./From the garden./From a neighbour.]|爸爸从哪里拿到手电筒？|爸爸先打开厨房抽屉，然后从里面拿出两支手电筒。
#32 集市换书|看清每个孩子带来和带走了什么。注意提问用 did 后的动词形式。|61,62
I [took/take/taken] a comic to the book swap yesterday.|昨天我带了一本漫画书去换书会。
What did May [bring/brought/bringing] to the table?|梅带了什么到桌边？
She [brought/bringed/brings] a book about insects.|她带来了一本关于昆虫的书。
I [gave/given/give] May my comic.|我把漫画书给了梅。
I [went/gone/go] home with her book.|我拿着她的书回了家。
?What can the narrator read about now? [Insects./Space travel./Old trains.]|讲述者现在可以读到哪方面的内容？|梅带来的是一本昆虫书。交换之后，“我”带着这本书回家。
#33 迷路的小猫|一边找线索一边分清之前没做的事和当时正在发生的事。|63,64
Our kitten didn't [come/came/coming] home for supper.|我们的小猫晚饭时没回家。
At seven I [was searching/were searching/am searching] the yard.|七点时我正在搜寻院子。
My parents [were checking/was checking/are checking] the garage.|爸爸妈妈正在查看车库。
We didn't [find/found/finding] her outside.|我们没有在外面找到她。
She was [sleeping/slept/sleep] inside my empty backpack!|她正在我的空背包里睡觉！
?Where was the kitten all along? [In a backpack./Under a car./In the yard.]|小猫原来一直在哪里？|院子和车库是寻找的地方。最后一句才揭晓小猫睡在背包里。
#34 被风带走的画|区分故事中的背景动作和突然发生的事，留意画最后落到了哪儿。|65,61
We [were drawing/was drawing/are drawing] beside a pond yesterday afternoon.|昨天下午我们正在池塘边画画。
A gust of wind [blew/blown/blow] my picture away.|一阵风把我的画吹跑了。
While I was [running/ran/run] after it, it landed on a boat.|我正追着画跑时，它落在了一条船上。
A boy on the boat [caught/catched/catch] the paper.|船上一个男孩抓住了那张纸。
He [gave/give/given] it back to me.|他把画还给了我。
?Who rescued the drawing? [A boy on a boat./A swimmer./A teacher on the bank.]|谁救回了那幅画？|船上的男孩抓住了画，又把它还给了作者。
#35 老街的新邻居|比较一条街过去和现在的变化。用 used to 说明从前的情况。|66,22
There used to [be/was/being] a garage here.|这儿以前有个车库。
Mr Li [used to/use to/used] fix bikes inside.|李先生以前在里面修自行车。
Now he [runs/run/running] a flower shop there.|现在他在那里开花店。
He still [rides/ride/riding] to work every day.|他仍然每天骑车上班。
His old bike carries [flowers/floors/flags] instead of tools.|他的旧自行车不再装工具，改装鲜花了。
?What can you buy there now? [Roses./Bicycle wheels./Hammers.]|现在你能在那里买到什么？|车库已经改成花店，三个选项中只有玫瑰是花。
#36 演出前十分钟|核对已经做完的准备工作，找出大家仍在等的东西。|67,68
We have [put/putted/putting] up the curtains.|我们已经挂好了帷幕。
Tina has just [tested/test/testing] the lights.|蒂娜刚试过灯光。
The singers [have/has/are] already changed their clothes.|歌手们已经换好了衣服。
The drummer hasn't arrived [yet/already/ago].|鼓手还没到。
He has [sent/send/sending] a message. He's on his way.|他发来了消息，正在路上。
?Who is still on the way? [The drummer./The singers./Tina.]|谁还在路上？|歌手已经换好衣服，灯光也测试过了。鼓手说自己还在路上。
#37 攀岩馆的第一面墙|从经历和持续时间中判断谁是第一次攀岩，谁有经验。|69,70
Have you ever [climbed/climb/climbing] a wall like this?|你以前爬过这样的墙吗？
No, I've [never/yet/ever] tried climbing before.|没有，我以前从没试过攀岩。
How long [have/are/do] you been a coach here?|你在这里当教练多久了？
I have [worked/work/working] here for six years.|我在这里工作六年了。
Let's start on the [lowest/least/late] wall.|我们从最低的墙开始吧。
?How much coaching experience does the coach have here? [Six years./One day./Six weeks.]|这位教练在这里有多久的执教经验？|教练说自己在这里工作了 six years，也就是六年。
#38 旧相机的生日|分辨时间起点、时长和距今多久。找出相机的第一位主人。|71,72
My aunt [bought/buy/has bought] a camera ten years ago.|十年前姨妈买了一台相机。
She kept it [for/since/ago] eight years.|她用了八年。
She gave it to me two years [ago/since/for].|两年前她把它送给我。
I've had it [since/for/ago] my ninth birthday.|从九岁生日那天起我就拥有它了。
Yesterday I [took/have taken/take] a portrait of my aunt.|昨天我给姨妈拍了一张肖像照。
?Who owned the camera first? [The aunt./The child./A teacher.]|谁最先拥有这台相机？|十年前买相机的是姨妈。两年前她才把相机送给“我”。
#39 小小校报记者|通过过去式和过去分词区分昨天的采访和今天已经完成的报道。|73,67
I [spoke/spoken/speak] to our gardener yesterday.|昨天我和学校园丁聊了聊。
He [showed/showing/shows] me a purple tomato.|他给我看了一个紫色番茄。
I've [written/wrote/writing] a story about his garden.|我已经写好一篇介绍他花园的报道。
Our editor has [chosen/chose/choose] two photos.|编辑选了两张照片。
We have [given/gave/give] the story a funny title.|我们给报道起了一个有趣的标题。
?Which vegetable surprised the reporter? [A purple tomato./A giant carrot./A blue potato.]|哪种蔬果让小记者感到新奇？|园丁展示的是一个紫色番茄，注意 purple 描述的是颜色。
#40 车站接人计划|区分已经定好的日程和下一步打算，核对接人地点。|74,75
My cousins [are arriving/is arriving/are arrive] tomorrow afternoon.|表亲们明天下午到。
We [are meeting/am meeting/are meet] them at the south exit.|我们约好在南出口接他们。
I'm going to [make/making/makes] a welcome sign.|我打算做一块欢迎牌。
Dad is going to [carry/carries/carried] their bags.|爸爸打算帮他们提包。
What time [are/is/do] we leaving home?|我们计划几点从家出发？
?Where will everyone meet? [At the south exit./At the north exit./At the ticket office.]|大家将在哪里碰面？|约好见面的地方是 south exit，也就是南出口。
#41 河边的风筝节|从天气预测和临时决定里，找到比赛开始前要做的事。|76,77
I think the wind will [get/gets/got] stronger soon.|我觉得风很快会变大。
Oh no! My kite has a [hole/hill/home] in it.|糟了，我的风筝上有个洞。
I'll [fetch/fetches/fetched] some tape for you.|我去给你拿点胶带。
Shall we [fix/fixing/fixed] it together?|我们一起修好它好吗？
It [will fly/will flies/will flying] again in a minute.|它马上又能飞了。
?Why do they need tape? [To mend the kite./To mark a path./To wrap a prize.]|他们为什么需要胶带？|风筝上破了一个洞，拿胶带是为了修好它。
#42 野外音乐会|用 might 识别不确定的消息，用 could 礼貌地请求帮助。|78,79
The concert might [move/moves/moving] indoors tonight.|音乐会今晚可能改到室内。
It [might rain/might raining/might to rain] after eight.|八点之后可能下雨。
Could you [check/checked/checking] the notice for me?|可以帮我查看通知吗？
It says we might [need/needs/needed] our own seats.|上面说我们可能需要自带座椅。
I'll pack two folding [chairs/beds/boats].|我会带两把折叠椅。
?Which plan is still uncertain? [Moving indoors./Packing two chairs./Reading the notice.]|哪项计划还没确定？|might move 表示可能换到室内，还没确定。带两把椅子已经说定了。
#43 游泳池的规定|读懂必须做、禁止做和无需做的事情。|80,81
All swimmers [must/might not/mustn't] wear a cap here.|这里所有游泳者都必须戴泳帽。
You [mustn't/needn't/might] run beside the pool. It's forbidden.|泳池边禁止跑步。
Do I [have to/has to/had to] bring a towel?|我必须自己带毛巾吗？
No, you [don't have to/mustn't/have to]. Towels are free.|不用，这里免费提供毛巾。||needn't/don't need to
My little brother [has to/have to/having to] stay with an adult.|我弟弟必须跟着一位成年人。
?What can a swimmer get for free? [A towel./A cap./A pair of goggles.]|游泳者能免费拿到什么？|泳帽是必须戴的，免费提供的是毛巾。
#44 雨后的运动场|辨认建议和邀请，想想大家为什么改去室内。|82,83
The field is still [wet/hot/dusty] after the rain.|雨后球场还湿着。
We [shouldn't/should/must] play football there today.|我们今天不应该在那里踢球。
What should we [do/doing/did] instead?|我们改做什么好呢？
Would you like [to play/playing/play] table tennis inside?|你愿意到室内打乒乓球吗？
I'd [love/loves/loving] to! Let's get the bats.|我很乐意！咱们去拿球拍吧。
?Why do they change sports? [The field is wet./They lost a football./The hall is closed.]|他们为什么换了运动项目？|雨后场地还是湿的，所以大家提议去室内打乒乓球。
#45 舞台检查清单|用简答核对设备，注意反意疑问句前后肯定和否定的变化。|84,85
The lights are ready, [aren't they/isn't it/don't they]?|灯光准备好了，对吧？
Yes, they [are/do/have]. I tested them twice.|是的，我测试了两次。
Did you bring the music? Yes, I [did/do/was].|你带音乐来了吗？带了。
We haven't got the hats, [have we/do we/are we]?|我们还没拿到帽子，对吧？
No, we [haven't/hasn't/didn't]. They're still upstairs.|是的，还没拿，帽子还在楼上。
?What is missing from the stage? [The hats./The music./The lights.]|舞台上还缺什么？|灯光和音乐都准备好了，帽子还在楼上。
#46 新同桌的爱好|跟着对话说“我也是”，注意两个人有哪些相同和不同的爱好。|86,87
I like building models. So [do/am/did] I.|我喜欢搭模型。我也是。
I'm in the art club. So [am/do/have] I.|我加入了美术社。我也是。
I can't skate. Neither [can/am/do] I.|我不会滑冰。我也不会。
I play the violin. Oh, I [don't/aren't/haven't].|我拉小提琴。噢，我不拉。
But I can [sing/sings/sang] with you.|不过我能和你一起唱歌。
?What hobby do both children enjoy? [Making models./Skating./Playing the violin.]|两个孩子都喜欢什么活动？|第一句用 So do I 表示两个人都喜欢搭模型。两人都不会滑冰。
#47 谁动了机器人|区分谁做了某事和对什么做了某事，找到让机器人发声的人。|88,89
[Was/Did/Is] the robot on your desk this morning?|今天上午机器人在你的桌上吗？
Who [pressed/did pressed/press] the red button just now?|刚才谁按了红按钮？
Milo [did/does/is]. He wanted to test it.|是迈洛。他想试一下。
What did the robot [say/said/says]?|机器人说了什么？
It [sang/sung/sing] a birthday song instead!|它倒是唱起了生日歌！
?Who started the robot? [Milo./The teacher./A visitor.]|谁启动了机器人？|Milo did 省略了前面说过的 pressed the red button。
#48 修车棚的预约|先弄清在等谁，再从时间问答判断能不能赶上电影。|90,91
Who are you waiting [for/from/with] by the bike shed?|你在车棚旁等谁？
I'm waiting for the [mechanic/musician/magician] to fix a wheel.|我在等修车师傅修车轮。
How long will it [take/takes/took] to fix it?|修好需要多久？
It will take [him/he/his] twenty minutes.|他需要二十分钟。
Our film starts in an [hour/helmet/holiday].|我们的电影一小时后开始。
?If the repair starts now, how much time will be left? [Forty minutes./Twenty minutes./An hour.]|如果现在开修，修好后离电影开始还有多久？|一小时是 60 分钟。现在开始修车，60 − 20 = 40 分钟。
#49 博物馆问路|把直接提问变成礼貌询问，辨认工作人员给出的路线。|92,93
Could you tell me where [the fossils are/are the fossils/the fossils is]?|能告诉我化石在哪里吗？
The guide [told/said/say] us to turn left.|向导告诉我们要左转。
She [said/told/says to] the lift was out of order.|她说电梯坏了。
Do you know which floor [we need/do we need/we needs]?|你知道我们要去几楼吗？
She told [us/we/our] to take the stairs to the third floor.|她让我们走楼梯去三楼。
?Why must the children use the stairs? [The lift is broken./The stairs are shorter./The lift only goes down.]|孩子们为什么要走楼梯？|out of order 表示设备出了故障，所以只好走楼梯。
#50 选一门新社团课|根据兴趣和擅长的事选社团，留意介词后面的动作形式。|94,95
I am interested [in/at/from] making things.|我对制作东西感兴趣。
I enjoy [working/work/to work] with clay.|我喜欢用陶土做东西。
My friend is good [at/on/from] painting patterns.|我的朋友擅长画花纹。
We decide [to join/joining/join] the pottery club.|我们决定加入陶艺社。
We hope [to make/making/make] a pair of cups.|我们想做一对杯子。
?Which club do the friends choose? [Pottery./Music./Photography.]|朋友们选择了哪个社团？|clay 和 pottery 都是线索。两个人想做杯子，决定参加陶艺社。
#51 小桥测重|从任务和目的中找到每个人的分工，判断为什么要放硬币。|96,97
Our teacher asks us [to build/build/built] a paper bridge.|老师让我们搭一座纸桥。
I want Jo [to fold/folding/folds] the paper into fans.|我想请乔把纸折成扇形。
Jo asks [me/my/I] to hold both ends.|乔请我抓住两端。
We use coins [to test/testing for/tested] the bridge.|我们用硬币来测试这座桥。
It holds twelve coins before it [falls/fall/falling].|它承受了十二枚硬币才塌下来。
?Why are the coins on the bridge? [To check its strength./To pay a fee./To decorate it.]|为什么把硬币放在桥上？|to test the bridge 说明放硬币是为了看桥能承受多少重量。
#52 雪地里的暖屋|辨认 go 和 get 的不同含义，根据天气变化找出大家回屋的原因。|98,99
We go [skiing/ski/skied] after breakfast.|早饭后我们去滑雪。
I get [ready/readiness/readily] before my friends.|我比朋友们先准备好。
We go [for/at/from] a short walk in the snow first.|我们先在雪地里散一小会儿步。
The wind gets [stronger/strongly/strength] every minute.|风越来越大。
We hurry [back/black/bank] to the warm cabin.|我们赶紧回到温暖的小木屋。
?Why do they return to the cabin? [The wind gets stronger./Breakfast is ready./They lose a ski.]|他们为什么回到小木屋？|风越来越大，大家赶紧返回暖和的小木屋。
#53 家庭分工日|把家务和相关动词放在一起记，找出是谁完成了哪个任务。|100,101
We [have/do/make] a short family meeting every Sunday.|每个星期天我们开个简短的家庭会议。
I [make/do/have] a list of jobs.|我列出任务清单。
My brother [does/makes/do] the washing-up.|哥哥洗碗。
Dad and I [make/does/makes] sandwiches for everyone.|爸爸和我给大家做三明治。
Then we [have/do/getting] a picnic in the garden.|然后我们在花园里野餐。
?Who takes care of the dishes? [The brother./Dad alone./The whole family.]|谁负责洗碗？|washing-up 是洗餐具。这件事分给了哥哥。
#54 给外婆的礼物|用反身代词强调亲自动手，读懂礼物由哪几部分组成。|102,103
We made the gift [ourselves/ourself/ours].|这份礼物是我们亲手做的。
I painted the frame by [myself/me/mine].|我独自给相框上了色。
My sister took a photo of [herself/hers/himself] with our dog.|我姐姐拍了一张自己和狗的合照。
We put the photo [inside/above/behind] the frame.|我们把照片装进相框里。
Grandma thanked us [for/to/at] the surprise.|外婆感谢我们给她的惊喜。
?Who appears in the photo with the dog? [The sister./Grandma./The whole class.]|照片中谁和狗在一起？|herself 指姐姐自己，照片里还有家里的狗。
#55 迟到的快递|看 still、already 和 yet 描述的进度，找出真正没到的东西。|104,67
I've [already/yet/ago] received my new helmet.|我已经收到了新头盔。
My blue gloves haven't arrived [yet/ago/still].|我的蓝手套还没到。
The parcel is [still/yet/ago] at the sorting centre.|包裹仍在分拣中心。
Dad has [lent/lend/lending] me his old gloves.|爸爸把旧手套借给了我。
I can [ride/rode/riding] my bike safely today.|今天我能安全骑车了。
?What is the child still waiting for? [Blue gloves./A helmet./A new bike.]|孩子还在等什么？|头盔已经到了，爸爸借出了旧手套。蓝色新手套还在分拣中心。
#56 照片交换会|留意动作、地点、时间和接收对象的位置，把照片送到正确的人手里。|105,106
We [took photos/photos took/taken photos] by the lake yesterday.|昨天我们在湖边拍了照片。
I sent a picture of a duck [to/on/with] my aunt.|我寄给姨妈一张鸭子的照片。
She showed [me/my/I] a picture of a swan.|她给我看了一张天鹅的照片。
Dad bought a small album [for/at/into] us.|爸爸为我们买了一个小相册。
We [put both pictures/both put pictures/put pictures both] in it.|我们把两张照片都放了进去。
?Which bird is in the aunt's picture? [A swan./A duck./A parrot.]|姨妈的照片上是哪种鸟？|寄给姨妈的是鸭子的照片，姨妈拿给“我”看的是天鹅的照片。
#57 下雨天的球赛|看前后两句是在说原因、结果还是转折，判断比赛怎么办。|107,108
We want to play, [but/because/so] the pitch is flooded.|我们想踢球，但球场积水了。
The referee stops the match [because/so/or] the ground is unsafe.|裁判叫停比赛，因为场地不安全。
We'll wait until the water [drains/will drain/drain] away.|我们会等到水排干。
The sky clears, [so/because/or] we go outside again.|天空放晴了，所以我们又走到外面。
We'll start when the referee [blows/will blow/blow] the whistle.|裁判一吹哨，我们就开始。
?What tells the teams to start? [A whistle./A flash of light./A school bell.]|什么信号告诉两队可以开始了？|放晴后还要等到裁判吹哨，比赛才开始。
#58 旧书义卖会|读懂真实条件和结果，算算多少本书可以换到一棵树苗。|109,80
If you [bring/bringed/will bring] two books, you'll get a token.|如果你带来两本书，就能得到一枚代币。
Each book must [be/is/being] clean.|每本书都必须干净。
If you collect three tokens, you [can/can to/could to] choose a seedling.|如果集齐三枚代币，你就能选一棵树苗。
I have [four/fourth/fourteen] books in my bag.|我包里有四本书。
My sister gives me two [more/most/much].|姐姐又给了我两本。
?How many books are needed for one seedling? [Six./Three./Two.]|换一棵树苗需要几本书？|每两本换一枚代币，三枚换树苗，2 × 3 = 6 本。
#59 云上学校|想象住在云端时会怎样上学，区分假设和真实安排。|110,76
If our school [were/is/will be] in the clouds, I'd get up early.|如果学校在云端，我就会早起。
I would [ride/rides/rode] a giant bird to class.|我会骑一只大鸟去上课。
If it rained, we [would catch/would caught/catches] drops in jars.|如果下雨，我们就用罐子接雨滴。
What would you [study/studied/studies] up there?|你会在上面学什么呢？
I'd learn how to [build/builds/building] a rainbow bridge.|我想学怎么建一座彩虹桥。
?How would the child travel to class? [On a giant bird./By train./On a bicycle.]|在这个想象中，孩子会怎样去上课？|在这个假设里，“我”骑一只大鸟去云上的学校。
#60 寻找小发明家|跟着 who 和 which 看清谁发明了什么，注意机器人实际做了什么。|111,112
This is the girl [who/where/which] invented a seed machine.|这就是发明播种机的女孩。||that
The machine [which/where/who] she built fits in a box.|她造的机器装得进一个盒子。||that
It makes holes that [are/is/being] all the same size.|它打出的洞大小一样。
The seeds [we bought/we bought them/bought we them] are tiny.|我们买的种子很小。
A robot drops a seed into [each/many/both] hole.|机器人往每个洞里放一粒种子。
?What does the robot do? [Put seeds in holes./Water the garden./Carry the box.]|机器人做什么？|机器负责打洞，机器人负责往每个洞里放一粒种子。
#61 一张纸的旅行|谁做的可以省略时，把纸放到主语位置，关注它经历了哪些变化。|113,73
Used paper [is collected/collects/is collect] at our school every week.|学校每周都会回收废纸。
Last Monday it [was taken/took/is taken] to a workshop.|上周一它被送到了工坊。
The sheets were [cut/cutting/cuts] into small pieces.|这些纸被剪成小片。
Water [was added/were added/was add] to the paper.|有人往纸里加了水。
New cards [were made/was made/were make] from the mixture.|新卡片是用这种混合物制成的。
?What is the final product? [Cards./Paper boats./Wooden boxes.]|最后做出了什么？|纸片加水混合后做成了新卡片。注意最后一句的 were made。
#62 新操场快好了|区分施工中和已经完成的项目，找出还没装好的设施。|114,68
The old swings have [been removed/being removed/been remove].|旧秋千已经拆掉。
A new slide is [being built/been built/being build] now.|新滑梯正在搭建中。
The climbing wall has [been painted/being painted/been paint] green.|攀岩墙已经刷成了绿色。
The seats are [being fitted/been fitted/being fit] this afternoon.|今天下午工人正在安装座椅。
The lights haven't been installed [yet/ago/still].|灯还没装好。
?Which job is already finished? [Painting the wall./Installing the lights./Building the slide.]|哪项工作已经完成？|攀岩墙已经刷好。滑梯仍在搭建，灯还没有安装。
#63 录音棚里的音量键|跟着操作步骤看短语动词的意思和代词的位置。|115,16
Here are your headphones. [Put them on/Put on them/Put they on].|你的耳机在这儿，戴上吧。
The music is soft. Please [turn it up/turn up it/turn it off].|音乐太轻了，请把它调响一点。
Now it's too loud. [Turn it down/Turn down it/Turn it up] a little.|现在又太响了，把它调低一点。
Don't [touch/touches/touching] the red switch yet.|先别碰红色开关。
When the song ends, [switch it off/switch off it/switch it in].|歌结束时把它关掉。
?When should you use the red switch? [At the end of the song./Before putting on the headphones./While raising the volume.]|什么时候应该用红色开关？|先别碰红开关。最后一句的 when the song ends 说明关掉它的时机。
#64 给新同学当向导|把位置、路线和礼貌提问连起来，在校园里找到目的地。|13,57,92
Can you tell me where [the art room is/is the art room/the art room are]?|你能告诉我美术教室在哪里吗？
Walk [past/into/above] the two tennis courts.|从两个网球场旁边走过去。
Then go [through/above/under] the glass doors.|然后穿过玻璃门。
The art room is [between/above/inside] the office and the library.|美术教室在办公室和图书馆之间。
I'll [show/shows/showed] you the way.|我给你带路吧。
?What is next to the art room? [The library./A swimming pool./The kitchen.]|美术教室旁边有什么？|美术教室在办公室和图书馆之间，所以图书馆在它旁边。
#65 甜品摊最后一杯|练习购物对话、数量和礼貌请求，根据存量判断能否满足顾客。|28,30,83
I'd like two [glasses/glass/a glass] of apple juice.|我想要两杯苹果汁。
How [much/many/long] juice is left?|还剩多少果汁？
There is only [enough/an/many] for one glass.|只够倒一杯。
Would you [like/likes/liked] some tea instead?|要不您来点茶？
Yes, one juice and one tea, [please/place/piece].|好的，请给我一杯果汁和一杯茶。
?How many drinks does the customer order in the end? [Two./One./Three.]|顾客最后点了几杯饮料？|果汁只够一杯，于是顾客改成一杯果汁加一杯茶，一共两杯。
#66 雪人没有鼻子|根据过去动作和否定句追踪胡萝卜，注意雪人最后有什么变化。|61,63,65
Yesterday we [built/build/building] a snowman in the yard.|昨天我们在院子里堆了一个雪人。
We didn't [have/had/having] a carrot for his nose.|我们没有胡萝卜给他做鼻子。
While we [were looking/was looking/are looking], a robin landed nearby.|我们正在寻找时，一只知更鸟落在附近。
It [dropped/drop/drops] a small red berry.|它掉下了一颗红色的小浆果。
We [used/use/using] the berry for the nose.|我们用浆果做了鼻子。
?What became the snowman's nose? [A berry./A carrot./A button.]|什么成了雪人的鼻子？|家里没有胡萝卜，大家就用了知更鸟掉下的小浆果。
#67 没有电的钟|把过去发生的事和眼前结果连起来，核对时钟实际慢了多久。|67,71,72
My clock [stopped/stops/has stopped] at three yesterday.|我的钟昨天三点停了。
It needed a new [battery/brush/bowl].|它需要一节新电池。
Dad has just [put/putting/puts] one in.|爸爸刚装好一节。
The clock has shown the wrong time [since/for/ago] yesterday afternoon.|这座钟从昨天下午起就显示着错误的时间。
It says five now, [but/because/or] it is really six.|现在钟显示五点，但实际上是六点。
?How slow is the clock now? [One hour./Two hours./Three hours.]|钟现在慢了多久？|实际六点，钟显示五点，说明它比实际时间慢一小时。
#68 两份野餐清单|根据天气选择计划，再看看无论天气如何都用得到什么。|75,78,109
We are going to [plan/planning/plans] two picnics.|我们打算做两份野餐计划。
If it's sunny, we [will eat/will ate/eats] under the trees.|如果天晴，我们就在树下吃。
It might [rain/rains/raining] in the afternoon.|下午可能下雨。
If it [rains/will rain/rain], we'll eat in the hall.|如果下雨，我们就在大厅里吃。
Both plans include cheese [sandwiches/sandwich/sandwichs].|两份计划都包括奶酪三明治。
?What stays the same in both plans? [The food./The place./The weather.]|两个计划有什么相同之处？|地点随天气变化，两份清单里都有奶酪三明治。
#69 班里的旧物修理站|找出需要修理的东西、修理方法和工具，根据任务判断谁需要胶水。|58,96,113
Broken toys [are brought/is brought/are bring] to our repair desk.|坏玩具被送到了我们的修理台。
I ask Mia [to fix/fixing/fixed] a wooden boat.|我请米娅修一只木船。
She joins the pieces [with/at/from] glue.|她用胶水把碎片粘在一起。
Ted is [sewing/sew/sewed] a button on a toy bear.|泰德正在给玩具熊缝扣子。
Both toys are [returned/return/returning] before lunch.|两个玩具都在午饭前归还了。
?Who needs glue for the repair? [Mia./Ted./The bear's owner.]|谁修玩具时要用胶水？|米娅负责用胶水修木船，泰德需要针线来缝扣子。
#70 谁写了那张便条|根据转述、关系从句和线索推断便条的作者。|93,111,112
Someone [left/leave/leaving] a note on my desk yesterday.|昨天有人在我桌上留了一张便条。
The note [I found/I found it/found I it] had a tiny flower on it.|我找到的便条上有一朵小花。
Jo [told/said/tell] me to look at the handwriting.|乔告诉我要看看笔迹。
The girl [who/which/where] sits behind me draws flowers like that.|坐我后面的女孩会画那样的花。||that
She [said/told/say] it was her way of saying thanks.|她说这是她表达谢意的方式。
?Who most likely wrote the note? [The girl behind the narrator./The head teacher./The bus driver.]|最可能是谁写了便条？|花朵是第一个线索，坐在后面的女孩又承认这是她表达谢意的方式。
#71 如果我是小镇设计师|比较现实和假设，找出设计方案里最重要的变化。|47,50,110
Our town is too noisy [to hear/hearing/hear] the birds.|我们的小镇太吵，听不见鸟鸣。
If I [were/am/will be] the town planner, I'd plant more trees.|如果我是小镇规划师，我会多种树。
I would [move/moves/moved] cars away from the river.|我会让汽车远离河边。
The riverside would be [quieter/quietest/quiet] than it is today.|河边会比现在安静。
Children could [listen/listens/listened] to birds there.|孩子们可以在那里听鸟鸣。
?Why move cars away from the river? [To reduce noise./To build a car park./To widen the road.]|为什么让汽车远离河边？|开头提到噪声让人听不见鸟鸣，让车远离河边可以降低噪声。
#72 给明年的自己一封信|最后一组综合练习，区分过去的经历、今天的收获和未来的约定。|72,108,114
Last autumn I [wrote/written/write] my first story in English.|去年秋天我用英语写了第一个故事。
Since then I have [filled/fill/filling] two notebooks.|从那以后我已经写满了两本笔记本。
My favourite page has [been copied/being copied/been copy] for a time capsule.|我最喜欢的那一页已经复印好，准备放进时间胶囊。
I'll read it again when I [open/will open/opens] the capsule next spring.|明年春天我打开胶囊时会再读一遍。
Then I'll [write/wrote/written] a new ending.|到时候我会写一个新结局。
?What will the writer do after reading the page again? [Write a new ending./Throw away both notebooks./Start learning English.]|再读这一页后，作者打算做什么？|先打开胶囊再读一遍，Then 之后的动作是写一个新结局。
`;
if(typeof module==='object'&&module.exports)module.exports=text;
else root.TingScenes=text;
})(globalThis);
