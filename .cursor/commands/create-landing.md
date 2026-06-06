---
name: create-landing
description: Genera una landing page en Astro para el sorteo de un concierto Candlelight.
---
<command name="Create Candlelight Landing">
    Fin: Crear una landing optimizada con background y código QR para un sorteo.

    <step-1-gather-requirements>
        Invoca al agente **spec-engineer**. 
        Su objetivo es hacerle 3 preguntas clave al usuario en español para definir el contexto del sorteo.
    </step-1-gather-requirements>

    <step-2-load-architecture>
        Carga la skill **astro-architecture**. 
        Asegúrate de que las reglas de estructura y carpetas queden inyectadas en el contexto.
    </step-2-load-architecture>

    <step-3-generate-code>
        Invoca al agente **principal-engineer**.
        Pásale los outputs del step 1 y oblígale a aplicar estrictamente las reglas de la skill del step 2 para escribir el fichero `.astro`.
    </step-3-generate-code>
</command>