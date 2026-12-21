// Ngôn ngữ Anh HK1 – WRITING 1 + SPEAKING
// Nguồn: 261122_DeCuong_writing_test 1 & 2 (Drive), Talk 1-1.docx (Card 1–3)
window.NNA = window.NNA || {};

NNA.writing = {
  id: 'writing', name: 'Writing 1', icon: '✍️', color: '#2f6fed',
  lessons: [
    { id: 'w-ger', title: 'Gerunds – Danh động từ (V-ing)',
      body: `<p><b>Gerund</b> = động từ thêm <b>-ing</b>, dùng như một danh từ.</p>
<ul><li><b>Sau một số động từ:</b> avoid, anticipate, can't help, complete, consider, delay, deny, discuss, enjoy, fancy, finish, give up, imagine, mind, postpone, practice, suggest, keep.</li>
<li><b>Sau giới từ:</b> good at, interested in, crazy about, fond of, tired of, afraid of, thank you for, before/after + V-ing.</li>
<li><b>Làm chủ ngữ:</b> <i>Swimming</i> is good for your health.</li></ul>
<p>Mẹo nhớ: <b>giới từ + V-ing</b> luôn đúng. "She is interested <s>to learn</s> in learning".</p>`,
      examples: ['We didn’t anticipate winning this match.', 'Let’s avoid being late.', 'I can’t help counting those calories.', 'She never considered moving to England.', 'He will deny stealing that car.', 'She is good at dancing.', 'Do you mind waiting for me?', 'You should give up drinking too much coffee.'] },
    { id: 'w-bare', title: 'Bare infinitives – Nguyên mẫu không “to”',
      body: `<p>Dùng <b>V nguyên mẫu (V₁)</b>, không có “to”, trong 4 trường hợp:</p>
<ol><li><b>Sau động từ khuyết thiếu:</b> can, could, may, might, must, should, will, would → <i>May we come in?</i></li>
<li><b>make / let / have + tân ngữ + V₁:</b> This film made me <b>cry</b>. My mother has me <b>write</b> this letter.</li>
<li><b>Động từ tri giác see / hear / watch / feel + tân ngữ + V₁</b> (thấy trọn hành động): Did you see him <b>fall</b>?</li>
<li><b>Thức giả định:</b> suggest / demand / recommend / insist + that + S + V₁; It is necessary/advisable/important that + S + V₁ → I demand that he <b>apologize</b> (không thêm -s).</li></ol>
<p><b>help</b> + O + V₁ hoặc to V đều đúng: Let me help you (to) carry this bag.</p>`,
      examples: ['May we come in?', 'This romantic film made me cry.', 'Did you see him fall from the cliff?', 'My father made me study English every evening.', 'Our boss suggested that we discuss the contract again.', 'It is advisable that you submit your application as soon as possible.'] },
    { id: 'w-prep', title: 'Prepositions of place – ON / IN / AT',
      body: `<table><tr><th>ON – trên bề mặt</th><th>IN – bên trong</th><th>AT – tại một điểm</th></tr>
<tr><td>on the wall</td><td>in a building</td><td>at the airport</td></tr>
<tr><td>on the stairs</td><td>in an elevator</td><td>at the college</td></tr>
<tr><td>on the first floor</td><td>in the parking lot</td><td>at the information desk</td></tr>
<tr><td>on the desk / roof</td><td>in a garden / a taxi / a car</td><td>at the bus stop / entrance</td></tr></table>
<p>Phương tiện: <b>in</b> a car/taxi (xe nhỏ, ngồi bên trong); <b>on</b> a bus/train/plane/bike (xe lớn, xe hai bánh).</p>`,
      examples: ['The documents are on the desk.', 'I usually travel in a taxi.', 'Wait for me at the entrance.', 'There is a lovely café on the first floor.'] },
    { id: 'w-parts', title: 'Sentence parts – Chủ ngữ & Vị ngữ',
      body: `<ul><li><b>Complete subject</b>: toàn bộ cụm chủ ngữ → <u>The little boy</u> kicked the ball.</li>
<li><b>Simple subject</b>: từ trung tâm của chủ ngữ → The little <u>boy</u>; <u>He</u> runs every morning.</li>
<li><b>Compound subject</b>: hai chủ ngữ trở lên nối bằng and/or → <u>Cats and dogs</u> make great pets.</li>
<li><b>Complete predicate</b>: toàn bộ phần nói về chủ ngữ (động từ + mọi thứ đi sau) → The little boy <u>kicked the ball</u>.</li></ul>
<p>Chủ ngữ có thể là cụm nguyên mẫu/danh động từ: <u>To travel the world</u> is her dream.</p>`,
      examples: ['The little boy | kicked the ball.', 'She | has been working very hard.', 'The teacher and the students | went on a trip.', 'To travel the world | is her dream.'] },
    { id: 'w-verbs', title: 'Types of verbs – 4 loại động từ',
      body: `<table><tr><th>Loại</th><th>Nghĩa</th><th>Nhận biết</th></tr>
<tr><td>Transitive</td><td>Ngoại động từ</td><td>Có tân ngữ trực tiếp: collected <u>survey data</u></td></tr>
<tr><td>Intransitive</td><td>Nội động từ</td><td>Không có tân ngữ: arrived (at the station)</td></tr>
<tr><td>Linking</td><td>Động từ nối</td><td>Nối chủ ngữ với tính chất: be, seem, look, taste, smell, feel, grow, become</td></tr>
<tr><td>Helping</td><td>Trợ động từ</td><td>Đi trước động từ chính: should, can, will, have, be, do</td></tr></table>
<p>Mẹo: thay động từ bằng <b>is</b> mà câu vẫn hợp nghĩa → linking verb (The soup <b>tastes</b> delicious ≈ The soup is delicious).</p>`,
      examples: ['The soup tastes delicious. (linking)', 'Several tourists arrived early. (intransitive)', 'Our team collected survey data. (transitive)', 'You should review your notes. (should = helping)', 'The sky grew dark. (linking)'] },
    { id: 'w-obj', title: 'Direct & Indirect objects – Tân ngữ',
      body: `<p>Mẫu: <b>S + V + IO (người nhận) + DO (vật)</b></p>
<ul><li><b>Direct object</b>: cái gì / ai chịu tác động trực tiếp → She gave her friend <u>a nice present</u>.</li>
<li><b>Indirect object</b>: người nhận / hưởng lợi → She gave <u>her friend</u> a nice present.</li>
<li>Có thể đảo: She gave a nice present <b>to</b> her friend.</li>
<li>Không phải câu nào cũng có IO: He kicked <u>the ball</u>. (chỉ có DO)</li></ul>
<p>Động từ hay đi với 2 tân ngữ: give, send, show, bring, buy, tell, teach, offer, lend.</p>`,
      examples: ['I sent my parents a letter. (IO: my parents – DO: a letter)', 'The teacher showed us a video.', 'They brought their cousins some food.'] },
    { id: 'w-frag', title: 'Sentence fragments – Câu cụt & cách sửa',
      body: `<p>Một câu hoàn chỉnh cần <b>chủ ngữ + động từ chia thì</b> và <b>trọn ý</b>. Các lỗi hay gặp:</p>
<ol><li><b>Mệnh đề phụ đứng một mình:</b> Because he was tired. → thêm mệnh đề chính: <i>Because he was tired, he went to bed early.</i></li>
<li><b>Cụm “to V” đứng một mình:</b> To find a good job. → <i>I study English to find a good job.</i></li>
<li><b>Thiếu vị ngữ chính:</b> My little brother, who loves cartoons. → <i>…, watches TV every day.</i></li>
<li><b>Cụm V-ing thiếu chủ ngữ & động từ:</b> Running down the street. → <i>She is running down the street.</i></li>
<li><b>Thiếu động từ to be:</b> The man a teacher. → <i>The man is a teacher.</i></li></ol>
<p>Ngoài ra tránh <b>run-on</b> (2 câu dính nhau không dấu): I like tea I drink it every day → I like tea, <b>so</b> I drink it every day.</p>`,
      examples: ['Because he was tired, he went to bed early.', 'I study English to find a good job.', 'She is running down the street.', 'The man is a teacher.'] },
    { id: 'w-para', title: 'Viết đoạn văn – Paragraph',
      body: `<p>Đoạn văn chuẩn (80–150 từ) có 3 phần:</p>
<ol><li><b>Topic sentence</b> – câu chủ đề: nêu ý chính. <i>My favourite place in my city is Tao Dan Park.</i></li>
<li><b>Supporting sentences</b> – 2–3 ý hỗ trợ, mỗi ý có ví dụ. Dùng: <b>First, Second, Also, In addition, For example</b>.</li>
<li><b>Concluding sentence</b> – nhắc lại ý chính: <b>In conclusion / Overall,</b> …</li></ol>
<p><b>Câu ghép</b> với liên từ: <b>and</b> (thêm ý), <b>but</b> (trái ý), <b>so</b> (kết quả), <b>or</b> (lựa chọn), <b>because</b> (lý do). Đặt dấu phẩy trước and/but/so khi nối 2 mệnh đề độc lập.</p>
<p><b>Viết hoa</b>: chữ đầu câu, “I”, tên riêng, ngày/tháng, quốc gia, ngôn ngữ (Monday, May, Vietnam, English). <b>Dấu câu</b>: mỗi câu kết thúc bằng . ? !</p>`,
      examples: ['I like my neighbourhood because it is quiet and safe.', 'The café is small, but the coffee is excellent.', 'It was raining, so we stayed at home.'] }
  ],
  vocab: [
    ['environment','n','/ɪnˈvaɪrənmənt/','môi trường','We need to protect the environment for our children.'],
    ['energy','n','/ˈenədʒi/','năng lượng','Solar panels produce clean energy.'],
    ['transport','n','/ˈtrænspɔːt/','giao thông, phương tiện đi lại','Public transport in the city is cheap.'],
    ['available','adj','/əˈveɪləbl/','có sẵn','Is this room available tonight?'],
    ['location','n','/ləʊˈkeɪʃn/','vị trí, địa điểm','The hotel is in a great location.'],
    ['called','adj','/kɔːld/','được gọi là, có tên là','The building is called Landmark 81.'],
    ['generation','n','/ˌdʒenəˈreɪʃn/','thế hệ','My generation uses smartphones every day.'],
    ['security','n','/sɪˈkjʊərəti/','an ninh, sự an toàn','Airport security checks every bag.'],
    ['anticipate','v','/ænˈtɪsɪpeɪt/','dự đoán, lường trước','We didn’t anticipate winning this match.'],
    ['avoid','v','/əˈvɔɪd/','tránh','Let’s avoid being late.'],
    ['consider','v','/kənˈsɪdə(r)/','cân nhắc, xem xét','She never considered moving to England.'],
    ['delay','v','/dɪˈleɪ/','hoãn, trì hoãn','We delayed moving to the new house until spring.'],
    ['deny','v','/dɪˈnaɪ/','phủ nhận','He denied stealing the car.'],
    ['discuss','v','/dɪˈskʌs/','thảo luận','We discussed buying a bigger apartment.'],
    ['postpone','v','/pəˈspəʊn/','hoãn lại','I have never postponed doing my homework.'],
    ['fancy','v','/ˈfænsi/','thích, muốn (thân mật)','I don’t fancy cooking dinner tonight.'],
    ['mind','v','/maɪnd/','phiền, ngại','Do you mind waiting for me?'],
    ['give up','phr v','/ɡɪv ʌp/','từ bỏ','You should give up drinking too much coffee.'],
    ['complete','v','/kəmˈpliːt/','hoàn thành','He completed baking the apple pie.'],
    ['demand','v','/dɪˈmɑːnd/','yêu cầu, đòi hỏi','I demand that he apologize immediately.'],
    ['advisable','adj','/ədˈvaɪzəbl/','nên làm, đáng làm','It is advisable that you submit it early.'],
    ['submit','v','/səbˈmɪt/','nộp','Please submit your application today.'],
    ['apologize','v','/əˈpɒlədʒaɪz/','xin lỗi','He apologized for being late.'],
    ['subject','n','/ˈsʌbdʒɪkt/','chủ ngữ','“The little boy” is the complete subject.'],
    ['predicate','n','/ˈpredɪkət/','vị ngữ','“kicked the ball” is the predicate.'],
    ['object','n','/ˈɒbdʒɪkt/','tân ngữ','“a letter” is the direct object.'],
    ['fragment','n','/ˈfræɡmənt/','câu cụt, mảnh câu','“Because he was tired.” is a fragment.'],
    ['paragraph','n','/ˈpærəɡrɑːf/','đoạn văn','Write a paragraph about your hometown.'],
    ['topic sentence','n','/ˈtɒpɪk ˈsentəns/','câu chủ đề','Start with a clear topic sentence.'],
    ['conclusion','n','/kənˈkluːʒn/','phần kết luận','In conclusion, I love my city.']
  ],
  // MCQ: [câu hỏi, [lựa chọn], index đáp án, giải thích, bài]
  quiz: [
    ['She is interested in ___ English.', ['learn','learning','to learning','learned'],1,'Sau giới từ “in” dùng V-ing.','w-ger'],
    ['My boss made me ___ the contract.', ['review','to review','reviewing','reviewed'],0,'make + O + V nguyên mẫu không to.','w-bare'],
    ['May we ___ in?', ['coming','to come','come','came'],2,'Sau modal “may” dùng V nguyên mẫu.','w-bare'],
    ['He suggested that she ___ the report.', ['submit','submits','submitting','to submit'],0,'Thức giả định: suggest that + S + V₁ (không thêm -s).','w-bare'],
    ['The documents are ___ the desk.', ['in','on','at','to'],1,'Trên bề mặt → on the desk.','w-prep'],
    ['I usually travel ___ a taxi.', ['in','on','at','by the'],0,'Xe nhỏ, ngồi bên trong → in a taxi.','w-prep'],
    ['We need to protect the ___ for our children.', ['generation','location','environment','security'],2,'protect the environment = bảo vệ môi trường.','w-ger'],
    ['She has never considered ___ abroad.', ['move','moving','to moving','moved'],1,'consider + V-ing.','w-ger'],
    ['Do you mind ___ the window?', ['open','to open','opening','opened'],2,'mind + V-ing.','w-ger'],
    ['We discussed ___ a bigger apartment.', ['buy','to buy','buying','bought'],2,'discuss + V-ing.','w-ger'],
    ['I can’t help ___ when I watch this film.', ['laugh','laughing','to laugh','laughed'],1,'can’t help + V-ing = không nhịn được.','w-ger'],
    ['He is good ___ cooking.', ['in','on','at','for'],2,'good at + V-ing.','w-ger'],
    ['___ in the forest, I saw two snakes.', ['Walk','Walking','To walking','Walked'],1,'Cụm phân từ hiện tại đầu câu, cùng chủ ngữ “I”.','w-ger'],
    ['Did you hear the baby ___?', ['cry','to cry','cries','cried'],0,'hear + O + V₁ (nghe trọn hành động).','w-bare'],
    ['Let me ___ the house, please.', ['checking','to check','check','checked'],2,'let + O + V₁.','w-bare'],
    ['It is necessary that he ___ on time.', ['be','is','being','to be'],0,'It is necessary that + S + V₁ → “be”.','w-bare'],
    ['My mother has me ___ this letter.', ['write','to write','writing','wrote'],0,'have + người + V₁ (nhờ/bảo ai làm).','w-bare'],
    ['We waited ___ the bus stop for 20 minutes.', ['on','in','at','into'],2,'Một điểm cụ thể → at the bus stop.','w-prep'],
    ['There are many cars ___ the parking lot.', ['on','in','at','to'],1,'Khu vực có ranh giới → in the parking lot.','w-prep'],
    ['There is a picture ___ the wall.', ['in','at','on','over'],2,'Bề mặt → on the wall.','w-prep'],
    ['In “The noisy crowd cheered loudly”, “The noisy crowd” is a ___.', ['simple subject','complete subject','compound subject','predicate'],1,'Toàn bộ cụm chủ ngữ = complete subject.','w-parts'],
    ['In “Cats and dogs make great pets”, “Cats and dogs” is a ___.', ['simple subject','complete predicate','compound subject','direct object'],2,'Hai chủ ngữ nối bằng “and” = compound subject.','w-parts'],
    ['In “He runs every morning”, “He” is a ___.', ['simple subject','compound subject','indirect object','linking verb'],0,'Một từ trung tâm làm chủ ngữ = simple subject.','w-parts'],
    ['The complete predicate of “She has been working very hard” is ___.', ['She','has been','has been working very hard','very hard'],2,'Vị ngữ đầy đủ = động từ + mọi thành phần sau.','w-parts'],
    ['“To travel the world is her dream.” The subject is ___.', ['her dream','To travel','To travel the world','the world'],2,'Cụm nguyên mẫu đóng vai trò chủ ngữ.','w-parts'],
    ['“The soup tastes delicious.” – “tastes” is a ___ verb.', ['transitive','intransitive','linking','helping'],2,'Nối chủ ngữ với tính chất (≈ is delicious).','w-verbs'],
    ['“Several tourists arrived early.” – “arrived” is a ___ verb.', ['transitive','intransitive','linking','helping'],1,'Không có tân ngữ trực tiếp → nội động từ.','w-verbs'],
    ['“Our team collected survey data.” – “collected” is a ___ verb.', ['transitive','intransitive','linking','helping'],0,'Có tân ngữ “survey data” → ngoại động từ.','w-verbs'],
    ['“You should review your notes.” – “should” is a ___ verb.', ['transitive','intransitive','linking','helping'],3,'should hỗ trợ động từ chính review → trợ động từ.','w-verbs'],
    ['“The sky grew dark.” – “grew” is a ___ verb.', ['transitive','intransitive','linking','helping'],2,'grew dark ≈ became dark → linking.','w-verbs'],
    ['“She gave her friend a nice present.” The direct object is ___.', ['She','her friend','a nice present','gave'],2,'Vật được trao = DO.','w-obj'],
    ['“I sent my parents a letter.” The indirect object is ___.', ['I','my parents','a letter','sent'],1,'Người nhận = IO.','w-obj'],
    ['“He kicked the ball.” The indirect object is ___.', ['He','the ball','kicked','There is no indirect object'],3,'Chỉ có DO “the ball”.','w-obj'],
    ['“The teacher showed us a video.” “us” is the ___.', ['subject','direct object','indirect object','predicate'],2,'us = người nhận → IO.','w-obj'],
    ['Which is a complete sentence?', ['Because he was tired.','To find a good job.','The man is a teacher.','Running down the street.'],2,'Có chủ ngữ + động từ chia thì + trọn ý.','w-frag'],
    ['Which is a sentence fragment?', ['She is running down the street.','My little brother, who loves cartoons.','I study English.','He went to bed early.'],1,'Thiếu vị ngữ chính cho “My little brother”.','w-frag'],
    ['Choose the best correction: “The man a teacher.”', ['The man a teacher is.','The man is a teacher.','The man, a teacher.','A teacher the man.'],1,'Thiếu động từ nối “is”.','w-frag'],
    ['“I like tea I drink it every day.” Best correction:', ['I like tea, I drink it every day.','I like tea, so I drink it every day.','I like tea so, I drink it every day.','I like tea. so I drink it every day.'],1,'Nối 2 mệnh đề bằng “, so”.','w-para'],
    ['Which sentence is the best topic sentence?', ['For example, it has a pool.','My hometown is a wonderful place to live.','In conclusion, I love it.','Also, the food is cheap.'],1,'Câu chủ đề nêu ý chính của cả đoạn.','w-para'],
    ['Which word needs a capital letter?', ['monday','apple','city','coffee'],0,'Thứ trong tuần viết hoa: Monday.','w-para'],
    ['The café is small, ___ the coffee is excellent.', ['and','but','so','or'],1,'Hai ý trái ngược → but.','w-para'],
    ['It was raining, ___ we stayed at home.', ['but','or','so','because'],2,'Kết quả → so.','w-para']
  ],
  // Sắp xếp câu (đề cương Bài 1 & 3)
  order: [
    'We didn’t anticipate winning this match.', 'Let’s avoid being late.', 'I can’t help counting those calories.',
    'He completed baking the apple pie.', 'She never considered moving to England.', 'We delayed moving to the new house until spring.',
    'He will deny stealing that car.', 'We discussed buying a bigger apartment.', 'May we come in?', 'This romantic film made me cry.',
    'Did you see him fall from the cliff?', 'My mother has me write this letter.', 'I demand that he apologize immediately.',
    'It is advisable that you submit your application as soon as possible.'
  ],
  // Sửa câu cụt (tự luận – so với đáp án mẫu)
  fix: [
    ['Because he was tired.', 'Because he was tired, he went to bed early.'],
    ['To find a good job.', 'I study English to find a good job.'],
    ['My little brother, who loves cartoons.', 'My little brother, who loves cartoons, watches TV every day.'],
    ['Running down the street.', 'She is running down the street.'],
    ['The man a teacher.', 'The man is a teacher.'],
    ['When I finish my homework.', 'When I finish my homework, I will watch TV.'],
    ['I love my new apartment it is very quiet.', 'I love my new apartment because it is very quiet.'],
    ['After the meeting with my clients.', 'After the meeting with my clients, I went home.']
  ],
  tasks: [
    { prompt: 'Write a paragraph (80–120 words) about your favourite place in your city.',
      outline: 'Câu chủ đề: tên + vị trí → Ý 1: trông như thế nào (there is/are) → Ý 2: chị làm gì ở đó → Ý 3: vì sao thích → Kết luận.',
      model: 'My favourite place in Ho Chi Minh City is Landmark 81. It is in Binh Thanh District, near the Saigon River. First, it is a very tall and modern building, and there are many shops and restaurants inside. Second, I often go there with my family at the weekend. We walk along the river, and we have dinner at a nice restaurant on the first floor. Also, the view from the top is amazing at night. In conclusion, Landmark 81 is a wonderful place to relax, so I always enjoy visiting it.' },
    { prompt: 'Write a paragraph (80–120 words) about your daily routine.',
      outline: 'Câu chủ đề → buổi sáng (usually/always) → buổi chiều/làm việc → buổi tối/học tiếng Anh → kết luận.',
      model: 'My daily routine is busy but interesting. I usually get up at six o’clock and have breakfast with my children. Then I drive my car to work. I work as a lawyer, so I often meet clients and read contracts in the morning. In the afternoon, I sometimes go to court or visit companies. In the evening, I have dinner with my family, and then I study English for one hour. I always practice speaking and writing before bed. Overall, my day is long, but I enjoy learning something new every day.' },
    { prompt: 'Write a paragraph (80–120 words) about protecting the environment.',
      outline: 'Câu chủ đề: vì sao quan trọng → Ý 1: dùng ít nhựa → Ý 2: tiết kiệm năng lượng → Ý 3: phương tiện công cộng → kết luận.',
      model: 'Protecting the environment is very important for the next generation. First, we should avoid using plastic bags. For example, I always bring my own bag to the supermarket. Second, we can save energy at home. I turn off the lights and the air conditioner when I leave a room. In addition, people should use public transport or ride a bike instead of driving a car every day. This helps reduce air pollution in big cities. In conclusion, small actions can make a big difference, so everyone should start today.' },
    { prompt: 'Write a paragraph (80–120 words) about your favourite food and drink.',
      outline: 'Câu chủ đề → món ăn yêu thích + lý do → đồ uống → khi nào ăn/uống → kết luận.',
      model: 'My favourite food is Vietnamese pho. It is a noodle soup with beef, herbs and a delicious broth. I usually eat pho for breakfast on Sunday mornings, because it is hot and healthy. My children love it too, so we often go to a small restaurant near our house. My favourite drink is coffee. I drink a cup of iced milk coffee every day before work. When I am stressed, I also eat some chocolate. In conclusion, good food and drinks make me happy and give me energy for a busy day.' }
  ]
};

