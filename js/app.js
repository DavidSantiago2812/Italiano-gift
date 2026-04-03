const CAT_COLORS = {
  "Saludos":        { dot:"#c9a84c", tag:"rgba(201,168,76,0.15)", tagText:"#c9a84c" },
  "Presentaciones": { dot:"#a07cc5", tag:"rgba(160,124,197,0.15)", tagText:"#a07cc5" },
  "Familia":        { dot:"#c97a4c", tag:"rgba(201,122,76,0.15)", tagText:"#c97a4c" },
  "Comida y bebida":{ dot:"#4a9c6a", tag:"rgba(74,156,106,0.15)", tagText:"#4a9c6a" },
  "Restaurante":    { dot:"#6a9c4a", tag:"rgba(106,156,74,0.15)", tagText:"#6a9c4a" },
  "Compras":        { dot:"#c9a84c", tag:"rgba(201,168,76,0.12)", tagText:"#b89a42" },
  "Transporte":     { dot:"#4a7cc5", tag:"rgba(74,124,197,0.15)", tagText:"#4a7cc5" },
  "Hotel":          { dot:"#c5994a", tag:"rgba(197,153,74,0.15)", tagText:"#c5994a" },
  "Tiempo y clima": { dot:"#4ac5b5", tag:"rgba(74,197,181,0.15)", tagText:"#4ac5b5" },
  "Trabajo":        { dot:"#9c7a5a", tag:"rgba(156,122,90,0.15)", tagText:"#9c7a5a" },
  "Salud":          { dot:"#c54a4a", tag:"rgba(197,74,74,0.15)", tagText:"#c54a4a" },
  "Emociones":      { dot:"#c54a8a", tag:"rgba(197,74,138,0.15)", tagText:"#c54a8a" },
  "Tiempo libre":   { dot:"#4ac54a", tag:"rgba(74,197,74,0.15)", tagText:"#4ac54a" },
  "Tecnología":     { dot:"#4a8ac5", tag:"rgba(74,138,197,0.15)", tagText:"#4a8ac5" },
  "Dirección":      { dot:"#c5aa4a", tag:"rgba(197,170,74,0.15)", tagText:"#c5aa4a" },
  "Números y tiempo":{ dot:"#7ac5c5", tag:"rgba(122,197,197,0.15)", tagText:"#7ac5c5" },
  "Escuela":        { dot:"#aa7ac5", tag:"rgba(170,122,197,0.15)", tagText:"#aa7ac5" },
  "Amor y amistad": { dot:"#c57a7a", tag:"rgba(197,122,122,0.15)", tagText:"#c57a7a" },
  "Casa":           { dot:"#9caa5a", tag:"rgba(156,170,90,0.15)", tagText:"#9caa5a" },
  "Emergencias":    { dot:"#c53a3a", tag:"rgba(197,58,58,0.18)", tagText:"#e05050" },
  "Frases de viaje":{ dot:"#3ac5a0", tag:"rgba(58,197,160,0.15)", tagText:"#3ac5a0" },
};

