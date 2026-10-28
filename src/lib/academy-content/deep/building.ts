/** Subtemas desarrollados de Building: un subtema por concepto. */
import type { Subtopic } from "../../academy";
import { s } from "../../academy-subtopics/helpers";

export const buildingDeep: Record<string, Subtopic[]> = {
  "Entorno de desarrollo con Foundry": [
    s("Por qué Foundry", [
      "Foundry, desarrollado inicialmente por Paradigm, es el conjunto de herramientas más usado para desarrollar contratos en Ethereum. Está escrito en Rust, es muy rápido y permite escribir los tests en Solidity, el mismo lenguaje que los contratos.",
      "Su alternativa principal es Hardhat, basado en JavaScript, muy usado en proyectos con mucho código de frontend o de scripts. Ambos son estándares profesionales; Foundry domina en seguridad y auditoría.",
    ]),
    s("Las cuatro herramientas", [
      "forge compila, prueba y despliega contratos. cast permite interactuar con la cadena desde la terminal: leer datos, enviar transacciones o codificar llamadas. anvil levanta una blockchain local para desarrollar sin gastar nada. chisel es una consola interactiva para probar fragmentos de Solidity.",
      "Con estas cuatro piezas se cubre todo el ciclo: escribir, probar, desplegar e inspeccionar.",
    ]),
    s("La estructura de un proyecto", [
      "forge init crea las carpetas src (contratos), test (pruebas), script (scripts de despliegue) y lib (dependencias), además del archivo de configuración foundry.toml.",
      "Las dependencias, como los contratos de OpenZeppelin, se instalan con forge install, que las fija a una versión concreta. Mantener las versiones fijadas evita que un cambio externo rompa el proyecto.",
    ]),
    s("foundry.toml: configuración y perfiles", [
      "En foundry.toml se fija la versión del compilador, si se usa el optimizador y con cuántas ejecuciones, las rutas de las dependencias y los perfiles para distintos entornos, por ejemplo uno con más ejecuciones de fuzzing para la integración continua.",
      "Fijar la versión del compilador es importante para que el contrato se pueda verificar después y para que todo el equipo obtenga el mismo bytecode.",
    ]),
    s("Gestión segura de claves", [
      "Nunca hay que escribir una clave privada en el código ni en un archivo que se suba al repositorio. Foundry permite guardar claves cifradas en un keystore local (cast wallet import) y usarlas al desplegar con una contraseña.",
      "Para redes de prueba se usan claves dedicadas sin valor. Para la red principal, lo recomendable es desplegar desde una hardware wallet o una multifirma.",
    ]),
    s("Integración continua", [
      "Los proyectos profesionales ejecutan la compilación, los tests y el análisis estático automáticamente en cada cambio del repositorio, por ejemplo con GitHub Actions. Así un error se detecta antes de llegar a la rama principal.",
      "Foundry incluye una acción oficial para GitHub y permite generar informes de cobertura y de gas para revisar en cada cambio.",
    ]),
  ],

  "Tu primer contrato": [
    s("Pensar antes de programar", [
      "Antes de escribir código conviene definir qué estado guarda el contrato, qué funciones tiene, quién puede llamar a cada una y qué no debe ocurrir nunca. Esta especificación, aunque sea de una página, evita la mayoría de los errores de diseño.",
      "Un buen primer contrato es pequeño: un libro de visitas, una hucha con plazo o un token sencillo. La complejidad es enemiga de la seguridad.",
    ]),
    s("Reutilizar código auditado: OpenZeppelin", [
      "OpenZeppelin publica contratos estándar auditados y mantenidos: tokens ERC-20, ERC-721 y ERC-1155, control de acceso, pausas, proxies y utilidades. Su Contracts Wizard genera el esqueleto de un contrato con las opciones elegidas.",
      "Heredar de estos contratos en lugar de escribirlos desde cero reduce el riesgo y facilita la revisión por terceros.",
    ]),
    s("Ejemplo guiado: un token ERC-20", [
      "Un token básico hereda de ERC20 y de Ownable, fija el nombre y el símbolo en el constructor y añade una función mint protegida con onlyOwner para crear unidades nuevas. En una decena de líneas se obtiene un token compatible con cualquier wallet.",
      "El trabajo real está en decidir sus reglas: si la oferta es fija o ampliable, quién puede emitir, si se puede pausar y cómo se gobierna la propiedad.",
    ]),
    s("Transferencia segura de la propiedad", [
      "Ownable2Step exige que el nuevo propietario acepte la propiedad en una segunda transacción. Evita el error de transferir la propiedad a una dirección mal escrita, que dejaría el contrato sin administrador para siempre.",
      "Para contratos importantes, el propietario debería ser una multifirma, no una wallet personal.",
    ]),
    s("Frenos de emergencia", [
      "El patrón Pausable permite detener ciertas funciones en una emergencia, por ejemplo si se descubre un fallo. Bien gobernado, limita el daño de un ataque en curso.",
      "Su contrapartida es la centralización: quien puede pausar puede bloquear a los usuarios. Hay que documentar quién tiene ese poder y en qué condiciones lo usará.",
    ]),
    s("Eventos y errores", [
      "Cada cambio importante de estado debe emitir un evento, para que las interfaces y los indexadores puedan seguirlo. Cada condición que falla debe revertir con un error claro, preferiblemente un error personalizado.",
      "Un contrato con buenos eventos y errores es mucho más fácil de integrar, de depurar y de auditar.",
    ]),
    s("Optimizar el gas sin sacrificar claridad", [
      "Las optimizaciones más rentables son sencillas: empaquetar variables que caben en un mismo slot, usar constant e immutable para los valores fijos, leer el almacenamiento una sola vez por función y usar errores personalizados.",
      "Las optimizaciones con assembly solo se justifican en código muy usado, y siempre después de medir con forge snapshot. La legibilidad es también una propiedad de seguridad.",
    ]),
  ],

  "Tests y despliegue": [
    s("Tests unitarios", [
      "En Foundry, un test es un contrato que hereda de Test y cuyas funciones empiezan por test. Cada test prepara un estado, llama al contrato y comprueba el resultado con funciones como assertEq.",
      "Conviene probar tanto lo que debe funcionar como lo que debe fallar: que un usuario sin permiso no puede emitir tokens, que no se puede retirar más de lo depositado.",
    ]),
    s("Cheatcodes", [
      "Los cheatcodes de Foundry permiten manipular el entorno en los tests: vm.prank para llamar como otra dirección, vm.deal para dar ETH a una cuenta, vm.warp para avanzar el tiempo o vm.expectRevert para comprobar que una llamada falla.",
      "Con ellos se reproducen escenarios que en una red real serían difíciles de preparar.",
    ]),
    s("Fuzzing", [
      "Si una función de test recibe parámetros, Foundry la ejecuta cientos de veces con valores aleatorios. Si alguno rompe la comprobación, muestra el caso concreto que falla.",
      "El fuzzing encuentra errores en los bordes que nadie pensó en probar: cantidades cero, valores máximos o combinaciones extrañas.",
    ]),
    s("Invariantes", [
      "Un test de invariante comprueba que una propiedad se cumple siempre, tras cualquier secuencia de llamadas: por ejemplo, que la suma de los saldos nunca supera el suministro total. El fuzzer llama a las funciones del contrato en orden aleatorio y comprueba la propiedad tras cada llamada.",
      "Escribir buenos invariantes es la forma más eficaz de convertir la especificación del contrato en pruebas.",
    ]),
    s("Tests de fork", [
      "Con un test de fork, Foundry copia el estado de una red real en un bloque concreto y permite interactuar con sus contratos en local. Es la forma de probar integraciones con Uniswap, Aave o un oráculo de Chainlink sin gastar dinero.",
      "Fijar el número de bloque hace que el test sea reproducible.",
    ]),
    s("Cobertura y análisis estático", [
      "forge coverage indica qué líneas y ramas del código ejecutan los tests. Una cobertura alta es necesaria pero no suficiente: mide qué se ejecuta, no qué se comprueba.",
      "Herramientas como Slither analizan el código en busca de patrones vulnerables conocidos. Integrarlas en el flujo de trabajo detecta errores antes de cualquier auditoría.",
    ]),
    s("Desplegar en una red de prueba", [
      "Sepolia es la red de pruebas recomendada para aplicaciones. Se obtienen ETH de prueba en un faucet y se despliega con un script de Foundry (forge script) que ejecuta la transacción de despliegue.",
      "Los scripts hacen el despliegue reproducible: el mismo script sirve para la red de prueba y, después, para la red principal o para una L2.",
    ]),
    s("Verificar el contrato", [
      "Verificar un contrato en Etherscan o en un explorador similar consiste en publicar su código fuente y demostrar que, compilado con la misma configuración, produce el bytecode desplegado. Foundry lo hace con la opción --verify.",
      "Un contrato verificado es legible por cualquiera, lo que es la base de la confianza en una aplicación descentralizada.",
    ]),
  ],

  "Frontend con viem y wagmi": [
    s("La arquitectura de una dApp", [
      "Una dApp tiene tres piezas: el contrato en la cadena, que guarda el estado y las reglas; la wallet del usuario, que guarda las claves y firma; y la web, que muestra la información y prepara las transacciones.",
      "La web es sustituible: si desaparece, los fondos y las reglas siguen en el contrato y cualquiera puede construir otra interfaz.",
    ]),
    s("viem", [
      "viem es una librería de TypeScript para hablar con Ethereum: leer datos, codificar y decodificar llamadas, enviar transacciones y escuchar eventos. Está tipada a partir del ABI del contrato, de modo que el editor avisa si se llama a una función con parámetros incorrectos.",
      "Sustituye a librerías anteriores como ethers.js o web3.js en muchos proyectos nuevos por su rendimiento y su seguridad de tipos.",
    ]),
    s("wagmi", [
      "wagmi construye sobre viem un conjunto de hooks de React para lo habitual: conectar la wallet, leer el saldo, leer datos de un contrato, enviar una transacción y esperar a su confirmación. Gestiona la caché y el estado de las peticiones.",
      "Combinado con componentes como RainbowKit o ConnectKit, permite tener un botón de conexión compatible con decenas de wallets en pocas líneas.",
    ]),
    s("Leer frente a escribir", [
      "Leer datos de la cadena es gratis y no necesita wallet: basta con un nodo RPC. Escribir exige una transacción firmada por el usuario y gas.",
      "Un buen diseño separa ambas cosas: la información se muestra aunque el usuario no haya conectado la wallet, y solo se le pide conectar cuando quiere actuar.",
    ]),
    s("Los estados de una transacción", [
      "Una transacción pasa por varios estados que la interfaz debe mostrar: esperando la firma del usuario, enviada, incluida en un bloque, confirmada o fallida. Para cada uno conviene ofrecer el enlace al explorador.",
      "Nunca hay que dar por buena una operación hasta recibir el recibo de la transacción con estado de éxito.",
    ]),
    s("Redes y cambio de red", [
      "La interfaz debe saber en qué red está desplegado el contrato y detectar si la wallet del usuario está en otra. wagmi permite pedir a la wallet que cambie de red.",
      "En aplicaciones multicadena, cada red tiene su propia dirección del contrato, que hay que gestionar en la configuración.",
    ]),
    s("Proveedores RPC", [
      "La web necesita un nodo al que preguntar. Para desarrollo sirven los RPC públicos; en producción se usan proveedores con más capacidad, como Alchemy o Infura, o un nodo propio.",
      "Las claves de esos proveedores deben restringirse por dominio, porque cualquiera puede verlas en el código de la web.",
    ]),
    s("Firmas de mensajes", [
      "Además de transacciones, la web puede pedir a la wallet que firme mensajes estructurados con EIP-712, por ejemplo para iniciar sesión con la wallet (Sign-In with Ethereum) o para autorizar un gasto sin transacción.",
      "EIP-712 hace que la wallet muestre los campos de forma legible, lo que ayuda al usuario a saber qué firma.",
    ]),
  ],

  "Publica una mini dApp": [
    s("Del prototipo al producto mínimo", [
      "Una mini dApp publicada tiene un contrato desplegado y verificado en una red de prueba, una web accesible en internet conectada a él y un repositorio con el código y la documentación.",
      "Scaffold-ETH 2 es un buen punto de partida: integra Foundry o Hardhat, un frontend con Next.js y wagmi y despliegue en un solo proyecto.",
    ]),
    s("Publicar el frontend", [
      "La web puede publicarse en plataformas como Vercel o Netlify, o en almacenamiento descentralizado como IPFS, accesible a través de pasarelas o de un nombre ENS. La segunda opción hace la interfaz resistente a la censura.",
      "En ambos casos conviene que la web lea la dirección del contrato de la configuración, para poder cambiar de red sin tocar el código.",
    ]),
    s("Documentación y README", [
      "Un buen README explica qué hace la dApp, cómo usarla, la dirección del contrato verificado, cómo ejecutar el proyecto en local, cómo lanzar los tests y qué decisiones de diseño se tomaron.",
      "Es lo primero que lee un reclutador, un compañero o un auditor, y la diferencia entre un proyecto que se entiende y uno que no.",
    ]),
    s("Seguridad básica antes de publicar", [
      "Antes de publicar conviene revisar que no hay claves en el repositorio, que el contrato pasa el análisis estático, que las funciones de administración están protegidas y que la web pide solo las aprobaciones necesarias.",
      "Aunque sea una red de prueba, son hábitos que importan cuando el contrato maneje dinero real.",
    ]),
    s("Experiencia de usuario", [
      "La mayoría de los usuarios no entiende los términos técnicos. Una buena dApp explica cada paso, muestra el coste estimado antes de firmar, traduce los errores a lenguaje claro y no pide firmas innecesarias.",
      "Las smart accounts y los paymasters permiten incluso ocultar la wallet y el gas a usuarios nuevos.",
    ]),
    s("Enseñar el trabajo", [
      "El proyecto es una carta de presentación: publícalo en tu perfil de GitHub, preséntalo en el Demo Day de SSBA o en un hackathon y escribe un breve artículo explicando qué aprendiste.",
      "En este sector, un repositorio con código propio, probado y desplegado vale más que cualquier certificado sin práctica.",
    ]),
  ],
};
