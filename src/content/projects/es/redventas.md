---
title: "RedVentas"
description: "Marketplace para el comercio privado cubano: catálogo, pedidos, pagos, reparto y reputación en un mismo sitio, pensado para tres monedas, conexiones que se cortan y proveedores que no atienden a Cuba."
tags: ["laravel", "astro", "postgresql", "redis", "typescript", "filament", "marketplace"]
liveUrl: "https://redventas.com"
image: "/projects/redventas.webp"
order: 0
---

# RedVentas

RedVentas es un marketplace para comprar y vender en Cuba: comercios verificados, transportistas, un tablón de anuncios entre particulares y un nivel de confianza que acompaña a cada cuenta. Lo diseñé y lo construí de punta a punta —API, web, panel de administración y servidor— y abre al público el 1 de enero de 2027.

Lo cuento con más detalle en el blog: [Lo que aprendí construyendo un marketplace para Cuba](/es/blog/building-redventas).

**Qué hace:**
*   **Catálogo y comercios:** productos con variantes, categorías en dos niveles, ofertas del día por horas y un directorio de comercios con la identidad del dueño revisada.
*   **Pedidos en varias monedas:** todo precio se guarda en centavos de dólar; cada comercio declara en qué monedas cobra y a cuánto las cambia.
*   **Pagos adaptados al terreno:** transferencia en CUP con comprobante, efectivo recogido en mano, cripto y saldo de QvaPay. La pasarela se confirma sola; lo que se paga fuera lo revisa una persona.
*   **Reparto:** transportistas por alcance, licitaciones de envíos y rutas por carretera sobre OpenStreetMap.
*   **Nivel de confianza:** una reputación que sale del historial de cada cuenta. Se gana despacio y se pierde de golpe.
*   **Denuncias y vetos:** las estafas probadas cierran la puerta a quien las cometió, también si vuelve con otra cuenta.
*   **Mensajes y avisos en directo:** con una red de seguridad para cuando la conexión falla.
*   **Planes y membresías:** personal, comercio y transportista, con topes que cada membresía copia al activarse.

**Cómo está hecho:**
*   **API:** Laravel 13 sobre PHP 8.4, PostgreSQL 16 y Redis, en once módulos de dominio con arquitectura Service-Repository. Más de 3.600 tests.
*   **Web:** Astro 7 y TypeScript con Clean Architecture, Tailwind CSS 4 y una política de seguridad de contenido sin scripts en línea.
*   **Panel:** Filament, con segundo factor obligatorio y separación de funciones: quien modera no puede vender ni repartir.
*   **Resiliencia:** cada pieza de la que depende la web tiene un segundo camino, y cada servicio de terceros se enciende y se apaga desde el panel sin tumbar nada.
*   **Datos sensibles cifrados:** carnés, celulares, direcciones y mensajes van cifrados en la base; los archivos privados, en un disco cifrado.
*   **Operación propia:** seguimiento de errores, alertas y copias de seguridad comprobadas, sin depender de servicios que puedan dejar de atender a Cuba.