const ALL = [
["Ciao!","¡Hola!","Saludos"],["Buongiorno!","¡Buenos días!","Saludos"],["Buonasera!","¡Buenas noches!","Saludos"],["Buonanotte!","¡Buenas noches (al dormir)!","Saludos"],["Arrivederci!","¡Hasta luego!","Saludos"],["A presto!","¡Hasta pronto!","Saludos"],["A domani!","¡Hasta mañana!","Saludos"],["Come stai?","¿Cómo estás?","Saludos"],["Come sta?","¿Cómo está usted?","Saludos"],["Sto bene, grazie.","Estoy bien, gracias.","Saludos"],
["Non c'è male.","No está mal.","Saludos"],["Così così.","Más o menos.","Saludos"],["Piacere!","¡Mucho gusto!","Saludos"],["Salve!","¡Hola! (formal)","Saludos"],["Ciao a tutti!","¡Hola a todos!","Saludos"],["Benvenuto!","¡Bienvenido!","Saludos"],["Benvenuta!","¡Bienvenida!","Saludos"],["Grazie mille!","¡Muchas gracias!","Saludos"],["Prego!","¡De nada!","Saludos"],["Per favore.","Por favor.","Saludos"],
["Buona fortuna!","¡Buena suerte!","Saludos"],["Congratulazioni!","¡Felicitaciones!","Saludos"],["Buon compleanno!","¡Feliz cumpleaños!","Saludos"],["Buon Natale!","¡Feliz Navidad!","Saludos"],["Buona Pasqua!","¡Felices Pascuas!","Saludos"],["In bocca al lupo!","¡Mucha suerte!","Saludos"],["Salute!","¡Salud! (estornudo)","Saludos"],["Buon viaggio!","¡Buen viaje!","Saludos"],["Tanti auguri!","¡Muchas felicitaciones!","Saludos"],["Buon anno!","¡Feliz año nuevo!","Saludos"],
["Scusa.","Disculpa.","Saludos"],["Mi dispiace.","Lo siento.","Saludos"],["Non fa niente.","No importa.","Saludos"],["Certo!","¡Claro!","Saludos"],["Esatto!","¡Exacto!","Saludos"],["Bene!","¡Bien!","Saludos"],["Benissimo!","¡Muy bien!","Saludos"],["Meno male!","¡Menos mal!","Saludos"],["Che bello!","¡Qué bonito!","Saludos"],["Dai!","¡Vamos!","Saludos"],
["Andiamo!","¡Vamos!","Saludos"],["Aspetta!","¡Espera!","Saludos"],["Capito!","¡Entendido!","Saludos"],["Perfetto!","¡Perfecto!","Saludos"],["Fantastico!","¡Fantástico!","Saludos"],["Incredibile!","¡Increíble!","Saludos"],["Ottimo!","¡Excelente!","Saludos"],["Bravo!","¡Bravo!","Saludos"],["Peccato!","¡Lástima!","Saludos"],["Magari!","¡Ojalá!","Saludos"],

["Mi chiamo...","Me llamo...","Presentaciones"],["Come ti chiami?","¿Cómo te llamas?","Presentaciones"],["Quanti anni hai?","¿Cuántos años tienes?","Presentaciones"],["Ho ventotto anni.","Tengo veintiocho años.","Presentaciones"],["Di dove sei?","¿De dónde eres?","Presentaciones"],["Sono di Roma.","Soy de Roma.","Presentaciones"],["Dove abiti?","¿Dónde vives?","Presentaciones"],["Abito a Milano.","Vivo en Milán.","Presentaciones"],["Cosa fai?","¿A qué te dedicas?","Presentaciones"],["Sono studente.","Soy estudiante.","Presentaciones"],
["Lavoro in ufficio.","Trabajo en una oficina.","Presentaciones"],["Parli italiano?","¿Hablas italiano?","Presentaciones"],["Un po'.","Un poco.","Presentaciones"],["Non capisco.","No entiendo.","Presentaciones"],["Puoi ripetere?","¿Puedes repetir?","Presentaciones"],["Più lentamente, per favore.","Más despacio, por favor.","Presentaciones"],["Come si dice... in italiano?","¿Cómo se dice... en italiano?","Presentaciones"],["Sono sposato/a.","Estoy casado/a.","Presentaciones"],["Sono single.","Estoy soltero/a.","Presentaciones"],["Ho un figlio.","Tengo un hijo.","Presentaciones"],
["Come va il lavoro?","¿Cómo va el trabajo?","Presentaciones"],["Ti piace vivere qui?","¿Te gusta vivir aquí?","Presentaciones"],["Da quanto tempo sei in Italia?","¿Cuánto tiempo llevas en Italia?","Presentaciones"],["Hai figli?","¿Tienes hijos?","Presentaciones"],["Cosa ti piace fare nel tempo libero?","¿Qué te gusta hacer en tu tiempo libre?","Presentaciones"],["Sei mai stato/a in Spagna?","¿Has estado alguna vez en España?","Presentaciones"],["Qual è il tuo piatto preferito?","¿Cuál es tu plato favorito?","Presentaciones"],["Hai un animale domestico?","¿Tienes una mascota?","Presentaciones"],["Dove hai studiato?","¿Dónde estudiaste?","Presentaciones"],["Da quanto studi l'italiano?","¿Desde cuándo estudias italiano?","Presentaciones"],
["Hai parlato con lui?","¿Hablaste con él?","Presentaciones"],["Come mai sei qui?","¿Cómo es que estás aquí?","Presentaciones"],["Cosa pensi di questo?","¿Qué piensas de esto?","Presentaciones"],["Sei d'accordo?","¿Estás de acuerdo?","Presentaciones"],["Hai capito?","¿Entendiste?","Presentaciones"],["Posso chiederti una cosa?","¿Te puedo preguntar algo?","Presentaciones"],["Fammi sapere.","Avísame.","Presentaciones"],["Ci penso.","Lo pienso.","Presentaciones"],["Non lo so ancora.","Todavía no lo sé.","Presentaciones"],["Dipende.","Depende.","Presentaciones"],
["Come si pronuncia?","¿Cómo se pronuncia?","Presentaciones"],["Cosa significa questa parola?","¿Qué significa esta palabra?","Presentaciones"],["Scrivi il tuo nome, per favore.","Escribe tu nombre, por favor.","Presentaciones"],["Come si scrive?","¿Cómo se escribe?","Presentaciones"],["Puoi aiutarmi?","¿Puedes ayudarme?","Presentaciones"],["Non ho capito bene.","No entendí bien.","Presentaciones"],["Scusa, cosa hai detto?","Disculpa, ¿qué dijiste?","Presentaciones"],["Parla più forte.","Habla más fuerte.","Presentaciones"],["Sei simpatico/a.","Eres simpático/a.","Presentaciones"],["Piacere di conoscerti.","Encantado de conocerte.","Presentaciones"],

["Mio padre si chiama...","Mi padre se llama...","Familia"],["Mia madre si chiama...","Mi madre se llama...","Familia"],["Ho un fratello.","Tengo un hermano.","Familia"],["Ho una sorella.","Tengo una hermana.","Familia"],["I miei nonni vivono in campagna.","Mis abuelos viven en el campo.","Familia"],["Mio marito lavora molto.","Mi esposo trabaja mucho.","Familia"],["Mia moglie è medica.","Mi esposa es médica.","Familia"],["I miei figli vanno a scuola.","Mis hijos van a la escuela.","Familia"],["Mio zio è simpatico.","Mi tío es simpático.","Familia"],["Mia cugina abita vicino.","Mi prima vive cerca.","Familia"],
["Il mio papà è simpatico.","Mi papá es simpático.","Familia"],["Mia nonna cucina benissimo.","Mi abuela cocina muy bien.","Familia"],["Ho due fratelli.","Tengo dos hermanos.","Familia"],["I miei genitori abitano lontano.","Mis padres viven lejos.","Familia"],["Mia sorella si è sposata.","Mi hermana se casó.","Familia"],["Aspetto un bambino.","Espero un bebé.","Familia"],["Il mio nipote è piccolo.","Mi sobrino es pequeño.","Familia"],["La mia famiglia è grande.","Mi familia es grande.","Familia"],["Andiamo a trovare i nonni.","Vamos a visitar a los abuelos.","Familia"],["Voglio bene a tutta la mia famiglia.","Quiero a toda mi familia.","Familia"],
["La mia famiglia mi manca.","Extraño a mi familia.","Familia"],["Organizziamo una cena di famiglia.","Organizamos una cena familiar.","Familia"],["Mio fratello si è laureato.","Mi hermano se graduó.","Familia"],["Viviamo tutti insieme.","Vivimos todos juntos.","Familia"],["I bambini giocano in giardino.","Los niños juegan en el jardín.","Familia"],["Mia madre lavora molto.","Mi madre trabaja mucho.","Familia"],["Festeggiamo il compleanno di papà.","Celebramos el cumpleaños de papá.","Familia"],["La famiglia viene prima di tutto.","La familia va primero.","Familia"],["Ho una famiglia molto unita.","Tengo una familia muy unida.","Familia"],["Mio figlio fa sport.","Mi hijo hace deporte.","Familia"],
["Mia zia abita all'estero.","Mi tía vive en el extranjero.","Familia"],["Ho un nipotino appena nato.","Tengo un sobrino recién nacido.","Familia"],["I miei suoceri sono gentili.","Mis suegros son amables.","Familia"],["Mio cognato è medico.","Mi cuñado es médico.","Familia"],["Siamo una famiglia allargata.","Somos una familia ensamblada.","Familia"],["Mia figlia studia all'università.","Mi hija estudia en la universidad.","Familia"],["Ho perso mio nonno.","Perdí a mi abuelo.","Familia"],["I miei cugini vengono a Natale.","Mis primos vienen en Navidad.","Familia"],["Abbiamo adottato un bambino.","Adoptamos a un niño.","Familia"],["Mia zia mi vuole molto bene.","Mi tía me quiere mucho.","Familia"],

["Un caffè, per favore.","Un café, por favor.","Comida y bebida"],["Un'acqua minerale.","Un agua mineral.","Comida y bebida"],["Ho fame.","Tengo hambre.","Comida y bebida"],["Ho sete.","Tengo sed.","Comida y bebida"],["Buon appetito!","¡Buen provecho!","Comida y bebida"],["Cin cin!","¡Salud! (brindis)","Comida y bebida"],["Preferisco il vino rosso.","Prefiero el vino tinto.","Comida y bebida"],["Mi piace la pizza.","Me gusta la pizza.","Comida y bebida"],["Non mangio carne.","No como carne.","Comida y bebida"],["Posso avere il pane?","¿Me puede traer pan?","Comida y bebida"],
["Mi piace molto cucinare.","Me gusta mucho cocinar.","Comida y bebida"],["Aggiungo sale e pepe.","Agrego sal y pimienta.","Comida y bebida"],["Il tiramisù è il mio dolce preferito.","El tiramisú es mi postre favorito.","Comida y bebida"],["Ordino una margherita.","Pido una margherita.","Comida y bebida"],["Bevo un cappuccino ogni mattina.","Tomo un cappuccino cada mañana.","Comida y bebida"],["Questo risotto è ottimo.","Este risotto está excelente.","Comida y bebida"],["Preferisco la pasta fatta in casa.","Prefiero la pasta hecha en casa.","Comida y bebida"],["Mangio frutta ogni giorno.","Como fruta todos los días.","Comida y bebida"],["Il gelato al cioccolato è il migliore.","El helado de chocolate es el mejor.","Comida y bebida"],["Hai del pane?","¿Tienes pan?","Comida y bebida"],
["Sono pieno/a.","Estoy lleno/a.","Comida y bebida"],["Potrei avere un altro bicchiere?","¿Podría tener otro vaso?","Comida y bebida"],["Non mi piace il peperoncino.","No me gusta el picante.","Comida y bebida"],["Il pane è fresco?","¿El pan es fresco?","Comida y bebida"],["Questo vino è eccellente.","Este vino es excelente.","Comida y bebida"],["Mangio poco a colazione.","Como poco en el desayuno.","Comida y bebida"],["La cena è pronta.","La cena está lista.","Comida y bebida"],["Cosa c'è per dessert?","¿Qué hay de postre?","Comida y bebida"],["Hai del latte?","¿Tienes leche?","Comida y bebida"],["Stasera cucino io.","Esta noche cocino yo.","Comida y bebida"],
["Vorrei un'aranciataa.","Quisiera una naranjada.","Comida y bebida"],["Preferisco tè al limone.","Prefiero té con limón.","Comida y bebida"],["Questo formaggio è squisito.","Este queso es exquisito.","Comida y bebida"],["Mangio in fretta.","Como de prisa.","Comida y bebida"],["Cucino la pasta ogni domenica.","Cocino pasta todos los domingos.","Comida y bebida"],["Faccio una dieta sana.","Sigo una dieta sana.","Comida y bebida"],["Ho comprato della frutta fresca.","Compré fruta fresca.","Comida y bebida"],["Mi piace il caffè amaro.","Me gusta el café amargo.","Comida y bebida"],["Abbiamo finito il vino.","Se nos acabó el vino.","Comida y bebida"],["Apparecchio la tavola.","Pongo la mesa.","Comida y bebida"],

["Vorrei prenotare un tavolo.","Quisiera reservar una mesa.","Restaurante"],["Un tavolo per due, per favore.","Una mesa para dos, por favor.","Restaurante"],["Il menu, per favore.","El menú, por favor.","Restaurante"],["Cosa mi consiglia?","¿Qué me recomienda?","Restaurante"],["Sono vegetariano/a.","Soy vegetariano/a.","Restaurante"],["Sono allergico/a ai frutti di mare.","Soy alérgico/a a los mariscos.","Restaurante"],["Vorrei ordinare.","Quisiera ordenar.","Restaurante"],["Prendo la pasta al pomodoro.","Voy a pedir la pasta con tomate.","Restaurante"],["Il conto, per favore.","La cuenta, por favor.","Restaurante"],["È delizioso!","¡Está delicioso!","Restaurante"],
["Posso avere il sale?","¿Me puede pasar la sal?","Restaurante"],["Senza glutine, per favore.","Sin gluten, por favor.","Restaurante"],["È piccante?","¿Es picante?","Restaurante"],["Posso cambiare l'ordine?","¿Puedo cambiar el pedido?","Restaurante"],["Il servizio è incluso?","¿El servicio está incluido?","Restaurante"],["Lascio la mancia.","Dejo propina.","Restaurante"],["Questo piatto non l'ho ordinato.","Este plato no lo pedí.","Restaurante"],["Possiamo sederci fuori?","¿Podemos sentarnos afuera?","Restaurante"],["Ha un menu per bambini?","¿Tiene menú para niños?","Restaurante"],["Il pesce è fresco oggi?","¿El pescado es fresco hoy?","Restaurante"],
["Che antipasti avete?","¿Qué entradas tienen?","Restaurante"],["Preferisco senza cipolla.","Prefiero sin cebolla.","Restaurante"],["Posso avere l'acqua del rubinetto?","¿Me puede dar agua del grifo?","Restaurante"],["È fatto in casa?","¿Es casero?","Restaurante"],["Che vino mi consiglia?","¿Qué vino me recomienda?","Restaurante"],["Siamo in sei.","Somos seis.","Restaurante"],["Aspettiamo ancora un po'.","Esperamos un poco más.","Restaurante"],["Questo è troppo salato.","Esto está demasiado salado.","Restaurante"],["Posso vedere la lista dei dolci?","¿Puedo ver la carta de postres?","Restaurante"],["Paghiamo separato.","Pagamos por separado.","Restaurante"],

["Quanto costa?","¿Cuánto cuesta?","Compras"],["È troppo caro.","Es demasiado caro.","Compras"],["Avete sconti?","¿Tienen descuentos?","Compras"],["Posso provarlo?","¿Puedo probármelo?","Compras"],["Dove sono i camerini?","¿Dónde están los probadores?","Compras"],["Lo prendo.","Me lo llevo.","Compras"],["Accettate carte di credito?","¿Aceptan tarjeta de crédito?","Compras"],["Ho bisogno di un sacchetto.","Necesito una bolsa.","Compras"],["Posso avere lo scontrino?","¿Me puede dar el recibo?","Compras"],["Cerco una taglia media.","Busco una talla mediana.","Compras"],
["Devo comprare il pane.","Debo comprar el pan.","Compras"],["Il supermercato chiude alle otto.","El supermercado cierra a las ocho.","Compras"],["È in offerta?","¿Está en oferta?","Compras"],["Cerco un regalo.","Busco un regalo.","Compras"],["Quanto pesa?","¿Cuánto pesa?","Compras"],["Vorrei due chili di pomodori.","Quisiera dos kilos de tomates.","Compras"],["Il mercato è aperto il sabato.","El mercado abre el sábado.","Compras"],["Hai il resto?","¿Tienes cambio?","Compras"],["Posso pagare in contanti?","¿Puedo pagar en efectivo?","Compras"],["Torno domani.","Vuelvo mañana.","Compras"],
["Il prezzo è giusto.","El precio es justo.","Compras"],["Hai qualcosa di più economico?","¿Tienes algo más económico?","Compras"],["Accettate buoni regalo?","¿Aceptan vales de regalo?","Compras"],["Vorrei fare un reso.","Quisiera hacer una devolución.","Compras"],["Questo articolo è difettoso.","Este artículo está defectuoso.","Compras"],["Posso cambiare la taglia?","¿Puedo cambiar la talla?","Compras"],["Avete una garanzia?","¿Tienen garantía?","Compras"],["Faccio la lista della spesa.","Hago la lista de compras.","Compras"],["Ho il coupon.","Tengo el cupón.","Compras"],["Devo fare la fila.","Debo hacer la fila.","Compras"],
["Avete questo in nero?","¿Tienen esto en negro?","Compras"],["È l'ultimo pezzo?","¿Es el último?","Compras"],["Posso ordinarlo online?","¿Puedo pedirlo en línea?","Compras"],["Quanto tempo per la consegna?","¿Cuánto tiempo para la entrega?","Compras"],["Ho comprato troppo.","Compré demasiado.","Compras"],["Cerco qualcosa di originale.","Busco algo original.","Compras"],["Il negozio è chiuso il lunedì.","La tienda está cerrada el lunes.","Compras"],["C'è un centro commerciale vicino?","¿Hay un centro comercial cerca?","Compras"],["Stavo solo guardando.","Solo estaba mirando.","Compras"],["Hai qualcosa di più grande?","¿Tienes algo más grande?","Compras"],

["Dov'è la stazione?","¿Dónde está la estación?","Transporte"],["Un biglietto per Roma, per favore.","Un boleto para Roma, por favor.","Transporte"],["A che ora parte il treno?","¿A qué hora sale el tren?","Transporte"],["Quanto ci vuole?","¿Cuánto tiempo tarda?","Transporte"],["Dov'è l'autobus?","¿Dónde está el autobús?","Transporte"],["Chiamo un taxi.","Voy a llamar un taxi.","Transporte"],["All'aeroporto, per favore.","Al aeropuerto, por favor.","Transporte"],["Dove posso parcheggiare?","¿Dónde puedo estacionar?","Transporte"],["Ho perso il treno.","Perdí el tren.","Transporte"],["È in ritardo il volo?","¿Está retrasado el vuelo?","Transporte"],
["Vado in vacanza.","Me voy de vacaciones.","Transporte"],["Prenoto un volo.","Reservo un vuelo.","Transporte"],["Ho il mal d'auto.","Me mareo en el carro.","Transporte"],["Il treno è in ritardo.","El tren está atrasado.","Transporte"],["Devo fare il check-in.","Debo hacer el check-in.","Transporte"],["Quante valigie posso portare?","¿Cuántas maletas puedo llevar?","Transporte"],["C'è sciopero dei trasporti.","Hay huelga de transportes.","Transporte"],["L'autobus è affollato.","El autobús está lleno.","Transporte"],["Prendo la metropolitana.","Tomo el metro.","Transporte"],["Dove si compra il biglietto?","¿Dónde se compra el boleto?","Transporte"],
["Ho sbagliato strada.","Me equivoqué de camino.","Transporte"],["Il taxi è già arrivato.","El taxi ya llegó.","Transporte"],["Posso sedermi qui?","¿Me puedo sentar aquí?","Transporte"],["La valigia è troppo pesante.","La maleta es demasiado pesada.","Transporte"],["Devo fare scalo a Parigi.","Debo hacer escala en París.","Transporte"],["Il biglietto include il bagaglio?","¿El boleto incluye el equipaje?","Transporte"],["Parto all'alba.","Salgo al amanecer.","Transporte"],["C'è traffico in autostrada.","Hay tráfico en la autopista.","Transporte"],["Prendo la bici.","Tomo la bicicleta.","Transporte"],["L'orario è cambiato.","El horario cambió.","Transporte"],
["Devo noleggiare una macchina.","Debo alquilar un carro.","Transporte"],["Quante fermate mancano?","¿Cuántas paradas faltan?","Transporte"],["Scendo alla prossima.","Me bajo en la próxima.","Transporte"],["Ho dimenticato la valigia.","Olvidé la maleta.","Transporte"],["Il treno è completo.","El tren está completo.","Transporte"],["Posso cambiare il biglietto?","¿Puedo cambiar el boleto?","Transporte"],["Dov'è il binario tre?","¿Dónde está el andén tres?","Transporte"],["Torno venerdì.","Vuelvo el viernes.","Transporte"],["Ho perso il passaporto.","Perdí el pasaporte.","Transporte"],["Volo con compagnia low cost.","Vuelo con una aerolínea de bajo costo.","Transporte"],

["Ho una prenotazione.","Tengo una reservación.","Hotel"],["Vorrei una camera singola.","Quisiera una habitación individual.","Hotel"],["A che ora è il check-in?","¿A qué hora es el check-in?","Hotel"],["Dov'è la reception?","¿Dónde está la recepción?","Hotel"],["La colazione è inclusa?","¿El desayuno está incluido?","Hotel"],["Posso avere la chiave?","¿Me puede dar la llave?","Hotel"],["Il wifi funziona?","¿Funciona el wifi?","Hotel"],["C'è aria condizionata?","¿Hay aire acondicionado?","Hotel"],["Vorrei il late check-out.","Quisiera el late check-out.","Hotel"],["Pulite la camera, per favore.","Limpien la habitación, por favor.","Hotel"],
["La doccia non funziona.","La ducha no funciona.","Hotel"],["Posso avere asciugamani puliti?","¿Me puede dar toallas limpias?","Hotel"],["La stanza è troppo rumorosa.","La habitación es demasiado ruidosa.","Hotel"],["Vorrei cambiare camera.","Quisiera cambiar de habitación.","Hotel"],["A che ora è la colazione?","¿A qué hora es el desayuno?","Hotel"],["C'è un ristorante nell'hotel?","¿Hay un restaurante en el hotel?","Hotel"],["Devo partire presto.","Debo irme temprano.","Hotel"],["Il riscaldamento non funziona.","La calefacción no funciona.","Hotel"],["Posso avere una sveglia?","¿Me puede dar un servicio de despertar?","Hotel"],["Il portiere parla spagnolo?","¿El portero habla español?","Hotel"],
["C'è una piscina in hotel?","¿Hay piscina en el hotel?","Hotel"],["Il parcheggio è gratuito?","¿El estacionamiento es gratuito?","Hotel"],["Posso lasciare i bagagli?","¿Puedo dejar las maletas?","Hotel"],["La camera ha la vasca?","¿La habitación tiene bañera?","Hotel"],["Vorrei una camera con vista mare.","Quisiera una habitación con vista al mar.","Hotel"],["L'ascensore funziona?","¿Funciona el ascensor?","Hotel"],["Avete una cassaforte in camera?","¿Hay caja fuerte en la habitación?","Hotel"],["Dove posso fare il lavaggio?","¿Dónde puedo lavar la ropa?","Hotel"],["La camera è al terzo piano.","La habitación está en el tercer piso.","Hotel"],["Posso avere un letto aggiunto?","¿Puedo tener una cama extra?","Hotel"],

["Che tempo fa?","¿Qué tiempo hace?","Tiempo y clima"],["Fa caldo.","Hace calor.","Tiempo y clima"],["Fa freddo.","Hace frío.","Tiempo y clima"],["Piove.","Está lloviendo.","Tiempo y clima"],["Nevica.","Está nevando.","Tiempo y clima"],["C'è il sole.","Hay sol.","Tiempo y clima"],["È nuvoloso.","Está nublado.","Tiempo y clima"],["Che bella giornata!","¡Qué lindo día!","Tiempo y clima"],["Prendi l'ombrello!","¡Lleva el paraguas!","Tiempo y clima"],["Le previsioni dicono pioggia.","El pronóstico dice lluvia.","Tiempo y clima"],
["Fa molto caldo oggi.","Hoy hace mucho calor.","Tiempo y clima"],["Stanotte potrebbe gelare.","Esta noche podría helar.","Tiempo y clima"],["C'è vento forte.","Hay viento fuerte.","Tiempo y clima"],["Il mare è agitato.","El mar está agitado.","Tiempo y clima"],["È una bella serata.","Es una noche hermosa.","Tiempo y clima"],["L'estate è afosa.","El verano es sofocante.","Tiempo y clima"],["Le previsioni sono ottime.","El pronóstico es excelente.","Tiempo y clima"],["Ha nevicato tutta la notte.","Nevó toda la noche.","Tiempo y clima"],["C'è nebbia.","Hay niebla.","Tiempo y clima"],["È tornato il sole.","Volvió el sol.","Tiempo y clima"],
["Che caldo!","¡Qué calor!","Tiempo y clima"],["Che freddo!","¡Qué frío!","Tiempo y clima"],["Porta un giacca, fa freddo.","Lleva una chaqueta, hace frío.","Tiempo y clima"],["Si gela!","¡Está helando!","Tiempo y clima"],["C'è l'allerta meteo.","Hay alerta meteorológica.","Tiempo y clima"],["L'inverno è lungo.","El invierno es largo.","Tiempo y clima"],["La primavera è bellissima.","La primavera es hermosa.","Tiempo y clima"],["Adoro la pioggia.","Me encanta la lluvia.","Tiempo y clima"],["Stamattina c'era brina.","Esta mañana había escarcha.","Tiempo y clima"],["Il tramonto è meraviglioso.","El atardecer es maravilloso.","Tiempo y clima"],

["Che ore sono?","¿Qué hora es?","Números y tiempo"],["Sono le tre.","Son las tres.","Números y tiempo"],["È mezzogiorno.","Es mediodía.","Números y tiempo"],["È mezzanotte.","Es medianoche.","Números y tiempo"],["Che giorno è oggi?","¿Qué día es hoy?","Números y tiempo"],["Oggi è lunedì.","Hoy es lunes.","Números y tiempo"],["Che data è oggi?","¿Qué fecha es hoy?","Números y tiempo"],["Il mio compleanno è il...","Mi cumpleaños es el...","Números y tiempo"],["Un momento, per favore.","Un momento, por favor.","Números y tiempo"],["Subito!","¡En seguida!","Números y tiempo"],
["Uno, due, tre.","Uno, dos, tres.","Números y tiempo"],["Cento euro.","Cien euros.","Números y tiempo"],["Il primo gennaio.","El primero de enero.","Números y tiempo"],["La settimana prossima.","La semana que viene.","Números y tiempo"],["L'anno scorso.","El año pasado.","Números y tiempo"],["Tra cinque minuti.","En cinco minutos.","Números y tiempo"],["Tardi.","Tarde.","Números y tiempo"],["Presto.","Temprano.","Números y tiempo"],["Ogni giorno.","Cada día.","Números y tiempo"],["A volte.","A veces.","Números y tiempo"],
["Sono le otto e mezza.","Son las ocho y media.","Números y tiempo"],["Tra un'ora.","En una hora.","Números y tiempo"],["Ieri ho lavorato tutto il giorno.","Ayer trabajé todo el día.","Números y tiempo"],["Domani parto.","Mañana parto.","Números y tiempo"],["Il ventidue febbraio.","El veintidós de febrero.","Números y tiempo"],["Ci vediamo alle sei.","Nos vemos a las seis.","Números y tiempo"],["È ancora presto.","Todavía es temprano.","Números y tiempo"],["È già tardi.","Ya es tarde.","Números y tiempo"],["Puntuale!","¡Puntual!","Números y tiempo"],["Ho aspettato un'ora.","Esperé una hora.","Números y tiempo"],

["Mi fa male la testa.","Me duele la cabeza.","Salud"],["Ho la febbre.","Tengo fiebre.","Salud"],["Ho bisogno di un medico.","Necesito un médico.","Salud"],["Dov'è la farmacia?","¿Dónde está la farmacia?","Salud"],["Ho mal di stomaco.","Me duele el estómago.","Salud"],["Sono stanco/a.","Estoy cansado/a.","Salud"],["Ho il raffreddore.","Tengo un resfriado.","Salud"],["Vado dal dentista.","Voy al dentista.","Salud"],["Mi fa male un dente.","Me duele un diente.","Salud"],["Devo prendere le medicine.","Debo tomar los medicamentos.","Salud"],
["Ho un appuntamento con il medico.","Tengo cita con el médico.","Salud"],["Sono allergico/a alla penicillina.","Soy alérgico/a a la penicilina.","Salud"],["Mi sono tagliato/a.","Me corté.","Salud"],["Ho bisogno di un cerotto.","Necesito una curita.","Salud"],["Dormo poco.","Duermo poco.","Salud"],["Devo fare analisi del sangue.","Debo hacerme análisis de sangre.","Salud"],["Ho il naso che cola.","Tengo la nariz que gotea.","Salud"],["Mi fa male la schiena.","Me duele la espalda.","Salud"],["Ho bisogno di riposare.","Necesito descansar.","Salud"],["Prendo la vitamina C.","Tomo vitamina C.","Salud"],
["Faccio sport per stare bene.","Hago deporte para estar bien.","Salud"],["Mi sono slogato la caviglia.","Me torcí el tobillo.","Salud"],["Ho mal di gola.","Me duele la garganta.","Salud"],["Devo smettere di fumare.","Debo dejar de fumar.","Salud"],["Mangio sano.","Como sano.","Salud"],["Bevo molta acqua.","Bebo mucha agua.","Salud"],["Come ti senti oggi?","¿Cómo te sientes hoy?","Salud"],["Mi sento meglio.","Me siento mejor.","Salud"],["Non mi sento bene.","No me siento bien.","Salud"],["Ho le vertigini.","Tengo vértigo.","Salud"],

["Mi sento felice.","Me siento feliz.","Emociones"],["Sono triste.","Estoy triste.","Emociones"],["Mi annoia.","Me aburre.","Emociones"],["Sono arrabbiato/a.","Estoy enojado/a.","Emociones"],["Sono emozionato/a.","Estoy emocionado/a.","Emociones"],["Ho paura.","Tengo miedo.","Emociones"],["Sono sorpreso/a.","Estoy sorprendido/a.","Emociones"],["Mi piace molto.","Me gusta mucho.","Emociones"],["Non mi piace.","No me gusta.","Emociones"],["Sono innamorato/a.","Estoy enamorado/a.","Emociones"],
["Sono stressato/a.","Estoy estresado/a.","Emociones"],["Mi sento solo/a.","Me siento solo/a.","Emociones"],["Sono nervoso/a.","Estoy nervioso/a.","Emociones"],["Mi sento meglio ora.","Me siento mejor ahora.","Emociones"],["Sono molto contento/a.","Estoy muy contento/a.","Emociones"],["Sono deluso/a.","Estoy decepcionado/a.","Emociones"],["Mi sento frustrato/a.","Me siento frustrado/a.","Emociones"],["Sono entusiasta.","Estoy entusiasmado/a.","Emociones"],["Mi sento in colpa.","Me siento culpable.","Emociones"],["Sono orgoglioso/a di te.","Estoy orgulloso/a de ti.","Emociones"],
["Sono geloso/a.","Estoy celoso/a.","Emociones"],["Mi sento confuso/a.","Me siento confundido/a.","Emociones"],["Sono esausto/a.","Estoy agotado/a.","Emociones"],["Provo nostalgia.","Siento nostalgia.","Emociones"],["Sono imbarazzato/a.","Estoy avergonzado/a.","Emociones"],["Mi sento sopraffatto/a.","Me siento abrumado/a.","Emociones"],["Sono commosso/a.","Estoy conmovido/a.","Emociones"],["Rido di cuore.","Me río de corazón.","Emociones"],["Mi dà fastidio.","Me molesta.","Emociones"],["Non ne posso più!","¡No aguanto más!","Emociones"],

["Nel tempo libero leggo.","En mi tiempo libre leo.","Tiempo libre"],["Vado in palestra.","Voy al gimnasio.","Tiempo libre"],["Guardo la televisione.","Veo la televisión.","Tiempo libre"],["Ascolto musica.","Escucho música.","Tiempo libre"],["Vado al cinema.","Voy al cine.","Tiempo libre"],["Faccio una passeggiata.","Doy un paseo.","Tiempo libre"],["Gioco a calcio.","Juego fútbol.","Tiempo libre"],["Cucino per piacere.","Cocino por placer.","Tiempo libre"],["Mi piace viaggiare.","Me gusta viajar.","Tiempo libre"],["Faccio yoga.","Hago yoga.","Tiempo libre"],
["Che film danno stasera?","¿Qué película dan esta noche?","Tiempo libre"],["Andiamo a ballare!","¡Vamos a bailar!","Tiempo libre"],["Faccio fotografie.","Saco fotos.","Tiempo libre"],["Mi piace disegnare.","Me gusta dibujar.","Tiempo libre"],["Suono la chitarra.","Toco la guitarra.","Tiempo libre"],["Leggo un romanzo.","Leo una novela.","Tiempo libre"],["Gioco ai videogiochi.","Juego videojuegos.","Tiempo libre"],["Faccio giardinaggio.","Hago jardinería.","Tiempo libre"],["Mi rilasso sul divano.","Me relajo en el sofá.","Tiempo libre"],["Vado a nuotare.","Voy a nadar.","Tiempo libre"],
["Piacciono i gatti.","Me gustan los gatos.","Tiempo libre"],["Ho adottato un cane.","Adopté un perro.","Tiempo libre"],["Il parco è bello in primavera.","El parque es lindo en primavera.","Tiempo libre"],["Vado al concerto.","Voy al concierto.","Tiempo libre"],["Gioco a tennis.","Juego tenis.","Tiempo libre"],["Visito un museo.","Visito un museo.","Tiempo libre"],["Faccio escursioni.","Hago senderismo.","Tiempo libre"],["Guardo le stelle.","Miro las estrellas.","Tiempo libre"],["Mi piace fare shopping.","Me gusta ir de compras.","Tiempo libre"],["Vado al mercatino.","Voy al mercadillo.","Tiempo libre"],
["Sto imparando a dipingere.","Estoy aprendiendo a pintar.","Tiempo libre"],["Mi piace la fotografia.","Me gusta la fotografía.","Tiempo libre"],["Seguo una serie TV.","Sigo una serie de TV.","Tiempo libre"],["Colleziono fumetti.","Colecciono cómics.","Tiempo libre"],["Faccio volontariato.","Hago voluntariado.","Tiempo libre"],["Partecipo a un torneo.","Participo en un torneo.","Tiempo libre"],["Mi alleno ogni mattina.","Me entreno cada mañana.","Tiempo libre"],["Cucino ricette nuove.","Cocino recetas nuevas.","Tiempo libre"],["Vado a fare footing.","Voy a correr.","Tiempo libre"],["Organizzo una gita.","Organizo una excursión.","Tiempo libre"],

["Il mio telefono è scarico.","Mi teléfono se quedó sin batería.","Tecnología"],["Puoi caricare il mio telefono?","¿Puedes cargar mi teléfono?","Tecnología"],["Non funziona internet.","No funciona el internet.","Tecnología"],["Qual è la password del wifi?","¿Cuál es la contraseña del wifi?","Tecnología"],["Ho ricevuto un messaggio.","Recibí un mensaje.","Tecnología"],["Scarico l'app.","Descargo la app.","Tecnología"],["Il computer si è bloccato.","La computadora se trabó.","Tecnología"],["Faccio una videochiamata.","Hago una videollamada.","Tecnología"],["Manda una foto.","Manda una foto.","Tecnología"],["Ho aggiornato il software.","Actualicé el software.","Tecnología"],
["Posso usare il computer?","¿Puedo usar la computadora?","Tecnología"],["Ho dimenticato la password.","Olvidé la contraseña.","Tecnología"],["Il telefono si è rotto.","Se rompió el teléfono.","Tecnología"],["Ricevo troppe notifiche.","Recibo demasiadas notificaciones.","Tecnología"],["Condividi lo schermo.","Comparte la pantalla.","Tecnología"],["Installo un programma.","Instalo un programa.","Tecnología"],["Faccio il backup dei dati.","Hago la copia de seguridad de los datos.","Tecnología"],["Uso le cuffie.","Uso los audífonos.","Tecnología"],["Il GPS non funziona.","El GPS no funciona.","Tecnología"],["Ricarica il tablet.","Carga el tablet.","Tecnología"],
["Ho perso la connessione.","Perdí la conexión.","Tecnología"],["La batteria si è scaricata.","La batería se descargó.","Tecnología"],["Devo riavviare il telefono.","Debo reiniciar el teléfono.","Tecnología"],["Uso un VPN.","Uso una VPN.","Tecnología"],["Ho ricevuto un email importante.","Recibí un correo importante.","Tecnología"],["Il segnale è debole.","La señal es débil.","Tecnología"],["Scarico il file.","Descargo el archivo.","Tecnología"],["Ho un virus nel computer.","Tengo un virus en la computadora.","Tecnología"],["Aggiorno il sistema operativo.","Actualizo el sistema operativo.","Tecnología"],["La stampante non funziona.","La impresora no funciona.","Tecnología"],

["Gira a destra.","Gira a la derecha.","Dirección"],["Gira a sinistra.","Gira a la izquierda.","Dirección"],["Vai dritto.","Ve recto.","Dirección"],["È vicino.","Está cerca.","Dirección"],["È lontano.","Está lejos.","Dirección"],["Dov'è il bagno?","¿Dónde está el baño?","Dirección"],["Come arrivo al centro?","¿Cómo llego al centro?","Dirección"],["Sono perso/a.","Estoy perdido/a.","Dirección"],["Indica sulla mappa, per favore.","Señale en el mapa, por favor.","Dirección"],["Quanto dista?","¿A qué distancia está?","Dirección"],
["Scusa, sai dove si trova...?","Perdona, ¿sabes dónde está...?","Dirección"],["A destra c'è una farmacia.","A la derecha hay una farmacia.","Dirección"],["Attraversa il ponte.","Cruza el puente.","Dirección"],["Seguimi!","¡Sígueme!","Dirección"],["Prendi la strada principale.","Toma la carretera principal.","Dirección"],["Scendi alla seconda fermata.","Baja en la segunda parada.","Dirección"],["Il palazzo è di fronte alla chiesa.","El edificio está frente a la iglesia.","Dirección"],["Gira all'incrocio.","Gira en el cruce.","Dirección"],["È al piano terra.","Está en la planta baja.","Dirección"],["Sono in zona.","Estoy en la zona.","Dirección"],
["Vorrei fare una passeggiata.","Quisiera dar un paseo.","Dirección"],["Questo posto mi piace.","Este lugar me gusta.","Dirección"],["Siamo arrivati!","¡Llegamos!","Dirección"],["Passiamo per il centro storico.","Pasamos por el centro histórico.","Dirección"],["Dov'è la piazza principale?","¿Dónde está la plaza principal?","Dirección"],["È una strada a senso unico.","Es una calle de sentido único.","Dirección"],["Prendo la prima a destra.","Tomo la primera a la derecha.","Dirección"],["Cammino a piedi.","Camino a pie.","Dirección"],["È qui vicino.","Está aquí cerca.","Dirección"],["Il monumento è al centro.","El monumento está en el centro.","Dirección"],

["Vado a lavorare.","Voy a trabajar.","Trabajo"],["Ho una riunione.","Tengo una reunión.","Trabajo"],["Mando una email.","Mando un correo.","Trabajo"],["Il capo vuole vedermi.","El jefe quiere verme.","Trabajo"],["Lavoro da casa.","Trabajo desde casa.","Trabajo"],["Sono in pausa.","Estoy en pausa.","Trabajo"],["Ho finito il progetto.","Terminé el proyecto.","Trabajo"],["Dobbiamo rispettare la scadenza.","Debemos cumplir el plazo.","Trabajo"],["Collaboriamo bene.","Colaboramos bien.","Trabajo"],["Cerco lavoro.","Estoy buscando trabajo.","Trabajo"],
["Devo consegnare il rapporto.","Debo entregar el informe.","Trabajo"],["Ho una chiamata alle undici.","Tengo una llamada a las once.","Trabajo"],["Il progetto è andato bene.","El proyecto salió bien.","Trabajo"],["Siamo in ritardo con i tempi.","Estamos atrasados con los tiempos.","Trabajo"],["Lavoriamo in team.","Trabajamos en equipo.","Trabajo"],["Ho ricevuto una promozione.","Recibí un ascenso.","Trabajo"],["Il cliente è soddisfatto.","El cliente está satisfecho.","Trabajo"],["Preparo la presentazione.","Preparo la presentación.","Trabajo"],["Firmo il contratto.","Firmo el contrato.","Trabajo"],["Faccio uno straordinario.","Hago horas extra.","Trabajo"],
["Il capo è molto esigente.","El jefe es muy exigente.","Trabajo"],["Ho un collega difficile.","Tengo un colega difícil.","Trabajo"],["Devo fare una telefonata importante.","Debo hacer una llamada importante.","Trabajo"],["Sono in smart working.","Estoy en teletrabajo.","Trabajo"],["Ci sarà una valutazione.","Habrá una evaluación.","Trabajo"],["Il salario non è aumentato.","El salario no aumentó.","Trabajo"],["Lavoro part-time.","Trabajo a tiempo parcial.","Trabajo"],["Ho firmato un nuovo contratto.","Firmé un nuevo contrato.","Trabajo"],["L'azienda cresce bene.","La empresa crece bien.","Trabajo"],["Mi occupo delle risorse umane.","Me ocupo de recursos humanos.","Trabajo"],

["Vado a scuola.","Voy a la escuela.","Escuela"],["Ho i compiti.","Tengo tarea.","Escuela"],["Ho un esame domani.","Tengo un examen mañana.","Escuela"],["Ho preso un bel voto.","Saqué una buena nota.","Escuela"],["Il professore spiega bene.","El profesor explica bien.","Escuela"],["Studiamo insieme?","¿Estudiamos juntos?","Escuela"],["Ho dimenticato il libro.","Olvidé el libro.","Escuela"],["La biblioteca è aperta?","¿Está abierta la biblioteca?","Escuela"],["Mi serve aiuto con la matematica.","Necesito ayuda con matemáticas.","Escuela"],["Oggi non c'è scuola.","Hoy no hay escuela.","Escuela"],
["Ho studiato tutta la notte.","Estudié toda la noche.","Escuela"],["Il professore fa molte domande.","El profesor hace muchas preguntas.","Escuela"],["Ho bisogno di una matita.","Necesito un lápiz.","Escuela"],["Il mio zaino è pesante.","Mi mochila es pesada.","Escuela"],["La lezione inizia alle otto.","La clase empieza a las ocho.","Escuela"],["Ho preso un brutto voto.","Saqué una mala nota.","Escuela"],["Posso andare in bagno?","¿Puedo ir al baño?","Escuela"],["Faccio uno scambio scolastico.","Hago un intercambio escolar.","Escuela"],["La scuola finisce a giugno.","La escuela termina en junio.","Escuela"],["Partecipo alla gita scolastica.","Participo en la excursión escolar.","Escuela"],
["Mi sono iscritto/a all'università.","Me inscribí en la universidad.","Escuela"],["Seguo un corso online.","Sigo un curso en línea.","Escuela"],["Ho superato l'esame!","¡Pasé el examen!","Escuela"],["Devo fare una ricerca.","Debo hacer una investigación.","Escuela"],["Il professore ci ha dato troppi compiti.","El profesor nos dejó demasiada tarea.","Escuela"],["La classe è numerosa.","La clase es numerosa.","Escuela"],["Ho perso le lezioni.","Perdí las clases.","Escuela"],["L'orientamento è domani.","La orientación es mañana.","Escuela"],["Prendo una borsa di studio.","Recibo una beca.","Escuela"],["Mi laureo in giugno.","Me gradúo en junio.","Escuela"],

["Ti voglio bene.","Te quiero.","Amor y amistad"],["Ti amo.","Te amo.","Amor y amistad"],["Sei il mio migliore amico.","Eres mi mejor amigo.","Amor y amistad"],["Ci sei per me.","Estás para mí.","Amor y amistad"],["Mi manchi.","Te extraño.","Amor y amistad"],["Usciamo stasera?","¿Salimos esta noche?","Amor y amistad"],["Sei speciale per me.","Eres especial para mí.","Amor y amistad"],["Facciamo la pace.","Hagamos las paces.","Amor y amistad"],["Mi dispiace.","Lo siento.","Amor y amistad"],["Auguri!","¡Felicitaciones!","Amor y amistad"],
["Sei bellissimo/a.","Eres hermosísimo/a.","Amor y amistad"],["Penso a te.","Pienso en ti.","Amor y amistad"],["Sei la mia persona preferita.","Eres mi persona favorita.","Amor y amistad"],["Grazie per esserci.","Gracias por estar.","Amor y amistad"],["Sei sempre gentile.","Siempre eres amable.","Amor y amistad"],["Ridiamo insieme.","Reímos juntos.","Amor y amistad"],["Hai un sorriso bellissimo.","Tienes una sonrisa hermosa.","Amor y amistad"],["Non ti dimentico mai.","Nunca te olvido.","Amor y amistad"],["Resto sempre con te.","Siempre estaré contigo.","Amor y amistad"],["Sei la mia gioia.","Eres mi alegría.","Amor y amistad"],
["Ci conosciamo da tanto.","Nos conocemos hace mucho.","Amor y amistad"],["Sei come un fratello per me.","Eres como un hermano para mí.","Amor y amistad"],["Ho trovato l'amore.","Encontré el amor.","Amor y amistad"],["Ci siamo innamorati.","Nos enamoramos.","Amor y amistad"],["Andiamo a fare una passeggiata.","Vamos a dar un paseo.","Amor y amistad"],["Stiamo bene insieme.","Estamos bien juntos.","Amor y amistad"],["Sei la mia metà.","Eres mi mitad.","Amor y amistad"],["Non litigiamo mai.","Nunca peleamos.","Amor y amistad"],["Ti rispetto molto.","Te respeto mucho.","Amor y amistad"],["Sono felice con te.","Soy feliz contigo.","Amor y amistad"],

["Abito in un appartamento.","Vivo en un apartamento.","Casa"],["La mia casa ha tre camere.","Mi casa tiene tres habitaciones.","Casa"],["Devo pagare l'affitto.","Debo pagar el alquiler.","Casa"],["Il rubinetto perde.","La llave gotea.","Casa"],["Puoi passare l'aspirapolvere?","¿Puedes pasar la aspiradora?","Casa"],["Devo fare la spesa.","Debo hacer las compras.","Casa"],["Il vicino fa rumore.","El vecino hace ruido.","Casa"],["Spegni la luce!","¡Apaga la luz!","Casa"],["Metti in ordine la tua stanza.","Ordena tu cuarto.","Casa"],["Mangiamo a casa stasera.","Cenamos en casa esta noche.","Casa"],
["Faccio il bagno.","Me baño.","Casa"],["Preparo il pranzo.","Preparo el almuerzo.","Casa"],["Lavo i piatti.","Lavo los platos.","Casa"],["Stiro le camicie.","Plancho las camisas.","Casa"],["Porto fuori il cane.","Saco al perro.","Casa"],["Devo riparare la lavatrice.","Debo reparar la lavadora.","Casa"],["Il giardino è bellissimo.","El jardín es hermoso.","Casa"],["Il balcone ha una bella vista.","El balcón tiene una linda vista.","Casa"],["Chiudi la porta a chiave.","Cierra la puerta con llave.","Casa"],["Apri la finestra, per favore.","Abre la ventana, por favor.","Casa"],
["Ho dipinto le pareti.","Pinté las paredes.","Casa"],["Il tetto perde.","El techo gotea.","Casa"],["Devo cambiare la lampadina.","Debo cambiar la bombilla.","Casa"],["Il frigorifero è rotto.","El refrigerador está roto.","Casa"],["Abbiamo un giardino grande.","Tenemos un jardín grande.","Casa"],["Il garage è pieno.","El garage está lleno.","Casa"],["Abbiamo un gatto in casa.","Tenemos un gato en casa.","Casa"],["Il divano è comodo.","El sofá es cómodo.","Casa"],["Rinnovo il contratto d'affitto.","Renuevo el contrato de alquiler.","Casa"],["Ci trasferiamo il mese prossimo.","Nos mudamos el mes que viene.","Casa"],

["Chiama un'ambulanza!","¡Llama una ambulancia!","Emergencias"],["Al fuoco!","¡Fuego!","Emergencias"],["Aiuto!","¡Ayuda!","Emergencias"],["Attento/a!","¡Cuidado!","Emergencias"],["Chiamate la polizia!","¡Llamen a la policía!","Emergencias"],["Mi hanno rubato il portafoglio.","Me robaron la billetera.","Emergencias"],["Ho bisogno di aiuto.","Necesito ayuda.","Emergencias"],["Dov'è l'uscita di emergenza?","¿Dónde está la salida de emergencia?","Emergencias"],["Sto male.","Me siento mal.","Emergencias"],["Sono caduto/a.","Me caí.","Emergencias"],
["Ha bisogno di soccorso.","Necesita socorro.","Emergencias"],["Ho ricevuto una multa.","Recibí una multa.","Emergencias"],["La macchina si è fermata.","El carro se detuvo.","Emergencias"],["Ho dimenticato le chiavi.","Olvidé las llaves.","Emergencias"],["Mi sono perso/a.","Me perdí.","Emergencias"],["Il mio figlio è scomparso.","Mi hijo desapareció.","Emergencias"],["C'è un incendio!","¡Hay un incendio!","Emergencias"],["Ho perso i documenti.","Perdí los documentos.","Emergencias"],["Devo contattare il consolato.","Debo contactar el consulado.","Emergencias"],["Ho un incidente.","Tuve un accidente.","Emergencias"],
];

