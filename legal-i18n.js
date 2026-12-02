/**
 * Angel Fish — privacy / terms / support copy in 10 languages.
 * Detects ?lang=, localStorage.angelFishLang, then the device language.
 */
(function (w) {
  'use strict';

  var LANG_META = {
  "en": {
    "label": "English",
    "dir": "ltr"
  },
  "es": {
    "label": "Español",
    "dir": "ltr"
  },
  "pt": {
    "label": "Português",
    "dir": "ltr"
  },
  "fr": {
    "label": "Français",
    "dir": "ltr"
  },
  "de": {
    "label": "Deutsch",
    "dir": "ltr"
  },
  "hi": {
    "label": "हिन्दी",
    "dir": "ltr"
  },
  "ja": {
    "label": "日本語",
    "dir": "ltr"
  },
  "ko": {
    "label": "한국어",
    "dir": "ltr"
  },
  "zh": {
    "label": "中文",
    "dir": "ltr"
  },
  "ar": {
    "label": "العربية",
    "dir": "rtl"
  }
};

  var ORDER = ['en', 'es', 'pt', 'fr', 'de', 'hi', 'ja', 'ko', 'zh', 'ar'];

  var PAGES = {
    "en": {
      "back": "← Back to game",
      "privacy": {
        "docTitle": "Privacy — Angel Fish",
        "h1": "Privacy Policy",
        "intro": "Angel Fish is a game by <strong>Coralveil Studio</strong>. This page explains what the game keeps on your phone, what it sends, and who receives it. You don’t need an account to play.",
        "h_device": "What stays on your phone",
        "device": [
          "Your coins, best score, highest level, friends, worlds, Logbook and badges",
          "Goals and the daily gift",
          "Your settings: sound, music, vibration, reduce motion and language",
          "The daily reminder, if you turn it on: your phone shows it at 6 pm. Nothing is sent to us.",
          "Cloud save, where available: a copy of your progress is kept in your own iCloud (iPhone) or Google Play Games (Android) account, so a new phone can get it back. Apple or Google keeps it; we never see it."
        ],
        "after_device": "We don’t run servers, so we never receive any of this.",
        "h_not": "What we don’t collect",
        "not_list": [
          "Your name, email, contacts or photos",
          "Accounts or logins: Angel Fish has none",
          "Our own analytics: we don’t track how you play"
        ],
        "h_ads": "Ads",
        "ads": "Google AdMob shows ads in the game. To choose ads, count them and prevent fraud, Google may collect your phone’s advertising ID, approximate location (from your internet address), how you interact with ads, and basic device and crash details. Where the law requires it, such as in the EU and UK, the game asks for your consent first; you can change your choice in <strong>Settings → Privacy choices</strong>. On iPhone, Apple asks whether the game may track you, and you can say no. Ads are set to suit all ages. Learn more: <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=en\">How Google uses information from apps</a>.",
        "h_gc": "Purchases, Game Center and Play Games",
        "gc": "Purchases are handled by Apple or Google; we never see your payment details. If you are signed in to Game Center (iPhone) or Google Play Games (Android), the game sends your best score and highest level there for the leaderboards. They keep it under your account; we never receive it.",
        "h_reset": "Delete your data",
        "reset": "Use <strong>Settings → Reset progress</strong> to delete your progress on this phone. Deleting the game deletes it too. A cloud copy stays in your iCloud or Google account until you delete it there.",
        "h_contact": "Contact",
        "contact": "Questions? Email <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> or see <a class=\"inline\" href=\"./support.html\">Help</a>.",
        "note": "Last updated: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "Terms — Angel Fish",
        "h1": "Terms of Use",
        "intro": "By playing Angel Fish, a game by Coralveil Studio, you agree to these terms.",
        "h_game": "The game",
        "game": [
          "Angel Fish is provided “as is”, for fun.",
          "Coins, friends and worlds have <strong>no cash value</strong> and can’t be exchanged for money.",
          "Purchases go through the App Store or Google Play, under their rules."
        ],
        "h_fair": "Fair play",
        "fair": "Don’t change or hack the game to cheat. We may change the game’s balance in updates.",
        "h_privacy": "Privacy",
        "privacy": "See the <a class=\"inline\" href=\"./privacy.html\">Privacy Policy</a>. Your progress stays on your phone (and in your own iCloud or Google account if Cloud save is on).",
        "h_contact": "Contact",
        "contact": "<a class=\"inline\" href=\"./support.html\">Help</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "Last updated: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "Help — Angel Fish",
        "h1": "Help",
        "intro": "Angel Fish by Coralveil Studio. Plays offline.",
        "h_play": "How to play",
        "play": [
          "<strong>Tap</strong> to fly up into the sky. <strong>Tap again</strong> to dive into the sea.",
          "<strong>Gold</strong> gives points and coins. <strong>Red</strong> ends the run, unless a shield or a heart saves you.",
          "Pick up a <strong>Shield</strong>, a <strong>Heart</strong> (up to 5) or a <strong>Magnet</strong>. Each friend has its own power.",
          "Every 5 levels a <strong>Storm</strong> (sky) or a <strong>Whale</strong> (sea) comes. Keep out of its red aim line until it leaves.",
          "Stay on the water line to <strong>Skim</strong> for a few extra points.",
          "Pick <strong>Easy</strong>, <strong>Medium</strong> or <strong>Hard</strong> on the home screen. Try <strong>Coral Crossing</strong> and the <strong>Daily run</strong> too."
        ],
        "h_coins": "Coins, friends and worlds",
        "coins": [
          "Earn coins by playing, finishing <strong>Goals</strong> and opening the daily gift. The <strong>Shop</strong> has coin packs.",
          "Collect friends from 10,000. Each has a power; spend coins to make it stronger.",
          "There are 30 worlds. A world opens when you reach its level, or you can open it early in the <strong>Worlds</strong> list.",
          "After a crash, tap <strong>Continue</strong> to keep your run going.",
          "New phone? <strong>Shop → Restore purchases</strong> brings back what you bought."
        ],
        "h_settings": "Settings",
        "settings": [
          "Sound, music, vibration, reduce motion, bigger text, language and more.",
          "<strong>Daily reminder</strong>: one notification at 6 pm on days you haven’t played. It’s off until you turn it on.",
          "<strong>Cloud save</strong>, where available, keeps a copy of your progress in your own iCloud or Google Play Games account.",
          "How to play, Privacy, Terms and Help open inside the game."
        ],
        "h_lost": "Lost your progress?",
        "lost": "Your progress is saved on your phone. Before you change phones, open <strong>Settings → Backup code</strong>, tap <strong>Copy backup code</strong> and keep it in Notes. On the new phone, open the same screen and tap <strong>Paste backup code</strong>. With <strong>Cloud save</strong> on, a new phone can also get your progress back. Deleting the game or <strong>Reset progress</strong> removes the save on that phone.",
        "h_contact": "Still need help?",
        "contact": "Email <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> and tell us your phone model. The <strong>Contact us</strong> button in Settings starts the email with the game version filled in.",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "es": {
      "back": "← Volver al juego",
      "privacy": {
        "docTitle": "Privacidad — Angel Fish",
        "h1": "Política de privacidad",
        "intro": "Angel Fish es un juego de <strong>Coralveil Studio</strong>. Esta página explica qué guarda el juego en tu teléfono, qué envía y quién lo recibe. No necesitas una cuenta para jugar.",
        "h_device": "Lo que queda en tu teléfono",
        "device": [
          "Tus monedas, mejor puntuación, nivel más alto, amigos, mundos, Diario e insignias",
          "Las metas y el regalo diario",
          "Tus ajustes: sonido, música, vibración, reducir movimiento e idioma",
          "El recordatorio diario, si lo activas: tu teléfono lo muestra a las 18:00. No se nos envía nada.",
          "Guardado en la nube, donde esté disponible: una copia de tu progreso se guarda en tu propia cuenta de iCloud (iPhone) o Google Play Juegos (Android), para que un teléfono nuevo pueda recuperarla. La guarda Apple o Google; nosotros nunca la vemos."
        ],
        "after_device": "No tenemos servidores, así que nunca recibimos nada de esto.",
        "h_not": "Lo que no recopilamos",
        "not_list": [
          "Tu nombre, correo, contactos o fotos",
          "Cuentas o inicios de sesión: Angel Fish no tiene",
          "Analíticas propias: no seguimos cómo juegas"
        ],
        "h_ads": "Anuncios",
        "ads": "Google AdMob muestra anuncios en el juego. Para elegir los anuncios, contarlos y evitar fraudes, Google puede recopilar el identificador de publicidad de tu teléfono, tu ubicación aproximada (a partir de tu dirección de internet), cómo interactúas con los anuncios y datos básicos del dispositivo y de errores. Donde la ley lo exige, como en la UE y el Reino Unido, el juego te pide permiso primero; puedes cambiar tu elección en <strong>Ajustes → Opciones de privacidad</strong>. En iPhone, Apple te pregunta si el juego puede rastrearte, y puedes decir que no. Los anuncios están ajustados para todas las edades. Más información: <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=es\">Cómo usa Google la información de las apps</a>.",
        "h_gc": "Compras, Game Center y Play Juegos",
        "gc": "Apple o Google gestionan las compras; nunca vemos tus datos de pago. Si has iniciado sesión en Game Center (iPhone) o Google Play Juegos (Android), el juego envía allí tu mejor puntuación y tu nivel más alto para las clasificaciones. Lo guardan en tu cuenta; nosotros nunca lo recibimos.",
        "h_reset": "Borrar tus datos",
        "reset": "Usa <strong>Ajustes → Reiniciar progreso</strong> para borrar tu progreso en este teléfono. Borrar el juego también lo elimina. Una copia en la nube se queda en tu cuenta de iCloud o Google hasta que la borres allí.",
        "h_contact": "Contacto",
        "contact": "¿Preguntas? Escribe a <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> o mira la <a class=\"inline\" href=\"./support.html\">Ayuda</a>.",
        "note": "Última actualización: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "Términos — Angel Fish",
        "h1": "Términos de uso",
        "intro": "Al jugar a Angel Fish, un juego de Coralveil Studio, aceptas estos términos.",
        "h_game": "El juego",
        "game": [
          "Angel Fish se ofrece «tal cual», para divertirse.",
          "Las monedas, los amigos y los mundos <strong>no tienen valor en dinero</strong> y no se pueden cambiar por dinero.",
          "Las compras se hacen a través de App Store o Google Play, según sus normas."
        ],
        "h_fair": "Juego limpio",
        "fair": "No modifiques ni hackees el juego para hacer trampas. Podemos ajustar el equilibrio del juego en las actualizaciones.",
        "h_privacy": "Privacidad",
        "privacy": "Consulta la <a class=\"inline\" href=\"./privacy.html\">Política de privacidad</a>. Tu progreso se queda en tu teléfono (y en tu propia cuenta de iCloud o Google si el guardado en la nube está activado).",
        "h_contact": "Contacto",
        "contact": "<a class=\"inline\" href=\"./support.html\">Ayuda</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "Última actualización: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "Ayuda — Angel Fish",
        "h1": "Ayuda",
        "intro": "Angel Fish de Coralveil Studio. Se juega sin conexión.",
        "h_play": "Cómo jugar",
        "play": [
          "<strong>Toca</strong> para subir al cielo. <strong>Toca otra vez</strong> para bajar al mar.",
          "Lo <strong>dorado</strong> da puntos y monedas. Lo <strong>rojo</strong> termina la partida, salvo que te salve un escudo o un corazón.",
          "Recoge un <strong>escudo</strong>, un <strong>corazón</strong> (hasta 5) o un <strong>imán</strong>. Cada amigo tiene su propio poder.",
          "Cada 5 niveles llega una <strong>Tormenta</strong> (cielo) o una <strong>Ballena</strong> (mar). Aléjate de su línea roja hasta que se vaya.",
          "Quédate sobre la línea del agua para ir a <strong>Raso</strong> y ganar unos puntos más.",
          "Elige <strong>Fácil</strong>, <strong>Medio</strong> o <strong>Difícil</strong> en la pantalla de inicio. Prueba también la <strong>Travesía coralina</strong> y la <strong>Ronda diaria</strong>."
        ],
        "h_coins": "Monedas, amigos y mundos",
        "coins": [
          "Gana monedas jugando, cumpliendo <strong>Metas</strong> y abriendo el regalo diario. La <strong>Tienda</strong> tiene packs de monedas.",
          "Colecciona amigos entre 10.000. Cada uno tiene un poder; gasta monedas para hacerlo más fuerte.",
          "Hay 30 mundos. Un mundo se abre cuando llegas a su nivel, o puedes abrirlo antes en la lista de <strong>Mundos</strong>.",
          "Tras un choque, toca <strong>Continuar</strong> para seguir con tu partida.",
          "¿Teléfono nuevo? <strong>Tienda → Restaurar compras</strong> recupera lo que compraste."
        ],
        "h_settings": "Ajustes",
        "settings": [
          "Sonido, música, vibración, reducir movimiento, texto más grande, idioma y más.",
          "<strong>Recordatorio diario</strong>: una notificación a las 18:00 los días que no has jugado. Está apagado hasta que lo activas.",
          "El <strong>guardado en la nube</strong>, donde esté disponible, guarda una copia de tu progreso en tu propia cuenta de iCloud o Google Play Juegos.",
          "Cómo jugar, Privacidad, Términos y Ayuda se abren dentro del juego."
        ],
        "h_lost": "¿Perdiste tu progreso?",
        "lost": "Tu progreso se guarda en tu teléfono. Antes de cambiar de teléfono, abre <strong>Ajustes → Código de copia</strong>, toca <strong>Copiar código</strong> y guárdalo en Notas. En el teléfono nuevo, abre la misma pantalla y toca <strong>Pegar código</strong>. Con el <strong>guardado en la nube</strong> activado, un teléfono nuevo también puede recuperar tu progreso. Borrar el juego o <strong>Reiniciar progreso</strong> elimina la partida guardada en ese teléfono.",
        "h_contact": "¿Sigues necesitando ayuda?",
        "contact": "Escribe a <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> y dinos el modelo de tu teléfono. El botón <strong>Contáctanos</strong> de Ajustes abre el correo con la versión del juego ya puesta.",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "pt": {
      "back": "← Voltar ao jogo",
      "privacy": {
        "docTitle": "Privacidade — Angel Fish",
        "h1": "Política de privacidade",
        "intro": "Angel Fish é um jogo da <strong>Coralveil Studio</strong>. Esta página explica o que o jogo guarda no seu telefone, o que envia e quem recebe. Você não precisa de conta para jogar.",
        "h_device": "O que fica no seu telefone",
        "device": [
          "Suas moedas, melhor pontuação, nível mais alto, amigos, mundos, Diário e emblemas",
          "As metas e o presente diário",
          "Suas configurações: som, música, vibração, reduzir movimento e idioma",
          "O lembrete diário, se você ativar: seu telefone o mostra às 18:00. Nada é enviado para nós.",
          "Salvar na nuvem, onde estiver disponível: uma cópia do seu progresso fica na sua própria conta do iCloud (iPhone) ou do Google Play Games (Android), para que um telefone novo possa recuperá-la. A Apple ou o Google a guarda; nós nunca a vemos."
        ],
        "after_device": "Não temos servidores, então nunca recebemos nada disso.",
        "h_not": "O que não coletamos",
        "not_list": [
          "Seu nome, e-mail, contatos ou fotos",
          "Contas ou logins: o Angel Fish não tem",
          "Análises próprias: não acompanhamos como você joga"
        ],
        "h_ads": "Anúncios",
        "ads": "O Google AdMob mostra anúncios no jogo. Para escolher os anúncios, contá-los e evitar fraudes, o Google pode coletar o ID de publicidade do seu telefone, sua localização aproximada (a partir do seu endereço de internet), como você interage com os anúncios e dados básicos do aparelho e de falhas. Onde a lei exige, como na UE e no Reino Unido, o jogo pede seu consentimento antes; você pode mudar sua escolha em <strong>Configurações → Opções de privacidade</strong>. No iPhone, a Apple pergunta se o jogo pode rastrear você, e você pode dizer não. Os anúncios são ajustados para todas as idades. Saiba mais: <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=pt-BR\">Como o Google usa informações de apps</a>.",
        "h_gc": "Compras, Game Center e Play Games",
        "gc": "As compras são feitas pela Apple ou pelo Google; nunca vemos seus dados de pagamento. Se você estiver conectado ao Game Center (iPhone) ou ao Google Play Games (Android), o jogo envia para lá sua melhor pontuação e seu nível mais alto para as classificações. Eles guardam isso na sua conta; nós nunca recebemos.",
        "h_reset": "Apagar seus dados",
        "reset": "Use <strong>Configurações → Redefinir progresso</strong> para apagar seu progresso neste telefone. Apagar o jogo também o remove. Uma cópia na nuvem fica na sua conta do iCloud ou do Google até você apagá-la lá.",
        "h_contact": "Contato",
        "contact": "Dúvidas? Escreva para <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> ou veja a <a class=\"inline\" href=\"./support.html\">Ajuda</a>.",
        "note": "Última atualização: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "Termos — Angel Fish",
        "h1": "Termos de uso",
        "intro": "Ao jogar Angel Fish, um jogo da Coralveil Studio, você aceita estes termos.",
        "h_game": "O jogo",
        "game": [
          "Angel Fish é oferecido “como está”, para diversão.",
          "Moedas, amigos e mundos <strong>não têm valor em dinheiro</strong> e não podem ser trocados por dinheiro.",
          "As compras são feitas pela App Store ou pelo Google Play, segundo as regras deles."
        ],
        "h_fair": "Jogo limpo",
        "fair": "Não modifique nem hackeie o jogo para trapacear. Podemos ajustar o equilíbrio do jogo nas atualizações.",
        "h_privacy": "Privacidade",
        "privacy": "Veja a <a class=\"inline\" href=\"./privacy.html\">Política de privacidade</a>. Seu progresso fica no seu telefone (e na sua própria conta do iCloud ou do Google se Salvar na nuvem estiver ativado).",
        "h_contact": "Contato",
        "contact": "<a class=\"inline\" href=\"./support.html\">Ajuda</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "Última atualização: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "Ajuda — Angel Fish",
        "h1": "Ajuda",
        "intro": "Angel Fish da Coralveil Studio. Funciona sem internet.",
        "h_play": "Como jogar",
        "play": [
          "<strong>Toque</strong> para subir ao céu. <strong>Toque de novo</strong> para mergulhar no mar.",
          "O <strong>dourado</strong> dá pontos e moedas. O <strong>vermelho</strong> termina a partida, a não ser que um escudo ou um coração salve você.",
          "Pegue um <strong>escudo</strong>, um <strong>coração</strong> (até 5) ou um <strong>ímã</strong>. Cada amigo tem seu próprio poder.",
          "A cada 5 níveis chega uma <strong>Tempestade</strong> (céu) ou uma <strong>Baleia</strong> (mar). Fique longe da linha vermelha dela até ela ir embora.",
          "Fique sobre a linha da água para ir <strong>Raso</strong> e ganhar alguns pontos a mais.",
          "Escolha <strong>Fácil</strong>, <strong>Médio</strong> ou <strong>Difícil</strong> na tela inicial. Experimente também a <strong>Travessia dos corais</strong> e a <strong>Volta diária</strong>."
        ],
        "h_coins": "Moedas, amigos e mundos",
        "coins": [
          "Ganhe moedas jogando, cumprindo <strong>Metas</strong> e abrindo o presente diário. A <strong>Loja</strong> tem pacotes de moedas.",
          "Colecione amigos entre 10.000. Cada um tem um poder; gaste moedas para deixá-lo mais forte.",
          "São 30 mundos. Um mundo abre quando você chega ao nível dele, ou você pode abri-lo antes na lista de <strong>Mundos</strong>.",
          "Depois de uma batida, toque em <strong>Continuar</strong> para seguir na partida.",
          "Telefone novo? <strong>Loja → Restaurar compras</strong> traz de volta o que você comprou."
        ],
        "h_settings": "Configurações",
        "settings": [
          "Som, música, vibração, reduzir movimento, texto maior, idioma e mais.",
          "<strong>Lembrete diário</strong>: uma notificação às 18:00 nos dias em que você não jogou. Fica desligado até você ativar.",
          "<strong>Salvar na nuvem</strong>, onde estiver disponível, guarda uma cópia do seu progresso na sua própria conta do iCloud ou do Google Play Games.",
          "Como jogar, Privacidade, Termos e Ajuda abrem dentro do jogo."
        ],
        "h_lost": "Perdeu seu progresso?",
        "lost": "Seu progresso fica salvo no telefone. Antes de trocar de telefone, abra <strong>Configurações → Código de backup</strong>, toque em <strong>Copiar código</strong> e guarde-o nas Notas. No telefone novo, abra a mesma tela e toque em <strong>Colar código</strong>. Com <strong>Salvar na nuvem</strong> ativado, um telefone novo também pode recuperar seu progresso. Apagar o jogo ou <strong>Redefinir progresso</strong> remove o salvamento daquele telefone.",
        "h_contact": "Ainda precisa de ajuda?",
        "contact": "Escreva para <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> e diga o modelo do seu telefone. O botão <strong>Fale conosco</strong> em Configurações abre o e-mail com a versão do jogo já preenchida.",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "fr": {
      "back": "← Retour au jeu",
      "privacy": {
        "docTitle": "Confidentialité — Angel Fish",
        "h1": "Politique de confidentialité",
        "intro": "Angel Fish est un jeu de <strong>Coralveil Studio</strong>. Cette page explique ce que le jeu garde sur ton téléphone, ce qu’il envoie et qui le reçoit. Aucun compte n’est nécessaire pour jouer.",
        "h_device": "Ce qui reste sur ton téléphone",
        "device": [
          "Tes pièces, ton meilleur score, ton niveau le plus haut, tes amis, tes mondes, ton Journal et tes badges",
          "Les objectifs et le cadeau du jour",
          "Tes réglages : son, musique, vibration, réduction des animations et langue",
          "Le rappel quotidien, si tu l’actives : ton téléphone l’affiche à 18 h. Rien ne nous est envoyé.",
          "La sauvegarde cloud, si elle est disponible : une copie de ta progression est gardée dans ton propre compte iCloud (iPhone) ou Google Play Jeux (Android), pour qu’un nouveau téléphone puisse la récupérer. Apple ou Google la garde ; nous ne la voyons jamais."
        ],
        "after_device": "Nous n’avons pas de serveurs, donc nous ne recevons rien de tout cela.",
        "h_not": "Ce que nous ne collectons pas",
        "not_list": [
          "Ton nom, ton e-mail, tes contacts ou tes photos",
          "Comptes ou connexions : Angel Fish n’en a pas",
          "Nos propres statistiques : nous ne suivons pas ta façon de jouer"
        ],
        "h_ads": "Publicités",
        "ads": "Google AdMob affiche des publicités dans le jeu. Pour choisir les publicités, les compter et éviter la fraude, Google peut collecter l’identifiant publicitaire de ton téléphone, ta position approximative (d’après ton adresse internet), tes interactions avec les publicités et des informations de base sur l’appareil et les plantages. Là où la loi l’exige, par exemple dans l’UE et au Royaume-Uni, le jeu te demande d’abord ton accord ; tu peux changer ton choix dans <strong>Réglages → Choix de confidentialité</strong>. Sur iPhone, Apple te demande si le jeu peut te suivre, et tu peux refuser. Les publicités sont réglées pour convenir à tous les âges. En savoir plus : <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=fr\">Comment Google utilise les informations des applications</a>.",
        "h_gc": "Achats, Game Center et Play Jeux",
        "gc": "Les achats passent par Apple ou Google ; nous ne voyons jamais tes informations de paiement. Si tu es connecté à Game Center (iPhone) ou à Google Play Jeux (Android), le jeu y envoie ton meilleur score et ton niveau le plus haut pour les classements. Ils les gardent dans ton compte ; nous ne les recevons jamais.",
        "h_reset": "Supprimer tes données",
        "reset": "Utilise <strong>Réglages → Réinitialiser la progression</strong> pour supprimer ta progression sur ce téléphone. Supprimer le jeu l’efface aussi. Une copie cloud reste dans ton compte iCloud ou Google jusqu’à ce que tu la supprimes là-bas.",
        "h_contact": "Contact",
        "contact": "Des questions ? Écris à <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> ou consulte l’<a class=\"inline\" href=\"./support.html\">Aide</a>.",
        "note": "Dernière mise à jour : 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "Conditions — Angel Fish",
        "h1": "Conditions d’utilisation",
        "intro": "En jouant à Angel Fish, un jeu de Coralveil Studio, tu acceptes ces conditions.",
        "h_game": "Le jeu",
        "game": [
          "Angel Fish est fourni « tel quel », pour s’amuser.",
          "Les pièces, les amis et les mondes <strong>n’ont aucune valeur en argent</strong> et ne peuvent pas être échangés contre de l’argent.",
          "Les achats passent par l’App Store ou Google Play, selon leurs règles."
        ],
        "h_fair": "Fair-play",
        "fair": "Ne modifie pas et ne pirate pas le jeu pour tricher. Nous pouvons ajuster l’équilibre du jeu dans les mises à jour.",
        "h_privacy": "Confidentialité",
        "privacy": "Voir la <a class=\"inline\" href=\"./privacy.html\">Politique de confidentialité</a>. Ta progression reste sur ton téléphone (et dans ton propre compte iCloud ou Google si la sauvegarde cloud est activée).",
        "h_contact": "Contact",
        "contact": "<a class=\"inline\" href=\"./support.html\">Aide</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "Dernière mise à jour : 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "Aide — Angel Fish",
        "h1": "Aide",
        "intro": "Angel Fish de Coralveil Studio. Se joue hors ligne.",
        "h_play": "Comment jouer",
        "play": [
          "<strong>Touche</strong> pour monter dans le ciel. <strong>Touche encore</strong> pour plonger dans la mer.",
          "L’<strong>or</strong> donne des points et des pièces. Le <strong>rouge</strong> termine la partie, sauf si un bouclier ou un cœur te sauve.",
          "Ramasse un <strong>bouclier</strong>, un <strong>cœur</strong> (jusqu’à 5) ou un <strong>aimant</strong>. Chaque ami a son propre pouvoir.",
          "Tous les 5 niveaux arrive une <strong>Tempête</strong> (ciel) ou une <strong>Baleine</strong> (mer). Reste loin de sa ligne rouge jusqu’à ce qu’elle parte.",
          "Reste sur la ligne de l’eau pour passer en <strong>Ras</strong> et gagner quelques points de plus.",
          "Choisis <strong>Facile</strong>, <strong>Moyen</strong> ou <strong>Difficile</strong> sur l’écran d’accueil. Essaie aussi la <strong>Traversée des coraux</strong> et la <strong>Course du jour</strong>."
        ],
        "h_coins": "Pièces, amis et mondes",
        "coins": [
          "Gagne des pièces en jouant, en terminant des <strong>Objectifs</strong> et en ouvrant le cadeau du jour. La <strong>Boutique</strong> propose des packs de pièces.",
          "Collectionne des amis parmi 10 000. Chacun a un pouvoir ; dépense des pièces pour le rendre plus fort.",
          "Il y a 30 mondes. Un monde s’ouvre quand tu atteins son niveau, ou tu peux l’ouvrir plus tôt dans la liste des <strong>Mondes</strong>.",
          "Après un choc, touche <strong>Continuer</strong> pour garder ta partie.",
          "Nouveau téléphone ? <strong>Boutique → Restaurer les achats</strong> te rend ce que tu as acheté."
        ],
        "h_settings": "Réglages",
        "settings": [
          "Son, musique, vibration, réduction des animations, texte plus grand, langue et plus.",
          "<strong>Rappel quotidien</strong> : une notification à 18 h les jours où tu n’as pas joué. Il est désactivé jusqu’à ce que tu l’actives.",
          "La <strong>sauvegarde cloud</strong>, si elle est disponible, garde une copie de ta progression dans ton propre compte iCloud ou Google Play Jeux.",
          "Comment jouer, Confidentialité, Conditions et Aide s’ouvrent dans le jeu."
        ],
        "h_lost": "Progression perdue ?",
        "lost": "Ta progression est enregistrée sur ton téléphone. Avant de changer de téléphone, ouvre <strong>Réglages → Code de sauvegarde</strong>, touche <strong>Copier le code</strong> et garde-le dans Notes. Sur le nouveau téléphone, ouvre le même écran et touche <strong>Coller le code</strong>. Avec la <strong>sauvegarde cloud</strong> activée, un nouveau téléphone peut aussi récupérer ta progression. Supprimer le jeu ou <strong>Réinitialiser la progression</strong> efface la sauvegarde de ce téléphone.",
        "h_contact": "Encore besoin d’aide ?",
        "contact": "Écris à <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> et indique le modèle de ton téléphone. Le bouton <strong>Nous contacter</strong> dans Réglages ouvre l’e-mail avec la version du jeu déjà remplie.",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "de": {
      "back": "← Zurück zum Spiel",
      "privacy": {
        "docTitle": "Datenschutz — Angel Fish",
        "h1": "Datenschutzerklärung",
        "intro": "Angel Fish ist ein Spiel von <strong>Coralveil Studio</strong>. Diese Seite erklärt, was das Spiel auf deinem Handy speichert, was es sendet und wer es erhält. Zum Spielen brauchst du kein Konto.",
        "h_device": "Was auf deinem Handy bleibt",
        "device": [
          "Deine Münzen, dein Bestwert, dein höchstes Level, Freunde, Welten, Logbuch und Abzeichen",
          "Ziele und das tägliche Geschenk",
          "Deine Einstellungen: Ton, Musik, Vibration, weniger Bewegung und Sprache",
          "Die tägliche Erinnerung, wenn du sie einschaltest: Dein Handy zeigt sie um 18 Uhr. Nichts wird an uns gesendet.",
          "Cloud-Speicher, wo verfügbar: Eine Kopie deines Fortschritts liegt in deinem eigenen iCloud-Konto (iPhone) oder Google-Play-Spiele-Konto (Android), damit ein neues Handy sie zurückholen kann. Apple oder Google speichert sie; wir sehen sie nie."
        ],
        "after_device": "Wir betreiben keine Server und erhalten daher nichts davon.",
        "h_not": "Was wir nicht sammeln",
        "not_list": [
          "Deinen Namen, deine E-Mail, Kontakte oder Fotos",
          "Konten oder Logins: Angel Fish hat keine",
          "Eigene Analysen: Wir verfolgen nicht, wie du spielst"
        ],
        "h_ads": "Werbung",
        "ads": "Google AdMob zeigt im Spiel Werbung. Um Anzeigen auszuwählen, zu zählen und Betrug zu verhindern, kann Google die Werbe-ID deines Handys, deinen ungefähren Standort (aus deiner Internetadresse), deine Interaktionen mit Anzeigen sowie einfache Geräte- und Absturzdaten erfassen. Wo das Gesetz es verlangt, etwa in der EU und im Vereinigten Königreich, fragt das Spiel zuerst nach deiner Einwilligung; du kannst deine Wahl unter <strong>Einstellungen → Datenschutz-Optionen</strong> ändern. Auf dem iPhone fragt Apple, ob das Spiel dich tracken darf, und du kannst ablehnen. Die Werbung ist für alle Altersgruppen eingestellt. Mehr dazu: <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=de\">Wie Google Informationen aus Apps nutzt</a>.",
        "h_gc": "Käufe, Game Center und Play Spiele",
        "gc": "Käufe laufen über Apple oder Google; wir sehen deine Zahlungsdaten nie. Wenn du bei Game Center (iPhone) oder Google Play Spiele (Android) angemeldet bist, sendet das Spiel deinen Bestwert und dein höchstes Level dorthin für die Bestenlisten. Sie speichern das in deinem Konto; wir erhalten es nie.",
        "h_reset": "Deine Daten löschen",
        "reset": "Mit <strong>Einstellungen → Fortschritt zurücksetzen</strong> löschst du deinen Fortschritt auf diesem Handy. Wenn du das Spiel löschst, ist er auch weg. Eine Cloud-Kopie bleibt in deinem iCloud- oder Google-Konto, bis du sie dort löschst.",
        "h_contact": "Kontakt",
        "contact": "Fragen? Schreib an <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> oder sieh in der <a class=\"inline\" href=\"./support.html\">Hilfe</a> nach.",
        "note": "Zuletzt aktualisiert: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "Nutzungsbedingungen — Angel Fish",
        "h1": "Nutzungsbedingungen",
        "intro": "Wenn du Angel Fish spielst, ein Spiel von Coralveil Studio, stimmst du diesen Bedingungen zu.",
        "h_game": "Das Spiel",
        "game": [
          "Angel Fish wird „wie besehen“ bereitgestellt, zum Spaß.",
          "Münzen, Freunde und Welten haben <strong>keinen Geldwert</strong> und können nicht gegen Geld getauscht werden.",
          "Käufe laufen über den App Store oder Google Play, nach deren Regeln."
        ],
        "h_fair": "Fair Play",
        "fair": "Verändere oder hacke das Spiel nicht, um zu schummeln. Wir können die Spielbalance in Updates anpassen.",
        "h_privacy": "Datenschutz",
        "privacy": "Siehe <a class=\"inline\" href=\"./privacy.html\">Datenschutzerklärung</a>. Dein Fortschritt bleibt auf deinem Handy (und in deinem eigenen iCloud- oder Google-Konto, wenn der Cloud-Speicher an ist).",
        "h_contact": "Kontakt",
        "contact": "<a class=\"inline\" href=\"./support.html\">Hilfe</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "Zuletzt aktualisiert: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "Hilfe — Angel Fish",
        "h1": "Hilfe",
        "intro": "Angel Fish von Coralveil Studio. Läuft offline.",
        "h_play": "So wird gespielt",
        "play": [
          "<strong>Tippe</strong>, um in den Himmel zu fliegen. <strong>Tippe noch einmal</strong>, um ins Meer zu tauchen.",
          "<strong>Gold</strong> bringt Punkte und Münzen. <strong>Rot</strong> beendet die Runde, außer ein Schild oder ein Herz rettet dich.",
          "Sammle einen <strong>Schild</strong>, ein <strong>Herz</strong> (bis zu 5) oder einen <strong>Magneten</strong>. Jeder Freund hat seine eigene Kraft.",
          "Alle 5 Level kommt ein <strong>Sturm</strong> (Himmel) oder ein <strong>Wal</strong> (Meer). Bleib weg von seiner roten Ziellinie, bis er verschwindet.",
          "Bleib auf der Wasserlinie, um zu <strong>Streifen</strong> und ein paar Extrapunkte zu holen.",
          "Wähle auf dem Startbildschirm <strong>Einfach</strong>, <strong>Mittel</strong> oder <strong>Schwer</strong>. Probier auch die <strong>Korallenpassage</strong> und den <strong>Tageslauf</strong>."
        ],
        "h_coins": "Münzen, Freunde und Welten",
        "coins": [
          "Verdiene Münzen beim Spielen, mit <strong>Zielen</strong> und mit dem täglichen Geschenk. Im <strong>Shop</strong> gibt es Münzpakete.",
          "Sammle Freunde aus 10.000. Jeder hat eine Kraft; mit Münzen machst du ihn stärker.",
          "Es gibt 30 Welten. Eine Welt öffnet sich, wenn du ihr Level erreichst, oder du öffnest sie früher in der Liste <strong>Welten</strong>.",
          "Nach einem Zusammenstoß tippst du auf <strong>Weiter</strong>, um deine Runde fortzusetzen.",
          "Neues Handy? <strong>Shop → Käufe wiederherstellen</strong> holt zurück, was du gekauft hast."
        ],
        "h_settings": "Einstellungen",
        "settings": [
          "Ton, Musik, Vibration, weniger Bewegung, größerer Text, Sprache und mehr.",
          "<strong>Tägliche Erinnerung</strong>: eine Mitteilung um 18 Uhr an Tagen, an denen du nicht gespielt hast. Sie ist aus, bis du sie einschaltest.",
          "Der <strong>Cloud-Speicher</strong> legt, wo verfügbar, eine Kopie deines Fortschritts in deinem eigenen iCloud- oder Google-Play-Spiele-Konto ab.",
          "So wird gespielt, Datenschutz, Nutzungsbedingungen und Hilfe öffnen sich im Spiel."
        ],
        "h_lost": "Fortschritt verloren?",
        "lost": "Dein Fortschritt ist auf deinem Handy gespeichert. Bevor du das Handy wechselst, öffne <strong>Einstellungen → Backup-Code</strong>, tippe auf <strong>Code kopieren</strong> und bewahre ihn in Notizen auf. Öffne auf dem neuen Handy denselben Bildschirm und tippe auf <strong>Code einfügen</strong>. Mit eingeschaltetem <strong>Cloud-Speicher</strong> kann ein neues Handy deinen Fortschritt auch zurückholen. Wenn du das Spiel löschst oder <strong>Fortschritt zurücksetzen</strong> wählst, ist der Spielstand auf diesem Handy weg.",
        "h_contact": "Brauchst du noch Hilfe?",
        "contact": "Schreib an <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> und nenne uns dein Handymodell. Der Knopf <strong>Kontakt</strong> in den Einstellungen öffnet die E-Mail mit der Spielversion schon eingetragen.",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "hi": {
      "back": "← खेल पर वापस",
      "privacy": {
        "docTitle": "गोपनीयता — Angel Fish",
        "h1": "गोपनीयता नीति",
        "intro": "Angel Fish, <strong>Coralveil Studio</strong> का गेम है। यह पेज बताता है कि गेम आपके फ़ोन पर क्या रखता है, क्या भेजता है और उसे कौन पाता है। खेलने के लिए किसी खाते की ज़रूरत नहीं है।",
        "h_device": "जो आपके फ़ोन पर रहता है",
        "device": [
          "आपके सिक्के, सबसे अच्छा स्कोर, सबसे ऊँचा लेवल, दोस्त, दुनियाएँ, लॉगबुक और बैज",
          "लक्ष्य और रोज़ का तोहफ़ा",
          "आपकी सेटिंग्स: आवाज़, संगीत, वाइब्रेशन, कम मोशन और भाषा",
          "रोज़ का रिमाइंडर, अगर आप इसे चालू करें: आपका फ़ोन इसे शाम 6 बजे दिखाता है। हमें कुछ नहीं भेजा जाता।",
          "क्लाउड सेव, जहाँ उपलब्ध हो: आपकी प्रगति की एक कॉपी आपके अपने iCloud (iPhone) या Google Play Games (Android) खाते में रहती है, ताकि नया फ़ोन उसे वापस ला सके। इसे Apple या Google रखता है; हम इसे कभी नहीं देखते।"
        ],
        "after_device": "हम कोई सर्वर नहीं चलाते, इसलिए इनमें से कुछ भी हमें कभी नहीं मिलता।",
        "h_not": "हम क्या इकट्ठा नहीं करते",
        "not_list": [
          "आपका नाम, ईमेल, संपर्क या फ़ोटो",
          "खाते या लॉगिन: Angel Fish में ये नहीं हैं",
          "अपना एनालिटिक्स: हम यह ट्रैक नहीं करते कि आप कैसे खेलते हैं"
        ],
        "h_ads": "विज्ञापन",
        "ads": "Google AdMob गेम में विज्ञापन दिखाता है। विज्ञापन चुनने, गिनने और धोखाधड़ी रोकने के लिए Google आपके फ़ोन की विज्ञापन ID, आपकी अनुमानित जगह (आपके इंटरनेट पते से), विज्ञापनों पर आपकी गतिविधि, और डिवाइस व क्रैश की बुनियादी जानकारी इकट्ठा कर सकता है। जहाँ क़ानून ज़रूरी बनाता है, जैसे EU और UK में, गेम पहले आपकी सहमति माँगता है; आप <strong>सेटिंग्स → गोपनीयता विकल्प</strong> में अपनी पसंद बदल सकते हैं। iPhone पर Apple पूछता है कि क्या गेम आपको ट्रैक कर सकता है, और आप मना कर सकते हैं। विज्ञापन हर उम्र के लिए ठीक रहने वाले सेट हैं। और जानें: <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=hi\">Google ऐप्स की जानकारी का इस्तेमाल कैसे करता है</a>।",
        "h_gc": "ख़रीदारी, Game Center और Play Games",
        "gc": "ख़रीदारी Apple या Google संभालते हैं; हम आपकी भुगतान जानकारी कभी नहीं देखते। अगर आप Game Center (iPhone) या Google Play Games (Android) में साइन इन हैं, तो गेम लीडरबोर्ड के लिए आपका सबसे अच्छा स्कोर और सबसे ऊँचा लेवल वहाँ भेजता है। वे इसे आपके खाते में रखते हैं; हमें यह कभी नहीं मिलता।",
        "h_reset": "अपना डेटा मिटाएँ",
        "reset": "इस फ़ोन पर अपनी प्रगति मिटाने के लिए <strong>सेटिंग्स → प्रगति रीसेट करें</strong> इस्तेमाल करें। गेम हटाने से भी यह मिट जाती है। क्लाउड की कॉपी आपके iCloud या Google खाते में तब तक रहती है जब तक आप उसे वहाँ से न मिटाएँ।",
        "h_contact": "संपर्क",
        "contact": "सवाल? <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> पर ईमेल करें या <a class=\"inline\" href=\"./support.html\">मदद</a> देखें।",
        "note": "आख़िरी बदलाव: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "शर्तें — Angel Fish",
        "h1": "इस्तेमाल की शर्तें",
        "intro": "Coralveil Studio का गेम Angel Fish खेलकर आप इन शर्तों से सहमत होते हैं।",
        "h_game": "गेम",
        "game": [
          "Angel Fish मनोरंजन के लिए “जैसा है” वैसा दिया जाता है।",
          "सिक्कों, दोस्तों और दुनियाओं की <strong>कोई नक़द क़ीमत नहीं</strong> है और इन्हें पैसों में नहीं बदला जा सकता।",
          "ख़रीदारी App Store या Google Play के ज़रिए, उनके नियमों के तहत होती है।"
        ],
        "h_fair": "ईमानदार खेल",
        "fair": "धोखा देने के लिए गेम को न बदलें, न हैक करें। हम अपडेट में गेम का संतुलन बदल सकते हैं।",
        "h_privacy": "गोपनीयता",
        "privacy": "<a class=\"inline\" href=\"./privacy.html\">गोपनीयता नीति</a> देखें। आपकी प्रगति आपके फ़ोन पर रहती है (और क्लाउड सेव चालू हो तो आपके अपने iCloud या Google खाते में)।",
        "h_contact": "संपर्क",
        "contact": "<a class=\"inline\" href=\"./support.html\">मदद</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "आख़िरी बदलाव: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "मदद — Angel Fish",
        "h1": "मदद",
        "intro": "Coralveil Studio का Angel Fish। बिना इंटरनेट के चलता है।",
        "h_play": "कैसे खेलें",
        "play": [
          "आसमान में उड़ने के लिए <strong>टैप</strong> करें। समुद्र में गोता लगाने के लिए <strong>फिर से टैप</strong> करें।",
          "<strong>सुनहरी</strong> चीज़ें पॉइंट और सिक्के देती हैं। <strong>लाल</strong> चीज़ दौर ख़त्म कर देती है, जब तक कोई ढाल या दिल आपको न बचाए।",
          "<strong>ढाल</strong>, <strong>दिल</strong> (5 तक) या <strong>चुंबक</strong> उठाएँ। हर दोस्त की अपनी ताक़त है।",
          "हर 5 लेवल पर एक <strong>तूफ़ान</strong> (आसमान) या <strong>व्हेल</strong> (समुद्र) आती है। उसके जाने तक उसकी लाल निशाने वाली लाइन से दूर रहें।",
          "कुछ और पॉइंट के लिए पानी की लाइन पर रहकर <strong>छुआ</strong> करें।",
          "होम स्क्रीन पर <strong>आसान</strong>, <strong>मध्यम</strong> या <strong>कठिन</strong> चुनें। <strong>मूंगे की यात्रा</strong> और <strong>रोज़ का दौर</strong> भी आज़माएँ।"
        ],
        "h_coins": "सिक्के, दोस्त और दुनियाएँ",
        "coins": [
          "खेलकर, <strong>लक्ष्य</strong> पूरे करके और रोज़ का तोहफ़ा खोलकर सिक्के कमाएँ। <strong>दुकान</strong> में सिक्कों के पैक हैं।",
          "10,000 में से दोस्त इकट्ठा करें। हर दोस्त की एक ताक़त है; उसे मज़बूत बनाने के लिए सिक्के ख़र्च करें।",
          "30 दुनियाएँ हैं। कोई दुनिया उसके लेवल तक पहुँचने पर खुलती है, या आप उसे <strong>दुनियाएँ</strong> सूची में पहले भी खोल सकते हैं।",
          "टक्कर के बाद अपना दौर जारी रखने के लिए <strong>जारी रखें</strong> पर टैप करें।",
          "नया फ़ोन? <strong>दुकान → ख़रीदारी वापस लाएँ</strong> आपकी ख़रीदी चीज़ें वापस ले आता है।"
        ],
        "h_settings": "सेटिंग्स",
        "settings": [
          "आवाज़, संगीत, वाइब्रेशन, कम मोशन, बड़ा टेक्स्ट, भाषा और भी बहुत कुछ।",
          "<strong>रोज़ का रिमाइंडर</strong>: जिस दिन आपने नहीं खेला, उस दिन शाम 6 बजे एक सूचना। यह तब तक बंद रहता है जब तक आप इसे चालू न करें।",
          "<strong>क्लाउड सेव</strong>, जहाँ उपलब्ध हो, आपकी प्रगति की एक कॉपी आपके अपने iCloud या Google Play Games खाते में रखता है।",
          "कैसे खेलें, गोपनीयता, शर्तें और मदद गेम के अंदर ही खुलते हैं।"
        ],
        "h_lost": "प्रगति खो गई?",
        "lost": "आपकी प्रगति आपके फ़ोन पर सेव रहती है। फ़ोन बदलने से पहले <strong>सेटिंग्स → बैकअप कोड</strong> खोलें, <strong>बैकअप कोड कॉपी करें</strong> पर टैप करें और उसे Notes में रखें। नए फ़ोन पर वही स्क्रीन खोलें और <strong>बैकअप कोड पेस्ट करें</strong> पर टैप करें। <strong>क्लाउड सेव</strong> चालू हो तो नया फ़ोन भी आपकी प्रगति वापस ला सकता है। गेम हटाने या <strong>प्रगति रीसेट करें</strong> से उस फ़ोन का सेव मिट जाता है।",
        "h_contact": "अब भी मदद चाहिए?",
        "contact": "<a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> पर ईमेल करें और अपने फ़ोन का मॉडल बताएँ। सेटिंग्स में <strong>संपर्क करें</strong> बटन गेम के वर्ज़न के साथ ईमेल शुरू करता है।",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "ja": {
      "back": "← ゲームに戻る",
      "privacy": {
        "docTitle": "プライバシー — Angel Fish",
        "h1": "プライバシーポリシー",
        "intro": "Angel Fish は <strong>Coralveil Studio</strong> のゲームです。このページでは、ゲームがスマホに保存するもの、送信するもの、受け取る相手を説明します。プレイにアカウントは不要です。",
        "h_device": "スマホに残るもの",
        "device": [
          "コイン、ベストスコア、最高レベル、友だち、世界、図鑑、バッジ",
          "目標と毎日のギフト",
          "設定：サウンド、音楽、振動、動きを減らす、言語",
          "毎日のリマインダー（オンにした場合）：スマホが午後6時に表示します。私たちには何も送られません。",
          "クラウド保存（利用できる場合）：進行状況のコピーが、あなた自身の iCloud（iPhone）または Google Play ゲーム（Android）のアカウントに保存され、新しいスマホで取り戻せます。保管するのは Apple または Google で、私たちが見ることはありません。"
        ],
        "after_device": "私たちはサーバーを持っていないため、これらを受け取ることはありません。",
        "h_not": "集めないもの",
        "not_list": [
          "名前、メールアドレス、連絡先、写真",
          "アカウントやログイン：Angel Fish にはありません",
          "独自の分析：プレイの仕方を追跡しません"
        ],
        "h_ads": "広告",
        "ads": "ゲーム内の広告は Google AdMob が表示します。広告の選択・カウント・不正防止のため、Google はスマホの広告 ID、おおよその位置（インターネットのアドレスから）、広告への操作、端末やクラッシュの基本情報を収集することがあります。EU や英国など法律で必要な地域では、ゲームが最初に同意を求めます。選択は <strong>設定 → プライバシー設定</strong> で変更できます。iPhone では、ゲームによるトラッキングを許可するか Apple が確認し、断ることもできます。広告はすべての年齢に合う設定です。詳しくは：<a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=ja\">Google によるアプリからの情報の使用</a>",
        "h_gc": "購入、Game Center、Play ゲーム",
        "gc": "購入は Apple または Google が処理し、私たちが支払い情報を見ることはありません。Game Center（iPhone）または Google Play ゲーム（Android）にサインインしている場合、ランキングのためにベストスコアと最高レベルがそちらに送られます。保存先はあなたのアカウントで、私たちは受け取りません。",
        "h_reset": "データを消す",
        "reset": "<strong>設定 → 進行状況をリセット</strong> で、このスマホの進行状況を消せます。ゲームを削除しても消えます。クラウドのコピーは、iCloud または Google のアカウントで削除するまで残ります。",
        "h_contact": "お問い合わせ",
        "contact": "ご質問は <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> へメールするか、<a class=\"inline\" href=\"./support.html\">ヘルプ</a> をご覧ください。",
        "note": "最終更新：2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "利用規約 — Angel Fish",
        "h1": "利用規約",
        "intro": "Coralveil Studio のゲーム Angel Fish をプレイすると、この規約に同意したことになります。",
        "h_game": "ゲームについて",
        "game": [
          "Angel Fish は楽しむために「現状のまま」提供されます。",
          "コイン、友だち、世界には<strong>金銭的な価値はなく</strong>、お金に交換できません。",
          "購入は App Store または Google Play を通じて、それぞれのルールに従って行われます。"
        ],
        "h_fair": "フェアプレイ",
        "fair": "ズルをするためにゲームを改造・ハックしないでください。アップデートでゲームのバランスを調整することがあります。",
        "h_privacy": "プライバシー",
        "privacy": "<a class=\"inline\" href=\"./privacy.html\">プライバシーポリシー</a>をご覧ください。進行状況はスマホに残ります（クラウド保存がオンなら、あなた自身の iCloud または Google のアカウントにも）。",
        "h_contact": "お問い合わせ",
        "contact": "<a class=\"inline\" href=\"./support.html\">ヘルプ</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "最終更新：2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "ヘルプ — Angel Fish",
        "h1": "ヘルプ",
        "intro": "Coralveil Studio の Angel Fish。オフラインで遊べます。",
        "h_play": "遊び方",
        "play": [
          "<strong>タップ</strong>で空へ飛び上がり、<strong>もう一度タップ</strong>で海へもぐります。",
          "<strong>金色</strong>はポイントとコイン。<strong>赤</strong>に当たるとランが終わります（シールドかハートがあれば助かります）。",
          "<strong>シールド</strong>、<strong>ハート</strong>（最大5）、<strong>マグネット</strong>を拾おう。友だちごとに違う力があります。",
          "5レベルごとに<strong>嵐</strong>（空）か<strong>クジラ</strong>（海）が来ます。去るまで赤いねらいの線をよけましょう。",
          "水面にとどまると<strong>すり</strong>で少しポイントが増えます。",
          "ホーム画面で<strong>かんたん</strong>、<strong>ふつう</strong>、<strong>むずかしい</strong>を選べます。<strong>サンゴの旅</strong>や<strong>デイリーラン</strong>も試してみよう。"
        ],
        "h_coins": "コイン、友だち、世界",
        "coins": [
          "プレイ、<strong>目標</strong>の達成、毎日のギフトでコインがたまります。<strong>ショップ</strong>にはコインパックがあります。",
          "10,000人の中から友だちを集めよう。それぞれに力があり、コインで強くできます。",
          "世界は30あります。そのレベルに着くと開き、<strong>世界</strong>の一覧から早めに開くこともできます。",
          "ぶつかった後は<strong>続ける</strong>をタップするとランを続けられます。",
          "スマホを替えたら<strong>ショップ → 購入を復元</strong>で買ったものが戻ります。"
        ],
        "h_settings": "設定",
        "settings": [
          "サウンド、音楽、振動、動きを減らす、大きな文字、言語など。",
          "<strong>毎日のリマインダー</strong>：遊んでいない日の午後6時に通知が1回届きます。オンにするまでオフです。",
          "<strong>クラウド保存</strong>（利用できる場合）は、進行状況のコピーをあなた自身の iCloud または Google Play ゲームのアカウントに保存します。",
          "遊び方、プライバシー、利用規約、ヘルプはゲームの中で開きます。"
        ],
        "h_lost": "進行状況が消えた？",
        "lost": "進行状況はスマホに保存されています。スマホを替える前に<strong>設定 → バックアップコード</strong>を開き、<strong>コードをコピー</strong>をタップしてメモに残しましょう。新しいスマホで同じ画面を開き、<strong>コードを貼り付け</strong>をタップします。<strong>クラウド保存</strong>がオンなら、新しいスマホでも進行状況を取り戻せます。ゲームの削除や<strong>進行状況をリセット</strong>で、そのスマホのデータは消えます。",
        "h_contact": "まだ困っていますか？",
        "contact": "<a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> へメールし、スマホの機種を教えてください。設定の<strong>お問い合わせ</strong>ボタンを使うと、ゲームのバージョンが入った状態でメールが始まります。",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "ko": {
      "back": "← 게임으로 돌아가기",
      "privacy": {
        "docTitle": "개인정보 — Angel Fish",
        "h1": "개인정보 처리방침",
        "intro": "Angel Fish는 <strong>Coralveil Studio</strong>의 게임입니다. 이 페이지는 게임이 휴대폰에 저장하는 것, 보내는 것, 그리고 받는 곳을 설명합니다. 플레이하는 데 계정은 필요 없습니다.",
        "h_device": "휴대폰에 남는 것",
        "device": [
          "코인, 최고 점수, 최고 레벨, 친구, 세계, 도감, 배지",
          "목표와 매일 선물",
          "설정: 소리, 음악, 진동, 동작 줄이기, 언어",
          "매일 알림(켠 경우): 휴대폰이 오후 6시에 보여 줍니다. 저희에게는 아무것도 보내지 않습니다.",
          "클라우드 저장(사용 가능한 경우): 진행 상황의 사본이 본인의 iCloud(iPhone) 또는 Google Play 게임즈(Android) 계정에 보관되어 새 휴대폰에서 되찾을 수 있습니다. 보관은 Apple 또는 Google이 하며, 저희는 절대 보지 않습니다."
        ],
        "after_device": "저희는 서버를 운영하지 않으므로 이 중 어떤 것도 받지 않습니다.",
        "h_not": "수집하지 않는 것",
        "not_list": [
          "이름, 이메일, 연락처, 사진",
          "계정이나 로그인: Angel Fish에는 없습니다",
          "자체 분석: 플레이 방식을 추적하지 않습니다"
        ],
        "h_ads": "광고",
        "ads": "게임 속 광고는 Google AdMob이 보여 줍니다. 광고를 고르고, 세고, 부정 행위를 막기 위해 Google은 휴대폰의 광고 ID, 대략적인 위치(인터넷 주소 기준), 광고와의 상호작용, 기본적인 기기 및 오류 정보를 수집할 수 있습니다. EU와 영국처럼 법으로 정해진 곳에서는 게임이 먼저 동의를 구하며, <strong>설정 → 개인정보 선택</strong>에서 선택을 바꿀 수 있습니다. iPhone에서는 Apple이 게임의 추적 허용 여부를 묻고, 거절할 수 있습니다. 광고는 모든 연령에 맞게 설정되어 있습니다. 자세히 보기: <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=ko\">Google이 앱에서 얻은 정보를 사용하는 방법</a>",
        "h_gc": "구매, Game Center, Play 게임즈",
        "gc": "구매는 Apple 또는 Google이 처리하며, 저희는 결제 정보를 볼 수 없습니다. Game Center(iPhone) 또는 Google Play 게임즈(Android)에 로그인되어 있으면, 순위표를 위해 최고 점수와 최고 레벨을 그곳으로 보냅니다. 이 정보는 본인 계정에 보관되며 저희는 받지 않습니다.",
        "h_reset": "데이터 삭제",
        "reset": "<strong>설정 → 진행 상황 초기화</strong>로 이 휴대폰의 진행 상황을 지울 수 있습니다. 게임을 삭제해도 지워집니다. 클라우드 사본은 iCloud 또는 Google 계정에서 직접 지울 때까지 남아 있습니다.",
        "h_contact": "문의",
        "contact": "궁금한 점은 <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a>로 메일을 보내거나 <a class=\"inline\" href=\"./support.html\">도움말</a>을 보세요.",
        "note": "마지막 업데이트: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "이용약관 — Angel Fish",
        "h1": "이용약관",
        "intro": "Coralveil Studio의 게임 Angel Fish를 플레이하면 이 약관에 동의하는 것입니다.",
        "h_game": "게임",
        "game": [
          "Angel Fish는 재미를 위해 “있는 그대로” 제공됩니다.",
          "코인, 친구, 세계는 <strong>현금 가치가 없으며</strong> 돈으로 바꿀 수 없습니다.",
          "구매는 App Store 또는 Google Play를 통해 각 스토어의 규칙에 따라 이루어집니다."
        ],
        "h_fair": "공정한 플레이",
        "fair": "부정 행위를 위해 게임을 수정하거나 해킹하지 마세요. 업데이트에서 게임 밸런스를 조정할 수 있습니다.",
        "h_privacy": "개인정보",
        "privacy": "<a class=\"inline\" href=\"./privacy.html\">개인정보 처리방침</a>을 확인하세요. 진행 상황은 휴대폰에 남습니다(클라우드 저장이 켜져 있으면 본인의 iCloud 또는 Google 계정에도).",
        "h_contact": "문의",
        "contact": "<a class=\"inline\" href=\"./support.html\">도움말</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "마지막 업데이트: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "도움말 — Angel Fish",
        "h1": "도움말",
        "intro": "Coralveil Studio의 Angel Fish. 오프라인으로 플레이할 수 있습니다.",
        "h_play": "플레이 방법",
        "play": [
          "<strong>탭</strong>하면 하늘로 날아오르고, <strong>다시 탭</strong>하면 바다로 들어갑니다.",
          "<strong>금색</strong>은 점수와 코인을 줍니다. <strong>빨간색</strong>에 닿으면 라운드가 끝나요(방패나 하트가 있으면 살아남습니다).",
          "<strong>방패</strong>, <strong>하트</strong>(최대 5개), <strong>자석</strong>을 모으세요. 친구마다 고유한 힘이 있습니다.",
          "5레벨마다 <strong>폭풍</strong>(하늘) 또는 <strong>고래</strong>(바다)가 나타납니다. 사라질 때까지 빨간 조준선을 피하세요.",
          "수면에 머물면 <strong>스침</strong>으로 점수를 조금 더 얻습니다.",
          "홈 화면에서 <strong>쉬움</strong>, <strong>보통</strong>, <strong>어려움</strong>을 고르세요. <strong>산호 횡단</strong>과 <strong>일일 라운드</strong>도 해 보세요."
        ],
        "h_coins": "코인, 친구, 세계",
        "coins": [
          "플레이하고, <strong>목표</strong>를 달성하고, 매일 선물을 열어 코인을 모으세요. <strong>상점</strong>에는 코인 팩이 있습니다.",
          "10,000명 중에서 친구를 모으세요. 친구마다 힘이 있고, 코인으로 더 강하게 만들 수 있습니다.",
          "세계는 30개입니다. 해당 레벨에 도달하면 열리고, <strong>세계</strong> 목록에서 미리 열 수도 있습니다.",
          "부딪힌 뒤에는 <strong>계속</strong>을 탭해 라운드를 이어 가세요.",
          "휴대폰을 바꿨나요? <strong>상점 → 구매 복원</strong>으로 산 것을 되찾을 수 있습니다."
        ],
        "h_settings": "설정",
        "settings": [
          "소리, 음악, 진동, 동작 줄이기, 큰 글자, 언어 등.",
          "<strong>매일 알림</strong>: 플레이하지 않은 날 오후 6시에 알림 한 번. 켜기 전까지는 꺼져 있습니다.",
          "<strong>클라우드 저장</strong>(사용 가능한 경우)은 진행 상황의 사본을 본인의 iCloud 또는 Google Play 게임즈 계정에 보관합니다.",
          "플레이 방법, 개인정보, 이용약관, 도움말은 게임 안에서 열립니다."
        ],
        "h_lost": "진행 상황을 잃어버렸나요?",
        "lost": "진행 상황은 휴대폰에 저장됩니다. 휴대폰을 바꾸기 전에 <strong>설정 → 백업 코드</strong>를 열고 <strong>코드 복사</strong>를 탭해 메모에 보관하세요. 새 휴대폰에서 같은 화면을 열고 <strong>코드 붙여넣기</strong>를 탭하세요. <strong>클라우드 저장</strong>이 켜져 있으면 새 휴대폰에서도 진행 상황을 되찾을 수 있습니다. 게임을 삭제하거나 <strong>진행 상황 초기화</strong>를 하면 그 휴대폰의 저장 데이터가 지워집니다.",
        "h_contact": "아직 도움이 필요하세요?",
        "contact": "<a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a>로 메일을 보내고 휴대폰 모델을 알려 주세요. 설정의 <strong>문의하기</strong> 버튼을 누르면 게임 버전이 적힌 메일이 시작됩니다.",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "zh": {
      "back": "← 返回游戏",
      "privacy": {
        "docTitle": "隐私 — Angel Fish",
        "h1": "隐私政策",
        "intro": "Angel Fish 是 <strong>Coralveil Studio</strong> 的游戏。本页说明游戏在你的手机上保存什么、发送什么以及由谁接收。玩游戏不需要账号。",
        "h_device": "留在你手机上的内容",
        "device": [
          "你的金币、最高分、最高关卡、朋友、世界、图鉴和徽章",
          "目标和每日礼物",
          "你的设置：声音、音乐、振动、减少动态效果和语言",
          "每日提醒（如果你开启）：由你的手机在下午 6 点显示。不会向我们发送任何内容。",
          "云存档（如可用）：你的进度副本保存在你自己的 iCloud（iPhone）或 Google Play 游戏（Android）账号中，方便新手机取回。由 Apple 或 Google 保存，我们从不查看。"
        ],
        "after_device": "我们没有服务器，因此从不接收以上任何内容。",
        "h_not": "我们不收集的内容",
        "not_list": [
          "你的姓名、邮箱、联系人或照片",
          "账号或登录：Angel Fish 没有这些",
          "我们自己的数据分析：我们不追踪你怎么玩"
        ],
        "h_ads": "广告",
        "ads": "游戏中的广告由 Google AdMob 展示。为了选择广告、统计广告和防止欺诈，Google 可能会收集你手机的广告 ID、大致位置（根据你的网络地址）、你与广告的互动，以及基本的设备和崩溃信息。在法律要求的地区（例如欧盟和英国），游戏会先征求你的同意；你可以在<strong>设置 → 隐私选项</strong>中更改选择。在 iPhone 上，Apple 会询问是否允许游戏跟踪你，你可以拒绝。广告设置为适合所有年龄。了解更多：<a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=zh-CN\">Google 如何使用来自应用的信息</a>",
        "h_gc": "购买、Game Center 和 Play 游戏",
        "gc": "购买由 Apple 或 Google 处理；我们从不查看你的付款信息。如果你登录了 Game Center（iPhone）或 Google Play 游戏（Android），游戏会把你的最高分和最高关卡发送到那里用于排行榜。这些内容保存在你的账号中；我们从不接收。",
        "h_reset": "删除你的数据",
        "reset": "使用<strong>设置 → 重置进度</strong>可删除这台手机上的进度。删除游戏也会删除它。云端副本会保留在你的 iCloud 或 Google 账号中，直到你在那里删除。",
        "h_contact": "联系我们",
        "contact": "有问题？请发邮件到 <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> 或查看<a class=\"inline\" href=\"./support.html\">帮助</a>。",
        "note": "最后更新：2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "条款 — Angel Fish",
        "h1": "使用条款",
        "intro": "玩 Coralveil Studio 的游戏 Angel Fish，即表示你同意这些条款。",
        "h_game": "游戏",
        "game": [
          "Angel Fish 按“现状”提供，供你娱乐。",
          "金币、朋友和世界<strong>没有现金价值</strong>，不能兑换成钱。",
          "购买通过 App Store 或 Google Play 进行，遵守它们的规则。"
        ],
        "h_fair": "公平游戏",
        "fair": "请勿修改或破解游戏来作弊。我们可能会在更新中调整游戏平衡。",
        "h_privacy": "隐私",
        "privacy": "请查看<a class=\"inline\" href=\"./privacy.html\">隐私政策</a>。你的进度保存在你的手机上（如果开启云存档，也会保存在你自己的 iCloud 或 Google 账号中）。",
        "h_contact": "联系我们",
        "contact": "<a class=\"inline\" href=\"./support.html\">帮助</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "最后更新：2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "帮助 — Angel Fish",
        "h1": "帮助",
        "intro": "Coralveil Studio 出品的 Angel Fish。可离线游玩。",
        "h_play": "玩法",
        "play": [
          "<strong>点一下</strong>飞上天空，<strong>再点一下</strong>潜入大海。",
          "<strong>金色</strong>给你分数和金币。碰到<strong>红色</strong>会结束本局，除非有护盾或爱心救你。",
          "捡起<strong>护盾</strong>、<strong>爱心</strong>（最多 5 个）或<strong>磁铁</strong>。每个朋友都有自己的能力。",
          "每 5 关会来一场<strong>风暴</strong>（天空）或一头<strong>鲸鱼</strong>（大海）。在它离开前，避开它的红色瞄准线。",
          "停在水面线上可以<strong>掠过</strong>，多得一些分数。",
          "在主屏幕选择<strong>简单</strong>、<strong>中等</strong>或<strong>困难</strong>。也试试<strong>珊瑚穿越</strong>和<strong>每日行程</strong>。"
        ],
        "h_coins": "金币、朋友和世界",
        "coins": [
          "玩游戏、完成<strong>目标</strong>、打开每日礼物都能获得金币。<strong>商店</strong>里有金币包。",
          "从 10,000 个朋友中收集。每个朋友都有能力，花金币可以让它变强。",
          "共有 30 个世界。达到对应关卡时世界会开启，也可以在<strong>世界</strong>列表中提前开启。",
          "撞到后，点<strong>继续</strong>可以接着玩本局。",
          "换了手机？<strong>商店 → 恢复购买</strong>可以找回你买过的东西。"
        ],
        "h_settings": "设置",
        "settings": [
          "声音、音乐、振动、减少动态效果、大字体、语言等。",
          "<strong>每日提醒</strong>：在你没玩的日子，下午 6 点发一条通知。开启前一直是关闭的。",
          "<strong>云存档</strong>（如可用）会把你的进度副本保存在你自己的 iCloud 或 Google Play 游戏账号中。",
          "玩法、隐私、条款和帮助都在游戏内打开。"
        ],
        "h_lost": "进度丢了？",
        "lost": "你的进度保存在手机上。换手机前，打开<strong>设置 → 备份码</strong>，点<strong>复制备份码</strong>并保存到备忘录。在新手机上打开同一页面，点<strong>粘贴备份码</strong>。开启<strong>云存档</strong>后，新手机也能取回你的进度。删除游戏或<strong>重置进度</strong>会清除那台手机上的存档。",
        "h_contact": "还需要帮助？",
        "contact": "请发邮件到 <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a>，并告诉我们你的手机型号。设置中的<strong>联系我们</strong>按钮会打开已填好游戏版本的邮件。",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    },
    "ar": {
      "back": "→ العودة إلى اللعبة",
      "privacy": {
        "docTitle": "الخصوصية — Angel Fish",
        "h1": "سياسة الخصوصية",
        "intro": "Angel Fish لعبة من <strong>Coralveil Studio</strong>. تشرح هذه الصفحة ما تحفظه اللعبة على هاتفك، وما ترسله، ومن يستلمه. لا تحتاج إلى حساب للعب.",
        "h_device": "ما يبقى على هاتفك",
        "device": [
          "عملاتك، وأفضل نتيجة، وأعلى مستوى، والأصدقاء، والعوالم، والسجل، والشارات",
          "الأهداف والهدية اليومية",
          "إعداداتك: الصوت، والموسيقى، والاهتزاز، وتقليل الحركة، واللغة",
          "التذكير اليومي، إذا فعّلته: يعرضه هاتفك الساعة 6 مساءً. لا يُرسل إلينا شيء.",
          "الحفظ السحابي، حيث يتوفر: تُحفظ نسخة من تقدّمك في حسابك الخاص على iCloud (iPhone) أو Google Play Games (Android)، ليستعيدها هاتف جديد. تحفظها Apple أو Google، ونحن لا نراها أبدًا."
        ],
        "after_device": "لا نشغّل أي خوادم، لذلك لا نستلم أيًا من هذا.",
        "h_not": "ما لا نجمعه",
        "not_list": [
          "اسمك أو بريدك الإلكتروني أو جهات الاتصال أو الصور",
          "حسابات أو تسجيل دخول: لا يوجد في Angel Fish",
          "تحليلات خاصة بنا: لا نتتبّع طريقة لعبك"
        ],
        "h_ads": "الإعلانات",
        "ads": "يعرض Google AdMob الإعلانات في اللعبة. لاختيار الإعلانات وعدّها ومنع الاحتيال، قد تجمع Google معرّف الإعلانات في هاتفك، وموقعك التقريبي (من عنوان الإنترنت)، وتفاعلك مع الإعلانات، ومعلومات أساسية عن الجهاز والأعطال. حيث يفرض القانون ذلك، مثل الاتحاد الأوروبي والمملكة المتحدة، تطلب اللعبة موافقتك أولًا، ويمكنك تغيير اختيارك من <strong>الإعدادات ← خيارات الخصوصية</strong>. على iPhone، تسألك Apple إن كان يُسمح للعبة بتتبّعك، ويمكنك الرفض. الإعلانات مضبوطة لتناسب جميع الأعمار. اعرف المزيد: <a class=\"inline\" href=\"https://policies.google.com/technologies/partner-sites?hl=ar\">كيف تستخدم Google المعلومات من التطبيقات</a>.",
        "h_gc": "المشتريات وGame Center وPlay Games",
        "gc": "تتولى Apple أو Google المشتريات، ولا نرى بيانات الدفع أبدًا. إذا كنت مسجّلًا الدخول إلى Game Center (iPhone) أو Google Play Games (Android)، ترسل اللعبة أفضل نتيجة وأعلى مستوى إلى هناك من أجل لوحات الصدارة. يحفظونها في حسابك، ولا نستلمها أبدًا.",
        "h_reset": "حذف بياناتك",
        "reset": "استخدم <strong>الإعدادات ← إعادة ضبط التقدّم</strong> لحذف تقدّمك على هذا الهاتف. حذف اللعبة يمحوه أيضًا. تبقى النسخة السحابية في حسابك على iCloud أو Google حتى تحذفها من هناك.",
        "h_contact": "تواصل معنا",
        "contact": "لديك أسئلة؟ راسلنا على <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20privacy\">angelfish.support@gmail.com</a> أو اطّلع على <a class=\"inline\" href=\"./support.html\">المساعدة</a>.",
        "note": "آخر تحديث: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "terms": {
        "docTitle": "الشروط — Angel Fish",
        "h1": "شروط الاستخدام",
        "intro": "عندما تلعب Angel Fish، وهي لعبة من Coralveil Studio، فإنك توافق على هذه الشروط.",
        "h_game": "اللعبة",
        "game": [
          "تُقدَّم Angel Fish «كما هي» للمتعة.",
          "العملات والأصدقاء والعوالم <strong>ليس لها قيمة نقدية</strong> ولا يمكن استبدالها بالمال.",
          "تتم المشتريات عبر App Store أو Google Play وفق قواعدهما."
        ],
        "h_fair": "اللعب النظيف",
        "fair": "لا تعدّل اللعبة أو تخترقها للغش. قد نغيّر توازن اللعبة في التحديثات.",
        "h_privacy": "الخصوصية",
        "privacy": "راجع <a class=\"inline\" href=\"./privacy.html\">سياسة الخصوصية</a>. يبقى تقدّمك على هاتفك (وفي حسابك الخاص على iCloud أو Google إذا كان الحفظ السحابي مفعّلًا).",
        "h_contact": "تواصل معنا",
        "contact": "<a class=\"inline\" href=\"./support.html\">المساعدة</a> · <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com\">angelfish.support@gmail.com</a>",
        "note": "آخر تحديث: 2026-12-01 · Coralveil Studio · Angel Fish 1.0.12"
      },
      "support": {
        "docTitle": "المساعدة — Angel Fish",
        "h1": "المساعدة",
        "intro": "Angel Fish من Coralveil Studio. تعمل دون اتصال بالإنترنت.",
        "h_play": "طريقة اللعب",
        "play": [
          "<strong>اضغط</strong> للطيران إلى السماء. <strong>اضغط مجددًا</strong> للغوص في البحر.",
          "<strong>الذهبي</strong> يمنحك نقاطًا وعملات. <strong>الأحمر</strong> ينهي الجولة، إلا إذا أنقذك درع أو قلب.",
          "التقط <strong>درعًا</strong> أو <strong>قلبًا</strong> (حتى 5) أو <strong>مغناطيسًا</strong>. لكل صديق قوته الخاصة.",
          "كل 5 مستويات تأتي <strong>العاصفة</strong> (السماء) أو <strong>الحوت</strong> (البحر). ابتعد عن خط التصويب الأحمر حتى يرحل.",
          "ابقَ على خط الماء لتحصل على <strong>لمس</strong> وبعض النقاط الإضافية.",
          "اختر <strong>سهل</strong> أو <strong>متوسط</strong> أو <strong>صعب</strong> في الشاشة الرئيسية. جرّب أيضًا <strong>عبور المرجان</strong> و<strong>الجولة اليومية</strong>."
        ],
        "h_coins": "العملات والأصدقاء والعوالم",
        "coins": [
          "اكسب العملات باللعب، وإكمال <strong>الأهداف</strong>، وفتح الهدية اليومية. في <strong>المتجر</strong> حزم عملات.",
          "اجمع أصدقاء من بين 10,000. لكل صديق قوة، وتجعله أقوى بالعملات.",
          "هناك 30 عالمًا. يُفتح العالم عندما تصل إلى مستواه، أو يمكنك فتحه مبكرًا من قائمة <strong>العوالم</strong>.",
          "بعد الاصطدام، اضغط <strong>متابعة</strong> لتكمل جولتك.",
          "هاتف جديد؟ <strong>المتجر ← استعادة المشتريات</strong> يعيد ما اشتريته."
        ],
        "h_settings": "الإعدادات",
        "settings": [
          "الصوت، والموسيقى، والاهتزاز، وتقليل الحركة، والنص الأكبر، واللغة، وغيرها.",
          "<strong>تذكير يومي</strong>: إشعار واحد الساعة 6 مساءً في الأيام التي لم تلعب فيها. يبقى مطفأً حتى تفعّله.",
          "<strong>الحفظ السحابي</strong>، حيث يتوفر، يحفظ نسخة من تقدّمك في حسابك الخاص على iCloud أو Google Play Games.",
          "طريقة اللعب والخصوصية والشروط والمساعدة تُفتح داخل اللعبة."
        ],
        "h_lost": "فقدت تقدّمك؟",
        "lost": "يُحفظ تقدّمك على هاتفك. قبل تغيير الهاتف، افتح <strong>الإعدادات ← رمز النسخ الاحتياطي</strong>، واضغط <strong>نسخ رمز النسخ الاحتياطي</strong> واحفظه في الملاحظات. على الهاتف الجديد، افتح الشاشة نفسها واضغط <strong>لصق رمز النسخ الاحتياطي</strong>. عند تفعيل <strong>الحفظ السحابي</strong> يستطيع الهاتف الجديد أيضًا استعادة تقدّمك. حذف اللعبة أو <strong>إعادة ضبط التقدّم</strong> يمحو الحفظ على ذلك الهاتف.",
        "h_contact": "ما زلت تحتاج إلى مساعدة؟",
        "contact": "راسلنا على <a class=\"inline\" href=\"mailto:angelfish.support@gmail.com?subject=Angel%20Fish%20support\">angelfish.support@gmail.com</a> وأخبرنا بطراز هاتفك. زر <strong>اتصل بنا</strong> في الإعدادات يبدأ الرسالة وفيها إصدار اللعبة.",
        "note": "Coralveil Studio · Angel Fish 1.0.12"
      }
    }
  };

  function pickDeviceLang() {
    var list = [];
    try {
      if (navigator.languages && navigator.languages.length) list = navigator.languages.slice();
      else if (navigator.language) list = [navigator.language];
    } catch (e) { list = []; }
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i] || '').toLowerCase();
      var base = tag.split(/[-_]/)[0];
      if (base === 'zh') {
        if (/hant|-tw|-hk|-mo/.test(tag)) continue;
        return 'zh';
      }
      if (ORDER.indexOf(base) !== -1) return base;
    }
    return 'en';
  }

  function queryLang() {
    try {
      var m = (w.location.search || '').match(/[?&]lang=([a-z]{2})\b/i);
      if (m && ORDER.indexOf(m[1].toLowerCase()) !== -1) return m[1].toLowerCase();
    } catch (e) {}
    return '';
  }

  function savedLang() {
    try {
      var v = localStorage.getItem('angelFishLang') || '';
      return ORDER.indexOf(v) !== -1 ? v : '';
    } catch (e) { return ''; }
  }

  function resolveLang() {
    return queryLang() || savedLang() || pickDeviceLang();
  }

  function ul(items) {
    return '<ul>' + items.map(function (li) { return '<li>' + li + '</li>'; }).join('') + '</ul>';
  }

  function renderPrivacy(t) {
    var adsBlock = (t.h_ads && t.ads) ? ('<h2>' + t.h_ads + '</h2><p>' + t.ads + '</p>') : '';
    return (
      '<h1>' + t.h1 + '</h1>' +
      '<p>' + t.intro + '</p>' +
      '<h2>' + t.h_device + '</h2>' + ul(t.device) +
      '<p>' + t.after_device + '</p>' +
      '<h2>' + t.h_not + '</h2>' + ul(t.not_list) +
      adsBlock +
      '<h2>' + t.h_gc + '</h2><p>' + t.gc + '</p>' +
      '<h2>' + t.h_reset + '</h2><p>' + t.reset + '</p>' +
      '<h2>' + t.h_contact + '</h2><p>' + t.contact + '</p>' +
      '<p class="note">' + t.note + '</p>'
    );
  }

  function renderTerms(t) {
    return (
      '<h1>' + t.h1 + '</h1>' +
      '<p>' + t.intro + '</p>' +
      '<h2>' + t.h_game + '</h2>' + ul(t.game) +
      '<h2>' + t.h_fair + '</h2><p>' + t.fair + '</p>' +
      '<h2>' + t.h_privacy + '</h2><p>' + t.privacy + '</p>' +
      '<h2>' + t.h_contact + '</h2><p>' + t.contact + '</p>' +
      '<p class="note">' + t.note + '</p>'
    );
  }

  function renderSupport(t) {
    return (
      '<h1>' + t.h1 + '</h1>' +
      '<p>' + t.intro + '</p>' +
      '<h2 id="how-to-play">' + t.h_play + '</h2>' + ul(t.play) +
      '<h2 id="coins-characters">' + t.h_coins + '</h2>' + ul(t.coins) +
      '<h2>' + t.h_settings + '</h2>' + ul(t.settings) +
      '<h2>' + t.h_lost + '</h2><p>' + t.lost + '</p>' +
      '<h2>' + t.h_contact + '</h2><p>' + t.contact + '</p>' +
      '<p class="note">' + t.note + '</p>'
    );
  }

  function renderLangBar(active) {
    var bits = ['<div class="lang-bar" role="navigation" aria-label="Language">'];
    for (var i = 0; i < ORDER.length; i++) {
      var code = ORDER[i];
      var meta = LANG_META[code];
      var cls = code === active ? 'lang-btn is-on' : 'lang-btn';
      bits.push(
        '<button type="button" class="' + cls + '" data-lang="' + code + '" aria-pressed="' +
        (code === active ? 'true' : 'false') + '">' + meta.label + '</button>'
      );
    }
    bits.push('</div>');
    return bits.join('');
  }

  function renderPage(page, lang) {
    var bundle = PAGES[ORDER.indexOf(lang) === -1 ? 'en' : lang];
    if (page === 'privacy') return renderPrivacy(bundle.privacy);
    if (page === 'terms') return renderTerms(bundle.terms);
    if (page === 'support') return renderSupport(bundle.support);
    return '';
  }

  function apply(page) {
    var lang = resolveLang();
    if (!PAGES[lang]) lang = 'en';
    var bundle = PAGES[lang];
    var meta = LANG_META[lang] || LANG_META.en;
    var root = document.getElementById('legal-root');
    var back = document.getElementById('legal-back');
    var barHost = document.getElementById('legal-lang');
    if (!root || !bundle || !bundle[page]) return lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir || 'ltr';
    if (back) back.textContent = bundle.back;

    var block = bundle[page];
    if (block.docTitle) document.title = block.docTitle;
    root.innerHTML = renderPage(page, lang);

    if (barHost) {
      barHost.innerHTML = renderLangBar(lang);
      barHost.onclick = function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('[data-lang]') : null;
        if (!btn) return;
        var next = btn.getAttribute('data-lang');
        if (ORDER.indexOf(next) === -1) return;
        try { localStorage.setItem('angelFishLang', next); } catch (e) {}
        var url = new URL(w.location.href);
        url.searchParams.set('lang', next);
        w.location.replace(url.toString());
      };
    }
    return lang;
  }

  w.AFLegal = {
    apply: apply,
    renderPage: renderPage,
    langs: ORDER.slice(),
    resolveLang: resolveLang
  };
})(typeof window !== 'undefined' ? window : globalThis);