NNA.speaking = {
  id: 'speaking', name: 'Speaking', icon: '🗣️', color: '#e2557a',
  lessons: [
    { id: 's-invite', title: 'Rủ rê & hẹn gặp (Card 1)',
      body: `<table><tr><th>Mục đích</th><th>Mẫu câu</th></tr>
<tr><td>Rủ</td><td>Let’s go for a coffee. / Would you like to have dinner? / How about this weekend?</td></tr>
<tr><td>Đồng ý</td><td>That sounds great! / Good idea. / Yes, I’d love to! / This weekend is good for me.</td></tr>
<tr><td>Từ chối lịch sự</td><td>Sorry, I’m busy tonight. I have to work late.</td></tr>
<tr><td>Hẹn giờ, chỗ</td><td>What time? – Is nine a.m. OK? / Let’s meet at the café.</td></tr>
<tr><td>Chào kết thúc</td><td>See you there! / See you later!</td></tr></table>`,
      examples: ['Let’s go for a coffee this evening.', 'That sounds great, but sorry, I’m busy tonight.', 'How about tomorrow or this weekend?', 'Is nine a.m. OK?'] },
    { id: 's-food', title: 'Đồ ăn & đồ uống yêu thích',
      body: `<ul><li>What are your favourite foods? – My favourite food is <b>rice and vegetables</b>.</li>
<li>And what about drinks? – I like <b>coconut water</b>. And you?</li>
<li>Tần suất: I <b>usually / often / sometimes</b> drink coffee every day.</li>
<li>Cảm xúc: <b>When I’m stressed</b>, I often eat something sweet, like chocolate and candy.</li>
<li>Đồng tình: Really? <b>Me too!</b> / Exactly!</li></ul>`,
      examples: ['My favourite food is rice and vegetables.', 'When I’m stressed, I often eat something sweet.', 'I usually drink coffee every day.'] },
    { id: 's-home', title: 'Tả nhà & khu phố – There is / There are (Card 2)',
      body: `<ul><li><b>There is</b> + a/an + danh từ số ít: There’s a sofa, a small table and a TV.</li>
<li><b>There are</b> + some/many + danh từ số nhiều: There are some plants near the window.</li>
<li>Hỏi: <b>Is there</b> a park near your house? – Yes, there is. / No, there isn’t.</li>
<li><b>Are there any</b> good restaurants? – Yes, there are. / No, there aren’t.</li>
<li>Mời: <b>Would you like</b> to visit me? / Would you like something to drink? – <b>Here you are.</b></li></ul>`,
      examples: ['There’s a sofa, a small table and a TV.', 'There are some shops and a supermarket on this street.', 'Is there a park near your house? – Yes, there is.', 'Are there any good restaurants? – Yes, there are.'] },
    { id: 's-rest', title: 'Gọi món ở nhà hàng – some / any (Card 3)',
      body: `<table><tr><th>Phục vụ (waiter)</th><th>Khách (customer)</th></tr>
<tr><td>Good evening! Welcome. Here’s the menu.</td><td>Thank you. I’m very hungry and thirsty!</td></tr>
<tr><td>Are you ready to order?</td><td>Do you have <b>any</b> chicken?</td></tr>
<tr><td>Yes, we have <b>some</b> grilled chicken.</td><td>For my main course, the grilled chicken, please.</td></tr>
<tr><td>And for your side dish?</td><td>Is there <b>any</b> salad?</td></tr>
<tr><td>What would you like to drink?</td><td>An orange juice, please.</td></tr>
<tr><td>Sure. Here you are.</td><td>Excuse me. Can I have the bill, please?</td></tr></table>
<p><b>some</b>: câu khẳng định & lời mời; <b>any</b>: câu hỏi & phủ định.</p>`,
      examples: ['Are you ready to order?', 'Do you have any chicken?', 'For my main course, the grilled chicken, please.', 'Can I have the bill, please?'] },
    { id: 's-tips', title: 'Mẹo thi nói theo cặp',
      body: `<ol><li><b>Mở đầu tự nhiên</b>: chào + hỏi thăm (Hello! How are you today?).</li>
<li><b>Trả lời 2 câu</b>: 1 câu trả lời + 1 câu mở rộng (vì sao / ví dụ / khi nào).</li>
<li><b>Hỏi lại bạn</b>: And you? / What about you? – giữ hội thoại liên tục.</li>
<li><b>Từ nối khi cần nghĩ</b>: Well…, Let me think…, Actually…</li>
<li><b>Không nghe rõ</b>: Sorry, could you say that again, please?</li>
<li><b>Kết thúc</b>: OK, see you there! / Thank you!</li></ol>
<p>Nói chậm, rõ âm cuối (-s, -ed), nhìn bạn diễn và mỉm cười.</p>`,
      examples: ['Well, let me think…', 'Sorry, could you say that again, please?', 'What about you?'] }
  ],
  vocab: [
    ['relax','v','/rɪˈlæks/','thư giãn','I want to relax after work.'],
    ['tired','adj','/ˈtaɪəd/','mệt','I’m very tired after work today.'],
    ['busy','adj','/ˈbɪzi/','bận','Sorry, I’m busy tonight.'],
    ['housework','n','/ˈhaʊswɜːk/','việc nhà','I need to do housework.'],
    ['weekend','n','/ˌwiːkˈend/','cuối tuần','This weekend is good for me.'],
    ['quiet','adj','/ˈkwaɪət/','yên tĩnh','It’s quiet and the coffee is great.'],
    ['favourite','adj','/ˈfeɪvərɪt/','yêu thích','My favourite food is rice and vegetables.'],
    ['vegetables','n','/ˈvedʒtəblz/','rau củ','I eat vegetables every day.'],
    ['coconut water','n','/ˈkəʊkənʌt ˈwɔːtə/','nước dừa','I like coconut water.'],
    ['stressed','adj','/strest/','căng thẳng','When I’m stressed, I eat chocolate.'],
    ['sweet','adj','/swiːt/','ngọt; đồ ngọt','I often eat something sweet.'],
    ['apartment','n','/əˈpɑːtmənt/','căn hộ','I’ve just moved to a new apartment.'],
    ['living room','n','/ˈlɪvɪŋ ruːm/','phòng khách','There’s a sofa in the living room.'],
    ['wardrobe','n','/ˈwɔːdrəʊb/','tủ quần áo','There’s a bed and a wardrobe.'],
    ['plant','n','/plɑːnt/','cây cảnh','There are some plants near the window.'],
    ['neighbourhood','n','/ˈneɪbəhʊd/','khu phố, khu dân cư','Do you like the neighbourhood?'],
    ['supermarket','n','/ˈsuːpəmɑːkɪt/','siêu thị','There’s a supermarket on this street.'],
    ['lovely','adj','/ˈlʌvli/','đáng yêu, xinh xắn','Your new home is lovely!'],
    ['menu','n','/ˈmenjuː/','thực đơn','Here’s the menu.'],
    ['hungry','adj','/ˈhʌŋɡri/','đói','I’m very hungry.'],
    ['thirsty','adj','/ˈθɜːsti/','khát','I’m hungry and thirsty.'],
    ['order','v','/ˈɔːdə(r)/','gọi món','Are you ready to order?'],
    ['grilled','adj','/ɡrɪld/','nướng','We have some grilled chicken.'],
    ['main course','n','/meɪn kɔːs/','món chính','For my main course, the chicken, please.'],
    ['side dish','n','/saɪd dɪʃ/','món phụ, món ăn kèm','And for your side dish?'],
    ['bill','n','/bɪl/','hoá đơn','Can I have the bill, please?']
  ],
  quiz: [
    ['Your friend says: “Let’s go for a coffee.” You agree:', ['That sounds great!','Here you are.','I’m busy.','Excuse me.'],0,'Đồng ý lời rủ: That sounds great!','s-invite'],
    ['You can’t go tonight. Say politely:', ['No.','Sorry, I’m busy tonight.','I don’t like you.','Go away.'],1,'Từ chối lịch sự: Sorry + lý do.','s-invite'],
    ['Suggest another time:', ['How about this weekend?','What is weekend?','Weekend is.','Are you weekend?'],0,'How about + thời gian?','s-invite'],
    ['“Is nine a.m. OK?” – Best answer:', ['Yes, there is.','OK. Let’s meet at the café.','I like coffee.','Here you are.'],1,'Đồng ý giờ hẹn và chốt địa điểm.','s-invite'],
    ['There ___ some plants near the window.', ['is','are','be','has'],1,'plants số nhiều → there are.','s-home'],
    ['There ___ a sofa and a TV in the living room.', ['is','are','have','be'],0,'Liệt kê bắt đầu bằng danh từ số ít → there is (There’s a sofa…).','s-home'],
    ['Is there a park near your house? – Yes, ___.', ['there are','there is','it is','is there'],1,'Trả lời ngắn: Yes, there is.','s-home'],
    ['Are there ___ good restaurants?', ['some','any','a','much'],1,'Câu hỏi → any.','s-rest'],
    ['We have ___ grilled chicken.', ['any','some','a','many'],1,'Câu khẳng định → some.','s-rest'],
    ['The waiter asks: “___ to order?”', ['Are you ready','Do you ready','Is you ready','Are you readying'],0,'Are you ready to order?','s-rest'],
    ['You want to pay. You say:', ['Can I have the bill, please?','Can I have the menu bill?','Give money.','Here you are.'],0,'Xin hoá đơn: Can I have the bill, please?','s-rest'],
    ['Offering a drink to a guest:', ['Would you like something to drink?','Do you drink something?','You want drink?','Drink, please?'],0,'Mời lịch sự: Would you like…?','s-home'],
    ['Giving something to someone, you say:', ['Here you are.','There you is.','Take it you.','This is.'],0,'Đưa đồ cho ai: Here you are.','s-home'],
    ['When I’m stressed, I often eat something ___.', ['sweet','sweetly','sweets of','sweeten'],0,'something + tính từ: something sweet.','s-food'],
    ['A: I usually drink coffee every day. B: Really? ___!', ['Me too','I too','Me also is','So I'],0,'Đồng tình thân mật: Me too!','s-food'],
    ['You didn’t hear clearly. You say:', ['What?','Sorry, could you say that again, please?','Repeat!','Again you.'],1,'Hỏi lại lịch sự.','s-tips']
  ],
  // Hội thoại Card 1–3 (Talk 1-1.docx). A = Ngọc, B = Thủy
  cards: [
    { title: 'Card 1 – Making plans & favourite food', lines: [
      ['B','Hello Ngọc. How are you today?'],
      ['A','I’m very tired after work today. I want to relax. Let’s go for a coffee or have dinner this evening.'],
      ['B','That sounds great, but sorry, I’m busy tonight. I have to work late. I need to do housework. How about tomorrow or this weekend?'],
      ['A','This weekend is good for me. What time?'],
      ['B','Is nine a.m. OK?'],
      ['A','OK. Let’s meet at the supermarket. It’s quiet and the coffee is great.'],
      ['B','Good idea. I like that café.'],
      ['A','What are your favourite foods?'],
      ['B','My favourite food is rice and vegetables. I also like mango and kiwi.'],
      ['A','And what about drinks?'],
      ['B','I like coconut water. And you?'],
      ['A','When I’m stressed, I often eat something sweet, like chocolate and candy. I usually drink coffee every day.'],
      ['B','Really? Me too! The café this weekend is perfect for you!'],
      ['A','Exactly! OK, see you there.'],
      ['B','See you later!'] ] },
    { title: 'Card 2 – My new apartment', lines: [
      ['A','Hi Thủy! I’ve just moved to a new apartment. Would you like to visit me this Sunday?'],
      ['B','Yes, I’d love to!'],
      ['A','Welcome! Come in, please.'],
      ['B','Wow, it’s beautiful! What’s in your living room?'],
      ['A','There’s a sofa, a small table and a TV. There are some plants near the window.'],
      ['B','I love the plants. What about your bedroom?'],
      ['A','It’s small. There’s a bed, a wardrobe and a desk. I have a lot of books.'],
      ['B','Nice! Do you like the neighbourhood?'],
      ['A','Yes, I do. It’s quiet. There are some shops and a supermarket on this street.'],
      ['B','Is there a park near your house?'],
      ['A','Yes, there is. I go for a walk there every evening.'],
      ['B','Are there any good restaurants?'],
      ['A','Yes, there are. There’s also a nice café near the park.'],
      ['B','Great!'],
      ['A','Would you like something to drink? I have tea and coconut water.'],
      ['B','Coconut water, please. Thank you.'],
      ['A','Here you are.'],
      ['B','Your new home is lovely!'],
      ['A','Thank you, Thủy!'] ] },
    { title: 'Card 3 – Eating out at a restaurant', lines: [
      ['A','Good evening! Welcome. Here’s the menu.'],
      ['B','Thank you. I’m very hungry and thirsty!'],
      ['A','Are you ready to order?'],
      ['B','Do you have any chicken?'],
      ['A','Yes, we have some grilled chicken.'],
      ['B','OK. For my main course, the grilled chicken, please.'],
      ['A','And for your side dish?'],
      ['B','Is there any salad?'],
      ['A','Yes, there is. We have some green salad.'],
      ['B','A green salad, please.'],
      ['A','What would you like to drink?'],
      ['B','An orange juice, please.'],
      ['B','Excuse me. Can I have the bill, please?'],
      ['A','Sure. Here you are.'],
      ['B','Thank you!'] ] }
  ],
  // Hỏi – đáp tự do (trả lời 2 câu)
  qa: [
    ['What kind of transport do you use?', 'I usually drive my car to work. Sometimes, I take a taxi when I meet clients.'],
    ['What is your generation doing to protect the environment?', 'We are helping to protect the environment by using less plastic and saving energy.'],
    ['What’s your favourite building? Where is its location?', 'My favourite building is Landmark 81. It is in Ho Chi Minh City, near the Saigon River.'],
    ['What do you usually do at the weekend?', 'I usually spend time with my family. We often go to a café or a park.'],
    ['What are your favourite foods?', 'My favourite food is pho. I also like fresh fruit, like mango and kiwi.'],
    ['Describe your living room.', 'There’s a big sofa and a TV. There are some plants near the window.'],
    ['Is there a park near your house?', 'Yes, there is. I go for a walk there every evening.'],
    ['What do you do when you are stressed?', 'When I’m stressed, I drink coffee and listen to music. Sometimes I eat something sweet.'],
    ['What would you like to order?', 'For my main course, the grilled chicken, please. And an orange juice.'],
    ['Why are you studying English?', 'I study English because I want to work with foreign clients. It is also useful when I travel.']
  ]
};