// fill remaining to 1000
const EXTRA = [
["Buona domenica!","¡Feliz domingo!","Saludos"],["Ci vediamo presto.","Nos vemos pronto.","Saludos"],["Stammi bene.","Cuídate.","Saludos"],["Stai bene?","¿Estás bien?","Saludos"],["Come procede?","¿Cómo va?","Saludos"],["Tutto ok?","¿Todo bien?","Saludos"],["Bella giornata!","¡Lindo día!","Saludos"],["Buon pomeriggio!","¡Buenas tardes!","Saludos"],["Lieto di rivederti.","Feliz de verte de nuevo.","Saludos"],["Passa una buona serata.","Que pases buena noche.","Saludos"],
["Ho un nuovo lavoro.","Tengo un nuevo trabajo.","Trabajo"],["Lavoro in un'azienda piccola.","Trabajo en una empresa pequeña.","Trabajo"],["Ho fatto uno stage.","Hice una pasantía.","Trabajo"],["Sono in trasferta.","Estoy de viaje de trabajo.","Trabajo"],["Il pranzo di lavoro è alle 13.","El almuerzo de trabajo es a las 13.","Trabajo"],["Ho un colloquio domani.","Tengo una entrevista mañana.","Trabajo"],["La riunione è stata annullata.","La reunión fue cancelada.","Trabajo"],["Il capo è in vacanza.","El jefe está de vacaciones.","Trabajo"],["Lavorare in team è importante.","Trabajar en equipo es importante.","Trabajo"],["Il mio ufficio è al secondo piano.","Mi oficina está en el segundo piso.","Trabajo"],
["Posso avere un bicchiere d'acqua?","¿Puedo tener un vaso de agua?","Restaurante"],["Il servizio è lento oggi.","El servicio está lento hoy.","Restaurante"],["Questo è freddo.","Esto está frío.","Restaurante"],["Avete specialità locali?","¿Tienen especialidades locales?","Restaurante"],["Mangiamo fuori stasera.","Cenamos afuera esta noche.","Restaurante"],["Prenoto per sabato sera.","Reservo para el sábado por la noche.","Restaurante"],["La cucina è ottima qui.","La cocina es excelente aquí.","Restaurante"],["Ho già ordinato.","Ya pedí.","Restaurante"],["Portatemi il conto diviso.","Tráiganme la cuenta dividida.","Restaurante"],["Ha un menu fisso?","¿Tiene menú fijo?","Restaurante"],
["Mi fermo qui un attimo.","Me detengo aquí un momento.","Dirección"],["Dov'è l'entrata?","¿Dónde está la entrada?","Dirección"],["Il semaforo è rosso.","El semáforo está en rojo.","Dirección"],["Prendo il sottopasso.","Tomo el paso subterráneo.","Dirección"],["Siamo al quinto piano.","Estamos en el quinto piso.","Dirección"],["Dov'è l'uscita?","¿Dónde está la salida?","Dirección"],["Vado sempre a piedi.","Siempre voy a pie.","Dirección"],["L'ospedale è vicino.","El hospital está cerca.","Dirección"],["Giro sempre a destra qui.","Siempre giro a la derecha aquí.","Dirección"],["Dove parcheggio?","¿Dónde estaciono?","Dirección"],
["Ho un'intolleranza al lattosio.","Tengo intolerancia a la lactosa.","Salud"],["Mi hanno operato.","Me operaron.","Salud"],["Sto seguendo una fisioterapia.","Estoy siguiendo fisioterapia.","Salud"],["Il dottore mi ha dato i punti.","El médico me dio puntos.","Salud"],["Ho l'influenza.","Tengo gripe.","Salud"],["Devo misurare la pressione.","Debo medir la presión.","Salud"],["Ho bisogno di occhiali.","Necesito anteojos.","Salud"],["Faccio una dieta.","Sigo una dieta.","Salud"],["Ho mal di testa da ieri.","Tengo dolor de cabeza desde ayer.","Salud"],["Vado a correre ogni mattina.","Voy a correr cada mañana.","Salud"],
["Ho comprato un libro nuovo.","Compré un libro nuevo.","Compras"],["Il mercato è vicino a casa.","El mercado está cerca de casa.","Compras"],["Cerco un paio di scarpe.","Busco un par de zapatos.","Compras"],["È disponibile in altri colori?","¿Está disponible en otros colores?","Compras"],["Ho esaurito il budget.","Agot mi presupuesto.","Compras"],["Mi piace fare acquisti online.","Me gusta comprar en línea.","Compras"],["La moda mi appassiona.","La moda me apasiona.","Compras"],["Il negozio ha la promozione.","La tienda tiene promoción.","Compras"],["Ho preso l'ultimo pezzo.","Tomé el último artículo.","Compras"],["Il pacco è arrivato.","El paquete llegó.","Compras"],
["Amo la neve.","Me encanta la nieve.","Tiempo y clima"],["L'autunno è la mia stagione preferita.","El otoño es mi estación favorita.","Tiempo y clima"],["Oggi c'è un bel venticello.","Hoy hay una brisa agradable.","Tiempo y clima"],["Il temporale è passato.","La tormenta pasó.","Tiempo y clima"],["Si scalda il tempo.","El tiempo se está calentando.","Tiempo y clima"],["Che umidità!","¡Qué humedad!","Tiempo y clima"],["Piove a dirotto.","Llueve a cántaros.","Tiempo y clima"],["Nevica ancora.","Sigue nevando.","Tiempo y clima"],["La siccità è un problema.","La sequía es un problema.","Tiempo y clima"],["Il sole tramonta tardi.","El sol se pone tarde.","Tiempo y clima"],
["Sono iscritto a un club.","Estoy inscrito en un club.","Tiempo libre"],["Passo il tempo con gli amici.","Paso el tiempo con amigos.","Tiempo libre"],["Mi piace il teatro.","Me gusta el teatro.","Tiempo libre"],["Vado a una mostra d'arte.","Voy a una exposición de arte.","Tiempo libre"],["Pratico arti marziali.","Practico artes marciales.","Tiempo libre"],["Faccio surf.","Hago surf.","Tiempo libre"],["Mi piace il ciclismo.","Me gusta el ciclismo.","Tiempo libre"],["Partecipo a un corso di ballo.","Participo en un curso de baile.","Tiempo libre"],["Leggo fumetti.","Leo cómics.","Tiempo libre"],["Mi piace costruire modellini.","Me gusta armar maquetas.","Tiempo libre"],
["Ho cambiato smartphone.","Cambié de smartphone.","Tecnología"],["Uso un tablet per lavorare.","Uso una tablet para trabajar.","Tecnología"],["Non trovo il caricatore.","No encuentro el cargador.","Tecnología"],["L'app non si apre.","La app no abre.","Tecnología"],["Ho bloccato un numero.","Bloqueé un número.","Tecnología"],["Guardo uno streaming.","Veo un streaming.","Tecnología"],["Ho acquistato online.","Compré en línea.","Tecnología"],["Il router è rotto.","El router está roto.","Tecnología"],["Mi hanno hackerato l'account.","Me hackearon la cuenta.","Tecnología"],["Sto trasferendo i file.","Estoy transfiriendo los archivos.","Tecnología"],
["Viviamo lontano.","Vivimos lejos.","Amor y amistad"],["Siamo amici da sempre.","Somos amigos de siempre.","Amor y amistad"],["Ci siamo rincontrati per caso.","Nos reencontramos por casualidad.","Amor y amistad"],["Ti voglio un mondo di bene.","Te quiero muchísimo.","Amor y amistad"],["Siamo la squadra perfetta.","Somos el equipo perfecto.","Amor y amistad"],["Grazie per la tua amicizia.","Gracias por tu amistad.","Amor y amistad"],["Mi fido di te.","Confío en ti.","Amor y amistad"],["Sono sempre qui per te.","Siempre estoy aquí para ti.","Amor y amistad"],["Hai reso speciale questo momento.","Hiciste especial este momento.","Amor y amistad"],["Non ti lascio mai solo/a.","Nunca te dejo solo/a.","Amor y amistad"],
];

