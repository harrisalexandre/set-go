// id: [como regular, postura, evite]
const DICAS={
"Leg_Press": [
"Encoste lombar e quadril no banco. Pés na largura do quadril, pontas um pouco para fora, no meio da plataforma. Mais alto pega mais glúteo; mais baixo, mais coxa.",
"Desça até uns 90° nos joelhos, na linha dos pés. Empurre pelo pé inteiro.",
"Tirar o quadril do banco, levantar o calcanhar ou travar os joelhos."
],
"Smith_Machine_Squat": [
"Barra no alto das costas, não no pescoço. Pés um pouco à frente da barra. Coloque as travas de segurança.",
"Sente para trás, peito aberto, desça até a coxa ficar paralela ao chão.",
"Joelhos caindo para dentro e calcanhar saindo do chão."
],
"Hack_Squat": [
"Costas e ombros bem encostados. Pés na largura do quadril, um pouco à frente.",
"Destrave, desça controlando até uns 90° e suba sem travar.",
"Descolar a lombar do apoio e pés muito baixos."
],
"Leg_Extensions": [
"Joelho alinhado com o eixo do aparelho. Rolo logo acima do tornozelo. Encosto ajustado para a coxa ficar toda apoiada. Braço começa com o joelho a uns 90°.",
"Segure nas alças, estenda, pare 1 segundo em cima e desça devagar.",
"Tirar o quadril do banco e jogar o peso com impulso."
],
"Barbell_Squat": [
"Suportes na altura do peito e travas logo abaixo do fim do movimento. Barra no trapézio.",
"Pés na largura dos ombros, abdômen firme, joelhos acompanhando os pés.",
"Arredondar as costas e subir empinando o quadril primeiro."
],
"Goblet_Squat": [
"Segure um halter junto ao peito, cotovelos para baixo.",
"Desça entre os joelhos com o tronco ereto.",
"Afastar o peso do corpo e tirar o calcanhar do chão."
],
"Bodyweight_Squat": [
"Pés na largura dos ombros, pontas um pouco para fora.",
"Quadril para trás e para baixo, peito aberto, braços à frente.",
"Joelhos para dentro."
],
"Bodyweight_Walking_Lunge": [
"Espaço livre à frente.",
"Passo longo, joelho de trás quase toca o chão, tronco reto.",
"Passo curto demais e joelho da frente torcendo."
],
"Split_Squat_with_Dumbbells": [
"Apoie o peito do pé de trás num banco na altura do joelho. Pé da frente bem adiante.",
"Desça na vertical, peso no pé da frente.",
"Banco muito alto e pé da frente perto demais."
],
"Freehand_Jump_Squat": [
"Tênis firme e piso sem escorregar.",
"Agache, salte e aterrisse macio dobrando os joelhos.",
"Cair com as pernas esticadas."
],
"Barbell_Hip_Thrust": [
"Banco na altura logo abaixo das escápulas. Barra sobre o quadril com almofada. Pés na largura do quadril: no topo, canela na vertical.",
"Queixo para o peito, empurre pelos calcanhares e aperte o glúteo no topo.",
"Arquear a lombar para subir mais."
],
"Thigh_Abductor": [
"Encosto reto, apoios na parte de fora dos joelhos, abertura inicial confortável.",
"Abra controlando, segure 1 segundo e volte sem bater as placas.",
"Usar impulso do tronco."
],
"One-Legged_Cable_Kickback": [
"Polia na posição mais baixa, tornozeleira bem presa. Segure no aparelho.",
"Leve a perna para trás apertando o glúteo, tronco levemente inclinado.",
"Girar o quadril e arquear a lombar."
],
"Pull_Through": [
"Polia baixa com corda, de costas para o aparelho, um passo à frente.",
"Dobre o quadril levando-o para trás e estenda apertando o glúteo.",
"Agachar em vez de dobrar o quadril e puxar com os braços."
],
"Butt_Lift_Bridge": [
"Deitada, joelhos dobrados, pés perto do quadril.",
"Suba o quadril até alinhar com os joelhos e aperte o glúteo.",
"Empurrar com a lombar."
],
"Single_Leg_Glute_Bridge": [
"Um pé no chão, outra perna estendida.",
"Suba sem deixar o quadril cair para um lado.",
"Fazer rápido e sem controle."
],
"Glute_Kickback": [
"Quatro apoios, mãos abaixo dos ombros.",
"Leve a perna para trás e para cima, abdômen firme.",
"Arquear a lombar."
],
"Step-up_with_Knee_Raise": [
"Banco firme, na altura do joelho ou menor.",
"Pise com o pé inteiro, suba pela perna de cima e eleve o outro joelho.",
"Pegar impulso com a perna de baixo."
],
"Flutter_Kicks": [
"Barriga para baixo num banco ou no chão, quadril apoiado.",
"Alterne as pernas estendidas com o glúteo contraído.",
"Forçar o pescoço e a lombar."
],
"Romanian_Deadlift": [
"Barra junto às coxas, pés na largura do quadril.",
"Joelhos levemente dobrados, quadril para trás, costas retas, barra rente às pernas até sentir alongar.",
"Arredondar as costas."
],
"Seated_Leg_Curl": [
"Joelho alinhado com o eixo. Rolo logo acima do calcanhar. Apoio de coxa bem travado.",
"Puxe até embaixo, segure e volte devagar.",
"Soltar o peso na volta e levantar o quadril."
],
"Lying_Leg_Curls": [
"Joelhos logo fora do banco, alinhados ao eixo. Rolo acima do calcanhar.",
"Quadril colado no banco, puxe em direção ao glúteo.",
"Levantar o quadril para ajudar."
],
"Stiff-Legged_Dumbbell_Deadlift": [
"Halteres à frente das coxas.",
"Quadril para trás, costas retas, pesos rentes às pernas.",
"Arredondar a coluna para alcançar o chão."
],
"Floor_Glute-Ham_Raise": [
"Ajoelhe numa almofada e prenda os tornozelos em algo firme.",
"Desça o corpo reto, devagar, e use as mãos para voltar.",
"Dobrar o quadril."
],
"Natural_Glute_Ham_Raise": [
"Ajoelhe numa almofada com alguém ou algo firme segurando os pés.",
"Corpo em linha do joelho à cabeça, desça controlando.",
"Cair sem controle."
],
"Hyperextensions_With_No_Hyperextension_Bench": [
"Banco com alguém segurando as pernas, quadril na borda.",
"Desça o tronco e suba até alinhar com o corpo.",
"Passar da linha e hiperestender a lombar."
],
"Standing_Calf_Raises": [
"Ombreiras na altura certa e ponta dos pés na plataforma, calcanhar livre.",
"Desça bem o calcanhar, suba o máximo e segure.",
"Quicar no fundo e dobrar os joelhos."
],
"Seated_Calf_Raise": [
"Apoio sobre a coxa, perto do joelho. Ponta dos pés na plataforma.",
"Amplitude completa, pausa em cima.",
"Fazer meio movimento."
],
"Calf_Press_On_The_Leg_Press_Machine": [
"Só a ponta dos pés na parte de baixo da plataforma. Mantenha a trava de segurança.",
"Empurre só com o tornozelo, joelho quase reto.",
"Travar o joelho e deixar o pé escorregar."
],
"Smith_Machine_Calf_Raise": [
"Anilha ou degrau sob a ponta dos pés, barra no alto das costas.",
"Suba e desça o calcanhar por completo.",
"Mexer o quadril."
],
"Standing_Dumbbell_Calf_Raise": [
"Ponta dos pés num degrau, apoio para equilíbrio.",
"Suba alto, desça devagar.",
"Fazer rápido."
],
"Calf_Raises_-_With_Bands": [
"Pise no elástico e segure as pontas na altura dos ombros.",
"Suba na ponta dos pés e segure 1 segundo.",
"Perder a tensão do elástico."
],
"Calf_Raise_On_A_Dumbbell": [
"Halter firme que não role, apoio na parede.",
"Desça e suba o calcanhar devagar.",
"Usar peso instável sem apoio."
],
"Rocking_Standing_Calf_Raise": [
"Pés na largura do quadril.",
"Alterne entre ponta dos pés e calcanhares.",
"Balançar o tronco."
],
"Cable_Crunch": [
"Corda na polia alta, ajoelhada de frente.",
"Enrole o tronco levando os cotovelos às coxas, quadril parado.",
"Puxar com os braços ou sentar para trás."
],
"Crunches": [
"Joelhos dobrados, mãos ao lado da cabeça.",
"Tire só as escápulas do chão, soltando o ar.",
"Puxar o pescoço."
],
"Plank": [
"Cotovelos abaixo dos ombros.",
"Corpo em linha, glúteo e abdômen firmes, respire.",
"Quadril caindo ou empinado."
],
"Dead_Bug": [
"Deitada, braços para cima, joelhos a 90°.",
"Estenda braço e perna opostos com a lombar colada no chão.",
"Deixar a lombar levantar."
],
"Air_Bike": [
"Deitada, mãos ao lado da cabeça.",
"Cotovelo em direção ao joelho oposto, devagar.",
"Puxar a cabeça."
],
"Barbell_Bench_Press_-_Medium_Grip": [
"Olhos abaixo da barra, pés no chão, travas ajustadas.",
"Escápulas juntas, barra desce na linha do peito.",
"Quicar a barra no peito e treinar pesado sem ajuda."
],
"Incline_Dumbbell_Press": [
"Banco entre 30° e 45°.",
"Desça até a altura do peito, punhos retos.",
"Banco em pé demais."
],
"Butterfly": [
"Banco na altura em que as mãos ficam na linha do peito.",
"Cotovelos levemente dobrados, feche sem bater.",
"Abrir além do confortável para o ombro."
],
"Leverage_Chest_Press": [
"Pegadores na altura do meio do peito.",
"Escápulas no encosto, empurre sem travar o cotovelo.",
"Tirar as costas do apoio."
],
"Cable_Crossover": [
"Polias acima dos ombros, um pé à frente.",
"Feche os braços em arco à frente do peito.",
"Dobrar e esticar o cotovelo como num supino."
],
"Pushups": [
"Mãos um pouco mais abertas que os ombros. Se precisar, apoie os joelhos.",
"Corpo em linha, peito até perto do chão.",
"Quadril caído."
],
"Incline_Push-Up": [
"Mãos num banco firme. Quanto mais alto, mais fácil.",
"Corpo reto, desça o peito até o banco.",
"Banco que escorrega."
],
"Decline_Push-Up": [
"Pés no banco, mãos no chão.",
"Abdômen firme, desça controlando.",
"Arquear a lombar."
],
"Push-Up_Wide": [
"Mãos bem abertas, sem passar do confortável.",
"Cotovelos a uns 45° do corpo.",
"Cotovelos totalmente abertos."
],
"Dumbbell_Shoulder_Press": [
"Encosto quase reto, halteres na altura das orelhas.",
"Empurre para cima sem arquear as costas.",
"Bater os halteres e travar o cotovelo."
],
"Side_Lateral_Raise": [
"Em pé, halteres ao lado do corpo.",
"Suba até a altura do ombro, cotovelo levemente dobrado.",
"Balançar o tronco e subir os ombros."
],
"Face_Pull": [
"Polia na altura do rosto, com corda.",
"Puxe em direção à testa abrindo os cotovelos.",
"Inclinar o corpo para trás."
],
"Arnold_Dumbbell_Press": [
"Sentada com encosto, palmas viradas para você.",
"Gire os punhos enquanto empurra.",
"Peso alto demais."
],
"Front_Dumbbell_Raise": [
"Halteres à frente das coxas.",
"Suba até a linha do ombro, devagar.",
"Usar impulso."
],
"Shoulder_Press_-_With_Bands": [
"Pise no elástico, mãos na altura dos ombros.",
"Empurre para cima com abdômen firme.",
"Arquear a lombar."
],
"Lateral_Raise_-_With_Bands": [
"Pise no elástico, pontas nas mãos.",
"Suba até a altura do ombro.",
"Encolher o pescoço."
],
"Wide-Grip_Lat_Pulldown": [
"Rolo travando as coxas. Pegada um pouco além dos ombros.",
"Puxe a barra até o alto do peito, cotovelos para baixo.",
"Puxar atrás da nuca e deitar o tronco."
],
"Seated_Cable_Rows": [
"Pés apoiados, joelhos levemente dobrados.",
"Peito aberto, puxe até o abdômen juntando as escápulas.",
"Balançar o tronco."
],
"Bent_Over_Barbell_Row": [
"Tronco inclinado, joelhos dobrados.",
"Barra em direção ao umbigo, costas retas.",
"Arredondar a lombar."
],
"Pullups": [
"Barra firme; use banco ou elástico de apoio se precisar.",
"Suba levando o peito à barra, desça até estender.",
"Balançar o corpo."
],
"One-Arm_Dumbbell_Row": [
"Joelho e mão no banco, costas paralelas ao chão.",
"Puxe o cotovelo em direção ao quadril.",
"Girar o tronco."
],
"Bent_Over_Two-Dumbbell_Row": [
"Tronco inclinado, peso em cada mão.",
"Puxe os cotovelos para trás, rente ao corpo.",
"Costas curvadas."
],
"Back_Flyes_-_With_Bands": [
"Prenda o elástico à frente, na altura do peito.",
"Abra os braços juntando as escápulas.",
"Dobrar muito o cotovelo."
],
"Band_Pull_Apart": [
"Segure o elástico à frente, braços estendidos.",
"Abra até o elástico tocar o peito.",
"Subir os ombros."
],
"Triceps_Pushdown": [
"Polia alta, cotovelos colados ao corpo.",
"Estenda até embaixo, só o antebraço se move.",
"Abrir os cotovelos e usar o peso do corpo."
],
"EZ-Bar_Skullcrusher": [
"Deitada no banco, braços para cima.",
"Desça a barra em direção à testa, cotovelos parados.",
"Carga alta sem ajuda."
],
"Bench_Dips": [
"Mãos na borda de um banco firme, quadril perto dele.",
"Desça até uns 90° no cotovelo.",
"Descer demais e forçar o ombro."
],
"Dips_-_Triceps_Version": [
"Barras paralelas, tronco ereto.",
"Desça controlando até 90° e suba.",
"Encolher os ombros."
],
"Push-Ups_-_Close_Triceps_Position": [
"Mãos juntas na largura dos ombros ou menos.",
"Cotovelos rentes ao corpo.",
"Abrir os cotovelos."
],
"Standing_Towel_Triceps_Extension": [
"Segure uma toalha atrás da cabeça.",
"Estenda os braços fazendo resistência com a outra mão.",
"Mexer os ombros."
],
"Band_Skull_Crusher": [
"Prenda o elástico atrás da cabeça, deitada.",
"Estenda o antebraço com o cotovelo parado.",
"Abrir os cotovelos."
],
"Barbell_Curl": [
"Em pé, pegada na largura dos ombros.",
"Cotovelos ao lado do corpo, suba e desça devagar.",
"Jogar o quadril."
],
"Hammer_Curls": [
"Palmas viradas uma para a outra.",
"Suba sem mover o cotovelo.",
"Balançar."
],
"Dumbbell_Bicep_Curl": [
"Pesos ao lado do corpo, palmas à frente.",
"Suba até perto do ombro e desça até estender.",
"Usar impulso."
],
"Concentration_Curls": [
"Sentada, cotovelo apoiado na parte de dentro da coxa.",
"Suba devagar e aperte no topo.",
"Ajudar com o tronco."
],
"Chin-Up": [
"Palmas viradas para você; apoio se precisar.",
"Suba até o queixo passar a barra.",
"Meio movimento."
]
};