const DATA = [...ALL, ...EXTRA].slice(0, 1000);

const VIAJE = [
["Vorrei visitare il Colosseo.","Quisiera visitar el Coliseo.","Frases de viaje"],
["Quanto costa il biglietto d'ingresso?","¿Cuánto cuesta la entrada?","Frases de viaje"],
["A che ora apre il museo?","¿A qué hora abre el museo?","Frases de viaje"],
["Avete una mappa della città?","¿Tienen un mapa de la ciudad?","Frases de viaje"],
["Dove si trova il centro storico?","¿Dónde está el centro histórico?","Frases de viaje"],
["Posso fare una foto qui?","¿Puedo tomar una foto aquí?","Frases de viaje"],
["Questa città è bellissima!","¡Esta ciudad es hermosísima!","Frases de viaje"],
["Cerco un posto dove dormire.","Busco un lugar donde dormir.","Frases de viaje"],
["Qual è il posto migliore per mangiare?","¿Cuál es el mejor lugar para comer?","Frases de viaje"],
["C'è una guida turistica?","¿Hay una guía turística?","Frases de viaje"],
["Voglio andare in giro per la città.","Quiero recorrer la ciudad.","Frases de viaje"],
["Quanto dura il tour?","¿Cuánto dura el tour?","Frases de viaje"],
["Posso comprare un souvenir qui?","¿Puedo comprar un souvenir aquí?","Frases de viaje"],
["Dov'è la spiaggia più vicina?","¿Dónde está la playa más cercana?","Frases de viaje"],
["Voglio noleggiare una bicicletta.","Quiero alquilar una bicicleta.","Frases de viaje"],
["Come si arriva alla fontana di Trevi?","¿Cómo se llega a la Fontana di Trevi?","Frases de viaje"],
["A che ora chiude questo posto?","¿A qué hora cierra este lugar?","Frases de viaje"],
["C'è uno sconto per studenti?","¿Hay descuento para estudiantes?","Frases de viaje"],
["Posso entrare con bambini?","¿Puedo entrar con niños?","Frases de viaje"],
["È un posto adatto ai disabili?","¿Es un lugar accesible para discapacitados?","Frases de viaje"],
["Dove posso trovare un bancomat?","¿Dónde puedo encontrar un cajero automático?","Frases de viaje"],
["Qual è il cambio oggi?","¿Cuál es el tipo de cambio hoy?","Frases de viaje"],
["Posso pagare in euro?","¿Puedo pagar en euros?","Frases de viaje"],
["Dove si cambia la valuta?","¿Dónde se cambia la moneda?","Frases de viaje"],
["Ho esaurito i contanti.","Me quedé sin efectivo.","Frases de viaje"],
["Il viaggio è stato lungo.","El viaje fue largo.","Frases de viaje"],
["Sono appena arrivato/a.","Acabo de llegar.","Frases de viaje"],
["È la mia prima volta in Italia.","Es mi primera vez en Italia.","Frases de viaje"],
["Sto facendo un giro turistico.","Estoy haciendo un recorrido turístico.","Frases de viaje"],
["Dove si prende l'autobus per il centro?","¿Dónde se toma el bus al centro?","Frases de viaje"],
["Quanto tempo ci vuole per arrivare?","¿Cuánto tiempo tarda en llegar?","Frases de viaje"],
["C'è un tour guidato in spagnolo?","¿Hay un tour guiado en español?","Frases de viaje"],
["Voglio comprare una cartolina.","Quiero comprar una postal.","Frases de viaje"],
["Dove posso spedire una lettera?","¿Dónde puedo enviar una carta?","Frases de viaje"],
["Il paesaggio è mozzafiato.","El paisaje es impresionante.","Frases de viaje"],
["Mi ha colpito molto questa città.","Esta ciudad me impresionó mucho.","Frases de viaje"],
["Tornerò sicuramente qui.","Definitivamente volveré aquí.","Frases de viaje"],
["Voglio assaggiare la cucina locale.","Quiero probar la cocina local.","Frases de viaje"],
["Dove si mangia il miglior gelato?","¿Dónde se come el mejor helado?","Frases de viaje"],
["Il viaggio è stato indimenticabile.","El viaje fue inolvidable.","Frases de viaje"],
["Posso portare questo in aereo?","¿Puedo llevar esto en el avión?","Frases de viaje"],
["Devo dichiarare qualcosa in dogana?","¿Debo declarar algo en aduana?","Frases de viaje"],
["Ho perso il mio gruppo.","Perdí a mi grupo.","Frases de viaje"],
["Dove si trovano i bagni pubblici?","¿Dónde están los baños públicos?","Frases de viaje"],
["C'è wi-fi gratuito qui?","¿Hay wifi gratuito aquí?","Frases de viaje"],
["Il museo è aperto il lunedì?","¿Está abierto el museo el lunes?","Frases de viaje"],
["Voglio visitare le rovine romane.","Quiero visitar las ruinas romanas.","Frases de viaje"],
["Che cosa si può fare qui di sera?","¿Qué se puede hacer aquí por la noche?","Frases de viaje"],
["Dove posso trovare informazioni turistiche?","¿Dónde puedo encontrar información turística?","Frases de viaje"],
["Questo posto vale la pena visitare.","Este lugar vale la pena visitar.","Frases de viaje"],
["Organizzo un'escursione per domani.","Organizo una excursión para mañana.","Frases de viaje"],
];

const DATA_FULL = [...DATA, ...VIAJE];

const PER = 40;
let filtered = [...DATA_FULL];
let page = 0;
let activeCat = "Todas";
let sortMode = "orig";
let viewMode = "grid";

function buildSidebar() {
  const catCounts = {};
  DATA_FULL.forEach(f => { catCounts[f[2]] = (catCounts[f[2]] || 0) + 1; });
  const sb = document.getElementById("sidebar");
  sb.innerHTML = `<h3>Categorías</h3>`;
  const all = document.createElement("div");
  all.className = "cat-item active";
  all.id = "cat-Todas";
  all.innerHTML = `<span class="cat-dot" style="background:#c9a84c"></span>Todas <span class="cat-count">${DATA_FULL.length}</span>`;
  all.onclick = () => setcat("Todas");
  sb.appendChild(all);
  Object.keys(CAT_COLORS).forEach(cat => {
    if (!catCounts[cat]) return;
    const div = document.createElement("div");
    div.className = "cat-item";
    div.id = "cat-" + cat;
    div.innerHTML = `<span class="cat-dot" style="background:${CAT_COLORS[cat].dot}"></span>${cat} <span class="cat-count">${catCounts[cat]}</span>`;
    div.onclick = () => setcat(cat);
    sb.appendChild(div);
  });
}

function setcat(c) {
  document.querySelectorAll(".cat-item").forEach(el => el.classList.remove("active"));
  document.getElementById("cat-" + c) && document.getElementById("cat-" + c).classList.add("active");
  activeCat = c;
  page = 0;
  document.getElementById("cat-title").textContent = c === "Todas" ? "Todas las frases" : c;
  filterData();
}

function setSort(s) {
  sortMode = s;
  document.getElementById("sort-az").classList.toggle("active", s === "az");
  document.getElementById("sort-orig").classList.toggle("active", s === "orig");
  filterData();
}

function setView(v) {
  viewMode = v;
  document.getElementById("v-grid").classList.toggle("active", v === "grid");
  document.getElementById("v-list").classList.toggle("active", v === "list");
  const g = document.getElementById("cards-grid");
  g.classList.toggle("list-view", v === "list");
}

function doSearch() { page = 0; filterData(); }

function filterData() {
  const q = document.getElementById("search").value.toLowerCase().trim();
  filtered = DATA_FULL.filter(f => {
    const catOk = activeCat === "Todas" || f[2] === activeCat;
    const qOk = !q || f[0].toLowerCase().includes(q) || f[1].toLowerCase().includes(q);
    return catOk && qOk;
  });
  if (sortMode === "az") filtered.sort((a, b) => a[0].localeCompare(b[0]));
  renderGrid();
  renderPag();
  document.getElementById("badge").innerHTML = `<strong>${filtered.length}</strong> frases`;
}

function speak(text) {
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'it-IT'; u.rate = 0.82;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
}

function renderGrid() {
  const start = page * PER;
  const items = filtered.slice(start, start + PER);
  const grid = document.getElementById("cards-grid");
  if (items.length === 0) {
    grid.innerHTML = `<div class="empty"><big>🔍</big>No se encontraron frases.<br>Prueba con otra búsqueda.</div>`;
    return;
  }
  grid.innerHTML = items.map(f => {
    const c = CAT_COLORS[f[2]] || { dot:"#888", tag:"rgba(136,136,136,0.15)", tagText:"#888" };
    const it = f[0].replace(/'/g, "&#39;");
    return `<div class="card" style="--cat-dot:${c.dot}; border-left: 3px solid ${c.dot}20">
      <button class="speak" onclick="event.stopPropagation();speak('${it}')" title="Escuchar pronunciación">▶ Escuchar</button>
      <div class="it">${f[0]}</div>
      <div class="es">${f[1]}</div>
      <div class="bottom">
        <span class="tag" style="background:${c.tag};color:${c.tagText}">${f[2]}</span>
      </div>
    </div>`;
  }).join("");
}

function renderPag() {
  const total = Math.ceil(filtered.length / PER);
  const pag = document.getElementById("pag");
  if (total <= 1) { pag.innerHTML = ""; return; }
  let btns = `<button class="pag-btn" onclick="goPage(0)" ${page===0?"disabled":""}>«</button>
    <button class="pag-btn" onclick="goPage(${page-1})" ${page===0?"disabled":""}>‹ Ant</button>`;
  const start = Math.max(0, page - 2), end = Math.min(total - 1, page + 2);
  for (let i = start; i <= end; i++) {
    btns += `<button class="pag-btn${i===page?" current":""}" onclick="goPage(${i})">${i+1}</button>`;
  }
  btns += `<button class="pag-btn" onclick="goPage(${page+1})" ${page>=total-1?"disabled":""}>Sig ›</button>
    <button class="pag-btn" onclick="goPage(${total-1})" ${page>=total-1?"disabled":""}>»</button>
    <span class="pag-info">${filtered.length} frases · pág ${page+1}/${total}</span>`;
  pag.innerHTML = btns;
}

function goPage(p) {
  page = p;
  renderGrid();
  renderPag();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

buildSidebar();
filterData();
